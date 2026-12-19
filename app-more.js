/* THE JENQUIRER — calendar, countdowns, Goodreads and the newer daily sections.
   Uses helpers from the main page script: $, esc, pick, rnd, store, wiki, DAY, DEN, Y, M, D, PREFS, savePrefs, blank. */
"use strict";

/* ================= calendar bridge ================= */
const CAL = Object.assign({url: "", key: "", jenna: true, frank: true}, store.get("cal", {}));
let CAL_HIDE = store.get("calHide", null) || CALENDAR_HIDE_DEFAULT.slice();
const calReady = () => !!(CAL.url && CAL.key);
const ymd = dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
const denDate = (offset) => new Date(Y, M - 1, D + offset);
const fmtTime = hm => { if (!hm) return ""; const [h, m] = hm.split(":").map(Number); return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}${h < 12 ? "a" : "p"}`; };

function renderWeek(events, msg){
  const days = [...Array(7)].map((_, i) => denDate(i));
  const vis = (events || []).filter(e => (e.who !== "Frank" || CAL.frank) && (e.who !== "Jenna" || CAL.jenna) &&
    !CAL_HIDE.some(w => w && e.title.toLowerCase().includes(w.toLowerCase())));
  $("week").innerHTML = `<div class="wk">${days.map((dt, i) => {
    const key = ymd(dt), evs = vis.filter(e => e.start.slice(0, 10) === key || (e.allDay && e.start.slice(0, 10) <= key && e.end.slice(0, 10) > key));
    return `<div class="wk-day${i === 0 ? " today" : ""}"><b>${i === 0 ? "Today" : dt.toLocaleDateString("en-US", {weekday: "short"})} <span>${dt.getDate()}</span></b>
      ${evs.length ? evs.slice(0, 5).map(e => `<div class="wk-ev ${e.who === "Frank" ? "fr" : "je"}" title="${esc(e.title)}${e.location ? " · " + esc(e.location) : ""}">${e.allDay ? "" : `<i>${fmtTime(e.start.slice(11, 16))}</i> `}${esc(e.title)}</div>`).join("") + (evs.length > 5 ? `<div class="wk-more">+${evs.length - 5} more</div>` : "")
        : `<div class="wk-none">${calReady() ? "Free" : ""}</div>`}</div>`; }).join("")}</div>
    <div class="wk-foot">${msg || ""}${calReady() ? '<span class="dot je"></span>Jenna <span class="dot fr"></span>Frank' : ""}
    <button class="less" onclick="document.getElementById('cal-set').open=!document.getElementById('cal-set').open">${calReady() ? "calendar settings" : "connect calendars"}</button></div>`;
}
function loadWeek(){
  if (!calReady()) return renderWeek([], '<span class="muted">Connect your Google Calendars to see your week here. Setup takes about 5 minutes (instructions in calendar-bridge.gs). </span>');
  renderWeek([], '<span class="muted">Loading your week… </span>');
  fetch(`${CAL.url}?key=${encodeURIComponent(CAL.key)}&days=7`).then(r => r.json()).then(j => {
    if (j.error) return renderWeek([], `<span class="muted">Calendar said: ${esc(j.error)}. </span>`);
    renderWeek(j.events || []);
  }).catch(() => renderWeek([], '<span class="muted">Couldn\'t reach your calendar right now. </span>'));
}
function renderCalSettings(){
  $("cal-set-body").innerHTML = `<label>Calendar Bridge web app URL<input id="cs-url" value="${esc(CAL.url)}" placeholder="https://script.google.com/macros/s/.../exec"></label>
    <label>Secret key<input id="cs-key" type="password" value="${esc(CAL.key)}" placeholder="the SECRET_KEY from the script"></label>
    <label>Hide events containing these words (comma-separated)<input id="cs-hide" value="${esc(CAL_HIDE.join(", "))}"></label>
    <div class="cs-row"><label class="ck"><input type="checkbox" id="cs-j"${CAL.jenna ? " checked" : ""}> Show my events</label><label class="ck"><input type="checkbox" id="cs-f"${CAL.frank ? " checked" : ""}> Show Frank's events</label></div>
    <div class="btns"><button class="btn sm pk" id="cs-save">Save</button>${calReady() ? '<button class="btn sm" id="cs-forget">Disconnect this device</button>' : ""}</div>
    <p class="note">Saved only in this browser, never on GitHub. Set it up once on each device.</p>`;
  $("cs-save").onclick = () => { CAL.url = $("cs-url").value.trim(); CAL.key = $("cs-key").value.trim(); CAL.jenna = $("cs-j").checked; CAL.frank = $("cs-f").checked;
    CAL_HIDE = $("cs-hide").value.split(",").map(s => s.trim()).filter(Boolean); store.set("cal", CAL); store.set("calHide", CAL_HIDE); $("cal-set").open = false; renderCalSettings(); loadWeek(); };
  if ($("cs-forget")) $("cs-forget").onclick = () => { CAL.url = CAL.key = ""; store.set("cal", CAL); renderCalSettings(); loadWeek(); };
}
renderCalSettings(); loadWeek();

/* add-to-calendar for events */
function parseTimes(s){
  const out = []; const re = /(noon|midnight|(\d{1,2})(?::(\d{2}))?\s*(a\.?\s?m\.?|p\.?\s?m\.?)?)/gi; let m;
  while ((m = re.exec(s || "")) && out.length < 2) {
    if (/noon/i.test(m[1])) { out.push([12, 0, "p"]); continue; } if (/midnight/i.test(m[1])) { out.push([0, 0, "a"]); continue; }
    const h = +m[2]; if (h > 12 || h === 0) continue; out.push([h, +(m[3] || 0), m[4] ? m[4][0].toLowerCase() : ""]);
  }
  if (!out.length || !out.some(o => o[2])) return {};
  if (out.length === 2 && !out[0][2]) out[0][2] = (out[1][2] === "p" && out[0][0] > out[1][0] && out[0][0] !== 12) ? "a" : out[1][2];
  const to24 = ([h, mi, ap]) => `${String(ap === "p" && h !== 12 ? h + 12 : ap === "a" && h === 12 ? 0 : h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`;
  return {start: to24(out[0]), end: out[1] ? to24(out[1]) : ""};
}
function dayIso(s){ const m = /([A-Za-z]{3,5})\.?\s+(\d{1,2})/.exec(s || ""); if (!m) return "";
  const mo = MONTHS[m[1].toLowerCase().slice(0, m[1].toLowerCase() === "sept" ? 4 : 3)]; if (mo == null) return "";
  let y = Y; if (mo < M - 2) y++; return `${y}-${String(mo + 1).padStart(2, "0")}-${String(m[2]).padStart(2, "0")}`; }
const ADDED = store.get("added", {});
window.addBtns = function(name, days, time, venue, link, isoDate){
  const t = parseTimes(time || ""), list = isoDate ? [[isoDate, ""]] : (days || []).map(d => [dayIso(d), d.split(",")[0].slice(0, 3)]).filter(x => x[0]);
  if (!list.length) return "";
  return list.slice(0, 3).map(([iso, lab]) => { const id = "add" + hash(name + iso), done = ADDED[id];
    return `<button class="add${done ? " done" : ""}" data-n="${esc(name)}" data-d="${iso}" data-s="${t.start || ""}" data-e="${t.end || ""}" data-v="${esc(venue || "")}" data-l="${esc(link || "")}" data-id="${id}" onclick="calAdd(this)">${done ? "✓ On your calendar" : "+ Add to my calendar" + (list.length > 1 ? " (" + lab + ")" : "")}</button>`; }).join("");
};
window.calAdd = function(b){
  const p = b.dataset;
  if (ADDED[p.id]) return;
  if (!calReady()) {
    const s = p.d.replace(/-/g, ""), dates = p.s ? `${s}T${p.s.replace(":", "")}00/${s}T${(p.e || p.s).replace(":", "")}00` : `${s}/${s}`;
    window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(p.n)}&dates=${dates}&ctz=America/Denver&location=${encodeURIComponent(p.v)}&details=${encodeURIComponent(p.l)}`, "_blank");
    return;
  }
  b.textContent = "Adding…";
  fetch(`${CAL.url}?key=${encodeURIComponent(CAL.key)}&action=add&title=${encodeURIComponent(p.n)}&date=${p.d}&start=${p.s}&end=${p.e}&location=${encodeURIComponent(p.v)}&details=${encodeURIComponent(p.l)}`)
    .then(r => r.json()).then(j => { if (!j.ok) throw j; ADDED[p.id] = 1; store.set("added", ADDED); b.textContent = "✓ On your calendar"; b.classList.add("done"); loadWeek(); })
    .catch(() => { b.textContent = "Couldn't add. Try again"; });
};

/* ================= countdowns ================= */
(function(){
  const today = denDate(0), items = [];
  DATES.forEach(x => {
    let dt;
    if (x.date) { const [a, b, c] = x.date.split("-").map(Number); dt = new Date(a, b - 1, c); if (dt < today) return; }
    else { dt = new Date(Y, x.m - 1, x.d); if (dt < today) dt = new Date(Y + 1, x.m - 1, x.d); }
    const days = Math.round((dt - today) / 86400000), n = x.y ? dt.getFullYear() - x.y : 0;
    items.push({...x, dt, days, n});
  });
  items.sort((a, b) => a.days - b.days);
  const icon = x => x.kind === "pet" ? "🐾" : x.kind === "us" ? "💍" : x.what.includes("birthday") ? "🎂" : "⭐";
  const label = x => `${esc(x.name)}${x.who ? ` <span class="muted">(${esc(x.who)})</span>` : ""} ${esc(x.what)}${x.n > 0 ? ` <span class="muted">· ${x.n}${["th","st","nd","rd"][(x.n % 100 > 10 && x.n % 100 < 14) ? 0 : (x.n % 10 < 4 ? x.n % 10 : 0)]}</span>` : ""}`;
  $("countdown").innerHTML = items.slice(0, 6).map(x => `<div class="cd${x.days === 0 ? " now" : ""}"><span class="cd-n">${x.days === 0 ? "Today" : x.days === 1 ? "1 day" : x.days + " days"}</span><span>${icon(x)} ${label(x)}</span><span class="cd-d">${x.dt.toLocaleDateString("en-US", {month: "short", day: "numeric"})}</span></div>`).join("");
  const soon = items.filter(x => x.days <= (x.kind === "pet" ? 1 : 3));
  if (soon.length) $("bday-banner").innerHTML = soon.map(x => `<div class="bb">${icon(x)} ${x.days === 0 ? "Today is" : x.days === 1 ? "Tomorrow is" : `In ${x.days} days:`} ${esc(x.name)}'s ${esc(x.what)}${x.n > 0 ? ` (${x.n})` : ""}!${x.call && x.days === 0 ? ` Give ${esc(x.who || x.name)} a call 📞` : ""}</div>`).join("");
})();

/* ================= news extras + Goodreads ================= */
const normT = t => (t || "").toLowerCase().split(/[:(]/)[0].replace(/[^a-z0-9 ]/g, "").trim();
window.renderMore = function(d){
  const list = (id, arr, empty) => renderList($(id), arr, empty);
  list("industry", d.industry, "Industry news arrives with the next delivery.");
  list("paleo", d.paleo, "No new fossil finds this week. The dinosaurs are napping.");
  list("science", d.science, "Science news arrives with the next delivery.");
  list("goodnews", d.goodnews, "Good news arrives with the next delivery.");
  list("cozy-news", d.cozy, "Cozy game news arrives with the next delivery.");
  renderGames(d.games || {});
  renderASL(); renderYT();
  const gr = d.goodreads || {};
  if ((gr.read || []).length || (gr.current || []).length) {
    const readMap = {}; (gr.read || []).forEach(b => readMap[normT(b.title)] = b);
    window.READ_IDS = new Set(); window.GR_TAGS = {};
    BOOKS.forEach(b => { const r = readMap[normT(b[1])]; if (!r) return; READ_IDS.add(b[0]);
      const w = r.rating >= 4 ? 1 : r.rating && r.rating <= 2 ? -1 : 0; b[5].forEach(t => GR_TAGS[t] = (GR_TAGS[t] || 0) + w); });
    renderBooks();
    const stars = n => n ? "★".repeat(n) + "☆".repeat(5 - n) : "not rated";
    const recent = (gr.read || []).slice(0, 4);
    $("goodreads").innerHTML = `<div class="gr">${gr.current && gr.current.length ? `<b>📖 Currently reading:</b> ${gr.current.map(b => `<i>${esc(b.title)}</i>`).join(", ")}<br>` : ""}
      ${recent.length ? `<b>Recently finished:</b> ${recent.map(b => `<i>${esc(b.title)}</i> <span class="stars">${stars(b.rating)}</span>`).join(" · ")}` : ""}
      <div class="note">Synced from Goodreads: ${gr.read.length} books on your Read shelf. Books you've read never show up as picks, and your star ratings steer the recommendations.</div></div>`;
  } else $("goodreads").innerHTML = '<p class="note">Connect Goodreads to skip books you\'ve read and learn from your star ratings (see the setup steps).</p>';
};

/* ================= Mile High desk ================= */
(function(){
  const f = pick(DENVER_FACTS, 13);
  $("denfact").innerHTML = `<div class="factbox"><p class="dropcap" style="margin:0">${esc(f[0])}</p><div class="btns"><a class="btn sm"${blank} href="${f[2]}">Learn more: ${esc(f[1])}</a></div></div>`;
  const todayN = M * 100 + D, h = DENVER_HISTORY.map(x => [x[0] * 100 + x[1], x]);
  const exact = h.filter(([n]) => n === todayN).map(x => x[1]);
  let html = "";
  const row = (x, lab) => `<li><b>${x[2]}</b>${lab ? `<span class="tag mint">${lab}</span>` : ""}${esc(x[3])} <a class="muted" style="font-size:12px"${blank} href="${x[4]}">more</a></li>`;
  if (exact.length) html = `<p class="meta" style="margin:0 0 4px">On this date</p><ul class="otd">${exact.map(x => row(x)).join("")}</ul>`;
  else {
    const dist = n => { let k = n - todayN; return k; };
    const next = h.filter(([n]) => n > todayN).sort((a, b) => a[0] - b[0])[0] || h.sort((a, b) => a[0] - b[0])[0];
    const prev = h.filter(([n]) => n < todayN).sort((a, b) => b[0] - a[0])[0] || h.sort((a, b) => b[0] - a[0])[0];
    const md = x => new Date(2000, x[0] - 1, x[1]).toLocaleDateString("en-US", {month: "short", day: "numeric"});
    html = `<p class="note" style="margin:0 0 6px">Nothing on file for today's exact date, so here's the nearest Denver history on either side:</p><ul class="otd">${row(prev[1], md(prev[1]))}${row(next[1], md(next[1]))}</ul>`;
  }
  $("denhist").innerHTML = html + '<div id="denhist-wiki"></div>';
  fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${String(M).padStart(2, "0")}/${String(D).padStart(2, "0")}`).then(r => r.json()).then(j => {
    const hits = (j.events || []).filter(e => /denver|colorado/i.test(e.text)).slice(0, 3);
    if (hits.length) $("denhist-wiki").innerHTML = `<p class="meta" style="margin:10px 0 0">Also on this date (Wikipedia)</p><ul class="otd">${hits.map(e => `<li><b>${e.year}</b>${esc(e.text)}</li>`).join("")}</ul>`;
  }).catch(() => {});
  const c = pick(COLORADO_HISTORY, 7);
  $("cohist").innerHTML = `<div class="factbox"><p class="dropcap" style="margin:0">${esc(c[0])}</p><div class="btns"><a class="btn sm"${blank} href="${c[1]}">Read more</a><a class="btn sm"${blank} href="https://www.historycolorado.org/">History Colorado</a></div></div>`;
})();

/* ================= Pokémon of the day (Gen 3+) ================= */
(function(){
  const lo = 252, hi = 1025, id = lo + (((DAY * 37 + 11) % (hi - lo + 1)) + (hi - lo + 1)) % (hi - lo + 1);
  const REG = {"generation-iii": "Gen 3 · Hoenn", "generation-iv": "Gen 4 · Sinnoh", "generation-v": "Gen 5 · Unova", "generation-vi": "Gen 6 · Kalos", "generation-vii": "Gen 7 · Alola", "generation-viii": "Gen 8 · Galar", "generation-ix": "Gen 9 · Paldea"};
  const COL = {fire:"#e8743b",water:"#3b8ee8",grass:"#4caf50",electric:"#e8c13b",psychic:"#e85b8a",ice:"#6cc9d9",dragon:"#6b5be8",dark:"#5a4a42",fairy:"#e89bd0",normal:"#a8a878",fighting:"#c03028",flying:"#8fa3e8",poison:"#9b4fb0",ground:"#c9a75a",rock:"#b8a038",bug:"#99b32c",ghost:"#705898",steel:"#9aa0b0"};
  Promise.all([fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`).then(r => r.json()), fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(r => r.json())]).then(([s, p]) => {
    const en = arr => (arr || []).filter(x => x.language.name === "en");
    const name = (en(s.names)[0] || {}).name || s.name, genus = (en(s.genera)[0] || {}).genus || "";
    const flav = (en(s.flavor_text_entries).slice(-1)[0] || {}).flavor_text || "";
    const art = (p.sprites.other && p.sprites.other["official-artwork"] && p.sprites.other["official-artwork"].front_default) || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    const alt2 = p.sprites.front_default || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    const done = store.get("pkreveal", {})[DEN] === id;
    $("pokemon").innerHTML = `<div class="feature"><div><div class="pic pk-wrap" id="pk-pic"><img src="${esc(art)}" data-fallback="${esc(alt2)}" alt="Pokémon of the day" style="${done ? "" : "filter:brightness(0)"}">${done ? "" : '<span class="pk-veil">Who\'s that Pokémon? Tap!</span>'}</div><div class="cap" id="pk-cap"></div></div>
      <div><div class="meta">${esc(REG[s.generation.name] || s.generation.name)} · #${id}${s.is_legendary ? " · Legendary" : s.is_mythical ? " · Mythical" : ""}</div>
      <h3 id="pk-name" style="${done ? "" : "filter:blur(7px)"}">${esc(name)}</h3><p class="pron">${esc(genus)}</p>
      <div>${p.types.map(t => `<span class="tag" style="background:${COL[t.type.name] || "#888"}">${esc(t.type.name)}</span>`).join("")}</div>
      <p style="font-size:14.5px">${esc(flav.replace(/[\f\n\r]+/g, " "))}</p>
      <div class="btns"><a class="btn sm"${blank} href="https://bulbapedia.bulbagarden.net/wiki/${encodeURIComponent(name.replace(/ /g, "_"))}_(Pok%C3%A9mon)">Bulbapedia</a><a class="btn sm"${blank} href="https://pokemongo.fandom.com/wiki/${encodeURIComponent(name.replace(/ /g, "_"))}">In Pokémon GO</a></div></div></div>`;
    $("pk-pic").onclick = () => { const im = $("pk-pic").querySelector("img"); if (im) im.style.filter = ""; const v = $("pk-pic").querySelector(".pk-veil"); if (v) v.remove(); $("pk-name").style.filter = ""; const r = store.get("pkreveal", {}); r[DEN] = id; store.set("pkreveal", r); };
  }).catch(() => { $("pokemon").innerHTML = '<p class="muted">The Pokédex is offline right now.</p>'; });
})();

/* ================= Clan cat ================= */
function renderClanCat(){
  const book = +store.get("wbook", WARRIORS_BOOK_DEFAULT) || 1, pool = CLAN_CATS.filter(c => c[5] <= book), c = pick(pool, 19);
  $("clancat").innerHTML = `<div class="factbox"><span class="tag alt">${esc(c[1])}</span><h4 style="margin-top:6px">${esc(c[0])}</h4>
    <dl class="facts"><dt>Role</dt><dd>${esc(c[2])}</dd><dt>Looks</dt><dd>${esc(c[3])}</dd></dl><p style="margin:4px 0 0;font-size:14.5px">${esc(c[4])}</p>
    <p class="note">First appears in <i>${esc(WARRIORS_BOOKS[c[5] - 1])}</i>. Spoiler-safe: only cats introduced up to the book you're on, described as they first appear.</p>
    <label class="note">I'm reading: <select id="wbook">${WARRIORS_BOOKS.map((b, i) => `<option value="${i + 1}"${i + 1 === book ? " selected" : ""}>${i + 1}. ${esc(b)}</option>`).join("")}</select></label></div>`;
  $("wbook").onchange = e => { store.set("wbook", +e.target.value); renderClanCat(); };
}
renderClanCat();

/* ================= ASL ================= */
const YTIDS = () => (typeof DATA !== "undefined" && DATA && DATA.yt) || {};
const embed = id => id ? `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" title="Video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` : "";
function renderASL(){
  const w = pick(ASL_WORDS, 29), n = pick(ASL_NOTES, 3), slug = w[0].replace(/ /g, "-"), vid = YTIDS()["asl:" + w[0]];
  $("asl").innerHTML = `<div class="factbox"><span class="tag mint">${esc(w[1])}</span><h4 style="margin-top:6px;font-size:26px">${esc(w[0].toUpperCase())}</h4>
    ${vid ? `<details><summary style="cursor:pointer;font:600 12px var(--label);letter-spacing:.08em;text-transform:uppercase;color:var(--pink)">Guess first, then tap to watch</summary>${embed(vid)}<p class="note" style="margin:0">Video found automatically on YouTube; compare with the links below.</p></details>` : ""}
    <div class="btns"><a class="btn sm pk"${blank} href="https://www.signasl.org/sign/${encodeURIComponent(slug)}">Watch it (SignASL)</a><a class="btn sm"${blank} href="https://www.google.com/search?q=${encodeURIComponent("site:lifeprint.com " + w[0])}">Lifeprint</a><a class="btn sm"${blank} href="https://www.handspeak.com/word/search/index.php?f=${encodeURIComponent(w[0])}">Handspeak</a></div>
    <p class="note">Regional variations are common, so compare a couple of sources.</p>
    <div class="tip"><b>${esc(n[0])}</b>${esc(n[1])}</div></div>`;
}
renderASL();

/* ================= Maker's corner ================= */
(function(){
  const p = pick(PRINT_IDEAS, 5);
  $("print").innerHTML = `<div class="factbox"><h4>${esc(p[0])}</h4><p style="margin:0;font-size:14.5px">${esc(p[1])}</p><div class="tip"><b>Print tip</b>${esc(p[3])}</div>
    <div class="btns"><a class="btn sm pk"${blank} href="https://www.printables.com/search/models?q=${encodeURIComponent(p[2])}">Find models on Printables</a><a class="btn sm"${blank} href="https://makerworld.com/en/search/models?keyword=${encodeURIComponent(p[2])}">MakerWorld</a></div></div>`;
  const g = pick(GLASS_PIECES, 3), f = pick(GLASS_FACTS, 8);
  $("glass").innerHTML = `<div class="feature"><div><div class="pic" id="gl-pic"><div class="ph">Lighting the window…</div></div><div class="cap">Photo via Wikipedia</div></div>
    <div><h3 style="font-size:23px">${esc(g[0])}</h3><p class="pron">${esc(g[2])}</p><p style="margin:4px 0;font-size:14.5px">${esc(g[3])}</p>
    <div class="tip"><b>${esc(f[0])} fact</b>${esc(f[1])}</div>
    <div class="btns"><a class="btn sm"${blank} href="${W(g[1])}">Read more</a><a class="btn sm"${blank} href="${f[0] === "Depression glass" ? W("Depression glass") : W("Stained glass")}">${esc(f[0])} 101</a></div></div></div>`;
  wiki(g[1]).then(w => { $("gl-pic").innerHTML = w && w.img ? `<img src="${esc(w.img)}" alt="${esc(g[0])}">` : `<div class="ph">${esc(g[0])}</div>`; });
})();

/* ================= Kitchen & fitness ================= */
(function(){
  const r = pick(RECIPES, 2);
  $("recipe").innerHTML = `<div class="factbox"><h4>${esc(r[0])}</h4><p class="meta" style="margin:0 0 8px">⏱ ${esc(r[1])} · vegetarian</p>
    <div class="rcp"><div><b>You'll need</b><ul>${r[2].map(i => `<li>${esc(i)}</li>`).join("")}</ul></div><div><b>Steps</b><ol>${r[3].map(i => `<li>${esc(i)}</li>`).join("")}</ol></div></div>
    <div class="tip"><b>Tip</b>${esc(r[4])}</div></div>`;
  const h = pick(HEALTH, 4);
  $("health").innerHTML = `<div class="factbox"><div class="tip" style="margin-top:0"><b>Tip of the day</b>${esc(h[0])}</div><p style="margin:10px 0 0;font-size:14.5px"><b style="font:600 12px var(--label);letter-spacing:.1em;text-transform:uppercase;color:var(--berry)">Why it works:</b> ${esc(h[1])}</p></div>`;
  const pair = pick(WORKOUT_PAIRS, 0);
  const card = w => `<div class="wo"><div class="wo-h"><span class="tag ${w[2] === "Gym" ? "" : "alt"}">${esc(w[2])}</span><span class="meta">${esc(w[3])}</span></div><h4>${esc(w[0])}</h4><p class="meta" style="margin:-2px 0 8px">Targets: ${esc(w[1])}</p>
    <ol>${w[4].map(([e, rx]) => `<li><a${blank} href="${YT("how to do " + e.replace(/\(.*\)/, "") + " proper form")}">${esc(e)}</a> <span class="rx">${esc(rx)}</span><div class="cue">${esc(EX[e] || "")}</div></li>`).join("")}</ol>
    <div class="tip"><b>Coach's note</b>${esc(w[5])}</div></div>`;
  $("workouts").innerHTML = `<div class="r-wo">${card(WORKOUTS[pair[0]])}${card(WORKOUTS[pair[1]])}</div><p class="note">Two options that hit different areas, so you can pick whichever your body is ready for. Tap any exercise to watch how it's done.</p>`;
})();

/* ================= YouTube, games, ideas, deep dive ================= */
function renderYT(){
  const v = pick(YT_VIDEOS, 6), id = YTIDS()["yt:" + v[3]];
  $("ytvid").innerHTML = `<div class="rec feat"><span class="where YouTube">YouTube</span><span class="by">${esc(v[1])}</span><h4 style="margin-top:4px">${esc(v[0])}</h4><p>${esc(v[2])}</p>${embed(id)}<div class="fb"><a${blank} href="${id ? "https://www.youtube.com/watch?v=" + encodeURIComponent(id) : YT(v[3])}">${id ? "Open on YouTube" : "Find it on YouTube"}</a></div></div>`;
}
(function(){
  renderYT();

  const a = pick(AI_IDEAS, 8);
  $("aiidea").innerHTML = `<div class="factbox"><h4>💡 ${esc(a[0])}</h4><p style="margin:0;font-size:14.5px">${esc(a[1])}</p><div class="tip"><b>How to build it</b>${esc(a[2])}</div></div>`;
  const s = pick(SIDE_MONEY, 12);
  $("money").innerHTML = `<div class="factbox"><h4>💸 ${esc(s[0])}</h4><p style="margin:0;font-size:14.5px">${esc(s[1])}</p><p class="meta" style="margin:8px 0 0">Realistic pay: ${esc(s[2])}</p><div class="tip"><b>Smart move</b>${esc(s[3])}</div></div>`;

  const dd = pick(DEEP_DIVES, 9);
  $("deepdive").innerHTML = `<div class="dd"><h3>${esc(dd[0])}</h3><p class="dropcap" style="font-size:16.5px">${esc(dd[1])}</p><p class="note" style="margin-top:0"><b>Why you'll like it:</b> ${esc(dd[2])}</p>
    <h4 style="font:600 13px var(--label);letter-spacing:.1em;text-transform:uppercase;margin:12px 0 6px">Go deeper</h4><div class="btns">${dd[3].map(([l, u]) => `<a class="btn sm"${blank} href="${u}">${esc(l)}</a>`).join("")}</div>
    <p class="note">Sources are encyclopedias, museums, national parks and official sites. Wikipedia articles list their own sources at the bottom if you want to check a claim.</p></div>`;
})();

/* ================= Game Room (lists in games.json, live Steam info in data.json) ================= */
let GAMES_CFG = null, GAMES_DATA = {};
fetch("games.json?v=" + Date.now()).then(r => r.json()).then(j => { GAMES_CFG = j; renderGames(); }).catch(() => {});
function renderGames(steam){
  if (steam) GAMES_DATA = steam;
  if (!GAMES_CFG) return;
  const today = denDate(0);
  const days = s => { const t = Date.parse(s); return isNaN(t) ? null : Math.round((new Date(t) - today) / 86400000); };
  const deck = g => g && g.deck ? `<span class="deck ${g.deck.toLowerCase()}">${g.deck === "Verified" ? "✔ Deck Verified" : g.deck === "Playable" ? "● Deck Playable" : g.deck === "Unsupported" ? "✖ Deck Unsupported" : "? Deck untested"}</span>` : "";
  const sale = g => g && g.discount ? ` <span class="tag new">${g.discount}% off · ${esc(g.price)}</span>` : g && g.price ? ` <span class="muted">${esc(g.price)}</span>` : "";
  const link = (t, g) => g ? g.url : `https://store.steampowered.com/search/?term=${encodeURIComponent(t)}`;
  const row = (t, extra) => { const g = GAMES_DATA[t];
    let when = "";
    if (g) { if (g.coming_soon) { const n = days(g.date); when = `${esc(g.date || "Coming soon")}${n != null && n >= 0 ? ` · <b style="color:var(--pink)">${n === 0 ? "out today!" : n === 1 ? "tomorrow" : n + " days"}</b>` : ""}`; } else when = `Out now${g.date ? " (" + esc(g.date) + ")" : ""}`; }
    return `<li class="gm">${g && g.img ? `<img src="${esc(g.img)}" alt="" loading="lazy">` : "<span></span>"}<div><a${blank} href="${link(t, g)}">${esc(g ? g.name : t)}</a>
      <div class="meta">${when || "Release info arrives with the next delivery"}</div><div>${deck(g)}${sale(g)}</div>${extra ? `<div style="font-size:13.5px;margin-top:3px">${extra}</div>` : ""}</div></li>`; };
  const waiting = (GAMES_CFG.waiting_for || []).slice().sort((a, b) => {
    const ga = GAMES_DATA[a], gb = GAMES_DATA[b], da = ga ? (ga.coming_soon ? (days(ga.date) ?? 9e4) : -1) : 9e5, db = gb ? (gb.coming_soon ? (days(gb.date) ?? 9e4) : -1) : 9e5; return da - db; });
  $("games").innerHTML = `<p class="meta" style="margin:0">Waiting for</p><ul class="news">${waiting.map(t => row(t)).join("")}</ul>
    <p class="meta" style="margin:14px 0 0">On my want-to-play list</p><ul class="news">${(GAMES_CFG.want_to_play || []).map(t => row(t)).join("")}</ul>
    <p class="note">Dates, prices and Steam Deck ratings come straight from Steam and refresh daily. Sales are flagged automatically. Edit your lists in <code>games.json</code>.</p>`;
  const sug = (GAMES_CFG.suggestions || []).filter(x => !PREFS.out["g:" + x.title]);
  const pickS = sug.length ? sug[((DAY % sug.length) + sug.length) % sug.length] : null;
  $("game-out").innerHTML = pickS ? `<ul class="news" style="margin:0">${row(pickS.title, esc(pickS.why))}</ul>
    <div class="fb"><button class="no" onclick="gameNo('${esc(pickS.title).replace(/'/g, "\\'")}')">Not for me</button></div>` : '<p class="muted">You\'ve passed on every suggestion! Ask Claude for more.</p>';
}
window.gameNo = t => { PREFS.out["g:" + t] = 1; PREFS.titles["g:" + t] = t; savePrefs(); renderGames(); renderTaste(); };

/* ================= Jenna's Denver & Beyond guide ================= */
const BEEN = store.get("been", {});
$("ear-right").href = GUIDE_LINK;
const gplaces = cats => GUIDE.filter(g => cats.includes(g[0]));
function gpick(list, off){ const fresh = list.filter(g => !BEEN[g[1]] && !PREFS.out["gd:" + g[1]]); const pool = fresh.length ? fresh : list; return pool[(((DAY + off) % pool.length) + pool.length) % pool.length]; }
function gcard(g){
  const isMap = /google\.com\/maps/.test(g[6]), done = BEEN[g[1]];
  return `<div class="factbox gp"><p class="meta">${esc(g[0])} · ${esc(g[2])} from home</p><h4>${esc(g[1])}</h4><p style="margin:0;font-size:14.5px">${esc(g[3])}</p>
    <p class="note" style="margin:6px 0 0">${esc(g[4])}${g[5] && !/no phone/i.test(g[5]) ? " · " + esc(g[5]) : ""}</p>
    <div class="btns"><a class="btn sm pk"${blank} href="${esc(g[6])}">${isMap ? "Open in Maps" : "Website"}</a>${isMap ? "" : `<a class="btn sm"${blank} href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g[1] + " " + g[4])}">Map</a>`}
    <button class="been${done ? " on" : ""}" onclick="beenHere(this, '${esc(g[1]).replace(/'/g, "\\'")}')">${done ? "✓ Been here " + esc(done) : "Been here?"}</button></div></div>`;
}
window.beenHere = (b, name) => {
  if (BEEN[name]) delete BEEN[name]; else BEEN[name] = new Date().toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"});
  store.set("been", BEEN); b.classList.toggle("on", !!BEEN[name]); b.textContent = BEEN[name] ? "✓ Been here " + BEEN[name] : "Been here?";
};
function renderGuide(){
  const explore = gplaces(["Events & Things to Do", "Parks", "Hikes & Trails", "Cool Shops", "Libraries", "Asian & International Markets"]);
  $("guidepick").innerHTML = gcard(gpick(explore, 0)) + `<p class="note">${Object.keys(BEEN).length} of ${GUIDE.length} guide spots visited. <a${blank} href="${GUIDE_LINK}">Open the full guide</a></p>`;
  $("restaurant").innerHTML = gcard(gpick(gplaces(["Restaurants"]), 3));
  $("rescue").innerHTML = gcard(gpick(gplaces(["Cat Rescues", "Animal Shelters"]), 1));
  $("thrift").innerHTML = gcard(gpick(gplaces(["Thrift & Vintage"]), 2)) + '<p class="note">Bring a small UV flashlight to spot glowing uranium glass!</p>';
  const BK = store.get("bucket", {});
  const groups = [...new Set(BUCKET.map(b => b[0]))];
  $("bucket").innerHTML = `<div class="factbox bk">${groups.map(gname => `<h5>${esc(gname)}</h5>` + BUCKET.map((b, i) => [b, i]).filter(([b]) => b[0] === gname).map(([b, i]) =>
    `<label class="${BK[i] ? "done" : ""}"><input type="checkbox" data-i="${i}"${BK[i] ? " checked" : ""}><span>${esc(b[1])}</span></label>`).join("")).join("")}
    <p class="note">${Object.keys(BK).length} of ${BUCKET.length} done. From your guide's bucket list.</p></div>`;
  $("bucket").querySelectorAll("input").forEach(c => c.onchange = () => { const k = store.get("bucket", {}); if (c.checked) k[c.dataset.i] = 1; else delete k[c.dataset.i]; store.set("bucket", k); renderGuide(); });
  const month = GUIDE_YEAR[M] || [], things = gplaces(["Events & Things to Do"]);
  const picks = [0, 7, 14].map(o => gpick(things, o)).filter((g, i, a) => a.indexOf(g) === i);
  $("guide-week").innerHTML = `<div class="gw"><h4>📍 From my guide: this month in Denver</h4><ul style="margin:0 0 10px;padding-left:18px;font-size:14.5px">${month.map(m => `<li>${esc(m)}</li>`).join("") || "<li>Check the full guide for seasonal ideas.</li>"}<li>Every month: First Friday art walk on Santa Fe Drive.</li></ul>
    <h4>Guide picks for this week</h4><div class="r-3" style="display:grid;gap:12px">${picks.map(gcard).join("")}</div>
    <div class="btns"><a class="btn sm pk"${blank} href="${GUIDE_LINK}">Open my full Denver &amp; Beyond guide</a></div></div>`;
}
renderGuide();
