/* THE JENQUIRER — your settings. Copy a line, change it, keep the commas.
   Note: this file is public like the rest of the site, the same as the Tuba Tribune's dates. */

// Dates to Remember. m = month, d = day, y = year (optional, for "turns 5" or "2nd anniversary").
// kind: "person", "pet", "us" (you and Frank), "self" or "event". call: true adds a "give them a call" reminder.
const DATES = [
  {name: "Jenna",           what: "birthday",               kind: "self",   m: 5,  d: 4},
  {name: "Frank",           what: "birthday",               kind: "person", m: 8,  d: 29},
  {name: "Gail",            what: "birthday", who: "Mom",   kind: "person", m: 12, d: 18, call: true},
  {name: "Tucker",          what: "birthday", who: "Dad",   kind: "person", m: 6,  d: 8,  call: true},
  {name: "Duncan",          what: "birthday", who: "cat",   kind: "pet",    m: 6,  d: 10},
  {name: "Duck & Goose",    what: "birthday", who: "cats",  kind: "pet",    m: 2,  d: 22},
  {name: "Ringo",           what: "birthday", who: "dog",   kind: "pet",    m: 11, d: 22},
  {name: "Houdini",         what: "gotcha day", who: "bunny", kind: "pet",  m: 2,  d: 2},
  {name: "Frank & Jenna",   what: "wedding anniversary",    kind: "us",     m: 6,  d: 15, y: 2024},
  {name: "Frank & Jenna",   what: "engagement anniversary", kind: "us",     m: 10, d: 30},
  // One-time events use a full date instead:
  // {name: "Trip to Maine", what: "", kind: "event", date: "2027-07-10"},
];

// Your most anticipated games. Use a full date ("2027-03-14"), a month ("2027-05") or words ("2027", "TBA").
const MY_GAMES = [
  // {title: "Example Game", date: "2027-05-01", platform: "Steam Deck", note: "Why I'm excited"},
];

// Calendar words to hide from the week preview (not case-sensitive). You can also edit these on the page.
const CALENDAR_HIDE_DEFAULT = ["focus time", "busy", "out of office", "lunch block"];

// Which Warriors book you're on (1 = Into the Wild, 2 = Fire and Ice, ...). Clan Cat of the Day never goes past it.
// You can also change this on the page.
const WARRIORS_BOOK_DEFAULT = 1;
