/**
 * THE JENQUIRER — Calendar Bridge (Google Apps Script)
 *
 * This small script runs in YOUR Google account. It lets the Jenquirer:
 *   1. read the next 7 days from your calendar and Frank's (if he shares his with you)
 *   2. add Denver events to your calendar with one tap
 * Your calendar never gets stored on GitHub; the page asks this script directly each time.
 *
 * SETUP (about 5 minutes):
 *   1. Go to script.google.com > New project. Delete the starter code and paste this whole file.
 *   2. Change SECRET_KEY below to any long random phrase (like a password). Keep it private.
 *   3. Put Frank's Google Calendar email in FRANK_CALENDAR. He needs to share his calendar
 *      with you first (Google Calendar > Settings > his calendar > Share with specific people >
 *      your email > "See all event details").
 *   4. Project Settings (gear icon) > Time zone: (GMT-07:00) Denver.
 *   5. Deploy > New deployment > type: Web app.
 *        Execute as: Me.   Who has access: Anyone.
 *      Click Deploy, approve the permissions, and copy the Web app URL.
 *   6. On the Jenquirer, open "Connect calendars" (top of the page), paste the URL and your SECRET_KEY.
 *      Do this once on each device you use.
 */
const SECRET_KEY = 'change-me-to-a-long-random-phrase';
const FRANK_CALENDAR = '';            // e.g. 'frank@gmail.com'
const HIDE_WORDS = ['focus time'];    // events containing these words are never sent to the page
const TZ = 'America/Denver';

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.key !== SECRET_KEY) return out_({error: 'Wrong key'});
  try {
    if (p.action === 'add') return out_(addEvent_(p));
    return out_(listEvents_(Number(p.days) || 7));
  } catch (err) {
    return out_({error: String(err)});
  }
}

function listEvents_(days) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start.getTime() + days * 86400000);
  const sources = [['Jenna', CalendarApp.getDefaultCalendar()]];
  if (FRANK_CALENDAR) {
    const f = CalendarApp.getCalendarById(FRANK_CALENDAR);
    if (f) sources.push(['Frank', f]);
  }
  const events = [];
  sources.forEach(([who, cal]) => {
    cal.getEvents(start, end).forEach(ev => {
      const title = ev.getTitle() || '(busy)';
      if (HIDE_WORDS.some(w => title.toLowerCase().includes(w.toLowerCase()))) return;
      events.push({
        who, title,
        allDay: ev.isAllDayEvent(),
        start: Utilities.formatDate(ev.getStartTime(), TZ, "yyyy-MM-dd'T'HH:mm"),
        end: Utilities.formatDate(ev.getEndTime(), TZ, "yyyy-MM-dd'T'HH:mm"),
        location: ev.getLocation() || ''
      });
    });
  });
  events.sort((a, b) => a.start.localeCompare(b.start));
  return {events, updated: new Date().toISOString()};
}

function addEvent_(p) {
  const cal = CalendarApp.getDefaultCalendar();
  const title = (p.title || 'Event').slice(0, 200);
  const opts = {location: p.location || '', description: p.details || ''};
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date || '')) return {error: 'Bad date'};
  let ev;
  if (p.start) {
    const s = Utilities.parseDate(p.date + ' ' + p.start, TZ, 'yyyy-MM-dd HH:mm');
    const e = p.end ? Utilities.parseDate(p.date + ' ' + p.end, TZ, 'yyyy-MM-dd HH:mm') : new Date(s.getTime() + 2 * 3600000);
    ev = cal.createEvent(title, s, e > s ? e : new Date(s.getTime() + 2 * 3600000), opts);
  } else {
    ev = cal.createAllDayEvent(title, Utilities.parseDate(p.date, TZ, 'yyyy-MM-dd'), opts);
  }
  return {ok: true, id: ev.getId()};
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
