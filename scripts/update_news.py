"""The Jenquirer updater.

Runs on a schedule in GitHub Actions and writes data.json for the page:
  * Denver, Salisbury MA, world and 'picked for Jenna' headlines from Google News
    (paywalled sites, opinion, politics, sports and stock stories removed;
    the same story never appears twice anywhere on the page)
  * True crime news, plus the latest headlines for every case in cases.json
  * PPC & marketing, paleontology, science, good news and cozy game headlines
  * Jenna's Goodreads 'read' and 'currently reading' shelves (GOODREADS_READ_RSS / GOODREADS_CURRENT_RSS
    secrets), plus an optional goodreads_library_export.csv for books older than the feed's last 100
  * This week in Denver, from Denverite's weekend guide, ranked by Jenna's interests
  * Theater, musicals and drag shows from Ticketmaster (only if a TICKETMASTER_KEY secret is set)
Uses only Python's standard library.
"""
import csv, html, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "data.json")
CASES = os.path.join(ROOT, "cases.json")
GAMES = os.path.join(ROOT, "games.json")
SETTINGS = os.path.join(ROOT, "settings.json")


def load_json(path):
    try:
        return json.load(open(path, encoding="utf-8"))
    except Exception as e:
        print(f"  ! {os.path.basename(path)}: {e}", file=sys.stderr)
        return {}
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "en-US,en;q=0.9"}
LOG = []  # saved into data.json so problems can be diagnosed without digging through GitHub
NOW = datetime.now(timezone.utc)

# ---------- filters ----------
PAYWALLED = [
    "denverpost.com", "denvergazette.com", "bostonglobe.com", "newburyportnews.com", "eagletribune.com",
    "salemnews.com", "gloucestertimes.com", "lowellsun.com", "bostonherald.com", "patriotledger.com",
    "seacoastonline.com", "nytimes.com", "wsj.com", "washingtonpost.com", "bloomberg.com", "ft.com",
    "theatlantic.com", "newyorker.com", "businessinsider.com", "latimes.com", "economist.com",
    "telegraph.co.uk", "thetimes.co.uk", "thetimes.com", "wired.com", "vanityfair.com", "barrons.com",
    "statnews.com", "theathletic.com", "marketwatch.com", "newsweek.com", "boulderdailycamera.com",
    "dailycamera.com", "coloradoan.com", "gazette.com", "timescall.com", "reporterherald.com",
    "theinformation.com", "seattletimes.com", "sltrib.com", "deseret.com", "idahostatesman.com",
    "spokesman.com", "people.com", "usatoday.com", "heraldnet.com", "masslive.com",
]
PAYWALLED_NAMES = [
    "denver post", "denver gazette", "boston globe", "daily news of newburyport", "newburyport daily news",
    "eagle-tribune", "eagle tribune", "salem news", "lowell sun", "boston herald", "new york times",
    "wall street journal", "washington post", "bloomberg", "financial times", "the atlantic", "new yorker",
    "business insider", "los angeles times", "the economist", "telegraph", "the times", "wired",
    "vanity fair", "barron", "the athletic", "marketwatch", "newsweek", "daily camera", "coloradoan",
    "salt lake tribune", "deseret news", "idaho statesman", "spokesman-review", "people", "usa today",
    "masslive", "the information", "seattle times", "times-call", "reporter-herald",
]
POLITICS = r"\b(trump|biden|harris|vance|congress|congressional|senate|senator|house speaker|lawmakers?|legislat\w*|democrats?|republicans?|gop|election|ballot|campaign|governor|polis|white house|supreme court rul|tariffs?|impeach\w*|partisan|caucus|primary race|mayor johnston|city council vote|ice raids?|immigration crackdown|deport\w*|politic\w*|maga|filibuster)\b"
SPORTS = r"\b(broncos|nuggets|avalanche|avs|rockies|rapids|mammoth|buffs|nfl|nba|nhl|mlb|mls|ncaa|playoffs?|quarterback|touchdown|super bowl|world series|stanley cup|patriots|celtics|bruins|red sox|scores?d?|halftime|coach(es)?|draft pick|preseason|bowl game|olympics?|wrestlemania|ufc)\b"
STOCKS = r"\b(stocks?|shares|dow jones|nasdaq|s&p 500|earnings|investors?|wall street|ipo|bitcoin|crypto\w*|stock market|bond yields?|fed rate|interest rates?)\b"
OPINION = r"^(opinion|editorial|letters?|column|commentary|op-ed|guest column|my turn|viewpoint)\b|\b(opinion|op-ed)\s*[:|]"
BAD_RE = re.compile("|".join([POLITICS, SPORTS, STOCKS]), re.I)
OPINION_RE = re.compile(OPINION, re.I)


def get(url, timeout=30):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
        return r.read()


def get_polite(url):
    time.sleep(1.5)
    try:
        return get(url)
    except urllib.error.HTTPError as e:
        if e.code != 429:
            raise
        time.sleep(20)
        return get(url)


def gnews(query, days=None):
    q = query + (f" when:{days}d" if days else "")
    url = "https://news.google.com/rss/search?" + urllib.parse.urlencode({"q": q, "hl": "en-US", "gl": "US", "ceid": "US:en"})
    return parse_rss(get_polite(url))


def gnews_top(topic=None):
    url = "https://news.google.com/rss" + (f"/headlines/section/topic/{topic}" if topic else "") + "?hl=en-US&gl=US&ceid=US:en"
    return parse_rss(get_polite(url))


def parse_rss(raw):
    items = []
    try:
        root = ET.fromstring(raw)
    except ET.ParseError:
        return items
    for it in root.iter("item"):
        title = (it.findtext("title") or "").strip()
        src_el = it.find("source")
        source = (src_el.text or "").strip() if src_el is not None else ""
        src_url = src_el.get("url", "") if src_el is not None else ""
        if source and title.endswith(" - " + source):
            title = title[: -len(" - " + source)].strip()
        try:
            pub = parsedate_to_datetime(it.findtext("pubDate") or "")
        except Exception:
            pub = None
        items.append({"title": html.unescape(title), "link": it.findtext("link") or "", "source": source,
                      "source_url": src_url, "published": pub.isoformat() if pub else None, "_dt": pub})
    return items


def is_paywalled(it):
    u, n = it["source_url"].lower(), it["source"].lower()
    return any(d in u for d in PAYWALLED) or any(n == p or n.startswith(p) for p in PAYWALLED_NAMES)


def clean(items, max_age_days=3, allow_topics=False):
    out = []
    for it in items:
        if not it["title"] or is_paywalled(it) or OPINION_RE.search(it["title"]):
            continue
        if not allow_topics and BAD_RE.search(it["title"]):
            continue
        if it["_dt"] and (NOW - it["_dt"]) > timedelta(days=max_age_days):
            continue
        out.append(it)
    out.sort(key=lambda x: x["_dt"] or datetime(2000, 1, 1, tzinfo=timezone.utc), reverse=True)
    return out


STOP = set("a an the of to in on for and or with at by from as is are was were be its it this that after over new says say said will how why what who".split())


def words(t):
    return {w for w in re.findall(r"[a-z0-9']+", t.lower()) if w not in STOP and len(w) > 2}


class Deduper:
    """Keeps one version of each story across the whole paper."""
    def __init__(self):
        self.seen = []

    def is_dup(self, title):
        w = words(title)
        if not w:
            return True
        for s in self.seen:
            inter = len(w & s)
            if inter / max(1, min(len(w), len(s))) >= 0.6 or inter / len(w | s) >= 0.45:
                return True
        return False

    def take(self, items, n, per_source=2):
        out, counts = [], {}
        for it in items:
            if len(out) >= n:
                break
            if counts.get(it["source"], 0) >= per_source or self.is_dup(it["title"]):
                continue
            self.seen.append(words(it["title"]))
            counts[it["source"]] = counts.get(it["source"], 0) + 1
            out.append(it)
        return out


def strip(items):
    return [{k: v for k, v in it.items() if not k.startswith("_") and k != "source_url"} for it in items]


def safe(fn, *a, **k):
    try:
        return fn(*a, **k)
    except Exception as e:  # keep going if one source is down
        print(f"  ! {fn.__name__}{a[:1]}: {e}", file=sys.stderr)
        LOG.append(f"{fn.__name__} {str(a[:1])[:120]}: {str(e)[:160]}")
        return []


# ---------- sections ----------
SALISBURY_NOT = re.compile(r"wiltshire|england|\buk\b|britain|maryland|\bmd\.?\b|n\.c\.|north carolina|rowan|connecticut|zimbabwe|salisbury university|novichok|cathedral|salisbury steak|australia|adelaide", re.I)
PICK_TOPICS = [
    ("Animals", "zoo OR wildlife OR \"animal rescue\" OR \"new species\" OR aquarium"),
    ("Cats", "cats OR kittens OR \"cat behavior\" OR \"shelter cat\""),
    ("Pokémon", "\"Pokémon GO\" OR Pokémon"),
    ("Drag", "\"Drag Race\" OR \"drag queen\" OR RuPaul"),
    ("Broadway & Musicals", "Broadway musical OR \"Hamilton musical\" OR \"Lin-Manuel Miranda\""),
    ("ASL & Deaf Community", "\"American Sign Language\" OR ASL Deaf OR \"Deaf community\""),
    ("Colorado Outdoors", "Colorado wildlife OR \"Rocky Mountain National Park\" OR \"Denver Botanic Gardens\" OR \"Denver Zoo\""),
]
INDUSTRY_Q = "(site:searchengineland.com OR site:seroundtable.com OR site:ppc.land OR site:socialmediatoday.com OR site:marketingdive.com OR site:searchenginejournal.com) (Google Ads OR PPC OR \"Meta ads\" OR advertising OR \"Performance Max\" OR \"Microsoft Advertising\")"
PALEO_Q = "dinosaur OR paleontologists OR \"fossil discovery\" OR pterosaur OR \"new species\" fossil"
SCIENCE_Q = "site:iflscience.com OR site:sciencealert.com OR site:livescience.com OR site:phys.org"
COZY_Q = "\"cozy game\" OR Paralives OR Palia OR \"Sun Haven\" OR \"Stardew Valley\" OR \"The Sims\" OR inZOI OR \"Disney Dreamlight Valley\" OR Witchbrook"
GOOD_FEEDS = [("Good News Network", "https://www.goodnewsnetwork.org/feed/")]
TRUECRIME_Q = "\"cold case\" solved OR \"true crime\" OR \"DNA\" arrest decades OR \"missing person\" found"
HISTORY_Q = "archaeologists discover OR historians OR \"shipwreck\" discovered OR \"ancient\" discovery"


def build_cases(dedupe):
    try:
        cfg = json.load(open(CASES))
    except Exception as e:
        print(f"  ! cases.json: {e}", file=sys.stderr)
        return {}
    out = {}
    for c in cfg.get("cases", []):
        items = clean(safe(gnews, c["query"], 60), max_age_days=60, allow_topics=True)
        mm = [m.lower() for m in c.get("must_match", [])]
        if mm:
            items = [i for i in items if any(m in i["title"].lower() for m in mm)]
        picked = dedupe.take(items, 6, per_source=2)
        print(f"case {c['id']}: {len(picked)}")
        out[c["id"]] = {k: c.get(k) for k in ("name", "subtitle", "victims", "status", "watch", "as_of")}
        out[c["id"]]["items"] = strip(picked)
    return out


# --- Denverite weekend guide ---
INTERESTS = {
    3: ["cat", "kitten", "zoo", "aquarium", "botanic", "drag", "musical", "broadway", "hamilton", "dinosaur", "fossil",
        "pokémon", "pokemon", "tree lighting", "holiday market", "christkindl", "craft fair", "makers market", "stained glass"],
    2: ["animal", "museum", "science", "nature", "garden", "theater", "theatre", "market", "craft", "lights", "light show",
        "christmas", "holiday", "festival", "book", "library", "author", "asl", "deaf", "true crime", "history", "ghost",
        "documentary", "film", "art", "glass", "puppet", "planetarium", "comedy", "queer", "pride", "lgbtq"],
    1: ["show", "tour", "trivia", "board game", "game night", "brunch", "workshop", "class", "vegan", "vegetarian", "dance"],
}
DOWNRANK = ["kids", "toddler", "storytime", "beer", "brewery", "wine tasting", "crawl", "sports", "broncos", "nuggets",
            "avalanche", "rockies", "watch party", "metal", "edm", "rave"]


def interest(text):
    t = text.lower()
    s = sum(w for w, kws in INTERESTS.items() for k in kws if k in t)
    s -= sum(2 for k in DOWNRANK if k in t)
    return s


TAG_RE = re.compile(r"<[^>]+>")


def txt(h):
    return html.unescape(TAG_RE.sub("", h)).replace("\xa0", " ").strip()


def parse_denverite(page):
    body = page
    m = re.search(r'<div[^>]+class="[^"]*(entry-content|article-content|post-content|article__body)[^"]*"', page)
    if m:
        body = page[m.start():]
    blocks = re.findall(r"<(h2|h3|p)\b[^>]*>(.*?)</\1>", body, re.S | re.I)
    day, cat, events, seen = "", "", [], set()
    for tag, inner in blocks:
        t = txt(inner)
        if not t:
            continue
        if tag.lower() in ("h2", "h3"):
            if re.match(r"(mon|tues|wednes|thurs|fri|satur|sun)day", t, re.I):
                day = t
            else:
                cat = t
            continue
        if re.fullmatch(r"\s*<(strong|b)>.*?</\1>\s*", inner, re.S) and len(t) < 60:
            cat = t
            continue
        a = re.match(r"\s*(?:<(?:strong|b|em)>\s*)*<a [^>]*href=\"([^\"]+)\"[^>]*>(.*?)</a>(.*)", inner, re.S)
        if not a:
            continue
        link, name, rest = a.group(1), txt(a.group(2)), a.group(3)
        if not name or len(name) > 140 or "denverite.com" in link and "/tag/" in link:
            continue
        rest_t = txt(rest).lstrip(".:,– -")
        tm = re.search(r"<(?:strong|b)>(.*?)</(?:strong|b)>", rest, re.S)
        time_s = txt(tm.group(1)) if tm else ""
        price = ""
        pm = re.search(r"(\$\s?\d[\d,.]*(?:\s?[-–]\s?\$?\d[\d,.]*)?(?:\s*(?:\+|plus))?)", rest_t)
        free = bool(re.search(r"\bfree\b|no cover|pay what you can|suggested donation", rest_t, re.I)) and not pm
        if pm:
            price = pm.group(1).replace(" ", "").rstrip(".")
        elif free:
            price = "Free"
        venue = rest_t.split(". ")[0][:120] if rest_t else ""
        if time_s and venue.startswith(time_s):
            venue = ""
        key = name.lower()
        if key in seen:  # same event listed on several days
            for e in events:
                if e["name"].lower() == key and day and day not in e["days"]:
                    e["days"].append(day)
            continue
        seen.add(key)
        kidsy = bool(re.search(r"kid|family", cat, re.I))
        score = interest(name + " " + rest_t + " " + cat) - (2 if kidsy else 0)
        events.append({"name": name, "link": link, "venue": venue, "time": time_s, "price": price, "free": free,
                       "days": [day] if day else [], "category": cat, "details": rest_t[:260], "score": score})
    events.sort(key=lambda e: -e["score"])
    return events


MON3 = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]


def denverite_guesses():
    """Denverite's weekend guide URLs follow a pattern, e.g. /2026/12/18/things-to-do-in-denver-this-weekend-dec-18-20-2026/"""
    out = []
    for back in range(0, 8):
        d = (NOW - timedelta(hours=7) - timedelta(days=back)).date()
        for start_off in (0, 1):  # posted Thursday or Friday
            fri = d + timedelta(days=start_off)
            if fri.weekday() != 4:
                continue
            sun = fri + timedelta(days=2)
            span = f"{MON3[fri.month-1]}-{fri.day}-{sun.day}" if fri.month == sun.month else f"{MON3[fri.month-1]}-{fri.day}-{MON3[sun.month-1]}-{sun.day}"
            out.append({"title": f"Things to do in Denver this weekend, {MON3[fri.month-1].title()}. {fri.day}-{sun.day}",
                        "link": f"https://denverite.com/{d.year}/{d.month:02d}/{d.day:02d}/things-to-do-in-denver-this-weekend-{span}-{sun.year}/",
                        "published": None})
    return out


def build_events():
    # Denverite blocks GitHub from opening article pages, but its feed carries each full article.
    feed = safe(get, "https://denverite.com/feed/")
    if feed:
        try:
            root = ET.fromstring(feed)
            for it in root.iter("item"):
                title = (it.findtext("title") or "").strip()
                if not re.search(r"things to do", title, re.I):
                    continue
                body = it.findtext("{http://purl.org/rss/1.0/modules/content/}encoded") or ""
                pub = it.findtext("pubDate") or ""
                try:
                    dt = parsedate_to_datetime(pub)
                except Exception:
                    dt = None
                if dt and (NOW - dt) > timedelta(days=8):
                    continue
                events = parse_denverite(body) if body else []
                LOG.append(f"denverite feed '{title}': {len(events)} events parsed")
                if events:
                    return {"title": title, "link": it.findtext("link") or "", "published": dt.isoformat() if dt else None, "items": events[:24]}
        except ET.ParseError as e:
            LOG.append(f"denverite feed parse: {e}")
    cands = denverite_guesses()
    guide, events = None, []
    for c in cands:
        page = safe(get, c["link"])
        if not page:
            continue
        events = parse_denverite(page.decode("utf-8", "replace"))
        LOG.append(f"denverite {c['link']}: {len(events)} events parsed")
        if events:
            guide = c
            break
    if not guide:
        return {}
    return {"title": guide["title"], "link": guide["link"], "published": guide.get("published"), "items": events[:24]}


def build_shows():
    key = os.environ.get("TICKETMASTER_KEY", "").strip()
    if not key:
        return []
    start = NOW.strftime("%Y-%m-%dT%H:%M:%SZ")
    end = (NOW + timedelta(days=9)).strftime("%Y-%m-%dT%H:%M:%SZ")
    found, seen = [], set()
    for params in ({"classificationName": "Theatre"}, {"keyword": "drag"}, {"keyword": "musical"}):
        q = {"apikey": key, "city": "Denver", "stateCode": "CO", "radius": "25", "unit": "miles", "size": "40",
             "startDateTime": start, "endDateTime": end, "sort": "date,asc", **params}
        try:
            data = json.loads(get("https://app.ticketmaster.com/discovery/v2/events.json?" + urllib.parse.urlencode(q)))
        except Exception as e:
            print(f"  ! ticketmaster: {e}", file=sys.stderr)
            continue
        for ev in data.get("_embedded", {}).get("events", []):
            name = ev.get("name", "")
            if name.lower() in seen:
                continue
            seen.add(name.lower())
            d = ev.get("dates", {}).get("start", {})
            v = (ev.get("_embedded", {}).get("venues") or [{}])[0]
            pr = ev.get("priceRanges") or []
            price = ""
            if pr:
                lo, hi = pr[0].get("min"), pr[0].get("max")
                price = f"${lo:.0f}" + (f"–${hi:.0f}" if hi and hi != lo else "") if lo else ""
            seg = (ev.get("classifications") or [{}])[0].get("genre", {}).get("name", "")
            found.append({"name": name, "url": ev.get("url", ""), "date": d.get("localDate", ""), "time": d.get("localTime", ""),
                          "venue": v.get("name", ""), "price": price, "genre": seg if seg != "Undefined" else "",
                          "score": interest(name + " " + seg)})
    found.sort(key=lambda s: (s["date"], -s["score"]))
    return found[:30]


def build_goodnews(dd):
    items = []
    for name, url in GOOD_FEEDS:
        for it in safe(lambda u: parse_rss(get(u)), url):
            it["source"] = it["source"] or name
            items.append(it)
    return strip(dd.take(clean(items, max_age_days=4), 4))


def _norm(t):
    return re.sub(r"[^a-z0-9 ]", "", re.split(r"[:(]", t.lower())[0]).strip()


def goodreads_feed(url):
    """Goodreads shelf RSS: only the 100 most recent books on the shelf."""
    out = []
    for page in range(1, 4):
        raw = safe(get, url + ("&" if "?" in url else "?") + f"page={page}")
        if not raw:
            break
        try:
            root = ET.fromstring(raw)
        except ET.ParseError:
            break
        items = list(root.iter("item"))
        if not items:
            break
        for it in items:
            g = lambda k: (it.findtext(k) or "").strip()
            out.append({"title": html.unescape(g("title")), "author": html.unescape(g("author_name")),
                        "rating": int(g("user_rating") or 0), "read_at": g("user_read_at")[:16], "book_id": g("book_id")})
        if len(items) < 100:
            break
    return out


GR_STARS = {"did not like it": 1, "it was ok": 2, "liked it": 3, "really liked it": 4, "it was amazing": 5}


def goodreads_list_pages(uid):
    """Reads the full public Read shelf, 100 books per page (covers more than the RSS feed's last 100)."""
    out = []
    for page in range(1, 31):
        raw = safe(get, f"https://www.goodreads.com/review/list/{uid}?shelf=read&per_page=100&page={page}&print=true&sort=date_read")
        if not raw:
            break
        page_html = raw.decode("utf-8", "replace")
        rows = re.findall(r'<tr[^>]+class="bookalike review"[^>]*>(.*?)</tr>', page_html, re.S)
        if page == 1:
            ttl = re.search(r"<title>(.*?)</title>", page_html, re.S)
            LOG.append(f"goodreads shelf page: {len(rows)} books, page title '{txt(ttl.group(1)) if ttl else '?'}' ({len(page_html)} chars)")
        if not rows:
            break
        for r in rows:
            t = re.search(r'<td class="field title">.*?<a [^>]*title="([^"]+)"', r, re.S) or re.search(r'<td class="field title">.*?<a [^>]*>(.*?)</a>', r, re.S)
            a = re.search(r'<td class="field author">.*?<a [^>]*>(.*?)</a>', r, re.S)
            st = re.search(r'staticStars[^"]*"[^>]*title="([^"]+)"', r)
            dr = re.search(r'class="date_read_value">([^<]+)<', r)
            if not t:
                continue
            author = txt(a.group(1)) if a else ""
            if "," in author:  # "Westover, Tara" -> "Tara Westover"
                last, first = [x.strip() for x in author.split(",", 1)]
                author = f"{first} {last}"
            out.append({"title": txt(t.group(1)), "author": author, "rating": GR_STARS.get((st.group(1) if st else "").strip(), 0),
                        "read_at": dr.group(1).strip() if dr else "", "book_id": ""})
        if len(rows) < 100:
            break
        time.sleep(1)
    return out


def build_goodreads():
    read, seen = [], set()
    def add(books):
        for b in books:
            k = _norm(b["title"])
            if k and k not in seen:
                seen.add(k); read.append(b)
    prof = (load_json(SETTINGS).get("goodreads_profile") or "").strip()
    m = re.search(r"(?:user/show|review/list|list_rss)/(\d+)", prof) or re.fullmatch(r"(\d+)", prof)
    uid = m.group(1) if m else ""
    rss = os.environ.get("GOODREADS_READ_RSS", "").strip() or (f"https://www.goodreads.com/review/list_rss/{uid}?shelf=read" if uid else "")
    if rss:
        add(goodreads_feed(rss))
    if uid:
        add(goodreads_list_pages(uid))
    path = os.path.join(ROOT, "goodreads_library_export.csv")
    if os.path.exists(path):
        with open(path, newline="", encoding="utf-8") as f:
            for row in csv.DictReader(f):
                if (row.get("Exclusive Shelf") or "").strip() != "read":
                    continue
                k = _norm(row.get("Title", ""))
                if k and k not in seen:
                    seen.add(k)
                    read.append({"title": row.get("Title", ""), "author": row.get("Author", ""),
                                 "rating": int(row.get("My Rating") or 0), "read_at": row.get("Date Read", ""), "book_id": row.get("Book Id", "")})
    cur_url = os.environ.get("GOODREADS_CURRENT_RSS", "").strip() or (f"https://www.goodreads.com/review/list_rss/{uid}?shelf=currently-reading" if uid else "")
    current = goodreads_feed(cur_url) if cur_url else []
    if not read and not current:
        return {}
    return {"read": read, "current": current}


DECK = {3: "Verified", 2: "Playable", 1: "Unsupported"}


def steam_lookup(title):
    j = json.loads(get("https://store.steampowered.com/api/storesearch/?" + urllib.parse.urlencode({"term": title, "cc": "us", "l": "en"})))
    items = [i for i in j.get("items", []) if i.get("type") == "app"]
    if not items:
        return None
    norm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
    hit = next((i for i in items if norm(i["name"]) == norm(title)), None) or next((i for i in items if norm(title) in norm(i["name"])), items[0])
    aid = hit["id"]
    det = json.loads(get(f"https://store.steampowered.com/api/appdetails?appids={aid}&cc=us&filters=basic,release_date,price_overview")).get(str(aid), {})
    d = det.get("data", {}) if det.get("success") else {}
    rel, pr = d.get("release_date", {}), d.get("price_overview") or {}
    deck = 0
    try:
        rep_ = json.loads(get(f"https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID={aid}"))
        deck = int((rep_.get("results") or {}).get("resolved_category") or 0)
    except Exception:
        pass
    return {"appid": aid, "name": d.get("name") or hit["name"], "url": f"https://store.steampowered.com/app/{aid}/",
            "img": d.get("header_image") or hit.get("tiny_image", ""), "coming_soon": bool(rel.get("coming_soon")),
            "date": rel.get("date", ""), "price": pr.get("final_formatted", "Free" if d.get("is_free") else ""),
            "discount": pr.get("discount_percent", 0), "deck": DECK.get(deck, "Unknown")}


def build_games():
    cfg = load_json(GAMES)
    titles = list(dict.fromkeys(cfg.get("waiting_for", []) + cfg.get("want_to_play", []) + [s["title"] for s in cfg.get("suggestions", [])]))
    out = {}
    for t in titles:
        try:
            info = steam_lookup(t)
            if info:
                out[t] = info
        except Exception as e:
            print(f"  ! steam {t}: {e}", file=sys.stderr)
        time.sleep(0.4)
    print(f"games: {len(out)}/{len(titles)} found on Steam")
    return out


def yt_search(q):
    raw = get("https://www.youtube.com/results?" + urllib.parse.urlencode({"search_query": q, "hl": "en", "gl": "US"})).decode("utf-8", "replace")
    m = re.search(r'"videoRenderer":\{"videoId":"([A-Za-z0-9_-]{11})"', raw) or re.search(r'"videoId":"([A-Za-z0-9_-]{11})"', raw)
    return m.group(1) if m else ""


def build_yt(old):
    """Finds a YouTube video for each ASL word and each YouTube Video of the Day, once, and remembers it."""
    cache = dict(old or {})
    try:
        js = open(os.path.join(ROOT, "content-more.js"), encoding="utf-8").read()
    except Exception as e:
        LOG.append(f"yt: {e}"); return cache
    asl_block = js.split("const ASL_WORDS", 1)[1].split("];", 1)[0]
    yt_block = js.split("const YT_VIDEOS", 1)[1].split("];", 1)[0]
    wanted = [("yt:" + q, q) for q in re.findall(r'\["[^"]*","[^"]*","[^"]*","([^"]+)"\]', yt_block)]
    wanted += [("asl:" + w, f"ASL sign for {w}") for w, _ in re.findall(r'\["([^"]+)","([^"]+)"\]', asl_block)]
    new = 0
    for key, q in wanted:
        if key in cache or new >= 150:
            continue
        try:
            vid = yt_search(q)
            if vid:
                cache[key] = vid; new += 1
        except Exception as e:
            LOG.append(f"yt {q}: {str(e)[:100]}"); break
        time.sleep(0.6)
    LOG.append(f"yt: {new} new videos, {len(cache)} total")
    return cache


def wiki_titles():
    """Pulls every Wikipedia page name the site uses (cats, dinosaurs, animals, queens, stained glass) from the content files."""
    import subprocess
    files = ["content-creatures.js", "content-picks.js", "content-more.js"]
    code = "\n".join(open(os.path.join(ROOT, f), encoding="utf-8").read() for f in files)
    code += "\n;console.log(JSON.stringify([...CAT_BREEDS.map(x=>x[1]),...DINOS.map(x=>x[1]),...ANIMALS.map(x=>x[1]),...QUEENS.map(x=>x[1]).filter(Boolean),...GLASS_PIECES.map(x=>x[1])]))"
    out = subprocess.run(["node", "-"], input=code, capture_output=True, text=True, timeout=60)
    if out.returncode:
        raise RuntimeError(out.stderr[:200])
    return list(dict.fromkeys(json.loads(out.stdout)))


def build_wiki_images(old):
    imgs = dict(old or {})
    try:
        titles = wiki_titles()
    except Exception as e:
        LOG.append(f"wiki titles: {e}"); return imgs
    todo = [t for t in titles if t not in imgs]
    hdr = {"User-Agent": "TheJenquirer/1.0 (family newspaper; https://thecolefamily.github.io/jenquirer)"}
    for i in range(0, len(todo), 40):
        batch = todo[i:i + 40]
        url = "https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "format": "json", "redirects": 1,
              "prop": "pageimages", "piprop": "thumbnail|original", "pithumbsize": 500, "pilimit": 50, "titles": "|".join(batch)})
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=hdr), timeout=30) as r:
                j = json.loads(r.read())
        except Exception as e:
            LOG.append(f"wiki images: {str(e)[:120]}"); break
        q = j.get("query", {})
        back = {}
        for m in q.get("normalized", []) + q.get("redirects", []):
            back[m["to"]] = back.get(m["from"], m["from"])
        for pg in q.get("pages", {}).values():
            t = pg.get("title", "")
            src = back.get(t, t)
            while src in back:
                src = back[src]
            th, og = (pg.get("thumbnail") or {}).get("source", ""), (pg.get("original") or {}).get("source", "")
            if th or og:
                for key in {src, t} & set(batch) or {src}:
                    imgs[key] = [th or og, og or th]
        time.sleep(0.5)
    LOG.append(f"wiki images: {len(imgs)} of {len(titles)} have photos")
    return imgs


def cozy_queries():
    favs = load_json(GAMES).get("favorites_for_news", [])
    qs = [COZY_Q]
    for i in range(0, len(favs), 6):
        qs.append(" OR ".join(f'"{f}"' for f in favs[i:i + 6]))
    return qs


def main():
    try:
        old = json.load(open(OUT))
    except Exception:
        old = {}
    dd = Deduper()
    data = {"updated": NOW.isoformat()}

    denver = clean(safe(gnews, "Denver", 2) + safe(gnews, "Denver Colorado news", 2) + safe(gnews, "Aurora OR Lakewood OR \"metro Denver\"", 2))
    data["denver"] = strip(dd.take(denver, 10))

    sal = clean(safe(gnews, "Salisbury Massachusetts OR \"Salisbury, Mass\" OR \"Salisbury Beach\"", 14), max_age_days=14)
    sal = [i for i in sal if not SALISBURY_NOT.search(i["title"])]
    near = clean(safe(gnews, "Newburyport OR Amesbury OR \"Merrimack Valley\" OR Haverhill", 4), max_age_days=4)
    near = [i for i in near if not SALISBURY_NOT.search(i["title"])]
    data["salisbury"] = strip(dd.take(sal, 5))
    data["northshore"] = strip(dd.take(near, 4))

    data["cases"] = build_cases(dd)
    tc = clean(safe(gnews, TRUECRIME_Q, 4), max_age_days=4, allow_topics=True)
    tc = [i for i in tc if not BAD_RE.search(i["title"]) or re.search(r"murder|missing|case|police|killer|arrest", i["title"], re.I)]
    data["truecrime"] = strip(dd.take(tc, 6))
    data["history"] = strip(dd.take(clean(safe(gnews, HISTORY_Q, 5), max_age_days=5), 4))

    data["industry"] = strip(dd.take(clean(safe(gnews, INDUSTRY_Q, 7), max_age_days=7), 5))
    data["paleo"] = strip(dd.take(clean(safe(gnews, PALEO_Q, 7), max_age_days=7), 4))
    data["science"] = strip(dd.take(clean(safe(gnews, SCIENCE_Q, 3), max_age_days=3), 4))
    data["goodnews"] = build_goodnews(dd)
    cozy = []
    for q in cozy_queries():
        cozy += safe(gnews, q, 7)
    data["cozy"] = strip(dd.take(clean(cozy, max_age_days=7), 8))

    picks = []
    for label, q in PICK_TOPICS:
        got = dd.take(clean(safe(gnews, q, 5), max_age_days=5), 2)
        for g in got:
            g["topic"] = label
        picks += got
        print(f"pick {label}: {len(got)}")
    data["picks"] = strip(picks)

    world = clean(safe(gnews_top) + safe(gnews_top, "WORLD") + safe(gnews_top, "SCIENCE"), max_age_days=2)
    data["world"] = strip(dd.take(world, 8))

    for sec in ("denver", "salisbury", "truecrime", "picks", "world", "industry", "paleo", "science", "goodnews", "cozy"):
        print(f"{sec}: {len(data[sec])}")
        if not data[sec] and old.get(sec):
            data[sec] = old[sec]
    if not data.get("cases") and old.get("cases"):
        data["cases"] = old["cases"]

    ev = build_events()
    print(f"events: {len(ev.get('items', []))} from {ev.get('title')}")
    data["events"] = ev if ev.get("items") else old.get("events", {})
    gr = build_goodreads()
    print(f"goodreads: {len(gr.get('read', []))} read, {len(gr.get('current', []))} current")
    data["goodreads"] = gr or old.get("goodreads", {})
    data["yt"] = build_yt(old.get("yt"))
    data["wimg"] = build_wiki_images(old.get("wimg"))
    games = build_games()
    data["games"] = games or old.get("games", {})
    data["shows"] = build_shows()
    print(f"shows: {len(data['shows'])}")

    data["_log"] = LOG[-60:] + [f"counts: " + ", ".join(f"{k}={len(v)}" for k, v in data.items() if isinstance(v, (list, dict)) and not k.startswith("_"))]
    with open(OUT, "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)


if __name__ == "__main__":
    main()
