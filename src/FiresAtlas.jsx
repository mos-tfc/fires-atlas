import React, { useState, useEffect, useMemo, useRef, createContext, useContext } from 'react';
import {
  Search, Calendar, BookOpen, GraduationCap, MessageSquare, Settings, ChevronRight, ChevronLeft, ChevronDown,
  Bookmark, FileText, X, Send, CheckCircle2, Info, Lightbulb, Lock, Sun, Moon, RotateCcw, Star,
  ArrowRight, ArrowUp, ArrowDown, Check, Play, Copy, Trash2, Compass, SlidersHorizontal, Film, BookA, Columns2,
  Users, Crosshair, Rocket, Plane, Zap, Target, Calculator, Cpu, Shield, Truck, Flag, Share2, Mic, MicOff, Globe
} from 'lucide-react';

// Data (content) now lives in src/content/, one file per data set; see src/content/index.js.
import {
  CONTENT, FEEDBACK_FORM_URL, APP_LINK, CHANGELOG, ROADMAP, PARTS,
  TOPICS, DEVELOPMENTS, EQUIPMENT_LINKS, EQUIPMENT_SPECS, VIDEO_LINKS,
  VIDEO_META, RANGE_DATA, EXERCISES, KILL_CHAINS, APP_DATA,
  GLOSSARY, LEVELS, LESSONS, CONTEXT, REGIONS, CONFLICTS, ARMY_POINTS, OUTLINE_NAMES, LABEL_SIDES
} from './content/index.js';
import { flagSrc } from './content/flags.js';

// ==========================================
// APP LOGIC (nothing below needs to change when content is added or updated)
// ==========================================

const SECTIONS = ['Forces', 'TTPs', 'Equipment', 'Training', 'Lessons'];
// Echelons from smallest to largest. Equivalent levels share one filter step: a battery is the artillery company;
// a regiment (Japan, North Korea, Indonesia) sits between battalion and division like a brigade; corps-sized "armies"
// (China's group armies, Russia's combined arms armies, Japan's regional armies) sit with corps; Theatre covers theatre
// and joint commands (China's theatre commands, Russia's military districts, Ukraine's operational commands).
const ECHELON_LEVELS = [
  { label: 'Company / Battery', values: ['Company', 'Battery'] },
  { label: 'Battalion', values: ['Battalion'] },
  { label: 'Regiment / Brigade', values: ['Regiment', 'Brigade'] },
  { label: 'Division', values: ['Division'] },
  { label: 'Corps / Army', values: ['Corps', 'Army'] },
  { label: 'Theatre', values: ['Theatre'] }
];
const ECHELON_ORDER = ECHELON_LEVELS.flatMap((l) => l.values);
const echelonRank = (x) => { const i = ECHELON_ORDER.indexOf(x); return i < 0 ? 99 : i; };
const sortEchelons = (list) => asList(list).slice().sort((a, b) => echelonRank(a) - echelonRank(b));
// True when an entry belongs to a filter step (a level label, or a single echelon name); "All" matches every step.
const inEchelon = (e, step) => {
  const lv = ECHELON_LEVELS.find((l) => l.label === step);
  const vals = lv ? lv.values : [step];
  return asList(e.echelon).some((x) => vals.includes(x) || x === 'All');
};
// Country order in every picker and filter: United States first (the worked example), then A to Z, Others last.
const byCountry = (a, b) => (b === 'United States') - (a === 'United States') || (a === 'Others') - (b === 'Others') || String(a).localeCompare(String(b));
const CONFIDENCES = ['Confirmed', 'Reported', 'Analysis'];
const PASS_MARK = 0.8;
const DAY = 24 * 60 * 60 * 1000;
const REVIEW_STEPS = [1, 3, 7]; // days until a missed exercise comes back
const STALE_AFTER_DAYS = 35; // a copy older than this tells the learner to open the current link

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []);
// Questions marked retired stay in the data (saved progress is keyed by their slot) but are never shown or scored.
const liveExercises = (l) => asList(l && l.exercises).map((ex, i) => ({ ex, i })).filter((x) => !x.ex.retired);
const uniq = (arr) => Array.from(new Set(arr));
const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ENTRY_BY_ID = Object.create(null);
APP_DATA.forEach((e) => { ENTRY_BY_ID[e.id] = e; });
// Exercises newest first (by their latest date); undated ones last.
const EXERCISES_NEWEST = EXERCISES.slice().sort((x, y) => String(y.latest || '').localeCompare(String(x.latest || '')));
const LESSON_BY_ID = Object.create(null);
LESSONS.forEach((l) => { LESSON_BY_ID[l.id] = l; });
// Estimated time for a lesson: reading at about 180 words a minute plus about 45 seconds per question, rounded.
const wordCount = (x) => String(x || '').split(/\s+/).filter(Boolean).length;
const lessonMinutes = (l) => {
  let words = wordCount(l.intro) + wordCount(l.objective);
  for (const id of l.entryIds || []) { const e = ENTRY_BY_ID[id]; if (e) words += wordCount([e.title, ...asList(e.what), ...asList(e.how), ...asList(e.why)].join(' ')); }
  return Math.max(1, Math.round(words / 180 + liveExercises(l).length * 0.75));
};

// Filters are built from the data, so a new country, force, echelon or topic needs no code change.
const ALL_FORCES = uniq(APP_DATA.map((e) => e.force)).filter((f) => f && f !== 'Multiple')
  .sort((a, b) => byCountry((APP_DATA.find((e) => e.force === a) || {}).country, (APP_DATA.find((e) => e.force === b) || {}).country));
// The country each named force belongs to, so entries marked Multiple stay with their own country.
const FORCE_COUNTRY = Object.create(null);
APP_DATA.forEach((e) => { if (e.force && e.force !== 'Multiple' && !FORCE_COUNTRY[e.force]) FORCE_COUNTRY[e.force] = e.country; });
const ALL_ECHELONS = (() => {
  const used = uniq(APP_DATA.flatMap((e) => asList(e.echelon))).filter((x) => x !== 'All' && x !== 'N/A');
  return ECHELON_LEVELS.filter((l) => l.values.some((v) => used.includes(v))).map((l) => l.label)
    .concat(used.filter((x) => !ECHELON_ORDER.includes(x)));
})();
const ALL_TOPICS = TOPICS.slice().sort((a, b) => a.order - b.order);
// Topics that hold Library entries (country topics hold lessons only; their entries sit in the functional topics).
const ENTRY_TOPICS = ALL_TOPICS.filter((x) => APP_DATA.some((e) => e.topic === x.key));
const ALL_COUNTRIES = uniq(APP_DATA.map((e) => e.country)).filter(Boolean).sort(byCountry);
// Country topics (Part 5) keep the country in its own field; outside Learn the name reads “Country: title”.
// One icon per topic; every country topic shares the flag.
const TOPIC_ICON = { liaison: Users, 'cannon-artillery': Crosshair, 'rocket-missile-artillery': Rocket, 'loitering-munitions': Plane,
  'ammunition-effects': Zap, 'target-acquisition': Target, 'technical-fire-direction': Calculator, 'digital-fires-c2': Cpu,
  'counterfire-survivability': Shield, sustainment: Truck };
const topicIcon = (topic) => (topic && (topic.country ? Flag : TOPIC_ICON[topic.key])) || BookOpen;
// A national flag (4:3, outlined so white flags stay visible), shown beside an army's name.
function CountryFlag({ country, size }) {
  const src = flagSrc(country);
  if (!src) return null;
  const w = Math.round(size * 4 / 3);
  return <img src={src} alt="" aria-hidden="true" width={w} height={size} className="inline-block shrink-0 rounded-[2px] ring-1 ring-black/15 object-cover" style={{ width: w, height: size }} />;
}
// A country topic shows its national flag; other topics keep their icon.
function TopicIcon({ topic, size, className }) {
  const src = topic && topic.country ? flagSrc(topic.country) : null;
  if (src) return <img src={src} alt="" aria-hidden="true" width={Math.round(size * 4 / 3)} height={size}
    className={`inline-block shrink-0 rounded-[2px] ring-1 ring-black/15 object-cover ${className || ''}`} style={{ width: Math.round(size * 4 / 3), height: size }} />;
  return React.createElement(topicIcon(topic), { size, className });
}
// The army a lesson is about: the country of a country topic; Parts 1 to 4 use the US as the worked example.
const lessonArmy = (lesson) => { const tp = lesson && TOPICS.find((x) => x.key === lesson.topic); return (tp && tp.country) || 'United States'; };
const topicName = (key) => { const x = TOPICS.find((y) => y.key === key); return x ? (x.country ? x.country + ': ' + x.name : x.name) : key; };

// The spelled-out form, only when it adds something (plain-word terms such as 'Kill chain' have none).
const fullOf = (g) => (g.full && g.full.toLowerCase() !== String(g.term).toLowerCase() ? g.full : '');
// A term is linked only where it applies: general terms everywhere; an army's own terms only on that army's cards.
// With no army known, only general terms are linked, so no term is ever linked to the wrong army.
const termFits = (g, army) => { const a = asList(g.armies); return !a.length || (!!army && a.includes(army)); };
// Glossary lookup, including aliases (for example CFL and FSCL).
const TERMS = Object.create(null);
GLOSSARY.forEach((g) => {
  [g.term].concat(g.aliases || []).forEach((k) => { TERMS[k] = g; });
});
const TERM_PATTERN = new RegExp(
  '(\\b(?:' + Object.keys(TERMS).sort((a, b) => b.length - a.length).map(escapeRegExp).join('|') + ')\\b)', 'g'
);

const lessonsOf = (topic) => LESSONS.filter((l) => l.topic === topic).sort((a, b) => a.level - b.level || a.order - b.order);
const lessonOfEntry = (id) => LESSONS.find((l) => l.entryIds.includes(id));
const entryText = (e) => [e.title, e.force, e.type].concat(asList(e.what), asList(e.how), asList(e.why)).join(' ').toLowerCase();

// Versions are 'YYYY.MM', so plain string comparison orders them.
const isNewer = (v, than) => !!v && (!than || v > than);
const entryChange = (e, seen) => (isNewer(e.updatedIn, seen) ? 'Updated' : isNewer(e.addedIn, seen) ? 'New' : null);
const changesSince = (seen) => CHANGELOG.filter((r) => isNewer(r.version, seen)).flatMap((r) => r.changes || []);
const contentAgeDays = () => Math.floor((Date.now() - new Date(CONTENT.released).getTime()) / DAY);
// The release before the current one. A browser with no record of the learner starts from
// here, so the latest changes still show as New after a move to a new share link.
const previousVersion = () => {
  const older = CHANGELOG.map((r) => r.version).filter((v) => v < CONTENT.version).sort();
  return older.length ? older[older.length - 1] : CONTENT.version;
};

// ---------- storage ----------
const STORE_KEY = 'fires_atlas_state_v1';
const DEFAULT_STATE = {
  dark: true, themeSet: false, freeStudy: false, progress: {}, review: {}, bookmarks: [], notes: {},
  seenVersion: null, feedback: [], last: null, welcomed: false, track: null
};

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch (err) {
    return { ...DEFAULT_STATE };
  }
}

function useStore() {
  const [state, setState] = useState(loadState);
  const [storageOk, setStorageOk] = useState(true);
  useEffect(() => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
      setStorageOk(true);
    } catch (err) {
      setStorageOk(false);
    }
  }, [state]);
  const update = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  return [state, update, storageOk];
}

// FEEDBACK STORE. Local to this browser by default. To collect feedback from every
// learner in one place, replace these three functions with shared storage and keep
// the same record shape: { id, at, kind, where, text, version }.
const feedbackStore = {
  add: (update, record) => update((s) => ({ feedback: [record].concat(s.feedback || []) })),
  remove: (update, id) => update((s) => ({ feedback: (s.feedback || []).filter((f) => f.id !== id) })),
  list: (state) => state.feedback || []
};

// ---------- theme: follows the device (light or dark) until the reader chooses with the switch (state.themeSet) ----------
const systemDark = () => { try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (err) { return false; } };
function useSystemDark() {
  const [dark, setDark] = useState(systemDark);
  useEffect(() => {
    let mq; try { mq = window.matchMedia('(prefers-color-scheme: dark)'); } catch (err) { return undefined; }
    const on = (e) => setDark(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', on); else if (mq.addListener) mq.addListener(on);
    return () => { if (mq.removeEventListener) mq.removeEventListener('change', on); else if (mq.removeListener) mq.removeListener(on); };
  }, []);
  return dark;
}
const theme = (dark) => (dark ? {
  dark: true,
  page: 'bg-slate-900 text-slate-200', card: 'bg-slate-800 border-slate-700', soft: 'bg-slate-700/50',
  border: 'border-slate-700', muted: 'text-slate-300', faint: 'text-slate-400',
  input: 'bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-400',
  chip: 'bg-slate-800 text-slate-200 border-slate-600', chipOn: 'bg-teal-400 text-slate-900 border-teal-400',
  btn: 'bg-teal-400 hover:bg-teal-300 text-slate-900', btn2: 'bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600',
  nav: 'bg-slate-900 border-slate-700', navOn: 'text-teal-300', link: 'text-teal-300',
  what: 'border-sky-400', whatT: 'text-sky-300', how: 'border-violet-400', howT: 'text-violet-300',
  why: 'border-amber-400', whyT: 'text-amber-300',
  good: 'bg-emerald-900/40 text-emerald-200 border-emerald-700', warn: 'bg-amber-900/30 text-amber-200 border-amber-700',
  bad: 'bg-rose-900/30 text-rose-200 border-rose-700', info: 'bg-sky-900/30 text-sky-200 border-sky-700',
  term: 'text-teal-200 decoration-teal-400', mark: 'bg-amber-500/30 text-inherit', country: 'text-orange-300'
} : {
  dark: false,
  page: 'bg-slate-50 text-slate-900', card: 'bg-white border-slate-200', soft: 'bg-slate-100',
  border: 'border-slate-200', muted: 'text-slate-700', faint: 'text-slate-600',
  input: 'bg-white border-slate-300 text-slate-900 placeholder-slate-500',
  chip: 'bg-white text-slate-700 border-slate-300', chipOn: 'bg-teal-700 text-white border-teal-700',
  btn: 'bg-teal-700 hover:bg-teal-800 text-white', btn2: 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300',
  nav: 'bg-white border-slate-200', navOn: 'text-teal-700', link: 'text-teal-700',
  what: 'border-sky-600', whatT: 'text-sky-700', how: 'border-violet-600', howT: 'text-violet-700',
  why: 'border-amber-500', whyT: 'text-amber-700',
  good: 'bg-emerald-50 text-emerald-800 border-emerald-300', warn: 'bg-amber-50 text-amber-800 border-amber-300',
  bad: 'bg-rose-50 text-rose-800 border-rose-300', info: 'bg-sky-50 text-sky-800 border-sky-200',
  term: 'text-teal-700 decoration-teal-600', mark: 'bg-amber-200 text-inherit', country: 'text-orange-700'
});

const Ctx = createContext(null);
const useApp = () => useContext(Ctx);

// ---------- voice typing ----------
// Speech-to-text through the browser (Chrome, Edge, Safari). The button is not shown where the browser cannot do it.
const SpeechRec = () => { try { return window.SpeechRecognition || window.webkitSpeechRecognition || null; } catch (err) { return null; } };
function VoiceButton({ onText, disabled, className }) {
  const { t } = useApp();
  const [on, setOn] = useState(false);
  const [error, setError] = useState('');
  const rec = useRef(null);
  useEffect(() => () => { try { rec.current && rec.current.abort(); } catch (err) { /* already stopped */ } }, []);
  const Rec = SpeechRec();
  if (!Rec) return null;
  const toggle = () => {
    if (on) { try { rec.current && rec.current.stop(); } catch (err) { /* already stopped */ } return; }
    setError('');
    const r = new Rec();
    r.lang = (navigator.language || 'en-GB');
    r.interimResults = false;
    r.continuous = false;
    r.onresult = (e) => { const said = Array.from(e.results).map((x) => x[0].transcript).join(' ').trim(); if (said) onText(said); };
    r.onerror = (e) => setError(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'The microphone is blocked. Allow it in your browser settings to use voice typing.' : e.error === 'no-speech' ? 'Nothing was heard. Tap the microphone and try again.' : 'Voice typing did not work this time. You can type instead.');
    r.onend = () => setOn(false);
    rec.current = r;
    try { r.start(); setOn(true); } catch (err) { setOn(false); setError('Voice typing did not start. You can type instead.'); }
  };
  return (
    <span className={`inline-flex flex-col items-start ${className || ''}`}>
      <button type="button" onClick={toggle} disabled={disabled} aria-pressed={on} aria-label={on ? 'Stop voice typing' : 'Speak instead of typing'}
        title={on ? 'Stop' : 'Speak instead of typing'}
        className={`w-12 min-h-[48px] rounded-lg border flex items-center justify-center disabled:opacity-40 ${on ? t.warn : t.btn2}`}>
        {on ? <MicOff size={18} /> : <Mic size={18} />}
      </button>
      {on && <span className={`mt-1 text-xs font-semibold ${t.muted}`} role="status">Listening…</span>}
      {error && <span className={`mt-1 text-xs ${t.muted}`} role="status">{error}</span>}
    </span>
  );
}
const VOICE_NOTE = 'Voice typing uses your browser’s speech service; in Chrome the recording goes to Google. Say only what you would type.';
const addSpoken = (prev, said) => (prev && !/\s$/.test(prev) ? prev + ' ' : prev || '') + said;

// ---------- small building blocks ----------
function Btn({ children, onClick, kind, disabled, className, title }) {
  const { t } = useApp();
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={title}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg text-base font-semibold transition-colors disabled:opacity-40 ${kind === 'ghost' ? t.btn2 : t.btn} ${className || ''}`}>
      {children}
    </button>
  );
}

function Chip({ on, onClick, children }) {
  const { t } = useApp();
  return (
    <button type="button" onClick={onClick}
      className={`shrink-0 min-h-[36px] px-3 rounded-full border text-sm font-medium transition-colors ${on ? t.chipOn : t.chip}`}>
      {children}
    </button>
  );
}

function Tag({ children, tone }) {
  const { t } = useApp();
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-xs font-medium ${tone ? t[tone] : t.chip}`}>{children}</span>;
}

function ConfBadge({ value }) {
  if (value === 'Confirmed') return <Tag tone="good"><CheckCircle2 size={12} /> Confirmed</Tag>;
  if (value === 'Reported') return <Tag tone="warn"><Info size={12} /> Reported</Tag>;
  return <Tag tone="bad"><Lightbulb size={12} /> {value || 'Analysis'}</Tag>;
}

function Card({ children, className }) {
  const { t } = useApp();
  return <div className={`rounded-xl border p-4 sm:p-5 ${t.card} ${className || ''}`}>{children}</div>;
}

function Empty({ children }) {
  const { t } = useApp();
  return <div className={`text-center py-10 px-4 rounded-xl border border-dashed ${t.border} ${t.muted}`}>{children}</div>;
}

// Inside one card, only the first appearance of each glossary term is a link; repeats read as plain text.
// TermScope gives every card its own record of which term instance came first in this render.
// It also turns the card's equipment names into links that open the equipment card.
const TermScopeCtx = createContext(null);
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
// Names a system may appear under in text: the full name, each part of "A / B", the name without brackets,
// model codes (letters with digits: M142, 2S19, K9, TPQ-53), all-capitals names of 4+ letters (HIMARS) and
// capitalised proper names (Msta-S, Krasnopol, Lancet), but not common words such as Target or System.
const KIT_STOP = new Set(['Target', 'System', 'Systems', 'Vehicle', 'Fire', 'Fires', 'Support', 'Battery', 'Army', 'Joint', 'Radar',
  'Mortar', 'Mortars', 'Rocket', 'Rockets', 'Launcher', 'Howitzer', 'Drone', 'Drones', 'Gun', 'Guns', 'Missile', 'Missiles', 'Light',
  'Heavy', 'Wheeled', 'Tracked', 'Guided', 'Extended', 'Field', 'Artillery', 'Command', 'Team', 'Report', 'Hand-off', 'Projectile',
  'Counter', 'Mobile', 'Precision', 'Strike', 'Ammunition', 'Supply', 'Recovery', 'Truck', 'Aiming', 'Circle', 'Set', 'Kit', 'Lightweight',
  'Type', 'Model', 'Series', 'Block', 'Increment', 'Version']);
function kitAliases(n) {
  const out = new Set([n]);
  n.split(' / ').forEach((p) => out.add(p.trim()));
  out.add(n.replace(/\s*\([^)]*\)/g, '').trim());
  // A bare calibre (81mm, 240mm) is not a name.
  const code = (w) => /[A-Za-z]/.test(w) && /\d/.test(w) && w.length >= 2 && !/^\d+mm$/i.test(w);
  n.replace(/[()]/g, ' ').split(/\s+/).forEach((w) => {
    if (!w || w === '/') return;
    if (code(w)) out.add(w);
    if (w.includes('/')) w.split('/').forEach((q) => { if (code(q)) out.add(q); });
    else if (/^[A-Z]{4,}$/.test(w)) out.add(w);
    else if (/^[A-Z][a-z]{4,}(-[A-Za-z]+)?$|^[A-Z][a-z]+-[A-Z]{1,3}$/.test(w) && !KIT_STOP.has(w)) out.add(w);
  });
  return [...out].filter((x) => x.length >= 2);
}
// army: the army the card is about. Glossary terms tagged to other armies are not linked inside it (P37).
function TermScope({ children, kit, army }) {
  const owners = new Map(); // term or "kit:<name>" -> key of the TermText part that shows it as a link
  const byAlias = Object.create(null);
  // A system may also list short forms the text uses (a: ['THS', 'Krab']).
  asList(kit).forEach((k) => kitAliases(k.n).concat(asList(k.a)).forEach((a) => { if (!byAlias[a]) byAlias[a] = k; }));
  const names = Object.keys(byAlias).sort((x, y) => y.length - x.length);
  // A name may be followed by a plural s (CAESARs) or a hyphenated suffix (Krasnopol-M2, Vulcano-derived).
  const kitRe = names.length ? new RegExp('((?<![\\w/-])(?:' + names.map(escRe).join('|') + '))(?=(?:s|\u2019s|\'s)?(?![\\w/]))') : null;
  return <TermScopeCtx.Provider value={{ owners, byAlias, kitRe, army }}>{children}</TermScopeCtx.Provider>;
}

// A card title: equipment names in it open the equipment card. The title comes first in the card,
// so it takes the link and later mentions in the text read as plain words.
function KitTitle({ text, query }) {
  const { t, go } = useApp();
  const scope = useContext(TermScopeCtx);
  const myId = useRef(Math.random().toString(36).slice(2));
  if (!scope || !scope.kitRe) return <Highlight text={text} query={query} />;
  const chunks = String(text).split(scope.kitRe);
  return <>{chunks.map((chunk, ci) => {
    const kit = ci % 2 === 1 && scope.byAlias[chunk];
    if (kit) {
      const name = 'kit:' + kit.n, key = myId.current + ':t' + ci;
      if (!scope.owners.has(name)) scope.owners.set(name, key);
      if (scope.owners.get(name) === key) {
        const open = (e) => { e.stopPropagation(); e.preventDefault(); go('kit', { n: kit.n, q: kit.q, army: scope.army }); };
        return <span key={ci} role="link" tabIndex={0} title="Photo and key figures" onClick={open}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') open(e); }}
          className={`underline underline-offset-4 cursor-pointer ${t.link}`}>{chunk}</span>;
      }
    }
    return <Highlight key={ci} text={chunk} query={query} />;
  })}</>;
}

// Text with glossary terms. Tapping a term opens its definition directly under the line.
function TermText({ text, query }) {
  const { t, go } = useApp();
  const [open, setOpen] = useState(null);
  const scope = useContext(TermScopeCtx);
  const myId = useRef(Math.random().toString(36).slice(2));
  if (!text) return null;
  const g = open ? TERMS[open] : null;
  const claim = (name, key) => {
    if (!scope) return true;
    if (!scope.owners.has(name)) scope.owners.set(name, key);
    return scope.owners.get(name) === key;
  };
  // Equipment names first (they open the equipment card), then glossary terms in the rest.
  const chunks = scope && scope.kitRe ? String(text).split(scope.kitRe) : [String(text)];
  const out = [];
  chunks.forEach((chunk, ci) => {
    const kit = scope && scope.byAlias && scope.byAlias[chunk];
    if (kit && ci % 2 === 1) {
      if (claim('kit:' + kit.n, myId.current + ':k' + ci)) {
        out.push(<button key={'k' + ci} type="button" onClick={(e) => { e.stopPropagation(); go('kit', { n: kit.n, q: kit.q, army: scope && scope.army }); }}
          className={`font-semibold underline underline-offset-4 ${t.link}`} title="Photo and key figures">{chunk}</button>);
      } else out.push(<Highlight key={'k' + ci} text={chunk} query={query} />);
      // P48: a short type in brackets after the first mention in the text (titles stay clean), unless the text already says it.
      {
        const sp = specsFor(kit.n); const ty = sp && sp.s;
        const next = String(chunks[ci + 1] || ''), prev = String(chunks[ci - 1] || '');
        const near = (prev.slice(-40) + ' ' + next.slice(0, 40)).toLowerCase();
        const said = near.includes(String(ty).toLowerCase()) || (/^\d+mm/.test(ty || '') && near.includes(ty.split(' ')[0]) && near.includes(ty.split(' ').slice(-1)[0]));
        if (ty && !/^[\s’'s]*\(/.test(next) && !said && claim('ty:' + kit.n, myId.current + ':ty' + ci)) out.push(<span key={'ty' + ci} className={t.muted}> ({ty})</span>);
      }
      return;
    }
    String(chunk).split(TERM_PATTERN).forEach((part, i) => {
      const key = ci + '-' + i;
      if (TERMS[part] && termFits(TERMS[part], scope && scope.army) && claim(part, myId.current + ':' + key)) {
        out.push(<button key={key} type="button" onClick={(e) => { e.stopPropagation(); setOpen(open === part ? null : part); }}
          className={`font-semibold underline decoration-dotted underline-offset-4 ${t.term}`}>{part}</button>);
      } else out.push(<Highlight key={key} text={part} query={query} />);
    });
  });
  return (
    <span>
      {out}
      {g && (
        <span className={`block mt-2 mb-1 p-3 rounded-lg border text-sm ${t.info}`}>
          <span className="font-bold">{g.term}</span>{fullOf(g) ? ' · ' + fullOf(g) : ''}
          <span className="block mt-1 opacity-90">{g.plain || 'Definition not yet added.'}</span>
          {g.context && <span className="block mt-1 text-xs opacity-75">{g.context}</span>}
        </span>
      )}
    </span>
  );
}

function Highlight({ text, query }) {
  const { t } = useApp();
  if (!query || query.length < 2) return <>{text}</>;
  const parts = String(text).split(new RegExp('(' + escapeRegExp(query) + ')', 'ig'));
  return <>{parts.map((p, i) => (p.toLowerCase() === query.toLowerCase() ? <mark key={i} className={`rounded px-0.5 ${t.mark}`}>{p}</mark> : <React.Fragment key={i}>{p}</React.Fragment>))}</>;
}

// One What / How / Why block. The same colours are used in the library, lessons and review.
// Phones (under 640px wide) get shorter pages: How and Why fold until tapped.
const isNarrow = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(max-width: 639px)').matches;

function Block({ kind, lines, query, fold }) {
  const { t } = useApp();
  const label = { what: 'What', how: 'How', why: 'Why' }[kind];
  const list = asList(lines);
  const [shut, setShut] = useState(!!fold && !(query && list.some((l) => String(l).toLowerCase().includes(query))));
  if (!list.length) return null;
  if (shut) {
    return (
      <button type="button" onClick={() => setShut(false)} className={`w-full text-left pl-4 border-l-4 py-1 ${t[kind]}`}>
        <span className={`text-xs font-bold uppercase tracking-widest ${t[kind + 'T']}`}>{label}</span>
        <span className={`ml-2 text-sm ${t.muted}`}>{list.length} point{list.length === 1 ? '' : 's'} · tap to read</span>
      </button>
    );
  }
  return (
    <div className={`pl-4 border-l-4 ${t[kind]}`}>
      <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t[kind + 'T']}`}>{label}</div>
      <ul className="space-y-2">
        {asList(lines).map((line, i) => (
          <li key={i} className="text-base leading-relaxed max-w-[70ch]"><TermText text={line} query={query} /></li>
        ))}
      </ul>
    </div>
  );
}

// ==========================================
// LIBRARY: entry card, filters, compare, glossary
// ==========================================
function EntryCard({ entry, startOpen, query, onClose }) {
  const { t, state, update, go } = useApp();
  const [open, setOpen] = useState(!!startOpen);
  const [showSources, setShowSources] = useState(false);
  const [editing, setEditing] = useState(false);
  const note = state.notes[entry.id] || '';
  const [draft, setDraft] = useState(note);
  const saved = state.bookmarks.includes(entry.id);
  const change = entryChange(entry, state.seenVersion);
  const lesson = lessonOfEntry(entry.id);
  const narrow = isNarrow();

  const toggleSave = () => update((s) => ({
    bookmarks: saved ? s.bookmarks.filter((b) => b !== entry.id) : s.bookmarks.concat(entry.id)
  }));
  const saveNote = () => { update((s) => ({ notes: { ...s.notes, [entry.id]: draft.trim() } })); setEditing(false); };

  return (
    <TermScope kit={EQUIPMENT_LINKS[entry.id]} army={entry.country}>
    <Card className={onClose ? 'relative' : ''}>
      {onClose && <CardCloseX onClose={onClose} />}
      <button type="button" onClick={() => setOpen(!open)} className={`w-full text-left ${onClose ? 'pr-12' : ''}`}>
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          {change && <Tag tone="info"><Star size={12} /> {change}</Tag>}
          {narrow && !open ? (
            <span className={`text-xs font-medium ${t.muted}`}>
              <span className="inline-block w-2 h-2 rounded-full mr-1 align-middle" style={{ background: countryColour(entry.country) }} />
              {entry.country} · {SECTION_LABELS[entry.module] || entry.module}
            </span>
          ) : (
            <>
              <Tag>{entry.force}</Tag>
              {sortEchelons(entry.echelon).filter((x) => x !== 'N/A').map((x) => <Tag key={x}>{x}</Tag>)}
              <Tag>{entry.module}</Tag>
            </>
          )}
          <ConfBadge value={entry.confidence} />
        </div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg sm:text-xl font-bold leading-snug"><KitTitle text={entry.title} query={query} /></h3>
          {!onClose && <ChevronDown size={20} className={`shrink-0 mt-1 transition-transform ${open ? 'rotate-180' : ''} ${t.muted}`} />}
        </div>
        {!open && <p className={`mt-1.5 text-base leading-relaxed max-w-[70ch] line-clamp-2 sm:line-clamp-none ${t.muted}`}>{asList(entry.what)[0]}</p>}
        {!open && note && <p className={`mt-2 p-2 rounded-lg text-sm ${t.soft}`}><span className="font-bold">Your Note: </span>{note}</p>}
      </button>

      {open && (
        <div className="mt-4 space-y-4">
          {change && entry.changeNote && (
            <div className={`p-3 rounded-lg border text-sm ${t.info}`}>
              <span className="font-bold">What changed in {entry.updatedIn || entry.addedIn}:</span> {entry.changeNote}
            </div>
          )}
          <Block kind="what" lines={entry.what} query={query} />
          <Block kind="how" lines={entry.how} query={query} fold={narrow} />
          <Block kind="why" lines={entry.why} query={query} fold={narrow} />
          <KitLinks kit={EQUIPMENT_LINKS[entry.id]} />

          {note && !editing && (
            <div className={`p-3 rounded-lg text-sm ${t.soft}`}>
              <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${t.muted}`}>Your Note</div>
              {note}
            </div>
          )}
          {editing && (
            <div>
              <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={3}
                placeholder="Your own takeaway, comparison or question."
                className={`w-full rounded-lg border p-3 text-base ${t.input}`} />
              <div className="flex gap-2 mt-2">
                <Btn onClick={saveNote}>Save note</Btn>
                <Btn kind="ghost" onClick={() => { setDraft(note); setEditing(false); }}>Cancel</Btn>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Btn kind="ghost" onClick={toggleSave}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save'}</Btn>
            <Btn kind="ghost" onClick={() => setEditing(!editing)}><FileText size={16} /> {note ? 'Edit note' : 'Add note'}</Btn>
            <Btn kind="ghost" onClick={() => go('feedback', { where: entry.id })}><MessageSquare size={16} /> Report an issue</Btn>
          </div>

          <div className={`pt-3 border-t text-sm space-y-2 ${t.border} ${t.muted}`}>
            {lesson && (
              <div>Taught in: <button type="button" className={`font-semibold ${t.link}`} onClick={() => go('lesson', lesson.id)}>{lesson.title}</button></div>
            )}
            <div>
              <button type="button" className="font-semibold inline-flex items-center gap-1" onClick={() => setShowSources(!showSources)}>
                Sources ({asList(entry.sources).length}) · as of {entry.asOf} <ChevronDown size={14} className={showSources ? 'rotate-180' : ''} />
              </button>
              {showSources && (
                <ul className="mt-1.5 space-y-1">
                  {asList(entry.sources).map((s, i) => (
                    <li key={i}>
                      {s.url ? <a href={s.url} target="_blank" rel="noreferrer" className={`italic underline ${t.link}`}>{s.title}</a> : <span className="italic">{s.title}</span>}
                      {' '}({s.publisher}, {s.year})
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <RelatedLinks ids={entry.relatedIds} label="Related" own={entry.country} />
          </div>
        </div>
      )}
      {onClose && <CardCloseFoot onClose={onClose} />}
    </Card>
    </TermScope>
  );
}

// Related entries grouped by army, each group under its flag and name, so readers can tell which army a link is about.
// The card's own army comes first; the rest follow the usual country order.
// The one way the app shows sources (P46): 'Sources (N) · as of …' folded, each title in italics with publisher and year.
function SourcesFold({ sources, asOf, about }) {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  const list = asList(sources);
  if (!list.length) return null;
  return (
    <div>
      <button type="button" aria-expanded={open} className="font-semibold inline-flex items-center gap-1" onClick={() => setOpen(!open)}>
        Sources ({list.length}){asOf ? ' · as of ' + asOf : ''} <ChevronDown size={14} className={open ? 'rotate-180' : ''} />
      </button>
      {open && (
        <ul className="mt-1.5 space-y-1">
          {list.map((src, i) => {
            const ab = about && about[src.publisher];
            return (
              <li key={i}>
                {src.url ? <a href={src.url} target="_blank" rel="noreferrer" className={`italic underline ${t.link}`}>{src.title}</a> : <span className="italic">{src.title}</span>}
                {' '}({[src.publisher, src.year && src.year !== 'undated' ? src.year : ''].filter(Boolean).join(', ')})
                {ab && <span className="block text-xs">{ab.kind}. <a href={ab.url} target="_blank" rel="noreferrer" className={`underline ${t.link}`}>About them</a></span>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function RelatedLinks({ ids, label, own, general }) {
  const { t, go } = useApp();
  const [open, setOpen] = useState(false);
  const found = asList(ids).map((rid) => ENTRY_BY_ID[rid]).filter(Boolean);
  if (!found.length) return null;
  const groups = {};
  const GEN = 'General lessons';
  const keyOf = (e) => (general && e.country === 'United States' && e.force === 'Multiple' ? GEN : e.country || 'Others');
  found.forEach((e) => { (groups[keyOf(e)] = groups[keyOf(e)] || []).push(e); });
  const order = Object.keys(groups).sort((a, b) => (a === GEN) - (b === GEN) || (b === own) - (a === own) || byCountry(a, b));
  return (
    <div>
      <button type="button" aria-expanded={open} className="font-semibold inline-flex items-center gap-1" onClick={() => setOpen(!open)}>
        {label} ({found.length}) <ChevronDown size={14} className={open ? 'rotate-180' : ''} />
      </button>
      {open && <div className="mt-1.5 space-y-2">
        {order.map((c) => (
          <div key={c}>
            <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest ${t.country}`}>{c !== 'General lessons' && <CountryFlag country={c} size={11} />}{c}</div>
            <div className="mt-0.5 flex flex-col items-start gap-1">
              {groups[c].map((e) => (
                <button key={e.id} type="button" className={`text-left underline underline-offset-2 ${t.link}`} onClick={() => go('entry', e.id)}>{e.title}</button>
              ))}
            </div>
          </div>
        ))}
      </div>}
    </div>
  );
}

// Compact entry card for the two-per-row Library grid; it opens the full entry on its own page.
function EntryTile({ entry, query }) {
  const { t, state, go } = useApp();
  const change = entryChange(entry, state.seenVersion);
  const saved = state.bookmarks.includes(entry.id);
  const note = state.notes[entry.id];
  const conf = entry.confidence;
  return (
    <button type="button" onClick={() => go('entry', entry.id)} className={`flex flex-col text-left rounded-xl border p-3 sm:p-4 min-w-0 ${t.card}`}>
      <div className={`flex items-center gap-1 text-xs font-medium mb-1 min-w-0 ${t.muted}`}>
        <span className="shrink-0 inline-block w-2 h-2 rounded-full" style={{ background: countryColour(entry.country) }} />
        <span className="truncate">{entry.country} · {SECTION_LABELS[entry.module] || entry.module}</span>
      </div>
      <div className="font-bold text-sm sm:text-base leading-snug"><Highlight text={entry.title} query={query} /></div>
      <div className={`mt-1 text-xs sm:text-sm line-clamp-3 ${t.muted}`}>{asList(entry.what)[0]}</div>
      <div className="mt-auto pt-2 flex flex-wrap items-center gap-1">
        {change && <Tag tone="info"><Star size={11} /> {change}</Tag>}
        {conf !== 'Confirmed' && <Tag tone={conf === 'Reported' ? 'warn' : 'bad'}>{conf}</Tag>}
        {saved && <Bookmark size={13} fill="currentColor" className={t.link} />}
        {note && <FileText size={13} className={t.link} />}
      </div>
    </button>
  );
}

function Pick({ label, value, options, onChange, wide }) {
  const { t } = useApp();
  return (
    <select value={value || ''} onChange={(e) => onChange(e.target.value || null)} aria-label={label}
      className={`min-h-[40px] rounded-full border px-3 text-sm font-medium ${wide ? 'w-full min-w-0' : ''} ${value ? t.chipOn : t.chip}`}>
      <option value="">{label}: all</option>
      {options.map((o) => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
    </select>
  );
}

// Explore (was Library; owner, 3 Dec 2026): the tools come first, and the full entry list is one card among them.
// Order (owner, 3 Dec 2026): easiest first for beginners, watch, see, understand, compare, look up.
const EXPLORE_TOOLS = [
  { tab: 'Videos', name: 'Videos', Icon: Film, text: 'Short clips of the equipment in action.' },
  { tab: 'Ranges', name: 'Ranges', Icon: Target, text: 'Guns, mortars and missiles compared as rings.' },
  { tab: 'Kill Chain', name: 'Kill Chain', Icon: Zap, text: 'From finding a target to striking it, step by step.' },
  { tab: 'Compare', name: 'Compare', Icon: Columns2, text: 'Two armies side by side, topic by topic.' },
  { tab: 'Map', name: 'Military Map', chip: 'Map', Icon: Share2, text: 'How the armies link, train together and compare.' },
  { tab: 'Glossary', name: 'Glossary', Icon: BookA, text: 'Terms from A to Z, matched to each army.' },
  { tab: 'Coverage', name: 'Coverage', Icon: Calculator, text: 'How many entries each army has in each topic.' },
  { tab: 'Entries', name: 'All Entries', chip: 'Entries', Icon: BookOpen, text: '' }
];

function ExploreHome() {
  const { t, lib, setLib } = useApp();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Explore</h1>
        <p className={`mt-1 ${t.muted}`}>Visual tools across every army, and the full library of entries.</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {EXPLORE_TOOLS.map((x) => (
          <button key={x.tab} type="button" onClick={() => setLib({ ...lib, tab: x.tab })}
            className={`flex flex-col text-left rounded-xl border p-3 sm:p-4 min-w-0 ${t.card}`}>
            <div className="flex items-start gap-1.5 sm:gap-2">
              {React.createElement(x.Icon, { size: 18, className: `shrink-0 mt-0.5 sm:mt-1 ${t.link}` })}
              <div className="font-bold text-sm sm:text-lg leading-snug">{x.name}</div>
            </div>
            <div className={`mt-1 text-xs sm:text-sm ${t.muted}`}>{x.tab === 'Entries' ? 'Search all ' + APP_DATA.length + ' entries by word, topic or army.' : x.text}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// With no search or filter, the entry list shows its topics (folded) rather than every entry at once.
function EntryTopicGroups() {
  const { t, lib, setLib } = useApp();
  const row = (key, label, icon, n, filters) => (
    <button key={key} type="button" onClick={() => setLib({ ...lib, filters: { ...lib.filters, ...filters } })}
      className={`w-full flex items-center gap-2 text-left min-h-[48px] px-3 rounded-lg border ${t.card}`}>
      {icon}
      <span className="flex-1 font-semibold leading-snug min-w-0 truncate">{label}</span>
      <span className={`text-sm ${t.muted}`}>{n}</span>
      <ChevronRight size={16} className={t.faint} />
    </button>
  );
  const topics = ALL_TOPICS.filter((tp) => !tp.country).map((tp) => [tp, APP_DATA.filter((e) => e.topic === tp.key).length]).filter(([, n]) => n);
  const armies = ALL_COUNTRIES.map((c) => [c, APP_DATA.filter((e) => e.country === c).length]).filter(([, n]) => n);
  return (
    <div className="space-y-4">
      <div>
        <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${t.muted}`}>By Topic</div>
        <div className="grid sm:grid-cols-2 gap-2">{topics.map(([tp, n]) => row(tp.key, tp.name, <TopicIcon topic={tp} size={16} />, n, { topic: tp.key }))}</div>
      </div>
      <div>
        <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${t.muted}`}>By Army</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{armies.map(([c, n]) => row(c, c, <CountryFlag country={c} size={14} />, n, { country: c }))}</div>
      </div>
    </div>
  );
}

function Library() {
  const { t, lib, setLib, state } = useApp();
  const f = lib.filters;
  const q = lib.query.trim().toLowerCase();
  const setF = (k, v) => setLib({ ...lib, filters: { ...f, [k]: v } });
  const list = useMemo(() => APP_DATA.filter((e) =>
    (!f.topic || e.topic === f.topic) &&
    (!f.country || e.country === f.country) &&
    (!f.section || e.module === f.section) &&
    (!f.force || forceMatches(e, f.force)) &&
    (!f.echelon || inEchelon(e, f.echelon)) &&
    (!f.conf || e.confidence === f.conf) &&
    (!f.changed || entryChange(e, state.seenVersion)) &&
    (!q || entryText(e).includes(q))
  ), [f, q, state.seenVersion]);
  const anyFilter = Object.values(f).some(Boolean) || q;

  const [showFilters, setShowFilters] = useState(false);
  const nFilters = Object.values(f).filter(Boolean).length;
  if (lib.tab === 'Home') return <ExploreHome />;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Chip onClick={() => setLib({ ...lib, tab: 'Home' })}><span className="inline-flex items-center gap-1"><ChevronLeft size={14} />Explore</span></Chip>
        {EXPLORE_TOOLS.map((x) => (
          <Chip key={x.tab} on={lib.tab === x.tab} onClick={() => setLib({ ...lib, tab: x.tab })}>{x.chip || x.name}</Chip>
        ))}
      </div>

      {lib.tab === 'Entries' && (
        <>
          <div className="relative">
            <Search size={18} className={`absolute left-3 top-1/2 -translate-y-1/2 ${t.faint}`} />
            <input type="search" value={lib.query} onChange={(e) => setLib({ ...lib, query: e.target.value })}
              placeholder="Search titles and text"
              className={`w-full min-h-[44px] rounded-lg border pl-10 pr-3 text-base ${t.input}`} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip on={showFilters || nFilters > 0} onClick={() => setShowFilters(!showFilters)}><span className="inline-flex items-center gap-1"><SlidersHorizontal size={14} />Filters{nFilters ? ' (' + nFilters + ')' : ''}</span></Chip>
            <Chip on={!!f.changed} onClick={() => setF('changed', f.changed ? null : true)}>New or updated</Chip>
          </div>
          {showFilters && <div className="flex flex-wrap gap-2">
            {ENTRY_TOPICS.length > 1 && <Pick label="Topic" value={f.topic} onChange={(v) => setF('topic', v)} options={ENTRY_TOPICS.map((x) => ({ value: x.key, label: x.name }))} />}
            {ALL_COUNTRIES.length > 1 && <Pick label="Country" value={f.country} onChange={(v) => setF('country', v)} options={ALL_COUNTRIES} />}
            <Pick label="Section" value={f.section} onChange={(v) => setF('section', v)} options={SECTIONS} />
            <Pick label="Force" value={f.force} onChange={(v) => setF('force', v)} options={FORCE_PICK} />
            <Pick label="Echelon" value={f.echelon} onChange={(v) => setF('echelon', v)} options={ALL_ECHELONS} />
            <Pick label="Confidence" value={f.conf} onChange={(v) => setF('conf', v)} options={CONFIDENCES} />
          </div>}
          <div className={`flex items-center justify-between text-sm ${t.muted}`}>
            <span>{anyFilter ? list.length + ' of ' + APP_DATA.length + ' entries' : APP_DATA.length + ' entries. Search, filter or open a topic.'}</span>
            {anyFilter && <button type="button" className={`font-semibold ${t.link}`} onClick={() => setLib({ ...lib, query: '', filters: {} })}>Clear filters</button>}
          </div>
          {!anyFilter ? <EntryTopicGroups /> : list.length === 0 ? <Empty>No entry matches. Clear a filter or try another word.</Empty>
            : ALL_TOPICS.map((tp) => {
              const inTopic = list.filter((e) => e.topic === tp.key);
              if (!inTopic.length) return null;
              return (
                <div key={tp.key}>
                  <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2 ${t.muted}`}>
                    <TopicIcon topic={tp} size={14} /> {tp.name} · {inTopic.length}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {inTopic.map((e) => <EntryTile key={e.id} entry={e} query={q} />)}
                  </div>
                </div>
              );
            })}
        </>
      )}
      {lib.tab === 'Compare' && <Compare />}
      {lib.tab === 'Map' && <MilitaryMap />}
      {lib.tab === 'Ranges' && <RangeRings />}
      {(lib.tab === 'Kill Chain' || lib.tab === 'Sensor to Shooter') && <KillChain />}
      {lib.tab === 'Glossary' && <GlossaryList />}
      {lib.tab === 'Videos' && <VideoLibrary />}
      {lib.tab === 'Coverage' && <Coverage />}
    </div>
  );
}

// Compare sides: one per country, its main army (owner rule, 1 Dec 2026). The United States is the exception and keeps
// US Army and USMC. Other spellings of the same army are counted together; other services are left out of Compare.
// Entries marked Multiple cover several forces of one country, so they appear on that country's sides.
const MAIN_ARMY = {
  'United States': [['US Army'], ['USMC']],
  'Australia': [['Australian Army']],
  'China': [['PLA Ground Force']],
  'India': [['Indian Army']],
  'Indonesia': [['Indonesian Army (TNI-AD)', 'Indonesian Army (TNI AD)']],
  'Japan': [['Japan Ground Self-Defense Force']],
  'Malaysia': [['Malaysian Army']],
  'North Korea': [['Korean People’s Army', 'Korean People’s Army Ground Force']],
  'Russia': [['Russian Ground Forces']],
  'Singapore': [['Singapore Army']],
  'South Korea': [['ROK Army', 'Republic of Korea Army']],
  'Thailand': [['Royal Thai Army']],
  'Ukraine': [['Armed Forces of Ukraine']]
};
const FORCE_ALIASES = {};
// Library Force filter: one option per country, its main army; the US keeps US Army and USMC (owner, 3 Dec 2026).
const FORCE_PICK_COUNTRY = Object.create(null);
const FORCE_PICK = Object.keys(MAIN_ARMY).sort(byCountry).flatMap((c) => MAIN_ARMY[c].map((names) => { FORCE_PICK_COUNTRY[names[0]] = c; return names[0]; }));
const forceMatches = (e, pick) => {
  const c = FORCE_PICK_COUNTRY[pick];
  if (!c) return e.force === pick;
  if (MAIN_ARMY[c].length > 1) return MAIN_ARMY[c].some((names) => names[0] === pick && names.includes(e.force)) || (e.force === 'Multiple' && e.country === c);
  return e.country === c;
};
const COMPARE_SIDES = uniq(APP_DATA.map((e) => e.country)).filter(Boolean)
  .sort(byCountry)
  .flatMap((c) => (MAIN_ARMY[c] || [['Multiple']]).map((names) => { const key = c + ' · ' + names[0]; FORCE_ALIASES[key] = names; return key; }));

const SECTION_LABELS = { Forces: 'Organisation', TTPs: 'Procedures', Equipment: 'Equipment', Training: 'Training', Lessons: 'Lessons' };

// Settings of the Compare, Ranges, Map and Kill Chain views, kept while the app is open so that
// opening an entry and pressing Back returns to the same armies, step and choices.
const VIEW_MEMORY = Object.create(null);
function useRemembered(key, init) {
  const [v, setV] = useState(() => (key in VIEW_MEMORY ? VIEW_MEMORY[key] : init));
  const set = (nv) => { VIEW_MEMORY[key] = nv; setV(nv); };
  return [v, set];
}

function Compare() {
  const { t, go } = useApp();
  const firstOther = COMPARE_SIDES.find((x) => !x.startsWith(COMPARE_SIDES[0].split(' · ')[0] + ' · ')) || COMPARE_SIDES[1] || COMPARE_SIDES[0];
  const [a, setA] = useRemembered('compare.a', COMPARE_SIDES[0]);
  const [b, setB] = useRemembered('compare.b', firstOther);
  const [section, setSection] = useRemembered('compare.section', 'Forces');
  const [ech, setEch] = useRemembered('compare.ech', null);
  const [topic, setTopic] = useRemembered('compare.topic', null);
  const [view, setView] = useRemembered('compare.view', 'side');
  const [full, setFull] = useRemembered('compare.full', 'a');
  const find = (side) => {
    const [country, force] = side.split(' · ');
    return APP_DATA.filter((e) => e.module === section &&
      e.country === country &&
      (!topic || e.topic === topic) &&
      ((FORCE_ALIASES[side] || [force]).includes(e.force) || e.force === 'Multiple') &&
      (!ech || inEchelon(e, ech)));
  };
  const left = find(a), right = find(b);
  const rows = ALL_TOPICS.map((tp) => ({ tp, l: left.filter((e) => e.topic === tp.key), r: right.filter((e) => e.topic === tp.key) }))
    .filter((x) => x.l.length || x.r.length);
  const head = (side, n) => (
    <div className={`p-2 rounded-lg border text-sm font-bold leading-snug ${t.card}`} style={{ borderLeft: '4px solid ' + countryColour(side.split(' · ')[0]) }}>
      {side.split(' · ')[0]}
      <div className={`text-xs font-medium ${t.muted}`}>{side.split(' · ')[1] === 'Multiple' ? 'All forces' : side.split(' · ')[1]} · {n}</div>
    </div>
  );
  const cell = (list) => (
    <div className="space-y-1.5 min-w-0">
      {list.length === 0 ? <div className={`p-2 text-sm ${t.faint}`}>—</div> : list.map((e) => (
        <button key={e.id} type="button" onClick={() => go('entry', e.id)}
          className={`w-full text-left p-2 rounded-lg border text-sm leading-snug ${t.card}`}>
          <span className="font-semibold">{e.title}</span>
          {e.confidence !== 'Confirmed' && <span className={`block text-xs ${t.muted}`}>{e.confidence}</span>}
        </button>
      ))}
    </div>
  );
  return (
    <div className="space-y-3">
      <p className={`text-sm ${t.muted}`}>Pick two armies, then what to compare. Tap any entry to read it.</p>
      <div className="grid grid-cols-2 gap-2">
        <Pick wide label="Left" value={a} onChange={(v) => setA(v || COMPARE_SIDES[0])} options={COMPARE_SIDES} />
        <Pick wide label="Right" value={b} onChange={(v) => setB(v || firstOther)} options={COMPARE_SIDES} />
      </div>
      {ENTRY_TOPICS.length > 1 && <Pick wide label="Topic" value={topic} onChange={setTopic} options={ENTRY_TOPICS.map((x) => ({ value: x.key, label: x.name }))} />}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {SECTIONS.map((x) => <Chip key={x} on={section === x} onClick={() => setSection(x)}>{SECTION_LABELS[x] || x}</Chip>)}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Chip on={!ech} onClick={() => setEch(null)}>All echelons</Chip>
        {ALL_ECHELONS.map((x) => <Chip key={x} on={ech === x} onClick={() => setEch(x)}>{x}</Chip>)}
      </div>
      <div className="flex gap-2">
        <Chip on={view === 'side'} onClick={() => setView('side')}>Side by side</Chip>
        <Chip on={view === 'full'} onClick={() => setView('full')}>Full entries</Chip>
      </div>
      {view === 'side' ? (
        <div className="space-y-3">
          <div className={`grid grid-cols-2 gap-2 sticky top-14 z-10 py-1 ${t.page}`}>{head(a, left.length)}{head(b, right.length)}</div>
          {rows.length === 0 && <Empty>Not yet added for this choice. Try another section or All echelons.</Empty>}
          {rows.map(({ tp, l, r }) => (
            <div key={tp.key}>
              <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.muted}`}>{tp.name}</div>
              <div className="grid grid-cols-2 gap-2">{cell(l)}{cell(r)}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 md:hidden">
            <Chip on={full === 'a'} onClick={() => setFull('a')}>{a.split(' · ')[0]}</Chip>
            <Chip on={full === 'b'} onClick={() => setFull('b')}>{b.split(' · ')[0]}</Chip>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[[a, left, 'a'], [b, right, 'b']].map(([side, list, k]) => (
              <div key={k} className={`space-y-3 ${full === k ? '' : 'hidden md:block'}`}>
                <div className="hidden md:block">{head(side, list.length)}</div>
                {list.length === 0 ? <Empty>Not yet added for this choice.</Empty> : list.map((e) => <EntryCard key={side + e.id} entry={e} />)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Coverage: how many entries each country has in each topic. A cell opens those entries.

// ---------- explore: ranges and the military map ----------
// Diagram width: on phones capped by screen height so the list below stays usable; on wide screens the
// diagram sits in a pinned left column.
const diagMax = (phonePx, phoneVh) => (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(min-width: 1024px)').matches
  ? 'min(460px, 70vh)' : 'min(' + phonePx + 'px, ' + phoneVh + 'vh)');
// Coloured column header used by the two-column (left and right) views.
function SideHead({ country, sub }) {
  const { t } = useApp();
  return (
    <div className={`p-2 rounded-lg border text-sm font-bold leading-snug min-w-0 ${t.card}`} style={{ borderLeft: '4px solid ' + countryColour(country) }}>
      {country}{sub ? <div className={`text-xs font-medium ${t.muted}`}>{sub}</div> : null}
    </div>
  );
}
// One colour per country, used in both views (readable on light and dark backgrounds).
const COUNTRY_COLOUR = { 'United States': '#3b82f6', Russia: '#ef4444', 'South Korea': '#0d9488', Ukraine: '#059669', China: '#e11d48', Japan: '#d946ef', Australia: '#ea580c', 'North Korea': '#65a30d', Indonesia: '#ec4899', Malaysia: '#0284c7', Singapore: '#78716c', India: '#16a34a', Thailand: '#0891b2' };
// Army colours: each passes 3:1 against white and against the dark cards; Japan and Thailand no longer share a hue.
// Thirteen colours cannot all be told apart by colour-blind readers, so an army's name is always shown with its colour.
const countryColour = (c) => COUNTRY_COLOUR[c] || '#94a3b8';
const DASHES = ['', '7 5', '2 4', '10 4 2 4'];
const RANGE_KINDS = ['Guns', 'Mortars', 'Rockets and Missiles'];
const niceMax = (v) => {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const m = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => x * p >= v);
  return m * p;
};
// Equipment lists sort by the name the reader sees, numbers in natural order (2S1 before 2S19) (owner, 4 Dec 2026).
const byKitName = (a, b) => String(a).localeCompare(String(b), 'en', { numeric: true, sensitivity: 'base' });
const fmtKm = (km) => (km < 10 ? String(km).replace(/\.0$/, '') : Math.round(km).toLocaleString('en-GB'));

function RangeRings() {
  const { t, go } = useApp();
  const [kind, setKind] = useRemembered('ranges.kind', 'Guns');
  const countriesOf = (k) => Object.keys(COUNTRY_COLOUR).filter((c) => RANGE_DATA.some((x) => x.k === k && x.c === c)).sort(byCountry);
  const [L, setL] = useRemembered('ranges.left', 'United States');
  const [Rt, setRt] = useRemembered('ranges.right', 'Russia');
  const [sel, setSel] = useRemembered('ranges.sel', null); // ticked weapons; null = the first weapon of each army
  const avail = countriesOf(kind);
  const left = avail.includes(L) ? L : avail[0];
  const right = avail.includes(Rt) && Rt !== left ? Rt : avail.find((c) => c !== left) || null;
  // Data order puts each army's main weapon first: it starts ticked. The lists themselves are alphabetical.
  const rawL = RANGE_DATA.filter((x) => x.k === kind && x.c === left);
  const rawR = right ? RANGE_DATA.filter((x) => x.k === kind && x.c === right) : [];
  const colL = rawL.slice().sort((a, b) => byKitName(a.n, b.n));
  const colR = rawR.slice().sort((a, b) => byKitName(a.n, b.n));
  const ticked = sel || [rawL[0], rawR[0]].filter(Boolean).map((x) => x.n);
  const shown = colL.concat(colR).filter((x) => ticked.includes(x.n));
  const toggle = (n) => setSel(ticked.includes(n) ? ticked.filter((x) => x !== n) : ticked.concat([n]));
  const maxKm = niceMax(Math.max(1, ...shown.flatMap((x) => x.a.map((a) => a.km))));
  const C = 200, RAD = 180;
  const rOf = (km) => (km / maxKm) * RAD;
  const ticks = [0.25, 0.5, 0.75, 1].map((f) => f * maxKm);
  const outerKm = (x) => Math.max(...x.a.map((a) => a.km));
  const column = (list) => (
    <div className="space-y-1.5 min-w-0">
      {list.length === 0 && <div className={`p-2 text-sm ${t.faint}`}>None in this group.</div>}
      {list.map((x) => {
        const on = ticked.includes(x.n);
        return (
          <div key={x.n} className={`rounded-lg border ${t.card}`} style={on ? { borderLeft: '4px solid ' + countryColour(x.c) } : undefined}>
            <button type="button" onClick={() => toggle(x.n)} aria-pressed={on} className="w-full flex items-start gap-2 p-2 text-left">
              <span className={`shrink-0 mt-0.5 w-5 h-5 rounded border flex items-center justify-center ${on ? t.chipOn : t.chip}`}>{on && <Check size={14} />}</span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-snug">{x.n}</span>
                <span className={`block text-xs ${t.muted}`}>up to {fmtKm(outerKm(x))} km{x.r ? ' · reported' : ''}</span>
              </span>
            </button>
            {on && (
              <div className={`px-2 pb-2 -mt-1 text-xs leading-snug ${t.muted}`}>
                {x.a.map((a) => <div key={a.a}>{a.a}: {fmtKm(a.km)} km</div>)}
                <button type="button" onClick={() => go('entry', x.id)} className={`mt-0.5 font-semibold ${t.link}`}>Entry ›</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
  // Picker block: above the diagram on phones, at the top of the right column on wide screens.
  const controls = (
    <>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {RANGE_KINDS.map((k) => <Chip key={k} on={kind === k} onClick={() => { setKind(k); setSel(null); }}>{k}</Chip>)}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Pick wide label="Left" value={left} onChange={(v) => { if (v) { setL(v); setSel(null); } }} options={avail} />
        <Pick wide label="Right" value={right} onChange={(v) => { if (v) { setRt(v); setSel(null); } }} options={avail.filter((c) => c !== left)} />
      </div>
    </>
  );
  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-xl font-bold">Ranges Compared</h2>
        <p className={`mt-1 text-sm ${t.muted}`}>Pick two armies. The first weapon of each is shown; tick others to add them. Solid ring: standard round; dashed or dotted: longer-range rounds.</p>
      </div>
      <div className="space-y-3 lg:hidden">{controls}</div>
      <div className="lg:grid lg:grid-cols-2 lg:gap-6">
      <div className={`sticky top-14 lg:top-20 self-start z-10 pb-2 ${t.page}`}>
        <Card className="!p-2 sm:!p-4">
          {shown.length === 0 ? <Empty>Tick at least one weapon below.</Empty> : (
            <svg viewBox="0 0 400 400" className="w-full mx-auto block" style={{ maxWidth: diagMax(250, 34) }} role="img" aria-label={'Range rings for ' + shown.map((x) => x.n).join(', ')}>
              {ticks.map((km, i) => (
                <g key={i}>
                  <circle cx={C} cy={C} r={rOf(km)} fill="none" stroke="currentColor" strokeOpacity="0.15" />
                  <text x={C + 3} y={C - rOf(km) + 13} fontSize="13" fill="currentColor" opacity="0.6">{fmtKm(km)} km</text>
                </g>
              ))}
              {shown.map((x, i) => {
                const col = countryColour(x.c);
                const outer = outerKm(x);
                const ang = (-60 + i * (300 / Math.max(1, shown.length))) * Math.PI / 180;
                const lx = C + Math.cos(ang) * Math.max(rOf(outer), 14);
                const ly = C + Math.sin(ang) * Math.max(rOf(outer), 14);
                return (
                  <g key={x.n}>
                    {x.a.map((a, j) => (
                      <circle key={j} cx={C} cy={C} r={rOf(a.km)} fill={j === x.a.length - 1 ? col : 'none'} fillOpacity="0.05"
                        stroke={col} strokeWidth="2.5" strokeDasharray={DASHES[Math.min(j, 3)]} />
                    ))}
                    <circle cx={lx} cy={ly} r="4" fill={col} />
                    <text x={lx + (Math.cos(ang) >= 0 ? 7 : -7)} y={ly + 5} fontSize="14" fontWeight="700" fill={col}
                      textAnchor={Math.cos(ang) >= 0 ? 'start' : 'end'}>{x.n}</text>
                  </g>
                );
              })}
              <circle cx={C} cy={C} r="3" fill="currentColor" />
            </svg>
          )}
          <div className="grid grid-cols-2 gap-2 mt-2">
            <SideHead country={left} sub={colL.length + ' Weapon' + (colL.length === 1 ? '' : 's')} />
            {right ? <SideHead country={right} sub={colR.length + ' Weapon' + (colR.length === 1 ? '' : 's')} /> : <div />}
          </div>
        </Card>
      </div>
      <div className="space-y-3">
      <div className="hidden lg:block space-y-3">{controls}</div>
      <div className="grid grid-cols-2 gap-2">
        {column(colL)}
        {right ? column(colR) : <div className={`p-2 text-sm ${t.faint}`}>No second army has figures in this group.</div>}
      </div>
      <p className={`text-xs ${t.faint}`}>Maximum figures from this app’s entries. Real ranges depend on charge, round, altitude and weather. Ukraine is not listed: its entries give no weapon ranges of its own.</p>
      </div>
      </div>
    </div>
  );
}


// ---------- kill chain: animated find → decide → strike → assess ----------
const KC_POS = { S: [150, 52], C: [70, 178], G: [205, 196], G2: [292, 220], T: [330, 88] };
const KC_PATH = {
  detect: 'M150,52 L330,88', laser: 'M150,52 L330,88', assess: 'M150,52 L330,88',
  report: 'M150,52 L70,178', task: 'M70,178 L205,196', fire: 'M205,196 Q270,-20 330,88', move: 'M205,196 L292,220'
};
const KC_ACT = { detect: 'Sensor Finds the Target', laser: 'Sensor Lights the Target', assess: 'Sensor Watches the Result', report: 'Sensor Reports', decide: 'Command Decides', task: 'Command Tasks the Shooter', fire: 'Shooter Fires', move: 'Shooter Moves' };

function KillChain() {
  const { t, go } = useApp();
  const [key, setKey] = useRemembered('chain.key', KILL_CHAINS[0].key);
  const [step, setStep] = useRemembered('chain.step', 0);
  const [playing, setPlaying] = useState(false);
  const chain = KILL_CHAINS.find((c) => c.key === key) || KILL_CHAINS[0];
  const steps = chain.steps;
  const cur = steps[Math.min(step, steps.length - 1)];
  const col = countryColour(chain.c);
  useEffect(() => {
    if (!playing) return undefined;
    if (step >= steps.length - 1) { setPlaying(false); return undefined; }
    const id = setTimeout(() => setStep(step + 1), 3200);
    return () => clearTimeout(id);
  }, [playing, step, key]);
  const pick = (k) => { setKey(k); setStep(0); setPlaying(false); };
  const moved = steps.findIndex((x) => x.act === 'move');
  const gAt = moved >= 0 && step >= moved ? KC_POS.G2 : KC_POS.G;
  const hit = steps.findIndex((x) => x.act === 'fire');
  const hitDone = hit >= 0 && step > hit;
  const node = (k, label, fill, xy) => {
    const [x, y] = xy || KC_POS[k];
    const active = (cur.act === 'decide' && k === 'C') || (['detect', 'laser', 'assess', 'report'].includes(cur.act) && k === 'S') ||
      (cur.act === 'task' && (k === 'C' || k === 'G')) || (['fire', 'move'].includes(cur.act) && k === 'G') ||
      (['detect', 'laser', 'fire', 'assess'].includes(cur.act) && k === 'T');
    return (
      <g key={k}>
        {active && <circle cx={x} cy={y} r="22" fill={fill} opacity="0.18"><animate attributeName="r" values="16;26;16" dur="1.6s" repeatCount="indefinite" /></circle>}
        <circle cx={x} cy={y} r="13" fill={fill} stroke="currentColor" strokeOpacity={active ? 0.9 : 0.2} strokeWidth="2" />
        <text x={x} y={y + (k === 'S' ? -20 : 30)} fontSize="12.5" fontWeight="700" textAnchor="middle" fill="currentColor">{label}</text>
      </g>
    );
  };
  const armyPick = <Pick wide label="Army" value={key} onChange={(v) => v && pick(v)} options={KILL_CHAINS.slice().sort((x, y) => byCountry(x.c, y.c)).map((c) => ({ value: c.key, label: c.c + ': ' + c.name }))} />;
  const path = KC_PATH[cur.act];
  const lineCol = cur.act === 'laser' ? '#ef4444' : cur.act === 'fire' ? '#f59e0b' : col;
  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-xl font-bold">Kill Chain</h2>
        <p className={`mt-1 text-sm ${t.muted}`}>How each army closes the loop from finding a target to striking it. Press Play, or step through.</p>
      </div>
      <div className="lg:hidden">{armyPick}</div>
      <div className="lg:grid lg:grid-cols-2 lg:gap-6">
      <div className={`sticky top-14 lg:top-20 self-start z-10 pb-2 ${t.page}`}>
        <Card className="!p-2 sm:!p-4">
          <svg viewBox="0 0 400 260" className="w-full mx-auto block" style={{ maxWidth: diagMax(400, 44) }} role="img" aria-label={chain.c + ' kill chain, step ' + (step + 1) + ': ' + cur.label}>
            <line x1="250" y1="10" x2="250" y2="250" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="4 6" />
            <text x="390" y="250" fontSize="11" textAnchor="end" fill="currentColor" opacity="0.5">enemy side</text>
            {path && (
              <g key={key + step}>
                <path d={path} fill="none" stroke={lineCol} strokeWidth={cur.act === 'fire' ? 3 : 2.5}
                  strokeDasharray={['detect', 'assess'].includes(cur.act) ? '6 5' : cur.act === 'report' || cur.act === 'task' ? '2 5' : ''} opacity="0.9" />
                <circle r="6" fill={lineCol}>
                  <animateMotion dur={cur.act === 'fire' ? '1.4s' : '1.1s'} repeatCount="indefinite" path={path} />
                </circle>
              </g>
            )}
            {node('T', chain.nodes.T, '#64748b')}
            {node('S', chain.nodes.S, col)}
            {node('C', chain.nodes.C, col)}
            {node('G', chain.nodes.G, col, gAt)}
            {hitDone && <g><circle cx="330" cy="88" r="20" fill="#f59e0b" opacity="0.25" /><text x="330" y="93" fontSize="14" textAnchor="middle">✸</text></g>}
          </svg>
          <div className="flex items-center justify-center gap-1.5 mt-1">
            {steps.map((x, i) => (
              <button key={i} type="button" aria-label={'Step ' + (i + 1) + ': ' + x.label} onClick={() => { setStep(i); setPlaying(false); }}
                className="h-2.5 rounded-full transition-all" style={{ width: i === step ? 22 : 10, background: i <= step ? col : 'currentColor', opacity: i <= step ? 1 : 0.2 }} />
            ))}
          </div>
        </Card>
      </div>
      <div className="space-y-3">
      <div className="hidden lg:block">{armyPick}</div>
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: col }}>Step {step + 1} of {steps.length} · {cur.label}</span>
          {cur.time && <Tag>{cur.time}</Tag>}
        </div>
        <div className={`mt-1 text-xs ${t.muted}`}>{KC_ACT[cur.act]}</div>
        <p className="mt-2 text-base leading-relaxed">{cur.text}</p>
        <button type="button" onClick={() => go('entry', cur.id)} className={`mt-2 text-sm font-semibold ${t.link}`}>Entry › {(ENTRY_BY_ID[cur.id] || {}).title}</button>
      </Card>
      <div className="grid grid-cols-3 gap-2">
        <Btn kind="ghost" disabled={step === 0} onClick={() => { setStep(step - 1); setPlaying(false); }}><ChevronLeft size={18} /> Back</Btn>
        {playing ? <Btn onClick={() => setPlaying(false)}>Pause</Btn>
          : <Btn onClick={() => { if (step >= steps.length - 1) setStep(0); setPlaying(true); }}><Play size={18} /> {step >= steps.length - 1 ? 'Replay' : 'Play'}</Btn>}
        <Btn kind="ghost" disabled={step >= steps.length - 1} onClick={() => { setStep(step + 1); setPlaying(false); }}>Next <ChevronRight size={18} /></Btn>
      </div>
      <p className={`text-xs ${t.faint}`}>A simplified picture built from this app’s entries; each step links to its source entry. Times are those the sources give.</p>
      </div>
      </div>
    </div>
  );
}

// Countries as hubs; a line joins two countries when entries link to each other (“Compare …”).
// One exercise: who took part, where and when, the fires practised, and the entries that cover it.
function ExerciseCard({ x }) {
  const { t, go } = useApp();
  const pill = `inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border text-[11px] leading-tight font-medium ${t.chip}`;
  return (
    <div className={`rounded-xl border p-3 min-w-0 space-y-1.5 ${t.card}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="font-bold leading-snug">{x.name}{x.kind ? <span className="block mt-0.5"><Tag tone="warn">{x.kind}</Tag></span> : null}</div>
        <ConfBadge value={x.confidence} />
      </div>
      <div className={`text-xs ${t.muted}`}>{x.dates}{x.place ? ' · ' + x.place : ''}</div>
      <div className="flex flex-wrap gap-1">
        {x.armies.map((c) => <span key={c} className={pill}><span className="w-2 h-2 rounded-full" style={{ background: countryColour(c) }} />{c}</span>)}
        {asList(x.others).map((c) => <span key={c} className={`${pill} border-dashed`}>{c}</span>)}
      </div>
      <p className="text-sm leading-relaxed">{x.fires}</p>
      <div className="flex flex-wrap gap-1.5">
        {asList(x.entryIds).map((id) => ENTRY_BY_ID[id] && (
          <button key={id} type="button" onClick={() => go('entry', id)} className={`text-xs underline underline-offset-2 text-left ${t.link}`}>{ENTRY_BY_ID[id].title}</button>
        ))}
      </div>
      {asList(x.sources).length > 0 && (
        <div className={`text-[11px] ${t.faint}`}>Source: {asList(x.sources).map((s, i) => <span key={i}>{i ? '; ' : ''}<a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{s.publisher}</a></span>)}</div>
      )}
    </div>
  );
}

function MilitaryMap() {
  const { t, go, lib, setLib } = useApp();
  const [topic, setTopic] = useRemembered('map.topic', null);
  const [a, setA] = useRemembered('map.a', 'United States');
  const [b, setB] = useRemembered('map.b', 'Russia');
  // Links: entries written for comparison, or exercises the armies train in together.
  const [mode, setMode] = useRemembered('map.mode', 'Comparisons');
  const exMode = mode === 'Exercises';
  const countries = ALL_COUNTRIES;
  const pairs = useMemo(() => {
    const seen = Object.create(null), out = [];
    APP_DATA.forEach((e) => asList(e.relatedIds).forEach((r) => {
      const o = ENTRY_BY_ID[r];
      if (!o || o.country === e.country) return;
      if (topic && e.topic !== topic && o.topic !== topic) return;
      const k = [e.id, o.id].sort().join('~');
      if (seen[k]) return;
      seen[k] = 1; out.push([e, o]);
    }));
    return out;
  }, [topic]);
  const edges = useMemo(() => {
    const m = Object.create(null);
    pairs.forEach(([x, y]) => { const k = [x.country, y.country].sort().join('|'); m[k] = (m[k] || 0) + 1; });
    return Object.keys(m).map((k) => ({ k, c1: k.split('|')[0], c2: k.split('|')[1], n: m[k] }));
  }, [pairs]);
  const exEdges = useMemo(() => {
    const m = Object.create(null);
    EXERCISES.forEach((x) => {
      const arm = x.armies.filter((c) => ALL_COUNTRIES.includes(c));
      arm.forEach((p, i) => arm.slice(i + 1).forEach((q) => { const k = [p, q].sort().join('|'); m[k] = (m[k] || 0) + 1; }));
    });
    return Object.keys(m).map((k) => ({ k, c1: k.split('|')[0], c2: k.split('|')[1], n: m[k] }));
  }, []);
  const shown = exMode ? exEdges : edges;
  const exOf = (c) => EXERCISES_NEWEST.filter((x) => x.armies.includes(c));
  const exPair = a && b ? EXERCISES_NEWEST.filter((x) => x.armies.includes(a) && x.armies.includes(b)) : [];
  const count = (c) => APP_DATA.filter((e) => e.country === c && (!topic || e.topic === topic)).length;
  const C = 200, RAD = 145;
  const pos = Object.create(null);
  countries.forEach((c, i) => {
    const ang = (-90 + i * 360 / countries.length) * Math.PI / 180;
    pos[c] = [C + Math.cos(ang) * RAD, C + Math.sin(ang) * RAD];
  });
  const tapHub = (c) => {
    if (!a || (a && b)) { setA(c); setB(null); }
    else if (c === a) { setA(null); }
    else setB(c);
  };
  const tapEdge = (e) => { setA(e.c1); setB(e.c2); };
  const on = (e) => (a && b ? (e.c1 === a && e.c2 === b) || (e.c1 === b && e.c2 === a) : a ? e.c1 === a || e.c2 === a : true);
  const pairList = a && b ? pairs.filter(([x, y]) => (x.country === a && y.country === b) || (x.country === b && y.country === a))
    .map(([x, y]) => (x.country === a ? [x, y] : [y, x])) : [];
  // Each linked entry once, under its own topic, in its own army's column.
  const linkCount = Object.create(null);
  pairList.forEach(([x, y]) => { linkCount[x.id] = (linkCount[x.id] || 0) + 1; linkCount[y.id] = (linkCount[y.id] || 0) + 1; });
  const uniqBy = (list) => list.filter((e, i) => list.findIndex((o) => o.id === e.id) === i);
  const linkedL = uniqBy(pairList.map(([x]) => x));
  const linkedR = uniqBy(pairList.map(([, y]) => y));
  // Picker block: above the diagram on phones, at the top of the right column on wide screens.
  const mapControls = (
    <>
      <div className="grid grid-cols-2 gap-2">
        <Pick wide label="Left" value={a} onChange={(v) => { setA(v); if (!v) setB(null); }} options={countries} />
        <Pick wide label="Right" value={b} onChange={(v) => setB(v)} options={countries.filter((c) => c !== a)} />
      </div>
      <div className="flex gap-2" role="group" aria-label="Links">
        {['Comparisons', 'Exercises'].map((m) => <Chip key={m} on={mode === m} onClick={() => setMode(m)}>{m === 'Comparisons' ? 'Linked Entries' : 'Joint Exercises'}</Chip>)}
      </div>
      {!exMode && <Pick wide label="Topic" value={topic} onChange={(v) => { setTopic(v); }} options={ENTRY_TOPICS.map((x) => ({ value: x.key, label: x.name }))} />}
    </>
  );
  const partners = a && !b ? shown.filter((e) => e.c1 === a || e.c2 === a).map((e) => ({ c: e.c1 === a ? e.c2 : e.c1, n: e.n })).sort((p, q) => q.n - p.n) : [];
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Military Map</h2>
        <p className={`mt-1 text-sm ${t.muted}`}>{exMode ? 'Lines join armies that train together in joint and combined exercises (plus training programmes and operational cooperation, marked as such); thicker lines mean more links. Pick two armies, or tap a line, to see them.' : 'Pick two armies to see which of their entries are linked for comparison.'}{exMode ? '' : ' Each circle is a country, sized by its entries; thicker lines mean more links. You can also tap the circles or lines.'}</p>
      </div>
      <div className="space-y-3 lg:hidden">{mapControls}</div>
      <div className="lg:grid lg:grid-cols-2 lg:gap-6">
      <div className="lg:sticky lg:top-20 self-start">
      <Card className="!p-2 sm:!p-4">
        <svg viewBox="0 0 400 400" className="w-full mx-auto block" style={{ maxWidth: diagMax(300, 40) }} role="img" aria-label="Links Between Armies">
          {shown.map((e) => {
            const [x1, y1] = pos[e.c1], [x2, y2] = pos[e.c2];
            const w = 1.5 + Math.min(8, Math.sqrt(e.n) * 1.6);
            return (
              <g key={e.k} onClick={() => tapEdge(e)} style={{ cursor: 'pointer' }}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity={on(e) ? 0.45 : 0.08} strokeWidth={w} />
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="18" />
                {on(e) && (a || shown.length < 12) && (
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 4} fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.8">{e.n}</text>
                )}
              </g>
            );
          })}
          {countries.map((c) => {
            const [x, y] = pos[c];
            const n = count(c);
            const r = 10 + Math.min(22, Math.sqrt(n) * 1.8);
            const picked = c === a || c === b;
            const dim = a && !picked && !(b ? false : shown.some((e) => (e.c1 === a && e.c2 === c) || (e.c2 === a && e.c1 === c)));
            return (
              <g key={c} onClick={() => tapHub(c)} style={{ cursor: 'pointer' }} opacity={dim ? 0.3 : 1}>
                <circle cx={x} cy={y} r={r} fill={countryColour(c)} fillOpacity={picked ? 0.9 : 0.6} stroke={picked ? 'currentColor' : 'none'} strokeWidth="2.5" />
                <text x={x} y={y + 4} fontSize="11" fontWeight="700" textAnchor="middle" fill="#fff">{n}</text>
                <text x={x} y={y + r + 13} fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">{c}</text>
              </g>
            );
          })}
        </svg>
      </Card>
      </div>
      <div className="space-y-3 mt-4 lg:mt-0">
      <div className="hidden lg:block space-y-3">{mapControls}</div>
      {exMode && !a && (
        <div className="space-y-2">
          <p className={`text-sm ${t.muted}`}>{EXERCISES.length} exercises. Some join an army in the app with partners outside it (New Zealand, the United Kingdom, NATO and CSTO members); those are listed under that army.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{EXERCISES_NEWEST.map((x) => <ExerciseCard key={x.id} x={x} />)}</div>
        </div>
      )}
      {exMode && a && (
        <div className="space-y-2">
          {!b && (
            <div className="flex flex-wrap gap-2">
              {partners.map((p) => <Chip key={p.c} on={false} onClick={() => setB(p.c)}>{p.c} · {p.n}</Chip>)}
            </div>
          )}
          <div className="font-semibold">{b ? a + ' and ' + b + ': ' + exPair.length + ' shared exercise' + (exPair.length === 1 ? '' : 's') : a + ': ' + exOf(a).length + ' exercise' + (exOf(a).length === 1 ? '' : 's')}</div>
          {(b ? exPair : exOf(a)).length === 0 ? <Empty>No shared exercise in the app yet. The Liaison agent adds exercises as sources confirm them.</Empty>
            : <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{(b ? exPair : exOf(a)).map((x) => <ExerciseCard key={x.id} x={x} />)}</div>}
        </div>
      )}
      {!exMode && !a && <p className={`text-sm ${t.muted}`}>{pairs.length} links between armies{topic ? ' in this topic' : ''}. Most run through the United States, because each country module was written to compare with it.</p>}
      {!exMode && a && !b && (
        <div className="space-y-2">
          <div className="font-semibold">{a}: {count(a)} entries{topic ? ' in this topic' : ''}</div>
          <div className="flex flex-wrap gap-2">
            {partners.map((p) => <Chip key={p.c} on={false} onClick={() => setB(p.c)}>{p.c} · {p.n}</Chip>)}
            {partners.length === 0 && <span className={`text-sm ${t.muted}`}>No links to other armies{topic ? ' in this topic' : ''}.</span>}
          </div>
          <Btn kind="ghost" onClick={() => { setLib({ ...lib, tab: 'Entries', query: '', filters: topic ? { country: a, topic } : { country: a } }); }}>Show {a} entries in Explore</Btn>
        </div>
      )}
      {!exMode && a && b && (
        <div className="space-y-3">
          <div className={`grid grid-cols-2 gap-2 sticky top-14 z-10 py-1 ${t.page}`}>
            <SideHead country={a} sub={linkedL.length + ' Linked ' + (linkedL.length === 1 ? 'Entry' : 'Entries')} />
            <SideHead country={b} sub={linkedR.length + ' Linked ' + (linkedR.length === 1 ? 'Entry' : 'Entries')} />
          </div>
          {pairList.length === 0 ? <Empty>No direct links between these two{topic ? ' in this topic' : ''}. Try another army or All topics.</Empty>
            : <p className={`text-sm ${t.muted}`}>{pairList.length} link{pairList.length === 1 ? '' : 's'}{topic ? ' in ' + topicName(topic) : ''}. Each entry is listed once, under its own topic; open it to see what it is linked to.</p>}
          {ALL_TOPICS.map((tp) => {
            const l = linkedL.filter((e) => e.topic === tp.key);
            const r = linkedR.filter((e) => e.topic === tp.key);
            if (!l.length && !r.length) return null;
            const cell = (list) => (
              <div className="space-y-1.5 min-w-0">
                {list.length === 0 ? <div className={`p-2 text-sm ${t.faint}`}>—</div> : list.map((e) => (
                  <button key={e.id} type="button" onClick={() => go('entry', e.id)} className={`w-full text-left p-2 rounded-lg border text-sm leading-snug ${t.card}`}>
                    <span className="font-semibold">{e.title}</span>
                    <span className={`block text-xs ${t.muted}`}>linked to {linkCount[e.id]} {linkCount[e.id] === 1 ? 'entry' : 'entries'}</span>
                  </button>
                ))}
              </div>
            );
            return (
              <div key={tp.key}>
                <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.muted}`}>{tp.name}</div>
                <div className="grid grid-cols-2 gap-2">{cell(l)}{cell(r)}</div>
              </div>
            );
          })}
        </div>
      )}
      </div>
      </div>
    </div>
  );
}

function Coverage() {
  const { t, lib, setLib, go } = useApp();
  const open = (country, topic) => { setLib({ ...lib, tab: 'Entries', query: '', filters: { country, topic } }); go('library'); };
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Coverage</h1>
      <p className={t.muted}>Entries per country and topic. A dash means nothing has been added yet. Tap a number to open those entries.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className={`text-left p-2 border-b ${t.border}`}>Topic</th>
              {ALL_COUNTRIES.map((c) => <th key={c} className={`text-center p-2 border-b ${t.border}`}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {ENTRY_TOPICS.map((x) => (
              <tr key={x.key}>
                <td className={`p-2 border-b ${t.border}`}>{x.name}</td>
                {ALL_COUNTRIES.map((c) => {
                  const n = APP_DATA.filter((e) => e.topic === x.key && e.country === c).length;
                  return (
                    <td key={c} className={`text-center p-2 border-b ${t.border}`}>
                      {n ? <button type="button" className={`font-semibold underline underline-offset-2 ${t.link}`} onClick={() => open(c, x.key)}>{n}</button> : <span className={t.faint}>–</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// First letter of a term for the A to Z filter; terms starting with a digit go under "0-9".
const termLetter = (term) => { const c = String(term).trim().charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : '0-9'; };
const GLOSSARY_LETTERS = ['0-9'].concat('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));

function GlossaryList() {
  const { t } = useApp();
  const [q, setQ] = useState('');
  const [letter, setLetter] = useRemembered('glossary.letter', 'A');
  const [army, setArmy] = useRemembered('glossary.army', null);
  const [open, setOpen] = useState(() => new Set());
  const [allOpen, setAllOpen] = useState(false);
  const needle = q.trim().toLowerCase();
  // armies: the armies that use a term; an empty list means a general term used by every army.
  const armiesOf = (g) => asList(g.armies);
  const inArmy = (g) => !army || (army === 'General' ? armiesOf(g).length === 0 : armiesOf(g).includes(army));
  const pool = GLOSSARY.filter(inArmy);
  const has = new Set(pool.map((g) => termLetter(g.term)));
  const armyCount = (a) => GLOSSARY.filter((g) => (a === 'General' ? armiesOf(g).length === 0 : armiesOf(g).includes(a))).length;
  const armyOptions = [{ value: 'General', label: 'General (' + armyCount('General') + ')' }]
    .concat(Object.keys(COUNTRY_COLOUR).sort(byCountry).filter((a) => armyCount(a)).map((a) => ({ value: a, label: a + ' (' + armyCount(a) + ')' })));
  // A search looks through every letter; otherwise only the chosen letter is shown. The army filter applies to both.
  const list = pool.filter((g) => needle
    ? (g.term + ' ' + asList(g.aliases).join(' ') + ' ' + g.full + ' ' + (g.plain || '')).toLowerCase().includes(needle)
    : (letter === 'All' || army || termLetter(g.term) === letter))
    .slice().sort((x, y) => x.term.localeCompare(y.term));
  return (
    <div className="space-y-3">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a term or abbreviation"
        className={`w-full min-h-[44px] rounded-lg border px-3 text-base ${t.input}`} />
      <div className="flex flex-wrap items-center gap-2">
        <Pick label="Used by" value={army} options={armyOptions} onChange={setArmy} />
        {army && <button type="button" onClick={() => setArmy(null)} className={`text-sm font-semibold ${t.link}`}>Clear</button>}
      </div>
      {!army && <div className="flex flex-wrap gap-1" role="group" aria-label="First Letter">
        {['All'].concat(GLOSSARY_LETTERS).map((L) => {
          const on = !needle && letter === L;
          const off = L !== 'All' && !has.has(L);
          return (
            <button key={L} type="button" disabled={off} onClick={() => { setLetter(L); setQ(''); }}
              className={`min-w-[36px] h-9 px-2 rounded-lg border text-sm font-semibold ${on ? t.chipOn : t.chip} ${off ? 'opacity-30' : ''}`}>{L}</button>
          );
        })}
      </div>}
      <div className={`text-sm ${t.muted}`}>{needle ? list.length + ' matches across all letters' + (army ? ' · ' + army : '')
        : army ? list.length + (army === 'General' ? ' general terms, used by every army' : ' terms used by ' + army)
        : list.length + ' of ' + GLOSSARY.length + ' terms' + (letter === 'All' ? '' : ' · ' + letter)}
        {list.length > 0 && <button type="button" onClick={() => { setAllOpen(!allOpen); setOpen(new Set()); }} className={`ml-3 font-semibold ${t.link}`}>{allOpen ? 'Close all' : 'Open all'}</button>}</div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {list.map((g) => {
          // Closed: term, full form and who uses it. Tap to open the meaning and the note. A search with three or fewer results opens them.
          const isOpen = allOpen ? !open.has(g.term) : (open.has(g.term) || (needle && list.length <= 3));
          const toggle = () => setOpen((o) => { const n = new Set(o); if (n.has(g.term)) n.delete(g.term); else n.add(g.term); return n; });
          return (
            <div key={g.term} className={`rounded-xl border min-w-0 ${t.card} ${isOpen ? 'col-span-2' : ''}`}>
              <button type="button" onClick={toggle} aria-expanded={!!isOpen} className="w-full text-left p-3 sm:p-4 flex items-start gap-2">
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-sm sm:text-base break-words">{g.term}</span>
                  {fullOf(g) && <span className={`block text-xs sm:text-sm ${t.muted}`}>{fullOf(g)}</span>}
                  <span className={`mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-xs font-medium ${t.muted}`}>
                    {armiesOf(g).length ? armiesOf(g).map((a) => (
                      <span key={a} className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full shrink-0" style={{ background: countryColour(a) }} />{a}</span>
                    )) : <span>General</span>}
                  </span>
                </span>
                <ChevronDown size={18} aria-hidden="true" className={`shrink-0 mt-0.5 transition-transform ${t.faint} ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-3 sm:px-4 pb-3 sm:pb-4 -mt-1">
                  <p className="text-sm leading-relaxed">{g.plain || 'Definition not yet added.'}</p>
                  {g.context && <p className={`mt-1 text-xs ${t.faint}`}>{g.context}</p>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// LEARN: home, learning path
// ==========================================
function lessonStatus(lesson, state) {
  const p = state.progress[lesson.id];
  const list = lessonsOf(lesson.topic);
  const idx = list.findIndex((l) => l.id === lesson.id);
  // Part 5 (Other armies): each country lesson stands alone, so all are open from the start.
  // Parts 1-4 build lesson on lesson and unlock in order.
  const topic = ALL_TOPICS.find((x) => x.key === lesson.topic);
  const anyOrder = !!(topic && topic.part === 5);
  const prevPassed = anyOrder || idx <= 0 || !!(state.progress[list[idx - 1].id] || {}).passed;
  const passed = !!(p && p.passed);
  // A passed lesson is flagged when one of its entries was added or updated in a later release.
  const changed = passed && lesson.entryIds.some((id) => {
    const e = ENTRY_BY_ID[id];
    return e && (isNewer(e.updatedIn, p.version) || isNewer(e.addedIn, p.version));
  });
  return { passed, open: state.freeStudy || prevPassed, best: p ? p.best : null, changed };
}

// The next lesson in the core course (Parts 1-4). Army modules live in the World tab and are taken in any order.
function nextLesson(state) {
  for (const topic of ALL_TOPICS.filter((x) => !x.country)) {
    const found = lessonsOf(topic.key).find((l) => {
      const s = lessonStatus(l, state);
      return s.open && !s.passed;
    });
    if (found) return found;
  }
  return null;
}

const dueReviews = (state) => Object.keys(state.review).filter((k) => state.review[k].due <= Date.now());

function ProgressBar({ value }) {
  const { t } = useApp();
  return (
    <div className={`h-2 rounded-full overflow-hidden ${t.soft}`}>
      <div className="h-full bg-teal-500 transition-all" style={{ width: Math.round(Math.max(0, Math.min(1, value)) * 100) + '%' }} />
    </div>
  );
}

// Shown when this copy of the app is older than a monthly cycle. A share link is a fixed
// copy and never updates itself, so the learner has to open the current one.
function UpdateDue() {
  const { t, go } = useApp();
  const age = contentAgeDays();
  if (age <= STALE_AFTER_DAYS) return null;
  // The website is always the current version: only copies elsewhere (such as Canvas share links) get this warning.
  const onWebsite = typeof window !== 'undefined' && (window.FIRES_ATLAS_ASK ||
    (APP_LINK && window.location && window.location.origin === new URL(APP_LINK).origin));
  if (onWebsite) return null;
  return (
    <div className={`p-3 rounded-lg border text-sm ${t.warn}`}>
      <div className="font-bold">This copy is {age} days old. A newer version is probably available.</div>
      <div className="mt-1">
        {APP_LINK ? (
          <>Open the current version at <a href={APP_LINK} target="_blank" rel="noreferrer" className="underline font-semibold break-all">{APP_LINK}</a>.</>
        ) : 'Ask your instructor for the current link.'}
        {' '}To keep your progress, copy it here first and restore it there.
      </div>
      <Btn kind="ghost" className="mt-2" onClick={() => go('more')}><Copy size={16} /> Copy My Progress</Btn>
    </div>
  );
}

function HomeView() {
  const { t, state, go, storageOk, lib, setLib } = useApp();
  const next = nextLesson(state);
  const resume = state.last && LESSON_BY_ID[state.last.lessonId] ? LESSON_BY_ID[state.last.lessonId] : null;
  const due = dueReviews(state).length;
  const news = changesSince(state.seenVersion);
  const hasNews = isNewer(CONTENT.version, state.seenVersion);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Fires Atlas</h1>
        <p className={`mt-1 ${t.muted}`}>How the world's armies organise, equip, train and employ their fires. Open sources only.</p>
      </div>

      {!storageOk && (
        <div className={`p-3 rounded-lg border text-sm ${t.bad}`}>Progress cannot be saved in this browser. Export your progress from More before you close the page.</div>
      )}

      {hasNews && (
        <button type="button" onClick={() => go('news')} className={`w-full text-left p-4 rounded-xl border ${t.info}`}>
          <div className="flex items-center gap-2 font-bold"><Star size={18} /> Content updated to version {CONTENT.version}</div>
          <div className="mt-1 text-sm">{news.length > 0 ? `${news.length} change${news.length === 1 ? '' : 's'} since your last visit. ` : ''}See what changed.</div>
        </button>
      )}
      <UpdateDue />

      {state.track !== 'expert' && (
        <button type="button" onClick={() => go('context')} className={`w-full text-left p-4 rounded-xl border ${state.track === 'new' || !state.track ? t.info : t.card}`}>
          <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>Start Here</div>
          <div className="mt-0.5 flex items-center gap-2 font-bold text-lg"><BookOpen size={18} /> {CONTEXT.title}</div>
          <div className="mt-1 text-sm">New to artillery? Seven short plain-English reads, with videos, before the lessons.</div>
        </button>
      )}

      <Card>
        {resume || next ? (
          <>
            <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>{resume ? 'Resume where you stopped' : 'Next lesson'}</div>
            <div className="mt-1 text-xl font-bold">{(resume || next).title}</div>
            <div className={`mt-1 text-sm ${t.muted}`}>{topicName((resume || next).topic)} · Level {(resume || next).level} · about 10 minutes</div>
            <Btn className="mt-4 w-full sm:w-auto" onClick={() => go('lesson', (resume || next).id)}><Play size={18} /> Continue learning</Btn>
          </>
        ) : LESSONS.length === 0 ? (
          <div className={t.muted}>No lessons have been added yet.</div>
        ) : (
          <>
            <div className="text-xl font-bold">Core Course Complete</div>
            <div className={`mt-1 ${t.muted}`}>Go deeper with other armies and recent conflicts in World, keep it fresh in Review, or browse Explore.</div>
          </>
        )}
      </Card>

      {due > 0 && (
        <button type="button" onClick={() => go('review')} className={`w-full text-left p-4 rounded-xl border ${t.warn}`}>
          <div className="flex items-center gap-2 font-bold"><RotateCcw size={18} /> {due} question{due === 1 ? '' : 's'} due for review</div>
          <div className="mt-1 text-sm">Questions you missed come back after {REVIEW_STEPS.join(', ')} days.</div>
        </button>
      )}

      <div>
        <h2 className="text-lg font-bold mb-3">The Course</h2>
        {ALL_TOPICS.length === 0 ? <Empty>No topics have been added yet.</Empty> : (
          <div className="space-y-5">
            {PARTS.map((pt) => {
              // Learn holds the core course only; army modules are in the World tab (owner, 3 Dec 2026).
              const inPart = ALL_TOPICS.filter((x) => x.part === pt.part && !x.country);
              if (inPart.length === 0) return null;
              return (
                <div key={pt.part}>
                  <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${t.muted}`}>Part {pt.part} · {pt.name}</div>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {inPart.map((topic) => {
                      const list = lessonsOf(topic.key);
                      const done = list.filter((l) => lessonStatus(l, state).passed).length;
                      const count = uniq(list.flatMap((l) => l.entryIds)).length;
                      return (
                        <button key={topic.key} type="button" onClick={() => go('topic', topic.key)} className={`flex flex-col text-left rounded-xl border p-3 sm:p-4 min-w-0 ${t.card}`}>
                          {topic.country && <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-1 ${t.country}`}><CountryFlag country={topic.country} size={12} />{topic.country}</div>}
                          <div className="flex items-start gap-1.5 sm:gap-2">
                            {!topic.country && <TopicIcon topic={topic} size={18} className={`shrink-0 mt-0.5 sm:mt-1 ${t.link}`} />}
                            <div className="font-bold text-sm sm:text-lg leading-snug">{topic.name}</div>
                          </div>
                          <div className={`mt-1 text-xs sm:text-sm line-clamp-3 sm:line-clamp-none ${t.muted}`}>{topic.description}</div>
                          <div className="mt-auto pt-3"><ProgressBar value={list.length ? done / list.length : 0} /></div>
                          <div className={`mt-1.5 text-xs sm:text-sm ${t.muted}`}>{done}/{list.length} lessons<span className="hidden sm:inline"> passed</span> · {count} entries</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <WorldPointer />

      <div className={`text-sm ${t.faint}`}>Content version {CONTENT.version}, released {CONTENT.released}.</div>
    </div>
  );
}

// ---------- World: other armies by region, and recent conflicts (owner, 3 Dec 2026) ----------
const ARMY_TOPIC = (c) => TOPICS.find((x) => x.country === c);
const conflictEntries = (cf) => uniq(asList(cf.entries)).map((id) => ENTRY_BY_ID[id]).filter(Boolean);
// Newest first (owner, 4 Dec 2026): ongoing on top, then by the month the fighting ended, then by when it began.
const conflictEnd = (cf) => cf.to || '9999-12';
const LIVE_CONFLICTS = CONFLICTS.filter((cf) => conflictEntries(cf).length > 0)
  .sort((a, b) => conflictEnd(b).localeCompare(conflictEnd(a)) || String(b.from).localeCompare(String(a.from)));
const CONFLICT_PARTIES = uniq(LIVE_CONFLICTS.flatMap((cf) => asList(cf.parties))).sort((a, b) => a.localeCompare(b));
const WORLD_ARMIES = REGIONS.flatMap((r) => r.armies).filter((c) => ALL_COUNTRIES.includes(c));

// On Learn, below the course: where the depth is. New learners are pointed there after Part 1.
function WorldPointer() {
  const { t, state, go, lib, setLib } = useApp();
  const part1 = lessonsOf((ALL_TOPICS.find((x) => x.part === 1 && !x.country) || {}).key);
  const part1Done = part1.length > 0 && part1.every((l) => lessonStatus(l, state).passed);
  const worldText = state.track === 'new' && !part1Done
    ? 'After Part 1: how other armies do it, recent conflicts and the latest developments.'
    : WORLD_ARMIES.length + ' armies by region, ' + LIVE_CONFLICTS.length + ' conflicts, Developments and Key Insights.';
  const cards = [
    { name: 'World', Icon: Globe, text: worldText, open: () => go('world') },
    { name: 'Explore', Icon: Compass, text: 'Videos, Ranges, Kill Chain, Compare and more, across every army.', open: () => { setLib({ ...lib, tab: 'Home' }); go('library'); } }
  ];
  return (
    <div>
      <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${t.muted}`}>Go Deeper</div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {cards.map((c) => (
          <button key={c.name} type="button" onClick={c.open} className={`flex flex-col text-left rounded-xl border p-3 sm:p-4 min-w-0 ${t.card}`}>
            <div className="flex items-start gap-1.5 sm:gap-2">
              {React.createElement(c.Icon, { size: 18, className: `shrink-0 mt-0.5 sm:mt-1 ${t.link}` })}
              <div className="font-bold text-sm sm:text-lg leading-snug">{c.name}</div>
            </div>
            <div className={`mt-1 text-xs sm:text-sm ${t.muted}`}>{c.text}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Developments now lives in World (owner, 3 Dec 2026); older links land there too.
const WORLD_SECTIONS = ['Armies', 'Conflicts', 'Developments', 'Key Insights'];
const openWorld = (go, sec, mem) => { Object.assign(VIEW_MEMORY, { 'world.sec': sec }, mem || {}); go('world'); };

// ---------- The globe in World (owner idea, 3 Dec 2026) ----------
// d3-geo and topojson-client load from jsDelivr only when World opens; the outline is the site's own file.
// If any of it fails (offline, blocked), World simply shows the region tiles without the globe.
const GLOBE_LIBS = ['https://cdn.jsdelivr.net/npm/d3-geo@3.1.1/+esm', 'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/+esm'];
let globeLoad = null;
const loadGlobe = () => {
  if (!globeLoad) {
    const imp = (u) => import(/* @vite-ignore */ u);
    globeLoad = Promise.all([imp(GLOBE_LIBS[0]), imp(GLOBE_LIBS[1]), fetch('world-110m.json').then((r) => { if (!r.ok) throw new Error('outline'); return r.json(); })])
      .then(([geo, topo, world]) => ({ geo, land: topo.feature(world, world.objects.countries).features }))
      .catch((e) => { globeLoad = null; throw e; });
  }
  return globeLoad;
};
const ARMY_OF_OUTLINE = (() => { const m = {}; Object.keys(ARMY_POINTS).forEach((c) => { m[OUTLINE_NAMES[c] || c] = c; }); return m; })();
const reducedMotion = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

// Names on the globe never overlap (owner, 3 Dec 2026): each name tries beside its dot first, then further out
// (right, left, above, below, then the diagonals), with a thin leader line back to the dot when it had to move.
const GLOBE_HOME = [-100, -25];
const placeLabels = (items, S) => {
  const boxes = [], out = [];
  const hit = (b) => boxes.some((o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0);
  const dots = items.map((it) => ({ x0: it.x - 7, x1: it.x + 7, y0: it.y - 7, y1: it.y + 7 }));
  const dirs = [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]];
  // Crowded dots first, so they get the near spots.
  const crowd = (it) => items.filter((o) => Math.hypot(o.x - it.x, o.y - it.y) < 60).length;
  items.slice().sort((a, b) => crowd(b) - crowd(a)).forEach((it) => {
    const w = it.size * 0.62 * it.name.length + 4, h = it.size + 4;
    let best = null;
    const pref = LABEL_SIDES[it.c];
    const order = pref ? [pref].concat(dirs.filter(([a, b]) => a !== pref[0] || b !== pref[1])) : dirs;
    for (const d of [10, 26, 44, 64]) {
      for (const [dx, dy] of order) {
        const ax = it.x + dx * d, ay = it.y + dy * d;
        const x0 = dx > 0 ? ax : dx < 0 ? ax - w : ax - w / 2;
        const y0 = dy > 0 ? ay : dy < 0 ? ay - h : ay - h / 2;
        const b = { x0, x1: x0 + w, y0, y1: y0 + h };
        if (b.x0 < 2 || b.x1 > S - 2 || b.y0 < 2 || b.y1 > S - 2) continue;
        if (hit(b) || dots.some((o, k) => items[k] !== it && b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0)) continue;
        best = { b, d, ax, ay, dx, dy }; break;
      }
      if (best) break;
    }
    if (!best) return; // no room this frame: the name returns as the globe turns
    boxes.push(best.b);
    out.push({ c: it.c, size: it.size, bold: it.bold, x: best.dx > 0 ? best.b.x0 + 2 : best.dx < 0 ? best.b.x1 - 2 : (best.b.x0 + best.b.x1) / 2,
      y: best.b.y1 - 4, anchor: best.dx > 0 ? 'start' : best.dx < 0 ? 'end' : 'middle',
      line: best.d > 10 ? { x1: it.x, y1: it.y, x2: best.dx > 0 ? best.b.x0 : best.dx < 0 ? best.b.x1 : (best.b.x0 + best.b.x1) / 2, y2: best.dy > 0 ? best.b.y0 : best.dy < 0 ? best.b.y1 : (best.b.y0 + best.b.y1) / 2 } : null });
  });
  return out;
};

function WorldGlobe({ region, onArmy }) {
  const { t } = useApp();
  const [lib, setLib] = useState(null);
  const [failed, setFailed] = useState(false);
  const [rot, setRot] = useState(() => VIEW_MEMORY['globe.rot'] || GLOBE_HOME);
  const rotRef = useRef(rot);
  const drag = useRef(null);
  const moved = useRef(false);
  const touched = useRef(!!VIEW_MEMORY['globe.rot']);
  const setR = (r) => { rotRef.current = r; VIEW_MEMORY['globe.rot'] = r; setRot(r); };
  // Zoom (owner, 3 Dec 2026): + and - buttons, pinch, and each region's own zoom; All zooms back out.
  const [zoom, setZoom] = useState(() => VIEW_MEMORY['globe.zoom'] || 1);
  const zoomRef = useRef(zoom);
  const setZ = (z) => { const v = Math.max(1, Math.min(4, z)); zoomRef.current = v; VIEW_MEMORY['globe.zoom'] = v; setZoom(v); };
  const pts = useRef({});
  const anim = useRef(0); // the running turn; any touch or zoom stops it
  const stopAnim = () => { cancelAnimationFrame(anim.current); anim.current = 0; };
  useEffect(() => { let live = true; loadGlobe().then((x) => live && setLib(x)).catch(() => live && setFailed(true)); return () => { live = false; }; }, []);
  // Spin slowly until the reader touches it or picks a region.
  const [spin, setSpin] = useState(0);
  useEffect(() => {
    if (!lib || region || touched.current || reducedMotion()) return undefined;
    let id; const step = () => { if (touched.current) return; const r = rotRef.current; setR([r[0] + 0.12, r[1]]); id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [lib, region, spin]);
  // A region turns the globe to face it; All turns it back to the starting view and lets it spin again.
  const firstRun = useRef(true);
  useEffect(() => {
    const reg = REGIONS.find((r) => r.name === region);
    if (!lib) return undefined;
    if (!reg && firstRun.current) { firstRun.current = false; return undefined; }
    firstRun.current = false;
    touched.current = true;
    const from = rotRef.current.slice();
    const to = reg ? [-reg.centre[0], -reg.centre[1]] : [GLOBE_HOME[0], GLOBE_HOME[1]];
    const z0 = zoomRef.current, z1 = reg ? reg.zoom || 1.6 : 1;
    const done = () => { if (!reg) { touched.current = false; setSpin((n) => n + 1); } };
    let d0 = ((to[0] - from[0]) % 360 + 540) % 360 - 180;
    if (reducedMotion()) { setR(to); setZ(z1); done(); return undefined; }
    const t0 = performance.now(); let id;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 900); const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      setR([from[0] + d0 * e, from[1] + (to[1] - from[1]) * e]); setZ(z0 + (z1 - z0) * e);
      if (k < 1) { id = requestAnimationFrame(step); anim.current = id; } else { anim.current = 0; done(); }
    };
    id = requestAnimationFrame(step); anim.current = id;
    return () => cancelAnimationFrame(id);
  }, [lib, region]);

  const resume = useRef(0);
  useEffect(() => () => clearTimeout(resume.current), []);
  if (failed) return null;
  const S = 400, R = 188;
  // One finger turns the globe (more finely when zoomed in); two fingers pinch to zoom.
  const gap = () => { const p = Object.values(pts.current); return p.length < 2 ? 0 : Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); };
  const down = (e) => {
    pts.current[e.pointerId] = { x: e.clientX, y: e.clientY }; touched.current = true; stopAnim(); clearTimeout(resume.current);
    if (Object.keys(pts.current).length === 2) { drag.current = { pinch: gap(), z: zoomRef.current }; moved.current = true; return; }
    drag.current = { x: e.clientX, y: e.clientY, r: rotRef.current.slice() }; moved.current = false;
  };
  const move = (e) => {
    if (pts.current[e.pointerId]) pts.current[e.pointerId] = { x: e.clientX, y: e.clientY };
    const d = drag.current; if (!d) return;
    if (d.pinch) { if (gap()) setZ(d.z * gap() / d.pinch); return; }
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true;
    const k = 0.35 / zoomRef.current;
    setR([d.r[0] + dx * k, Math.max(-75, Math.min(75, d.r[1] - dy * k))]);
  };
  // Under All the globe always goes back to spinning: 1.5 s after a drag or pinch ends (owner, 3 Dec 2026).
  const up = (e) => {
    const was = !!drag.current;
    if (e && pts.current[e.pointerId]) delete pts.current[e.pointerId];
    drag.current = null;
    if (was && !region && Object.keys(pts.current).length === 0) {
      clearTimeout(resume.current);
      resume.current = setTimeout(() => { if (!drag.current) { touched.current = false; setSpin((n) => n + 1); } }, 1500);
    }
  };

  // Under All, zooming keeps the globe spinning; only a drag stops it (owner, 3 Dec 2026).
  const zoomBy = (f) => { if (region) { touched.current = true; stopAnim(); } setZ(zoomRef.current * f); };
  const tap = (c) => { if (!moved.current) onArmy(c); };
  const ocean = t.dark ? '#172554' : '#dbeafe', landC = t.dark ? '#334155' : '#cbd5e1', edge = t.dark ? '#0f172a' : '#f8fafc';
  const inRegion = (c) => { const reg = REGIONS.find((r) => r.name === region); return !reg || reg.armies.includes(c); };
  let body = <circle cx={S / 2} cy={S / 2} r={R} fill={ocean} />;
  if (lib) {
    const { geo } = lib;
    const proj = geo.geoOrthographic().scale(R * zoom).translate([S / 2, S / 2]).rotate(rot).clipAngle(90);
    const inView = ([x, y]) => x > 4 && x < S - 4 && y > 4 && y < S - 4;
    const path = geo.geoPath(proj);
    const centre = [-rot[0], -rot[1]];
    body = (
      <>
        <path d={path({ type: 'Sphere' })} fill={ocean} />
        <path d={path(geo.geoGraticule10())} fill="none" stroke={t.dark ? '#1e3a8a' : '#bfdbfe'} strokeWidth="0.5" />
        {lib.land.map((f, i) => {
          const army = ARMY_OF_OUTLINE[f.properties.name];
          const d = path(f); if (!d) return null;
          const live = army && inRegion(army);
          return <path key={i} d={d} fill={live ? countryColour(army) : landC} fillOpacity={live ? 0.9 : 1}
            stroke={edge} strokeWidth="0.5" onClick={live ? () => tap(army) : undefined} style={live ? { cursor: 'pointer' } : undefined} />;
        })}
        {(() => {
          // Names for the armies facing the reader (not those squeezed at the rim); the chosen region's are larger.
          const items = Object.entries(ARMY_POINTS).filter(([c, p]) => ALL_COUNTRIES.includes(c) && geo.geoDistance(p, centre) < 1.25 && inView(proj(p)))
            .map(([c, p]) => { const [x, y] = proj(p); const on = region ? inRegion(c) : true; return { c, x, y, name: c, size: region && on ? 13 : 11, bold: !region || on, dim: region && !on }; })
            .filter((it) => !it.dim);
          const ink = t.dark ? '#f1f5f9' : '#0f172a', halo = t.dark ? '#0f172a' : '#ffffff';
          return placeLabels(items, S).map((l) => (
            <g key={'l' + l.c} pointerEvents="none">
              {l.line && <line x1={l.line.x1} y1={l.line.y1} x2={l.line.x2} y2={l.line.y2} stroke={ink} strokeWidth="1" opacity="0.6" />}
              <text x={l.x} y={l.y} textAnchor={l.anchor} fontFamily="system-ui, -apple-system, sans-serif" fontSize={l.size} fontWeight={l.bold ? 700 : 500}
                fill={ink} stroke={halo} strokeWidth="3" paintOrder="stroke">{l.c}</text>
            </g>
          ));
        })()}
        {Object.entries(ARMY_POINTS).filter(([c]) => ALL_COUNTRIES.includes(c)).map(([c, p]) => {
          if (geo.geoDistance(p, centre) > Math.PI / 2 - 0.08 || !inRegion(c) || !inView(proj(p))) return null;
          const [x, y] = proj(p); const on = true;
          return (
            <g key={c} onClick={() => tap(c)} style={{ cursor: 'pointer' }} role="button" aria-label={'Open ' + c}>
              <circle cx={x} cy={y} r="14" fill="transparent" />
              <circle cx={x} cy={y} r={on ? 6 : 4} fill={countryColour(c)} stroke="#fff" strokeWidth="1.5" opacity={on ? 1 : 0.6} />
            </g>
          );
        })}
      </>
    );
  }
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[340px]">
      <svg viewBox={`0 0 ${S} ${S}`} className="w-full select-none" style={{ touchAction: zoom > 1.05 ? 'none' : 'pan-y' }} role="img"
        aria-label="Globe of the armies in this app. Drag to spin; tap a dot to open an army."
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}>
        {body}
      </svg>
      {lib && (
        <div className="absolute bottom-1 right-1 flex flex-col gap-1">
          {[['+', 1.5, 'Zoom in'], ['−', 1 / 1.5, 'Zoom out']].map(([l, f, a]) => (
            <button key={l} type="button" aria-label={a} onClick={() => zoomBy(f)} disabled={f > 1 ? zoom >= 4 : zoom <= 1}
              className={`w-10 h-10 rounded-full border text-xl font-bold leading-none disabled:opacity-40 ${t.card}`}>{l}</button>
          ))}
        </div>
      )}
      </div>
      <div className={`mt-1 text-xs text-center ${t.faint}`}>{lib ? 'Drag to spin; pinch or use + and − to zoom. Tap a country or dot to open that army.' : 'Loading the globe…'} Borders are simplified and do not imply any position.</div>
    </div>
  );
}

function WorldView() {
  const { t, state, go, lib, setLib } = useApp();
  const [secRaw, setSec] = useRemembered('world.sec', 'Armies');
  const sec = WORLD_SECTIONS.includes(secRaw) ? secRaw : 'Armies';
  const [region, setRegion] = useRemembered('world.region', null);
  const openArmy = (c) => {
    const tp = ARMY_TOPIC(c);
    if (tp) go('topic', tp.key);
    else { setLib({ ...lib, tab: 'Entries', query: '', filters: { country: c } }); go('library'); }
  };
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">World</h1>
        <p className={`mt-1 ${t.muted}`}>Other armies, recent conflicts, the latest developments and what they mean, for depth when you want it. The core course is in Learn.</p>
      </div>
      <div className="flex gap-2" role="group" aria-label="Show">
        {WORLD_SECTIONS.map((x) => <Chip key={x} on={sec === x} onClick={() => setSec(x)}>{x}</Chip>)}
      </div>
      {sec === 'Armies' && (
        <div className="space-y-3">
          <WorldGlobe region={region} onArmy={openArmy} />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Region">
            <Chip on={!region} onClick={() => setRegion(null)}>All</Chip>
            {REGIONS.filter((r) => r.armies.some((c) => ALL_COUNTRIES.includes(c))).map((r) => <Chip key={r.name} on={region === r.name} onClick={() => setRegion(r.name)}>{r.name}</Chip>)}
          </div>
        </div>
      )}
      {sec === 'Armies' && REGIONS.filter((r) => !region || r.name === region).map((r) => {
        const list = r.armies.filter((c) => ALL_COUNTRIES.includes(c));
        if (!list.length) return null;
        return (
          <div key={r.name}>
            <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${t.muted}`}>{r.name}</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {list.map((c) => {
                const tp = ARMY_TOPIC(c);
                const ls = tp ? lessonsOf(tp.key) : [];
                const done = ls.filter((l) => lessonStatus(l, state).passed).length;
                const n = APP_DATA.filter((e) => e.country === c).length;
                return (
                  <button key={c} type="button" onClick={() => openArmy(c)} className={`flex flex-col text-left rounded-xl border p-3 min-w-0 ${t.card}`}>
                    <div className="flex items-center gap-2 font-bold leading-snug"><CountryFlag country={c} size={16} /><span className="truncate">{c}</span></div>
                    <div className={`mt-1 text-xs ${t.muted}`}>{tp ? done + '/' + ls.length + ' lessons · ' + n + ' entries' : 'The core course · ' + n + ' entries'}</div>
                    {tp && ls.length > 0 && <div className="mt-2"><ProgressBar value={done / ls.length} /></div>}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
      {sec === 'Armies' && <p className={`text-sm ${t.muted}`}>The United States opens its entries in Explore: the core course in Learn is built on its doctrine.</p>}
      {sec === 'Developments' && <DevelopmentsView embedded="News" />}
      {sec === 'Key Insights' && <DevelopmentsView embedded="Key Insights" />}
      {sec === 'Conflicts' && (
        <div className="space-y-3">
          <p className={`text-sm ${t.muted}`}>What recent fighting has taught about fires, drawn from entries across the armies in this app.</p>
          <ConflictFilter />
        </div>
      )}
    </div>
  );
}

// One source in full: title (link), publisher, year, and a label when it speaks for one side (P45).
function SourceLine({ src, n }) {
  const { t } = useApp();
  return (
    <span className="min-w-0 break-words">
      {n != null && <span className="font-bold mr-1.5">[{n}]</span>}
      <a href={src.url} target="_blank" rel="noreferrer" className={`underline underline-offset-2 ${t.link}`}>{src.title}</a>
      <span className={t.muted}>{src.publisher ? ', ' + src.publisher : ''}{src.year && src.year !== 'undated' ? ', ' + src.year : ''}</span>
      {src.k && <span className="ml-1.5 inline-block align-middle"><Tag tone={/^Official/.test(src.k) ? 'info' : 'warn'}>{src.k}</Tag></span>}
    </span>
  );
}

// A conflict's timeline, like Artillery in Context: tap a date to read more and see its sources.
const splitEvent = (txt) => {
  const m = /^(.{3,100}?):\s+(.*)$/.exec(txt || '');
  const when = m ? m[1] : '';
  const body = m ? m[2] : txt;
  const s1 = /^(.+?[.!?])\s+(?=[A-Z‘“"(])/.exec(body);
  return { when, head: s1 ? s1[1] : body, more: s1 ? body.slice(s1[0].length) : '' };
};
// Inside the Timeline dropdown: dates only until one is tapped; then what happened, with numbered source links.
function TimelineBody({ cf, rows, nums, Marker }) {
  const { t } = useApp();
  const [sel, setSel] = useRemembered('conflict.era.' + cf.id, null);
  return (
    <>
      <div className={`text-xs mb-3 ${t.muted}`}>Tap a date to see what happened.</div>
      <ol className={`border-l-2 pl-4 space-y-1 ${t.border}`}>
        {rows.map((r, i) => {
          const ev = splitEvent(r.t); const on = sel === i;
          return (
            <li key={i} className="relative">
              <span className={`absolute -left-[23px] top-3 w-3 h-3 rounded-full ${on ? 'bg-amber-500 ring-4 ring-amber-500/30' : 'bg-teal-500'}`} />
              <div className={`rounded-lg ${on ? t.info : ''}`}>
                <button type="button" onClick={() => setSel(on ? null : i)} aria-expanded={on} className="w-full text-left px-2 py-1.5">
                  <div className="text-sm font-bold flex items-center gap-1">{ev.when || ev.head}<ChevronDown size={14} className={`shrink-0 transition-transform ${on ? 'rotate-180' : ''} ${t.muted}`} /></div>
                </button>
                {on && (
                  <p className="px-2 pb-2.5 text-sm sm:text-base leading-relaxed max-w-[70ch]">
                    <TermText text={ev.when ? ev.head + (ev.more ? ' ' + ev.more : '') : ev.more} />
                    {nums[i].map((n) => <Marker key={n} n={n} />)}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

// Forces and Systems as side tabs: one tap per side (owner, 4 Dec 2026). One side or none: a plain list.
function ForcesTabs({ cf, rows, nums, Marker }) {
  const { t } = useApp();
  const sides = uniq(rows.map((r) => r.g).filter(Boolean));
  const [side, setSide] = useRemembered('conflict.side.' + cf.id, sides[0] || null);
  const cur = sides.includes(side) ? side : sides[0];
  const shown = sides.length > 1 ? rows.map((r, i) => [r, i]).filter(([r]) => r.g === cur) : rows.map((r, i) => [r, i]);
  return (
    <>
      {sides.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-3" role="tablist" aria-label="Sides">
          {sides.map((sd) => <Chip key={sd} on={sd === cur} onClick={() => setSide(sd)}>{sd}</Chip>)}
        </div>
      )}
      <ul className="space-y-2.5">
        {shown.map(([r, i]) => {
          const m = /^([^:]{3,110}):\s+([\s\S]*)$/.exec(r.t);
          return (
            <li key={i} className="text-sm sm:text-base leading-relaxed max-w-[70ch]">
              {sides.length <= 1 && r.g && <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>{r.g}</div>}
              {m ? <><div className="font-semibold">{m[1]}</div><TermText text={m[2]} /></> : <TermText text={r.t} />}
              {nums[i].map((n) => <Marker key={n} n={n} />)}
            </li>
          );
        })}
      </ul>
    </>
  );
}

// How Fires Were Used as a flow, like Artillery in Context: tap a step, or play them one after another.
function FiresFlow({ cf, rows, nums, Marker }) {
  const { t } = useApp();
  const [sel, setSel] = useRemembered('conflict.flow.' + cf.id, 0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return undefined;
    let i = 0; setSel(0);
    const id = setInterval(() => { i += 1; if (i >= rows.length) { clearInterval(id); setPlaying(false); } else setSel(i); }, 3500);
    return () => clearInterval(id);
  }, [playing]);
  const steps = rows.map((r) => { const m = /^([^:]{3,110}):\s+([\s\S]*)$/.exec(r.t); return m ? { head: m[1], body: m[2] } : { head: r.t.split(/[.;]/)[0], body: r.t }; });
  const cur = Math.min(sel || 0, rows.length - 1);
  return (
    <>
      <div className={`text-xs mb-3 ${t.muted}`}>Tap a step, or play them in order.</div>
      <ol className="space-y-1.5">
        {steps.map((st, i) => (
          <li key={i}>
            <button type="button" onClick={() => { setPlaying(false); setSel(i); }} aria-current={i === cur}
              className={`w-full text-left rounded-lg border px-3 py-2 flex items-center gap-2 transition-colors ${i === cur ? 'border-amber-500 ' + t.info : t.card}`}>
              <span className={`shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${i === cur ? 'bg-amber-500 text-white' : 'bg-teal-600 text-white'}`}>{i + 1}</span>
              <span className="text-sm font-semibold leading-snug">{st.head}</span>
            </button>
            {i === cur && (
              <p className="mt-1.5 mb-1 px-3 text-sm sm:text-base leading-relaxed max-w-[70ch]">
                <TermText text={st.body} />
                {nums[i].map((n) => <Marker key={n} n={n} />)}
              </p>
            )}
          </li>
        ))}
      </ol>
      {rows.length > 1 && (
        <div className="mt-3 flex gap-2">
          <Btn onClick={() => setPlaying(!playing)}>{playing ? <><X size={16} /> Stop</> : <><Play size={16} /> Play the Flow</>}</Btn>
        </div>
      )}
    </>
  );
}

// A conflict's case study: one dropdown per part, every line with numbered source links.
const conflictKits = (cf) => { const seen = new Set(); return asList(cf.entries).flatMap((id) => asList(EQUIPMENT_LINKS[id])).filter((k) => !seen.has(k.n) && seen.add(k.n)); };
const STUDY_PARTS = [['timeline', 'Timeline'], ['forces', 'Forces and Systems'], ['how', 'How Fires Were Used'], ['lessons', 'Lessons Published'], ['harm', 'Civilian Harm and the Law of Armed Conflict'], ['takeaways', 'Key Takeaways (Analysis)']];
function CaseStudy({ cf }) {
  const { t } = useApp();
  const [open, setOpen] = useRemembered('conflict.open.' + cf.id, []);
  const [srcOpen, setSrcOpen] = useState([]);
  const kits = conflictKits(cf);
  const study = cf.study || {};
  const parts = STUDY_PARTS.filter(([k]) => asList(study[k]).length);
  if (!parts.length) return null;
  const flip = (k) => setOpen(open.includes(k) ? open.filter((x) => x !== k) : open.concat(k));
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-bold">Case Study</h2>
      {parts.map(([k, label]) => {
        const isOpen = open.includes(k);
        const rows = asList(study[k]);
        return (
          <div key={k} className={`rounded-xl border ${t.card}`}>
            <button type="button" onClick={() => flip(k)} aria-expanded={isOpen} className="w-full text-left px-4 py-3 flex items-center gap-2">
              <span className="min-w-0 flex-1 font-semibold">{label}</span>
              <span className={`text-xs ${t.muted}`}>{rows.length}</span>
              <ChevronDown size={18} aria-hidden="true" className={`shrink-0 transition-transform ${t.faint} ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (() => {
              // Number the sources once per part, in order of first use, and list them in full below the text.
              const list = []; const num = (src) => { let n = list.findIndex((x) => x.url === src.url); if (n < 0) { list.push(src); n = list.length - 1; } return n + 1; };
              const nums = rows.map((r) => uniq(asList(r.s).map(num))); // one marker per source, even when a line quotes one page twice
              const showSrc = srcOpen.includes(k);
              const jump = (n) => { if (!showSrc) setSrcOpen(srcOpen.concat(k)); setTimeout(() => { const el = document.getElementById('src-' + cf.id + '-' + k + '-' + n); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 30); };
              const Marker = ({ n }) => <button type="button" aria-label={'Source ' + n} onClick={() => jump(n)} className={`ml-1 text-xs font-bold ${t.link}`}>[{n}]</button>;
              let lastGroup = null;
              const items = rows.map((r, i) => {
                const head = r.g && r.g !== lastGroup ? r.g : null; lastGroup = r.g || lastGroup;
                return (
                  <li key={i} className="text-sm sm:text-base leading-relaxed max-w-[70ch]">
                    {head && <div className="font-semibold mt-1">{head}</div>}
                    {r.h && <div className="font-semibold">{r.h}</div>}
                    <TermText text={r.t} />
                    {nums[i].map((n) => <Marker key={n} n={n} />)}
                  </li>
                );
              });
              return (
                <TermScope kit={kits}><div className="px-4 pb-4">
                  {k === 'takeaways' && <p className={`mb-3 text-sm ${t.muted}`}>Our reading of this case study for learners, drawn only from the parts above. Lessons Published shows what the armies and research institutes concluded themselves.</p>}
                  {k === 'timeline' ? <TimelineBody cf={cf} rows={rows} nums={nums} Marker={Marker} />
                    : k === 'forces' ? <ForcesTabs cf={cf} rows={rows} nums={nums} Marker={Marker} />
                    : k === 'how' ? <FiresFlow cf={cf} rows={rows} nums={nums} Marker={Marker} />
                    : <ul className={k === 'takeaways' ? 'space-y-3' : 'space-y-2.5'}>{items}</ul>}
                  <div className={`mt-4 pt-3 border-t text-sm ${t.border} ${t.muted}`}>
                    <button type="button" aria-expanded={showSrc} className="font-semibold inline-flex items-center gap-1" onClick={() => setSrcOpen(showSrc ? srcOpen.filter((x) => x !== k) : srcOpen.concat(k))}>
                      Sources ({list.length}) <ChevronDown size={14} className={showSrc ? 'rotate-180' : ''} />
                    </button>
                    {showSrc && (
                      <>
                        <ol className="mt-1.5 space-y-1.5">
                          {list.map((src, j) => (
                            <li key={j} id={'src-' + cf.id + '-' + k + '-' + (j + 1)}>
                              <span className="font-bold mr-1">[{j + 1}]</span>
                              <a href={src.url} target="_blank" rel="noreferrer" className={`italic underline ${t.link}`}>{src.title}</a>
                              {' '}({[src.publisher, src.year !== 'undated' ? src.year : ''].filter(Boolean).join(', ')})
                              {src.k && <span className="ml-1.5 inline-block align-middle"><Tag tone={/^Official/.test(src.k) ? 'info' : 'warn'}>{src.k}</Tag></span>}
                            </li>
                          ))}
                        </ol>
                        <p className={`mt-2 text-xs ${t.faint}`}>Every quote was checked word for word against its page. A label marks a source that speaks for one side. Read it as that side's account and weigh it against the other sources.</p>
                      </>
                    )}
                  </div>
                </div></TermScope>
              );
            })()}
          </div>
        );
      })}
    </div>
  );
}

// Related Conflicts (owner, 4 Dec 2026): conflicts kept separate but connected (Gaza, Israel–Hezbollah, Israel–Iran),
// each link with one sourced sentence on how they connect. Same fold style as Related and Sources (P46).
function RelatedConflicts({ cf }) {
  const { t, go } = useApp();
  const [open, setOpen] = useState(false);
  const list = asList(cf.related).filter((r) => CONFLICTS.some((c) => c.id === r.id));
  if (!list.length) return null;
  return (
    <div>
      <button type="button" aria-expanded={open} className="font-semibold inline-flex items-center gap-1" onClick={() => setOpen(!open)}>
        Related Conflicts ({list.length}) <ChevronDown size={14} className={open ? 'rotate-180' : ''} />
      </button>
      {open && (
        <ul className="mt-1.5 space-y-2">
          {list.map((r) => {
            const other = CONFLICTS.find((c) => c.id === r.id);
            return (
              <li key={r.id}>
                <button type="button" className={`font-semibold underline underline-offset-2 ${t.link}`} onClick={() => go('conflict', r.id)}>{other.name}</button>
                <span className="block"><TermText text={r.t} />{asList(r.s).map((src, j) => (
                  <span key={j}>{' '}(<a href={src.url} target="_blank" rel="noreferrer" className={`italic underline ${t.link}`}>{src.title}</a>{src.publisher ? ', ' + src.publisher : ''}{src.year && src.year !== 'undated' ? ', ' + src.year : ''})</span>
                ))}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ConflictView({ id }) {
  const { t } = useApp();
  const cf = CONFLICTS.find((x) => x.id === id);
  if (!cf) return <Empty>Not found.</Empty>;
  const es = conflictEntries(cf);
  return (
    <div className="space-y-4">
      <div>
        <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>Conflict · {cf.when}</div>
        <h1 className="text-2xl font-bold">{cf.name}</h1>
        <p className={`mt-1 ${t.muted}`}><TermScope kit={conflictKits(cf)}><TermText text={cf.blurb} /></TermScope></p>
      </div>
      <CaseStudy cf={cf} />
      {(es.length > 0 || asList(cf.related).length > 0) && (
        <div className={`pt-3 border-t text-sm space-y-2 ${t.border} ${t.muted}`}>
          <RelatedConflicts cf={cf} />
          {es.length > 0 && <RelatedLinks ids={es.map((e) => e.id)} label="Related" general />}
        </div>
      )}
    </div>
  );
}

// A country's exercises, kept short: names only (the Map shows who takes part), the newest three first, the rest on request.
function TrainsWith({ country }) {
  const { t, go, lib, setLib } = useApp();
  const [all, setAll] = useState(false);
  const list = EXERCISES_NEWEST.filter((x) => x.armies.includes(country));
  const shown = all ? list : list.slice(0, 3);
  const openMap = () => { VIEW_MEMORY['map.mode'] = 'Exercises'; VIEW_MEMORY['map.a'] = country; VIEW_MEMORY['map.b'] = null; setLib({ ...lib, tab: 'Map' }); go('library'); };
  return (
    <div className="mt-3 text-sm">
      <span className="font-semibold">Trains with: </span>
      {shown.map((x, i) => (
        <span key={x.id}>{i ? ' · ' : ''}<button type="button" className={`underline underline-offset-2 ${t.link}`} onClick={openMap}>{x.name.replace(/\s*\(.*\)\s*$/, '')}</button></span>
      ))}
      {list.length > 3 && (
        <button type="button" className={`ml-2 font-semibold ${t.muted}`} onClick={() => setAll(!all)}>{all ? 'Show fewer' : '+ ' + (list.length - 3) + ' more'}</button>
      )}
    </div>
  );
}

// World > Conflicts list: an Army filter (who fought), newest first.
function ConflictFilter() {
  const { t, go } = useApp();
  const [party, setParty] = useRemembered('conflicts.party', null);
  const list = LIVE_CONFLICTS.filter((cf) => !party || asList(cf.parties).includes(party));
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Pick label="Army" value={party} onChange={setParty} options={CONFLICT_PARTIES} />
        <span className={`text-sm ${t.muted}`}>{list.length} {list.length === 1 ? 'conflict' : 'conflicts'} · newest first</span>
      </div>
      {list.map((cf) => {
            const es = conflictEntries(cf);
            // The sides that fought (parties), named, with a flag where the app has one (owner, 4 Dec 2026): flags no longer
            // come from whose entries mention the conflict, which made lesson-drawing armies look like participants.
            const sides = asList(cf.parties);
            return (
              <button key={cf.id} type="button" onClick={() => go('conflict', cf.id)} className={`w-full text-left rounded-xl border p-3 sm:p-4 ${t.card}`}>
                <div className="font-bold text-base sm:text-lg leading-snug">{cf.name}</div>
                <div className={`mt-0.5 text-xs ${t.muted}`}>{cf.when} · {es.length} {es.length === 1 ? 'entry' : 'entries'}</div>
                <div className={`mt-1 text-sm ${t.muted}`}>{cf.blurb}</div>
                <div className={`mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold ${t.muted}`}>
                  {sides.map((a) => (
                    <span key={a} className="inline-flex items-center gap-1" title={asList(cf.nonState).includes(a) ? 'Non-state armed group' : a}>
                      {asList(cf.nonState).includes(a) ? <Users size={12} aria-label="Non-state armed group" /> : <CountryFlag country={a} size={11} />}{a}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
    </>
  );
}

// An army's page gathers its material: one tap to its entries, kill chain, ranges and videos, already filtered to that army.
function ArmyShortcuts({ country }) {
  const { t, go, lib, setLib } = useApp();
  const tool = (tab, mem) => { Object.assign(VIEW_MEMORY, mem || {}); setLib({ ...lib, tab, ...(tab === 'Entries' ? { query: '', filters: { country } } : {}) }); go('library'); };
  const chain = KILL_CHAINS.find((c) => c.c === country);
  const kinds = ['Guns', 'Mortars', 'Rockets and Missiles'].filter((k) => RANGE_DATA.some((x) => x.k === k && x.c === country));
  const clips = Object.keys(VIDEO_META).some((n) => VIDEO_META[n].c.includes(country) && videosFor(n).length);
  const items = [
    { label: 'Entries (' + APP_DATA.filter((e) => e.country === country).length + ')', open: () => tool('Entries') },
    chain && { label: 'Kill Chain', open: () => tool('Kill Chain', { 'chain.key': chain.key, 'chain.step': 0 }) },
    kinds.length && { label: 'Ranges', open: () => tool('Ranges', { 'ranges.kind': kinds[0], 'ranges.left': country, 'ranges.sel': null }) },
    clips && { label: 'Videos', open: () => tool('Videos', { 'videos.country': country, 'videos.kind': null, 'videos.q': '' }) },
    DEVELOPMENTS.items.some((i) => i.country === country) && { label: 'Developments', open: () => openWorld(go, 'Developments', { 'dev.country': country, 'dev.year': null, 'dev.month': null, 'dev.topic': null, 'dev.conf': null }) }
  ].filter(Boolean);
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label={'Explore ' + country}>
      <span className="text-sm font-semibold">Explore:</span>
      {items.map((x) => <Chip key={x.label} onClick={x.open}>{x.label}</Chip>)}
    </div>
  );
}

function TopicView({ topicKey }) {
  const { t, state, go, lib, setLib } = useApp();
  const topic = TOPICS.find((x) => x.key === topicKey);
  if (!topic) return <Empty>Not yet added.</Empty>;
  const list = lessonsOf(topicKey);
  return (
    <div className="space-y-5">
      <div>
        {topic.country && <div className={`flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-1 ${t.country}`}><CountryFlag country={topic.country} size={14} />{topic.country}</div>}
        <h1 className="text-2xl font-bold">{topic.name}</h1>
        <p className={`mt-1 ${t.muted}`}>{topic.description}</p>
        {topic.country && EXERCISES.some((x) => x.armies.includes(topic.country)) && <TrainsWith country={topic.country} />}
        {topic.country && <ArmyShortcuts country={topic.country} />}
      </div>
      {list.length === 0 && <Empty>Lessons for this topic have not been added yet. Its entries are in Explore.</Empty>}
      {LEVELS.map((lv) => {
        const inLevel = list.filter((l) => l.level === lv.level);
        if (inLevel.length === 0) return null;
        return (
          <div key={lv.level}>
            <div className="flex items-baseline gap-2 mb-2">
              <h2 className="text-lg font-bold">Level {lv.level}: {lv.name}</h2>
            </div>
            <p className={`text-sm mb-3 ${t.muted}`}>{lv.blurb}</p>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {inLevel.map((l, li) => {
                const s = lessonStatus(l, state);
                return (
                  <button key={l.id} type="button" disabled={!s.open} onClick={() => go('lesson', l.id)}
                    className={`flex flex-col text-left rounded-xl border p-3 sm:p-4 min-w-0 ${t.card} ${s.open ? '' : 'opacity-50'}`}>
                    <span className="flex items-center gap-2 mb-1.5">
                      <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${s.passed ? t.good : s.open ? t.info : t.chip}`}>
                        {s.passed ? <Check size={16} /> : s.open ? <Play size={14} /> : <Lock size={14} />}
                      </span>
                      <span className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>Lesson {li + 1}</span>
                    </span>
                    <span className="block font-bold text-sm sm:text-base leading-snug">{l.title}</span>
                    <span className={`mt-auto pt-2 block text-xs sm:text-sm ${t.muted}`}>
                      ~{lessonMinutes(l)} min · {liveExercises(l).length} questions
                      {s.best !== null ? ` · best ${Math.round(s.best * 100)}%` : ''}
                    </span>
                    {s.changed && <span className="block mt-1"><Tag tone="info"><Star size={12} /> Changed since you passed</Tag></span>}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ==========================================
// EXERCISES: choice, scenario, order, match, predict
// Correct answers are stored first in the data, so every list is shuffled on screen.
// ==========================================
const range = (n) => Array.from({ length: n }, (_, i) => i);
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
};

// Multiple choice (also scenario and 'why' questions). A wrong first pick greys out, shows a hint and allows one more try.
// onResult(correct, retried): right on the second try counts as correct but comes back in Review.
const DEFAULT_HINT = 'Not quite. Think about what this is for, and what problem it solves. Then try again.';
function ChoiceEx({ ex, onResult }) {
  const { t } = useApp();
  const order = useMemo(() => shuffle(range(asList(ex.options).length)), [ex]);
  const [pick, setPick] = useState(null);
  const [wrong, setWrong] = useState([]);
  const [done, setDone] = useState(false);
  const [showEntry, setShowEntry] = useState(false);
  const entry = ENTRY_BY_ID[ex.entryId];
  const check = () => {
    if (pick === ex.answer) { setDone(true); onResult(true, wrong.length > 0); return; }
    if (wrong.length === 0) { setWrong([pick]); setPick(null); return; }
    setWrong(wrong.concat([pick])); setDone(true); onResult(false, true);
  };
  return (
    <div className="space-y-3">
      {ex.situation && (
        <div className={`p-3 rounded-lg border text-base leading-relaxed ${t.info}`}><span className="font-bold">Situation: </span>{ex.situation}</div>
      )}
      <div className="text-lg font-semibold leading-snug"><TermText text={ex.q} /></div>
      <div className="space-y-2">
        {order.map((i) => {
          const out = wrong.includes(i);
          const tone = done ? (i === ex.answer ? t.good : out ? t.bad : t.card) : out ? t.bad : (i === pick ? t.info : t.card);
          return (
            <button key={i} type="button" disabled={done || out} onClick={() => setPick(i)} aria-pressed={i === pick}
              className={`w-full text-left min-h-[48px] px-4 py-3 rounded-lg border text-base leading-snug ${tone} ${out && !done ? 'opacity-60 line-through' : ''}`}>
              {ex.options[i]}
            </button>
          );
        })}
      </div>
      {!done && wrong.length > 0 && (
        <div className={`p-3 rounded-lg border text-base leading-relaxed ${t.warn}`} role="status">
          <div className="font-bold">Not quite. Have another go.</div>
          <div className="mt-1">{ex.hint ? 'Hint: ' + ex.hint : DEFAULT_HINT}</div>
          {entry && (
            <button type="button" className={`mt-2 text-sm font-semibold inline-flex items-center gap-1 ${t.link}`} onClick={() => setShowEntry(!showEntry)}>
              <BookOpen size={16} /> {showEntry ? 'Hide the entry' : 'Read the entry first'}
            </button>
          )}
          {showEntry && entry && <div className="mt-3"><EntryCard entry={entry} startOpen /></div>}
        </div>
      )}
      {!done && <Btn disabled={pick === null} onClick={check}>{wrong.length ? 'Try again' : 'Check answer'}</Btn>}
    </div>
  );
}

function OrderEx({ ex, onResult }) {
  const { t } = useApp();
  const steps = asList(ex.steps);
  const [items, setItems] = useState(() => {
    let s = shuffle(range(steps.length));
    for (let n = 0; n < 5 && steps.length > 1 && s.every((v, i) => v === i); n++) s = shuffle(range(steps.length));
    return s;
  });
  const [done, setDone] = useState(false);
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = items.slice();
    const tmp = next[i]; next[i] = next[j]; next[j] = tmp;
    setItems(next);
  };
  const check = () => { setDone(true); onResult(items.every((v, i) => v === i)); };
  return (
    <div className="space-y-3">
      <div className="text-lg font-semibold leading-snug"><TermText text={ex.q} /></div>
      <div className={`text-sm ${t.muted}`}>Use the arrows to put the steps in order, first step at the top.</div>
      <div className="space-y-2">
        {items.map((v, i) => (
          <div key={v} className={`flex items-center gap-2 p-2 rounded-lg border ${done ? (v === i ? t.good : t.bad) : t.card}`}>
            <span className="shrink-0 w-7 text-center font-bold">{i + 1}</span>
            <span className="flex-1 text-base leading-snug">{steps[v]}{done && v !== i ? <span className="block text-sm opacity-80">Correct position: {v + 1}</span> : null}</span>
            {!done && (
              <span className="shrink-0 flex gap-1">
                <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}
                  className={`w-11 h-11 rounded-lg flex items-center justify-center disabled:opacity-30 ${t.btn2}`}><ArrowUp size={18} /></button>
                <button type="button" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}
                  className={`w-11 h-11 rounded-lg flex items-center justify-center disabled:opacity-30 ${t.btn2}`}><ArrowDown size={18} /></button>
              </span>
            )}
          </div>
        ))}
      </div>
      {!done && <Btn onClick={check}>Check order</Btn>}
    </div>
  );
}

function MatchEx({ ex, onResult }) {
  const { t } = useApp();
  const pairs = asList(ex.pairs);
  const rights = useMemo(() => shuffle(pairs.map((p) => p[1])), [ex]);
  const [sel, setSel] = useState({});
  const [done, setDone] = useState(false);
  const complete = pairs.every((p, i) => sel[i]);
  const check = () => { setDone(true); onResult(pairs.every((p, i) => sel[i] === p[1])); };
  return (
    <div className="space-y-3">
      <div className="text-lg font-semibold leading-snug"><TermText text={ex.q} /></div>
      <div className="space-y-3">
        {pairs.map((p, i) => {
          const ok = sel[i] === p[1];
          return (
            <div key={i} className={`p-3 rounded-lg border ${done ? (ok ? t.good : t.bad) : t.card}`}>
              <div className="font-semibold text-base leading-snug mb-2">{p[0]}</div>
              <select value={sel[i] || ''} disabled={done} aria-label={'Match for ' + p[0]}
                onChange={(e) => setSel({ ...sel, [i]: e.target.value })}
                className={`w-full min-h-[44px] rounded-lg border px-3 text-base ${t.input}`}>
                <option value="">Choose the match</option>
                {rights.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              {done && !ok && <div className="mt-2 text-sm">Correct match: {p[1]}</div>}
            </div>
          );
        })}
      </div>
      {!done && <Btn disabled={!complete} onClick={check}>Check matches</Btn>}
    </div>
  );
}

// Open question. The learner answers first, then marks their own answer against the model answer.
function PredictEx({ ex, onResult }) {
  const { t } = useApp();
  const [shown, setShown] = useState(false);
  const [marked, setMarked] = useState(false);
  const mark = (ok) => { setMarked(true); onResult(ok); };
  return (
    <div className="space-y-3">
      <div className="text-lg font-semibold leading-snug"><TermText text={ex.q} /></div>
      <textarea rows={3} disabled={shown} placeholder="Type your answer, or say it aloud. It is not stored."
        className={`w-full rounded-lg border p-3 text-base ${t.input}`} />
      {!shown && <Btn onClick={() => setShown(true)}>Show the answer</Btn>}
      {shown && (
        <div className={`pl-4 border-l-4 ${t.why}`}>
          <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.whyT}`}>Answer</div>
          <div className="text-base leading-relaxed max-w-[70ch]"><TermText text={ex.a} /></div>
        </div>
      )}
      {shown && !marked && (
        <div className="flex flex-wrap gap-2">
          <Btn onClick={() => mark(true)}><Check size={18} /> I had the main point</Btn>
          <Btn kind="ghost" onClick={() => mark(false)}>I missed it</Btn>
        </div>
      )}
    </div>
  );
}

const PredictOrChoice = (props) => (asList(props.ex.options).length ? <ChoiceEx {...props} /> : <PredictEx {...props} />);
const EXERCISE_TYPES = { choice: ChoiceEx, scenario: ChoiceEx, order: OrderEx, match: MatchEx, predict: PredictOrChoice };

// One exercise with its feedback. onResult(true | false) is called once.
function Exercise({ ex, onResult }) {
  const { t } = useApp();
  const [result, setResult] = useState(null);
  const [showEntry, setShowEntry] = useState(false);
  const entry = ENTRY_BY_ID[ex.entryId];
  const Body = EXERCISE_TYPES[ex.type];
  const [retried, setRetried] = useState(false);
  const report = (ok, again) => { setResult(ok); setRetried(!!again); onResult(ok, !!again); };
  const why = ex.why || (asList(ex.options).length ? ex.a : '');

  if (!Body) {
    return (
      <div className="space-y-3">
        <Empty>This question type is not supported yet.</Empty>
        {result === null && <Btn kind="ghost" onClick={() => report(true)}>Skip</Btn>}
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <Body ex={ex} onResult={report} />
      {result !== null && (
        <div className={`p-3 rounded-lg border text-base leading-relaxed ${result ? t.good : t.bad}`}>
          <div className="font-bold">{result ? (retried ? 'Correct. This one will come back in Review so it sticks.' : 'Correct.')
            : ex.type === 'predict' && !asList(ex.options).length ? 'Noted. It will come back in Review.'
            : retried ? 'The right answer is shown in green. It will come back in Review.' : 'Not quite. It will come back in Review.'}</div>
          {why && <div className="mt-1"><span className="font-semibold">Why: </span>{why}</div>}
        </div>
      )}
      {result !== null && entry && (
        <div>
          <button type="button" className={`text-sm font-semibold inline-flex items-center gap-1 ${t.link}`} onClick={() => setShowEntry(!showEntry)}>
            <BookOpen size={16} /> {showEntry ? 'Hide the entry' : 'Read the entry: ' + entry.title}
          </button>
          {showEntry && <div className="mt-3"><EntryCard entry={entry} startOpen /></div>}
        </div>
      )}
    </div>
  );
}

// ==========================================
// LESSON PLAYER and REVIEW
// ==========================================
const toTop = () => { try { window.scrollTo(0, 0); } catch (err) { /* not available in every preview */ } };

// One entry inside a lesson: What, then How, then the learner commits to a Why before it is shown.
function EntryStep({ entry, onNext }) {
  const { t } = useApp();
  const [stage, setStage] = useState(0);
  return (
    <TermScope kit={EQUIPMENT_LINKS[entry.id]} army={entry.country}>
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <Tag>{entry.force}</Tag>
        {sortEchelons(entry.echelon).filter((x) => x !== 'N/A').map((x) => <Tag key={x}>{x}</Tag>)}
        <ConfBadge value={entry.confidence} />
      </div>
      <h2 className="text-xl sm:text-2xl font-bold leading-snug"><KitTitle text={entry.title} /></h2>
      {entry.changeNote && (
        <div className={`p-3 rounded-lg border text-sm ${t.info}`}>
          <span className="font-bold">Changed in {entry.updatedIn || entry.addedIn}:</span> {entry.changeNote}
        </div>
      )}
      <Block kind="what" lines={entry.what} />
      {stage >= 1 && <Block kind="how" lines={entry.how} />}
      {stage === 1 && (
        <div className={`p-3 rounded-lg border text-base ${t.warn}`}>
          <span className="font-bold">Before You Go on:</span> why do you think it is done this way? Settle on an answer, then reveal.
        </div>
      )}
      {stage >= 2 && <Block kind="why" lines={entry.why} />}
      <Btn className="w-full sm:w-auto" onClick={() => (stage < 2 ? setStage(stage + 1) : onNext())}>
        {['Show how it works', 'Reveal why', 'Continue'][stage]} <ArrowRight size={18} />
      </Btn>
    </div>
    </TermScope>
  );
}

function LessonView({ lessonId }) {
  const { t, state, update, go } = useApp();
  const lesson = LESSON_BY_ID[lessonId];
  const saved = state.last && state.last.lessonId === lessonId ? state.last : null;
  const [step, setStep] = useState(saved ? saved.step || 0 : 0);
  const [results, setResults] = useState(saved ? saved.results || {} : {});
  const [answered, setAnswered] = useState(false);
  const [outcome, setOutcome] = useState(null);
  useEffect(toTop, [step]);

  if (!lesson) return <Empty>This lesson has not been added yet.</Empty>;
  const list = lessonsOf(lesson.topic);
  const idx = list.findIndex((l) => l.id === lesson.id);
  const status = lessonStatus(lesson, state);
  if (!status.open) {
    return (
      <Card>
        <div className="flex items-center gap-2 text-lg font-bold"><Lock size={18} /> {lesson.title}</div>
        <p className={`mt-2 ${t.muted}`}>This lesson opens when you pass the one before it. To read in any order, switch on Free Study under More.</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {idx > 0 && <Btn onClick={() => go('lesson', list[idx - 1].id)}>Go to the lesson before</Btn>}
          <Btn kind="ghost" onClick={() => go('topic', lesson.topic)}>See the learning path</Btn>
        </div>
      </Card>
    );
  }

  const entries = lesson.entryIds.map((id) => ENTRY_BY_ID[id]).filter(Boolean);
  const live = liveExercises(lesson);
  const exercises = live.map((x) => x.ex);
  const total = 1 + entries.length + exercises.length; // intro, entries, exercises; the summary follows
  const at = Math.min(step, total);
  const exIndex = at - 1 - entries.length;

  const finish = () => {
    const right = exercises.filter((x, i) => results[i]).length;
    const score = exercises.length ? right / exercises.length : 1;
    const passed = score >= PASS_MARK;
    update((s) => {
      const prev = s.progress[lessonId] || {};
      const review = { ...s.review };
      exercises.forEach((x, i) => {
        if (results[i] !== true) review[lessonId + '#' + live[i].i] = { due: Date.now() + REVIEW_STEPS[0] * DAY, step: 0 };
      });
      return {
        last: null,
        review,
        progress: {
          ...s.progress,
          [lessonId]: {
            passed: !!prev.passed || passed,
            best: Math.max(prev.best || 0, score),
            version: passed ? CONTENT.version : prev.version || null,
            at: Date.now()
          }
        }
      };
    });
    setOutcome({ right, n: exercises.length, score, passed });
    setStep(total);
  };

  const advance = () => {
    const nextStep = at + 1;
    setAnswered(false);
    if (nextStep >= total) { finish(); return; }
    setStep(nextStep);
    update({ last: { lessonId, step: nextStep, results } });
  };

  const restart = () => { setStep(0); setResults({}); setAnswered(false); setOutcome(null); update({ last: null }); };

  let body;
  if (at >= total) {
    const o = outcome || { right: 0, n: exercises.length, score: status.best || 0, passed: status.passed };
    const missed = exercises.map((x, i) => ({ x, i })).filter((m) => !results[m.i]);
    const nextUp = list[idx + 1];
    body = (
      <div className="space-y-4">
        <div className={`p-4 rounded-xl border ${o.passed ? t.good : t.warn}`}>
          <div className="text-2xl font-bold">{o.right} of {o.n} correct</div>
          <div className="mt-1 text-base">
            {o.passed ? (nextUp ? 'Lesson passed. The next lesson is open.' : 'Lesson passed.') : `The pass mark is ${Math.round(PASS_MARK * 100)}%. Read the entries you missed and try again.`}
          </div>
        </div>
        {outcome && missed.length > 0 && (
          <Card>
            <div className="font-bold mb-2">To Revisit</div>
            <ul className="space-y-3">
              {missed.map((m) => (
                <li key={m.i} className="text-base leading-snug">
                  {m.x.q}
                  {ENTRY_BY_ID[m.x.entryId] && (
                    <button type="button" className={`block mt-0.5 text-sm font-semibold text-left ${t.link}`} onClick={() => go('entry', m.x.entryId)}>
                      Read: {ENTRY_BY_ID[m.x.entryId].title}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <div className={`mt-3 text-sm ${t.muted}`}>These questions return in Review after {REVIEW_STEPS.join(', ')} days.</div>
          </Card>
        )}
        <div className="flex flex-wrap gap-2">
          {o.passed && nextUp && <Btn onClick={() => go('lesson', nextUp.id)}>Next lesson <ArrowRight size={18} /></Btn>}
          <Btn kind={o.passed ? 'ghost' : undefined} onClick={restart}><RotateCcw size={18} /> Try again</Btn>
          <Btn kind="ghost" onClick={() => go('topic', lesson.topic)}>Learning path</Btn>
        </div>
      </div>
    );
  } else if (at === 0) {
    body = (
      <div className="space-y-4">
        <div className={`text-sm font-bold uppercase tracking-widest ${t.muted}`}>{topicName(lesson.topic)} · Level {lesson.level}</div>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug">{lesson.title}</h1>
        <div className={`p-3 rounded-lg border text-base ${t.info}`}><span className="font-bold">Objective: </span>{lesson.objective}</div>
        {lesson.intro && <p className="text-base leading-relaxed max-w-[70ch]">{lesson.intro}</p>}
        <Card>
          <div className="font-bold mb-2">In This Lesson</div>
          <ul className="space-y-1.5">
            {entries.map((e) => <li key={e.id} className="text-base leading-snug">{e.title}</li>)}
          </ul>
          <div className={`mt-3 text-sm ${t.muted}`}>{entries.length} entries, then {exercises.length} questions. Pass mark {Math.round(PASS_MARK * 100)}%.</div>
        </Card>
        <Btn className="w-full sm:w-auto" onClick={advance}><Play size={18} /> Start</Btn>
      </div>
    );
  } else if (exIndex < 0) {
    const entry = entries[at - 1];
    body = <EntryStep key={entry.id} entry={entry} onNext={advance} />;
  } else {
    body = (
      <div className="space-y-4">
        <div className={`text-sm font-bold uppercase tracking-widest ${t.muted}`}>Question {exIndex + 1} of {exercises.length}</div>
        <TermScope army={lessonArmy(lesson)}><Exercise key={exIndex} ex={exercises[exIndex]}
          onResult={(ok, again) => { setResults((r) => ({ ...r, [exIndex]: ok ? (again ? 'retry' : true) : false })); setAnswered(true); }} /></TermScope>
        {answered && (
          <Btn className="w-full sm:w-auto" onClick={advance}>
            {exIndex + 1 === exercises.length ? 'See the result' : 'Next question'} <ArrowRight size={18} />
          </Btn>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1"><ProgressBar value={at / total} /></div>
        <span className={`text-sm tabular-nums ${t.muted}`}>{Math.min(at + 1, total)} / {total}</span>
        <button type="button" aria-label="Leave the Lesson" onClick={() => go('topic', lesson.topic)}
          className={`w-11 h-11 rounded-lg flex items-center justify-center ${t.btn2}`}><X size={18} /></button>
      </div>
      {body}
    </div>
  );
}

// ---------- review: missed questions come back after 1, 3 and 7 days ----------
function reviewItem(key) {
  const cut = key.lastIndexOf('#');
  const lesson = LESSON_BY_ID[key.slice(0, cut)];
  const ex = lesson ? asList(lesson.exercises)[Number(key.slice(cut + 1))] : null;
  return ex && !ex.retired ? { key, lesson, ex } : null;
}

// Review holds what the learner comes back to: missed questions, and saved entries with notes (owner, 3 Dec 2026).
function ReviewView({ start }) {
  const { t, state } = useApp();
  const [sec, setSec] = useRemembered('review.sec', start || 'Questions');
  const saved = uniq(state.bookmarks.concat(Object.keys(state.notes).filter((id) => state.notes[id]))).filter((id) => ENTRY_BY_ID[id]).length;
  const due = dueReviews(state).length;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Review</h1>
      <div className="flex gap-2" role="group" aria-label="Show">
        <Chip on={sec === 'Questions'} onClick={() => setSec('Questions')}>Questions{due ? ' (' + due + ' due)' : ''}</Chip>
        <Chip on={sec === 'Saved'} onClick={() => setSec('Saved')}>Saved{saved ? ' (' + saved + ')' : ''}</Chip>
      </div>
      {sec === 'Saved' ? <SavedView /> : <ReviewQuestions />}
    </div>
  );
}

function ReviewQuestions() {
  const { t, state, update, go } = useApp();
  const [queue, setQueue] = useState(() => dueReviews(state).filter(reviewItem));
  const [pos, setPos] = useState(0);
  const [answered, setAnswered] = useState(false);
  useEffect(toTop, [pos]);
  const scheduled = Object.keys(state.review).filter(reviewItem);

  const record = (key, ok) => {
    update((s) => {
      const review = { ...s.review };
      const stepNow = (review[key] || {}).step || 0;
      if (!ok) review[key] = { due: Date.now() + REVIEW_STEPS[0] * DAY, step: 0 };
      else if (stepNow + 1 >= REVIEW_STEPS.length) delete review[key];
      else review[key] = { due: Date.now() + REVIEW_STEPS[stepNow + 1] * DAY, step: stepNow + 1 };
      return { review };
    });
    setAnswered(true);
  };

  if (queue.length === 0 || pos >= queue.length) {
    const nextDue = scheduled.length ? Math.min.apply(null, scheduled.map((k) => state.review[k].due)) : null;
    const days = nextDue ? Math.max(0, Math.ceil((nextDue - Date.now()) / DAY)) : null;
    return (
      <div className="space-y-4">
        <Card>
          <div className="text-lg font-bold">{queue.length > 0 ? 'Review complete' : 'Nothing is due'}</div>
          <p className={`mt-1 ${t.muted}`}>
            {scheduled.length === 0
              ? 'Questions you miss in a lesson are kept here and come back after ' + REVIEW_STEPS.join(', ') + ' days.'
              : `${scheduled.length} question${scheduled.length === 1 ? ' is' : 's are'} scheduled. The next is due ${days === 0 ? 'today' : 'in ' + days + ' day' + (days === 1 ? '' : 's')}.`}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {scheduled.length > 0 && (
              <Btn kind="ghost" onClick={() => { setQueue(scheduled); setPos(0); setAnswered(false); }}><RotateCcw size={18} /> Practise them now</Btn>
            )}
            <Btn onClick={() => go('home')}>Back to Learn</Btn>
          </div>
        </Card>
      </div>
    );
  }

  const item = reviewItem(queue[pos]);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold flex-1">Review</h1>
        <span className={`text-sm tabular-nums ${t.muted}`}>{pos + 1} / {queue.length}</span>
      </div>
      <ProgressBar value={pos / queue.length} />
      <div className={`text-sm ${t.muted}`}>From: {item.lesson.title}</div>
      <TermScope army={lessonArmy(item.lesson)}><Exercise key={item.key + ':' + pos} ex={item.ex} onResult={(ok, again) => record(item.key, ok && !again)} /></TermScope>
      {answered && (
        <Btn className="w-full sm:w-auto" onClick={() => { setPos(pos + 1); setAnswered(false); }}>
          {pos + 1 === queue.length ? 'Finish' : 'Next question'} <ArrowRight size={18} />
        </Btn>
      )}
    </div>
  );
}

// ==========================================
// PAGES: single entry, what's new, saved, feedback, more
// ==========================================
function legacyCopy(text) {
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch (err) {
    return false;
  }
}

function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy(text));
    }
  } catch (err) { /* fall through */ }
  return Promise.resolve(legacyCopy(text));
}

// Copy button. Where the browser blocks copying, the text is shown so it can be selected by hand.
function CopyBox({ text, label }) {
  const { t } = useApp();
  const [status, setStatus] = useState(null);
  const value = typeof text === 'function' ? null : text;
  const run = () => {
    const body = typeof text === 'function' ? text() : text;
    copyText(body).then((ok) => setStatus(ok ? 'ok' : body));
  };
  return (
    <div>
      <Btn kind="ghost" onClick={run}><Copy size={16} /> {status === 'ok' ? 'Copied' : label}</Btn>
      {status && status !== 'ok' && (
        <div className="mt-2">
          <textarea readOnly rows={6} value={value || status} onFocus={(e) => e.target.select()}
            className={`w-full rounded-lg border p-3 text-sm font-mono ${t.input}`} />
          <div className={`mt-1 text-sm ${t.muted}`}>Copying is blocked in this view. Select the text above and copy it.</div>
        </div>
      )}
    </div>
  );
}

// Close controls inside a card opened on its own page (an entry or a news item): an X in the top-right corner
// and a Close button at the foot. Both return to where the card was opened, as Back does.
function CardCloseX({ onClose }) {
  const { t } = useApp();
  return (
    <button type="button" onClick={onClose} aria-label="Close"
      className={`absolute top-2 right-2 w-10 h-10 rounded-full flex items-center justify-center ${t.btn2}`}>
      <X size={18} />
    </button>
  );
}
function CardCloseFoot({ onClose }) {
  const { t } = useApp();
  return (
    <div className={`mt-4 pt-3 border-t flex justify-end ${t.border}`}>
      <button type="button" onClick={onClose} className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-lg text-sm font-semibold ${t.btn2}`}>
        <X size={16} /> Close
      </button>
    </div>
  );
}

function EntryView({ id }) {
  const { back } = useApp();
  const entry = ENTRY_BY_ID[id];
  if (!entry) return <Empty>This entry has not been added yet.</Empty>;
  return <EntryCard entry={entry} startOpen onClose={back} />;
}

// ---------- what's new ----------
const CHANGE_KINDS = {
  new: { label: 'New', tone: 'good' },
  updated: { label: 'Updated', tone: 'info' },
  corrected: { label: 'Corrected', tone: 'warn' },
  withdrawn: { label: 'Withdrawn', tone: 'bad' }
};

// Groups a release's changes by topic (course order), so a long release reads as a short list of dropdowns.
const groupChanges = (changes) => {
  const by = {};
  asList(changes).forEach((c) => { const k = c.topic || '_general'; (by[k] = by[k] || []).push(c); });
  const order = ALL_TOPICS.map((x) => x.key);
  return Object.keys(by)
    .sort((a, b) => (order.indexOf(a) === -1 ? 999 : order.indexOf(a)) - (order.indexOf(b) === -1 ? 999 : order.indexOf(b)))
    .map((k) => ({ key: k, name: k === '_general' ? 'General' : topicName(k), items: by[k] }));
};
const kindCounts = (items) => Object.keys(CHANGE_KINDS)
  .map((k) => ({ k, n: items.filter((c) => c.kind === k).length }))
  .filter((x) => x.n > 0);

// One card per dated update, newest first. A release with an `updates` list splits into one card per date
// (its changes matched by date); a release without one is a single card on its release date.
const NEWS_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const newsDate = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); return m ? (+m[3]) + ' ' + NEWS_MONTHS[+m[2] - 1] + ' ' + m[1] : (d || ''); };
const datedUpdates = () => {
  const out = [];
  CHANGELOG.forEach((r) => {
    const changes = asList(r.changes);
    const ups = asList(r.updates);
    if (!ups.length) { out.push({ version: r.version, date: r.date, items: r.summary ? [r.summary] : [], changes }); return; }
    const dates = new Set(ups.map((u) => u.date));
    ups.forEach((u) => out.push({ version: r.version, date: u.date, items: asList(u.items).length ? u.items : (u.note ? [u.note] : []), changes: changes.filter((c) => (c.date || r.date) === u.date) }));
    const loose = {};
    changes.filter((c) => !dates.has(c.date || r.date)).forEach((c) => { const d = c.date || r.date; (loose[d] = loose[d] || []).push(c); });
    Object.keys(loose).forEach((d) => out.push({ version: r.version, date: d, items: [], changes: loose[d] }));
  });
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (a.version < b.version ? 1 : -1)));
};

function ChangeItem({ c }) {
  const { t, go } = useApp();
  const kind = CHANGE_KINDS[c.kind] || { label: c.kind || 'Change', tone: 'info' };
  const entry = ENTRY_BY_ID[c.entryId];
  return (
    <li className="flex gap-3">
      <span className="shrink-0 pt-0.5"><Tag tone={kind.tone}>{kind.label}</Tag></span>
      <span className="min-w-0 text-sm sm:text-base leading-snug">
        {entry ? (
          <button type="button" className={`font-semibold text-left ${t.link}`} onClick={() => go('entry', entry.id)}>{entry.title}</button>
        ) : <span className="font-semibold">{c.title || (c.topic ? topicName(c.topic) : 'General')}</span>}
        {(!entry || !/^New entry:/.test(c.summary || '')) && <span className="block">{c.summary}</span>}
      </span>
    </li>
  );
}

// Coming Next (owner, 4 Dec 2026): planned updates, month by month, like What's New but ahead. Plans, not promises.
const COMING_KIND = { army: { label: 'New Army', tone: 'good' }, conflict: { label: 'Conflicts', tone: 'warn' }, update: { label: 'Update', tone: 'info' }, feature: { label: 'Feature', tone: 'info' } };
function ComingView() {
  const { t, go } = useApp();
  const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const name = (m) => FULL[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4);
  const months = asList(ROADMAP).slice().sort((a, b) => a.month.localeCompare(b.month));
  const [open, setOpen] = useRemembered('coming.open', months[0] ? months[0].month : null);
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Coming Next</h1>
        <p className={`mt-1 ${t.muted}`}>What we are working on, month by month. Plans may change; each item moves to What's New the day it goes live.</p>
      </div>
      <div className={`rounded-xl border p-4 ${t.card}`}>
        <div className={`text-xs mb-3 ${t.muted}`}>Tap a month to see what is planned.</div>
        <ol className={`border-l-2 pl-4 space-y-1 ${t.border}`}>
          {months.map((m) => {
            const on = open === m.month;
            const armies = m.items.filter((x) => x.kind === 'army').map((x) => x.title);
            return (
              <li key={m.month} className="relative">
                <span className={`absolute -left-[23px] top-3 w-3 h-3 rounded-full ${on ? 'bg-amber-500 ring-4 ring-amber-500/30' : 'bg-teal-500'}`} />
                <div className={`rounded-lg ${on ? t.info : ''}`}>
                  <button type="button" onClick={() => setOpen(on ? null : m.month)} aria-expanded={on} className="w-full text-left px-2 py-1.5">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-bold">{name(m.month)}</span>
                      <ChevronDown size={14} className={`shrink-0 transition-transform ${on ? 'rotate-180' : ''} ${t.muted}`} />
                      {armies.map((a) => <Tag key={a} tone="good">New Army: {a}</Tag>)}
                    </span>
                  </button>
                  {on && (
                    <ul className="px-2 pb-3 space-y-2.5">
                      {m.items.map((x, i) => {
                        const k = COMING_KIND[x.kind] || COMING_KIND.update;
                        return (
                          <li key={i} className="flex gap-2.5">
                            <span className="shrink-0 pt-0.5"><Tag tone={k.tone}>{k.label}</Tag></span>
                            <span className="min-w-0 text-sm sm:text-base leading-snug"><span className="font-semibold block">{x.title}</span><TermText text={x.text} /></span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex flex-wrap gap-2"><Btn onClick={() => go('news')}><Star size={16} /> What's New</Btn><Btn onClick={() => go('feedback')}>Suggest an Army or Topic</Btn></div>
    </div>
  );
}

function NewsView() {
  const { t, state, update, go } = useApp();
  const unread = isNewer(CONTENT.version, state.seenVersion);
  const all = datedUpdates();
  // Month chips, newest first; the newest month is shown first. 'All' lists every date.
  const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monthOf = (d) => (d || '').slice(0, 7);
  const monthName = (m) => FULL_MONTHS[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4);
  const months = [...new Set(all.map((r) => monthOf(r.date)))].sort().reverse();
  const [month, setMonth] = useRemembered('news.month', months[0] || 'All');
  const records = month === 'All' ? all : all.filter((r) => monthOf(r.date) === month);
  const keyOf = (r) => r.version + '@' + r.date;
  // Newest update open, older ones closed; every topic group starts closed.
  const [openVer, setOpenVer] = useRemembered('news.open', all[0] ? [keyOf(all[0])] : []);
  const [openGroup, setOpenGroup] = useRemembered('news.group', []);
  const flip = (list, set, k) => set(list.includes(k) ? list.filter((x) => x !== k) : list.concat(k));
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">What's New</h1>
        <p className={`mt-1 ${t.muted}`}>Content version {CONTENT.version}, released {CONTENT.released}. Content is reviewed against open sources.</p>
        {asList(ROADMAP).length > 0 && <button type="button" onClick={() => go('coming')} className={`mt-1 text-sm font-semibold ${t.link}`}>See What Is Coming Next</button>}
      </div>
      <UpdateDue />
      {months.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by month">
          {months.map((m) => (
            <Chip key={m} on={month === m} onClick={() => setMonth(m)}>{monthName(m)} ({all.filter((r) => monthOf(r.date) === m).length})</Chip>
          ))}
          <Chip on={month === 'All'} onClick={() => setMonth('All')}>All</Chip>
        </div>
      )}
      {unread && (
        <Card>
          <div className="font-bold">New and Updated labels are showing in Explore</div>
          <p className={`mt-1 text-sm ${t.muted}`}>They stay until you mark this release as read.</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Btn onClick={() => update({ seenVersion: CONTENT.version })}><Check size={18} /> Mark as Read</Btn>
          </div>
        </Card>
      )}
      {/* A timeline like the conflicts' (owner, 4 Dec 2026): dates only; tap one for its changes, one line each. */}
      <div className={`rounded-xl border p-4 ${t.card}`}>
        <div className={`text-xs mb-3 ${t.muted}`}>Tap a date to see what changed.</div>
        <ol className={`border-l-2 pl-4 space-y-1 ${t.border}`}>
          {records.map((r) => {
            const rk = keyOf(r);
            const on = openVer.includes(rk);
            const groups = groupChanges(r.changes);
            return (
              <li key={rk} className="relative">
                <span className={`absolute -left-[23px] top-3 w-3 h-3 rounded-full ${on ? 'bg-amber-500 ring-4 ring-amber-500/30' : 'bg-teal-500'}`} />
                <div className={`rounded-lg ${on ? t.info : ''}`}>
                  <button type="button" onClick={() => flip(openVer, setOpenVer, rk)} aria-expanded={on} className="w-full text-left px-2 py-1.5">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-bold">{newsDate(r.date)}</span>
                      <ChevronDown size={14} className={`shrink-0 transition-transform ${on ? 'rotate-180' : ''} ${t.muted}`} />
                      <Tag>Version {r.version}</Tag>
                    </span>
                  </button>
                  {on && (
                    <div className="px-2 pb-3 space-y-3">
                      {asList(r.items).length > 0 && (
                        <ul className="space-y-1.5 list-disc pl-5 marker:text-teal-500">
                          {r.items.map((line, i) => <li key={i} className="text-sm sm:text-base leading-relaxed max-w-[70ch]"><TermText text={line} /></li>)}
                        </ul>
                      )}
                      {groups.length > 0 && (
                        <div className="space-y-2">
                          <div className={`text-xs font-bold uppercase tracking-wide ${t.muted}`}>{r.changes.length} {r.changes.length === 1 ? 'Entry' : 'Entries'} by Topic</div>
                          {groups.map((g) => {
                            const gk = rk + '|' + g.key;
                            const gOpen = openGroup.includes(gk);
                            return (
                              <div key={g.key} className={`rounded-lg border ${t.card}`}>
                                <button type="button" onClick={() => flip(openGroup, setOpenGroup, gk)} aria-expanded={gOpen}
                                  className="w-full text-left px-3 py-2.5 flex items-center gap-2">
                                  <span className="min-w-0 flex-1 font-semibold text-sm">{g.name}</span>
                                  <span className="flex flex-wrap justify-end gap-1">
                                    {kindCounts(g.items).map((x) => <Tag key={x.k} tone={CHANGE_KINDS[x.k].tone}>{x.n} {CHANGE_KINDS[x.k].label}</Tag>)}
                                  </span>
                                  <ChevronDown size={18} aria-hidden="true" className={`shrink-0 transition-transform ${t.faint} ${gOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {gOpen && (
                                  <ul className="px-3 pb-3 space-y-2.5">
                                    {g.items.map((c, i) => <ChangeItem key={i} c={c} />)}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// ---------- equipment look-up: photos and specifications ----------
const specsUrl = (q) => 'https://en.wikipedia.org/w/index.php?search=' + encodeURIComponent(q);
const photosUrl = (q) => 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q);
const specsFor = (name) => {
  const s = EQUIPMENT_SPECS[name];
  return s && s.same ? EQUIPMENT_SPECS[s.same] : s;
};

// Photo and short summary from Wikipedia, fetched only when a learner opens a system.
// Uses the exact article title in EQUIPMENT_SPECS (w), never a free search, so it cannot
// pull an unrelated article. Returns null when offline, blocked or missing; links stay as fallback.
const WIKI_CACHE = {};
function wikiLookup(title) {
  const q = title;
  if (!WIKI_CACHE[q]) {
    const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1'
      + '&titles=' + encodeURIComponent(q)
      + '&prop=pageimages%7Cextracts%7Cinfo&inprop=url&piprop=thumbnail&pithumbsize=640'
      + '&exintro=1&explaintext=1&exsentences=3';
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, 8000);
    WIKI_CACHE[q] = fetch(url, ctl ? { signal: ctl.signal } : undefined)
      .then((r) => { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then((j) => {
        const pages = j && j.query && j.query.pages ? Object.values(j.query.pages) : [];
        const pg = pages[0];
        if (!pg || !pg.title || pg.missing !== undefined || pg.invalid !== undefined) return null;
        return {
          title: pg.title,
          url: pg.fullurl || 'https://en.wikipedia.org/wiki/' + encodeURIComponent(pg.title.replace(/ /g, '_')),
          img: pg.thumbnail && pg.thumbnail.source ? pg.thumbnail.source : '',
          extract: pg.extract || ''
        };
      })
      .catch(() => { delete WIKI_CACHE[q]; return null; })
      .finally(() => clearTimeout(timer));
  }
  return WIKI_CACHE[q];
}

// Equipment card, opened on its own page from an entry or news item: photo and summary from Wikipedia,
// key figures from this app's sources, and outside search links. Close returns to the card it came from.
// ---------- short videos ----------
// The same clips serve a system listed under another name.
// Systems that share another system's clips (same equipment under another name), so no equipment shows more than two.
const VIDEO_SAME = { 'M777': 'M777A2', 'K9A2': 'K9 Thunder', 'K9PL / K9': 'K9 Thunder', 'XM1776 (K9)': 'K9 Thunder', 'PHL-16': 'PHL-191 / PHL-16' };
const reviewMode = () => { try { return /[?&]review\b/.test(window.location.search); } catch (e) { return false; } };
// A clip may carry army: the army whose own version it shows (owner, 4 Dec 2026). Asked for an army, its clips come first,
// then clips with no army; another army's own clips come last.
const videosFor = (n, army) => {
  const list = asList(VIDEO_LINKS[n] || VIDEO_LINKS[VIDEO_SAME[n]]).filter((c) => c.ok || reviewMode());
  if (!army) return list.filter((c) => !c.army).concat(list.filter((c) => c.army));
  const rank = (c) => (c.army === army ? 0 : !c.army ? 1 : 2);
  return list.slice().sort((x, y) => rank(x) - rank(y));
};
const armyName = (n, army) => { const sp = EQUIPMENT_SPECS[n]; return (army && sp && sp.names && sp.names[army]) || n; };

// One clip: a still image until tapped, so nothing loads from YouTube (data, cookies) unless the learner asks.
function VideoClip({ c, army }) {
  const { t } = useApp();
  const [play, setPlay] = useState(false);
  const watchUrl = 'https://www.youtube.com/watch?v=' + c.v + (c.s ? '&t=' + c.s + 's' : '');
  return (
    <div className={`rounded-lg border overflow-hidden ${t.border} ${t.card}`}>
      <div className="relative w-full bg-black" style={{ aspectRatio: '16 / 9' }}>
        {play ? (
          <iframe className="absolute inset-0 w-full h-full" title={c.t}
            src={'https://www.youtube-nocookie.com/embed/' + c.v + '?autoplay=1&rel=0&playsinline=1&hl=en' + (c.lang ? '&cc_load_policy=1&cc_lang_pref=en' : '') + (c.s ? '&start=' + c.s : '')}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          c.warn ? (
            <button type="button" onClick={() => setPlay(true)} className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-2 bg-slate-900 text-white px-4 text-center" aria-label={'Combat footage. Play: ' + c.t}>
              <span className="rounded-full bg-red-700 p-3"><Play size={22} /></span>
              <span className="text-sm font-semibold">Combat Footage: Tap to Play</span>
            </button>
          ) : (
          <button type="button" onClick={() => setPlay(true)} className="absolute inset-0 w-full h-full group" aria-label={'Play: ' + c.t}>
            <img src={'https://i.ytimg.com/vi/' + c.v + '/hqdefault.jpg'} alt="" loading="lazy" className="w-full h-full object-cover opacity-90 group-hover:opacity-100" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-full bg-black/70 p-3 text-white"><Play size={26} /></span>
            </span>
          </button>
          )
        )}
      </div>
      <div className="p-3 text-sm space-y-1">
        {(!c.ok || c.warn) && <div className="flex flex-wrap gap-1.5">
          {!c.ok && <Tag tone="info">Pending Review</Tag>}
          {c.warn && <Tag tone="bad">Combat footage</Tag>}
        </div>}
        <div className="font-semibold leading-snug">{c.en || c.t}</div>
        {c.en && c.en !== c.t && <div className={`text-xs ${t.muted}`}>Original title: {c.t}</div>}
        <div className={`text-xs ${t.muted}`}>{c.lang ? <span className="font-semibold">In {c.lang} · </span> : null}{c.ch} · YouTube</div>
        {c.w && <div className="text-sm"><span className="font-semibold">Watch for: </span>{c.w}</div>}
        {c.warn && <div className="text-xs font-medium">{c.warn}</div>}
        {c.note && <div className={`text-xs ${t.muted}`}>{c.note}</div>}
        <a href={watchUrl} target="_blank" rel="noreferrer" className={`text-xs underline underline-offset-2 ${t.link}`}>Open on YouTube</a>
      </div>
    </div>
  );
}

// Review mode: every clip not yet approved, numbered, in one list.
const pendingVideos = () => {
  const out = [];
  Object.keys(VIDEO_LINKS).sort((a, b) => a.localeCompare(b)).forEach((n) => VIDEO_LINKS[n].forEach((c) => { if (!c.ok) out.push({ n, c }); }));
  // Combat footage last, in its own section.
  return out.filter((x) => !x.c.warn).concat(out.filter((x) => x.c.warn));
};
function VideoReview() {
  const { t } = useApp();
  const list = pendingVideos();
  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-xl font-bold">Video Review</h2>
        <p className={`mt-1 text-base ${t.muted}`}>{list.length} clips are waiting. Watch each one, then send Claude the numbers to drop; the rest are switched on for all learners. Only you see this list (it needs ?review in the address).</p>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {list.map(({ n, c }, i) => (
          <div key={n + c.v} className="min-w-0 contents">
            {c.warn && (i === 0 || !list[i - 1].c.warn) && (
              <div className={`sm:col-span-2 p-3 rounded-lg border text-sm ${t.bad}`}>
                <span className="font-bold">Combat footage ({list.filter((x) => x.c.warn).length} clips).</span> Real strikes from the war in Ukraine, published by a party to the conflict or unverified. They show no preview image. Approve only those you judge fit for learners; approved ones keep the warning.
              </div>
            )}
            <div className="min-w-0">
            <div className="text-sm font-bold mb-1">#{i + 1} · {n}</div>
            <VideoClip c={c} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Library > Videos: every approved clip, filtered by army and weapon type. A tile opens the system's card on its Watch tab.
const VIDEO_TYPES = ['Guns and Howitzers', 'Mortars', 'Rockets and Missiles', 'Drones and Loitering Munitions', 'Ammunition',
  'Sensors and Targeting', 'Command and Control', 'Air Defence', 'Support Vehicles', 'Armoured Vehicles'];
const kitQuery = (n) => {
  for (const list of Object.values(EQUIPMENT_LINKS)) { const k = list.find((x) => x.n === n); if (k) return k.q; }
  for (const it of DEVELOPMENTS.items) { const k = asList(it.equipment).find((x) => x.n === n); if (k) return k.q; }
  return n;
};
// Country pills for a system: the armies it serves with (coloured dot for the armies in this app,
// "Others · Germany" for any other army) and, when different, the country that designed it.
const MAIN_ARMIES = () => Object.keys(COUNTRY_COLOUR);
// "Israel (reported)" counts under Israel; "Not disclosed" / "Not stated" counts under none and shows no pill.
const originsOf = (o) => String(o || '').replace(/\s*\(reported\)/gi, '').split(/, | and /).filter((x) => x && !/^Not /.test(x));
function CountryPills({ n, kind }) {
  const { t } = useApp();
  const m = VIDEO_META[n];
  if (!m) return null;
  const pill = `inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border text-[11px] leading-tight font-medium ${t.chip}`;
  const main = MAIN_ARMIES();
  return (
    <div className="flex flex-wrap gap-1">
      {m.c.map((cty) => (
        <span key={cty} className={pill} title={main.includes(cty) ? 'Army: ' + cty : 'Army not yet in this app: ' + cty}>
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: COUNTRY_COLOUR[cty] || '#94a3b8' }} />
          {main.includes(cty) ? cty : 'Others · ' + cty}
        </span>
      ))}
      {originsOf(m.o).length > 0 && !m.c.some((cty) => originsOf(m.o).includes(cty)) && (
        <span className={`${pill} border-dashed`} title="Country that designed it">Designed in {m.o}</span>
      )}
      {kind && m.k && <span className={pill}>{m.k}</span>}
    </div>
  );
}

function VideoLibrary() {
  const { t, go } = useApp();
  const [country, setCountry] = useRemembered('videos.country', null);
  const [kind, setKind] = useRemembered('videos.kind', null);
  const [q, setQ] = useRemembered('videos.q', '');
  const needle = q.trim().toLowerCase();
  const all = [];
  Object.keys(VIDEO_LINKS).sort((a, b) => a.localeCompare(b)).forEach((n) => {
    const m = VIDEO_META[n] || { c: ['Others'], k: '', o: '' };
    const clips = videosFor(n, country && country !== 'Others' ? country : null); if (clips.length) all.push({ n, c: clips[0], m, count: clips.length }); // one tile per system; with a Country picked, that army's own clip leads
  });
  // A clip filed under two systems (e.g. a gun and its resupply vehicle) is shown once.

  // Country: one of the eight armies matches a system it uses or designed (NASAMS, Norway and US, is under United States);
  // Others matches a system serving with any other army.
  const main = MAIN_ARMIES();
  const countries = main.filter((c) => all.some((x) => x.m.c.includes(c) || originsOf(x.m.o).includes(c))).sort(byCountry).concat(['Others']);
  const inCountry = (x) => country === 'Others' ? x.m.c.some((c) => !main.includes(c)) : (x.m.c.includes(country) || originsOf(x.m.o).includes(country));
  const list = all.filter((x) => (!country || inCountry(x)) && (!kind || x.m.k === kind) &&
    (!needle || (x.n + ' ' + armyName(x.n, country) + ' ' + x.c.t + ' ' + x.c.ch).toLowerCase().includes(needle)))
    .sort((a, b) => byKitName(armyName(a.n, country), armyName(b.n, country)));
  const systems = new Set(list.map((x) => x.n)).size;
  return (
    <div className="space-y-3">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a system or video"
        className={`w-full min-h-[44px] rounded-lg border px-3 text-base ${t.input}`} />
      <div className="flex flex-wrap gap-2">
        <Pick label="Country" value={country} onChange={setCountry} options={countries} />
        <Pick label="Weapon Type" value={kind} onChange={setKind} options={VIDEO_TYPES.filter((k) => all.some((x) => x.m.k === k))} />
      </div>
      <div className={`text-xs ${t.faint}`}>Country shows what that army uses (in service, ordered or on trial) and what that country designed. “Others · Germany” marks an army not yet in this app.</div>
      <div className={`flex items-center justify-between text-sm ${t.muted}`}>
        <span>{list.length} systems · {list.reduce((a, x) => a + x.count, 0)} videos</span>
        {(country || kind || needle) && <button type="button" className={`font-semibold ${t.link}`} onClick={() => { setCountry(null); setKind(null); setQ(''); }}>Clear filters</button>}
      </div>
      {list.length === 0 ? <Empty>No video matches. Clear a filter or try another word.</Empty> : (
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {list.map(({ n, c, m, count }) => (
            <button key={n + c.v} type="button" onClick={() => go('kit', { n, q: kitQuery(n), tab: 'watch', army: country && country !== 'Others' ? country : undefined })}
              className={`text-left rounded-xl border overflow-hidden min-w-0 ${t.border} ${t.card}`}>
              <div className="relative w-full bg-black" style={{ aspectRatio: '16 / 9' }}>
                {c.warn ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-slate-900 text-white text-xs font-semibold text-center px-2">
                    <span className="rounded-full bg-red-700 p-2"><Play size={16} /></span>Combat footage
                  </div>
                ) : (
                  <>
                    <img src={'https://i.ytimg.com/vi/' + c.v + '/mqdefault.jpg'} alt="" loading="lazy" className="w-full h-full object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center"><span className="rounded-full bg-black/70 p-2 text-white"><Play size={18} /></span></span>
                  </>
                )}
                {count > 1 && <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 text-white text-xs font-semibold px-1.5 py-0.5">{count} videos</span>}
              </div>
              <div className="p-2.5 sm:p-3">
                <div className="font-bold text-sm sm:text-base leading-snug break-words">{armyName(n, country)}</div>
                <div className="text-xs sm:text-sm leading-snug line-clamp-2 mt-0.5">{c.en || c.t}</div>
                {c.lang && <div className={`text-xs mt-0.5 font-semibold ${t.muted}`}>In {c.lang}</div>}
                <div className={`text-xs mt-1 ${t.muted} truncate`}>{c.ch}</div>
                <div className="mt-1.5"><CountryPills n={n} kind /></div>
              </div>
            </button>
          ))}
        </div>
      )}
      <div className={`text-xs ${t.faint}`}>Videos play from YouTube. Their content and any claims in them are the uploader’s, not this app’s.</div>
    </div>
  );
}

function KitVideos({ clips, army }) {
  const { t } = useApp();
  if (!clips.length) return null;
  return (
    <div>
      <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${t.muted}`}>Watch</div>
      <div className="grid grid-cols-1 gap-3">
        {clips.map((c) => <VideoClip key={c.v} c={c} army={army} />)}
      </div>
      {clips.some((c) => c.lang) && <div className={`mt-1 text-xs ${t.muted}`}>Not in English? Captions start in English where YouTube has them. Otherwise tap CC, then Settings › Subtitles › Auto-translate › English.</div>}
      <div className={`mt-1 text-xs ${t.faint}`}>Videos play from YouTube. Their content and any claims in them are the uploader’s, not this app’s.</div>
    </div>
  );
}

function KitCard({ k, onClose }) {
  const { t, go } = useApp();
  const [wiki, setWiki] = useState('idle');
  const [imgFail, setImgFail] = useState(false);
  const spec = specsFor(k.n);
  const noPhoto = !(spec && spec.w);
  useEffect(() => {
    if (noPhoto) return;
    setWiki('loading');
    wikiLookup(spec.w).then((res) => setWiki(res));
  }, [k.n]);
  // Each army's own published figures where they differ (byArmy); otherwise the original figures (P38).
  // Related reading that is not this card's figures (owner, 3 Dec 2026), folded like Sources.
  const [showRel, setShowRel] = useState(false);
  const byArmy = (spec && spec.byArmy) || {};
  const armies = Object.keys(byArmy).sort(byCountry);
  const origin = VIDEO_META[k.n] && VIDEO_META[k.n].o;
  const [view, setView] = useState(k.army && byArmy[k.army] ? k.army : '');
  const rows = view && byArmy[view] ? asList(byArmy[view].r) : spec ? asList(spec.r) : [];
  const usersOf = VIDEO_META[k.n] ? asList(VIDEO_META[k.n].c) : [];
  const noOwn = k.army && !byArmy[k.army] && usersOf.includes(k.army) && k.army !== origin;
  const hasPhoto = wiki && typeof wiki === 'object' && wiki.img && !imgFail;
  // Videos sit beside the photo and figures on wider screens; on phones a tab switches between them.
  const clips = videosFor(k.n, k.army);
  const [tab, setTab] = useState(k.tab === 'watch' ? 'watch' : 'info');
  const wide = typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(min-width: 768px)').matches;
  const split = clips.length > 0 && wide;
  const showInfo = !clips.length || wide || tab === 'info';
  const showWatch = clips.length > 0 && (wide || tab === 'watch');
  // No photo from an official source (no article on file, or none could be shown): the first approved video stands in.
  const photoless = noPhoto || (wiki !== 'loading' && wiki !== 'idle' && !hasPhoto);
  const watchRef = useRef(null);
  const toVideo = () => { if (!wide) setTab('watch'); else if (watchRef.current) watchRef.current.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
  const still = clips[0];
  return (
    <Card className="relative">
      <CardCloseX onClose={onClose} />
      <div className="pr-12">
        <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>Equipment</div>
        {/* P49: the army's own name for the system when it differs (Singapore: TPQ-53 for the US AN/TPQ-53). */}
        <h2 className="text-xl sm:text-2xl font-bold leading-snug mt-0.5">{(spec && spec.names && k.army && spec.names[k.army]) || k.n}</h2>
        {spec && spec.names && k.army && spec.names[k.army] && <div className={`text-sm ${t.muted}`}>{k.army}'s name · also known as {k.n}</div>}
        {spec && spec.t && <div className={`mt-0.5 text-sm ${t.muted}`}>{spec.t}</div>}
        {VIDEO_META[k.n] && <div className="mt-2"><CountryPills n={k.n} kind /></div>}
      </div>
      {clips.length > 0 && !wide && (
        <div className={`mt-3 grid grid-cols-2 gap-1 p-1 rounded-lg ${t.soft}`} role="tablist">
          {[['info', 'Overview'], ['watch', 'Watch (' + clips.length + ')']].map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-semibold ${tab === id ? t.card + ' shadow-sm' : t.muted}`}>
              {id === 'watch' && <Play size={14} />}{label}
            </button>
          ))}
        </div>
      )}
      <div className={split ? 'mt-4 grid grid-cols-2 gap-5 items-start' : 'mt-4'}>
      {showInfo && <div className="space-y-4 min-w-0">
        {!noPhoto && wiki === 'loading' && (
          <div className={`text-sm ${t.faint}`}>Loading photo from Wikipedia…</div>
        )}
        {!noPhoto && hasPhoto && (
          <figure>
            <img src={wiki.img} alt={'Photo: ' + wiki.title} loading="lazy" onError={() => setImgFail(true)}
              className={`w-full max-h-80 object-contain rounded ${t.soft}`} />
            <figcaption className={`mt-1 text-xs ${t.faint}`}>
              Photo and summary: Wikipedia, “{wiki.title}”.{' '}
              <a href={wiki.url} target="_blank" rel="noreferrer" className={`underline underline-offset-2 ${t.link}`}>Open article</a>.
              {' '}The article may cover the wider family of this system.
            </figcaption>
          </figure>
        )}
        {!noPhoto && wiki && typeof wiki === 'object' && wiki.extract && (
          <p className={`text-base leading-relaxed max-w-[70ch] ${t.muted}`}>{wiki.extract}</p>
        )}
        {photoless && still && (
          <figure>
            <button type="button" onClick={toVideo} aria-label={'Watch the video: ' + (still.en || still.t)}
              className={`relative block w-full aspect-video rounded overflow-hidden group ${t.soft}`}>
              <img src={'https://i.ytimg.com/vi/' + still.v + '/hqdefault.jpg'} alt="" loading="lazy" className="w-full h-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-black/60 text-white flex items-center justify-center group-hover:bg-black/75"><Play size={26} /></span>
              </span>
            </button>
            <figcaption className={`mt-1 text-xs ${t.faint}`}>
              No photo from an official source in this app yet. This still is from the video “{still.en || still.t}” ({still.ch}).{' '}
              <button type="button" onClick={toVideo} className={`font-semibold underline underline-offset-2 ${t.link}`}>Watch {clips.length > 1 ? 'the ' + clips.length + ' videos' : 'the video'}</button> to see it in use.
            </figcaption>
          </figure>
        )}
        {photoless && !still && !(spec && spec.op) && (
          <div className={`text-sm p-3 rounded-lg border ${t.info}`}>No photo from an official source in this app yet, and no video. Use Search Wikipedia or Google Images below to see it.</div>
        )}
        {photoless && spec && spec.op && (
          <div className={`text-sm p-3 rounded-lg border ${t.info}`}>
            <span className="font-semibold">Official photo{spec.op.length > 1 ? 's' : ''}</span> (opens outside the app):{' '}
            {spec.op.map((x, i) => <span key={i}>{i ? '; ' : ''}<a href={x.url} target="_blank" rel="noreferrer" className={`italic underline ${t.link}`}>{x.title}</a> ({x.publisher}, {x.year})</span>)}.
          </div>
        )}
        <div>
          <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${t.muted}`}>Key Figures{view ? ': ' + view : ''}</div>
          {armies.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-2" role="group" aria-label="Figures for">
              <span className={`text-xs ${t.muted}`}>Figures for:</span>
              <Chip on={!view} onClick={() => setView('')}>{origin ? 'Original (' + origin + ')' : 'Original'}</Chip>
              {armies.map((a) => <Chip key={a} on={view === a} onClick={() => setView(a)}><span className="inline-flex items-center gap-1"><CountryFlag country={a} size={10} />{a}</span></Chip>)}
            </div>
          )}
          {noOwn && !view && <div className={`mb-2 text-xs ${t.muted}`}>No figures published by {k.army} were found in open sources, so these are the original figures. {k.army}'s own may differ.</div>}
          {rows.length ? (
            <table className="w-full text-sm">
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={`border-t ${t.border}`}>
                    <th scope="row" className="text-left align-top font-semibold pr-3 py-1.5 w-1/3">{row[0]}</th>
                    <td className="align-top py-1.5">{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className={`text-sm ${t.muted}`}>No figures in this app’s sources yet.</div>
          )}
          <div className={`mt-1 text-xs ${t.faint}`}>From this app’s own sources. “(reported)” marks a press or vendor figure. A figure not listed is not stated in our sources.</div>
          {view && byArmy[view] && (
            <div className={`mt-1 text-xs ${t.muted}`}>
              {view} figures from {byArmy[view].src && ENTRY_BY_ID[byArmy[view].src]
                ? <button type="button" className={`underline ${t.link}`} onClick={() => go('entry', byArmy[view].src)}>{ENTRY_BY_ID[byArmy[view].src].title}</button>
                : asList(byArmy[view].sources).map((x, i) => <span key={i}>{i ? '; ' : ''}<a href={x.url} target="_blank" rel="noreferrer" className={`italic underline ${t.link}`}>{x.title}</a> ({x.publisher}, {x.year})</span>)}.
            </div>
          )}
        </div>
        {spec && asList(spec.rel).length > 0 && (
          <div className="text-sm">
            <button type="button" onClick={() => setShowRel(!showRel)} aria-expanded={showRel} className={`inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest ${t.muted}`}>
              Related ({asList(spec.rel).length}) <ChevronDown size={14} className={showRel ? 'rotate-180' : ''} />
            </button>
            {showRel && (
              <ul className="mt-1 space-y-1.5">
                {asList(spec.rel).map((x, i) => (
                  <li key={i}><a href={x.url} target="_blank" rel="noreferrer" className={`italic underline ${t.link}`}>{x.title}</a> ({x.publisher}, {x.year}){x.note && <div className={`text-xs ${t.muted}`}>{x.note}</div>}</li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div className="text-sm">
          <a href={specsUrl(k.q)} target="_blank" rel="noreferrer" className={`underline underline-offset-2 ${t.link}`}>Search Wikipedia</a>
          {' · '}
          <a href={photosUrl(k.q)} target="_blank" rel="noreferrer" className={`underline underline-offset-2 ${t.link}`}>Google Images</a>
          <span className={t.faint}> (opens outside the app, not checked)</span>
        </div>
      </div>}
      {showWatch && <div ref={watchRef} className={`min-w-0 scroll-mt-20 ${split ? 'sticky top-20' : ''}`}><KitVideos clips={clips} army={k.army} /></div>}
      </div>
      <CardCloseFoot onClose={onClose} />
    </Card>
  );
}

// The equipment named in an entry or news item: one button per system; each opens its own card.
function KitLinks({ kit }) {
  const { t, go } = useApp();
  const scope = useContext(TermScopeCtx);
  const all = asList(kit);
  // Systems already linked in the card's text are left out here.
  const rest = all.filter((k) => !(scope && scope.owners && scope.owners.has('kit:' + k.n)));
  if (!rest.length) return null;
  return (
    <div className={`p-3 rounded-lg text-sm ${t.soft}`}>
      <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.muted}`}>{rest.length < all.length ? 'Other Equipment' : 'Equipment: Photo and Key Figures'}</div>
      <div className="grid grid-cols-2 gap-2">
        {rest.map((k, i) => {
          const spec = specsFor(k.n);
          return (
            <button key={k.n + i} type="button" onClick={() => go('kit', { n: k.n, q: k.q, army: scope && scope.army })}
              className={`flex items-start justify-between gap-2 text-left rounded-lg border px-3 py-2 min-w-0 ${t.border} ${t.card}`}>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{k.n}</span>
                {spec && spec.t && <span className={`block text-xs ${t.muted} line-clamp-2`}>{spec.t}</span>}
              </span>
              <ChevronRight size={16} className={`shrink-0 mt-0.5 ${t.muted}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------- developments: curated news with analysis ----------
function DevelopmentCard({ item, startOpen, onClose }) {
  const { t, go } = useApp();
  const [open, setOpen] = useState(!!startOpen);
  return (
    <TermScope kit={item.equipment} army={item.country}>
    <Card className={onClose ? 'relative' : ''}>
      {onClose && <CardCloseX onClose={onClose} />}
      <button type="button" onClick={() => setOpen(!open)} className={`w-full text-left ${onClose ? 'pr-12' : ''}`}>
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          <Tag>{item.date.length === 4 ? item.date + ', month not stated' : item.date}</Tag>
          <Tag>{item.country}</Tag>
          <Tag>{item.topic}</Tag>
          <ConfBadge value={item.confidence} />
        </div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg sm:text-xl font-bold leading-snug"><KitTitle text={item.headline} /></h3>
          {!onClose && <ChevronDown size={20} className={`shrink-0 mt-1 transition-transform ${open ? 'rotate-180' : ''} ${t.muted}`} />}
        </div>
        {!open && <p className={`mt-1.5 text-base leading-relaxed max-w-[70ch] line-clamp-2 sm:line-clamp-none ${t.muted}`}>{asList(item.what)[0]}</p>}
      </button>
      {open && (
        <div className="mt-4 space-y-4">
          <div className={`pl-4 border-l-4 ${t.what}`}>
            <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.whatT}`}>What Happened</div>
            <ul className="space-y-2">
              {asList(item.what).map((line, i) => <li key={i} className="text-base leading-relaxed max-w-[70ch]"><TermText text={line} /></li>)}
            </ul>
          </div>
          <div className={`pl-4 border-l-4 ${t.why}`}>
            <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.whyT}`}>So What (Analysis)</div>
            <ul className="space-y-2">
              {asList(item.soWhat).map((line, i) => <li key={i} className="text-base leading-relaxed max-w-[70ch]"><TermText text={line} /></li>)}
            </ul>
          </div>
          <KitLinks kit={item.equipment} />
          {item.watchFor && (
            <div className={`p-3 rounded-lg text-sm ${t.soft}`}>
              <span className="font-bold">Watch for: </span>{item.watchFor}
            </div>
          )}
          <div className={`pt-3 border-t text-sm space-y-2 ${t.border} ${t.muted}`}>
            <SourcesFold sources={item.sources} />
            <RelatedLinks ids={item.relatedIds} label="Related" own={item.country} />
          </div>
        </div>
      )}
      {onClose && <CardCloseFoot onClose={onClose} />}
    </Card>
    </TermScope>
  );
}

// Compact news card for the two-per-row Developments grid; it opens the item on its own page.
function DevelopmentTile({ item }) {
  const { t, go } = useApp();
  return (
    <button type="button" onClick={() => go('dev', item.id)} className={`flex flex-col text-left rounded-xl border p-3 sm:p-4 min-w-0 ${t.card}`}>
      <div className={`flex items-center gap-1 text-xs font-medium mb-1 min-w-0 ${t.muted}`}>
        <span className="shrink-0 inline-block w-2 h-2 rounded-full" style={{ background: countryColour(item.country) }} />
        <span className="truncate">{item.country} · {item.date}</span>
      </div>
      <div className="font-bold text-sm sm:text-base leading-snug">{item.headline}</div>
      <div className={`mt-1 text-xs sm:text-sm line-clamp-3 ${t.muted}`}>{asList(item.what)[0]}</div>
      <div className="mt-auto pt-2 flex flex-wrap items-center gap-1">
        <Tag>{item.topic}</Tag>
        {item.confidence !== 'Confirmed' && <Tag tone={item.confidence === 'Reported' ? 'warn' : 'bad'}>{item.confidence}</Tag>}
      </div>
    </button>
  );
}

// Key Insights: one analysis per month, shown as one card per takeaway, linked to the news items and entries behind it.
function InsightTile({ point, n }) {
  const { t, go } = useApp();
  const [open, setOpen] = useState(false);
  const devById = Object.fromEntries(DEVELOPMENTS.items.map((i) => [i.id, i]));
  // Footnotes: news items first, then entries. [n] in the text points to note n.
  const notes = asList(point.devIds).filter((id) => devById[id]).map((id) => ({ label: devById[id].country + ', ' + devById[id].date, open: () => go('dev', id), title: devById[id].headline }))
    .concat(asList(point.entryIds).filter((id) => ENTRY_BY_ID[id]).map((id) => ({ label: 'Entry: ' + ENTRY_BY_ID[id].title, open: () => go('entry', id), title: ENTRY_BY_ID[id].title })));
  const parts = String(point.text).split(/\[(\d+)\]/);
  return (
    <div className={`flex flex-col rounded-xl border p-3 sm:p-4 min-w-0 ${t.card}`}>
      <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>Insight {n}</div>
      <div className="font-bold text-base sm:text-lg leading-snug mt-0.5">{point.head}</div>
      <div className={`mt-1 text-sm sm:text-base ${open ? '' : 'line-clamp-3'}`}>
        {parts.map((x, i) => (i % 2 === 0 ? x : (
          <sup key={i}><button type="button" className={`px-px font-semibold ${t.link}`} onClick={() => notes[x - 1] && notes[x - 1].open()} title={notes[x - 1] ? notes[x - 1].title : ''}>{x}</button></sup>
        )))}
      </div>
      {open && notes.length > 0 && (
        <ol className={`mt-2 pt-2 border-t text-xs space-y-0.5 ${t.muted}`}>
          {notes.map((f, i) => (
            <li key={i} className="truncate"><span className="font-semibold">{i + 1}</span>{' '}
              <button type="button" className={`underline underline-offset-2 ${t.link}`} onClick={f.open} title={f.title}>{f.label}</button></li>
          ))}
        </ol>
      )}
      <button type="button" className={`mt-1 self-start text-sm font-semibold ${t.link}`} onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Show less' : 'Read more'}</button>
    </div>
  );
}

function InsightsPanel() {
  const { t } = useApp();
  const cards = asList(DEVELOPMENTS.insights);
  const [month, setMonth] = useRemembered('dev.insightMonth', null);
  const card = cards.find((c) => c.month === month) || cards[0];
  if (!card) return <Empty>No insights yet.</Empty>;
  return (
    <div className="space-y-3">
      {cards.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {cards.map((c) => <Chip key={c.month} on={c.month === card.month} onClick={() => setMonth(c.month)}>{c.title}</Chip>)}
        </div>
      )}
      <div>
        <div className="font-bold text-lg">{card.title} Analysis</div>
        <div className={`text-sm ${t.muted}`}>Analysis, not fact. Patterns only, not advice to any army.</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
        {card.points.map((p, i) => <InsightTile key={card.month + i} point={p} n={i + 1} />)}
      </div>
      {asList(card.questions).length > 0 && (
        <div className={`p-3 rounded-xl border ${t.info}`}>
          <div className="font-bold">Think About It</div>
          <ul className="mt-1 list-disc pl-5 space-y-1">{card.questions.map((q, i) => <li key={i}>{q}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

// ---------- Artillery in Context: a plain-English introduction for newcomers ----------
// Timeline: tap an era to read more (details come only from the card's own sourced text).
const CONTEXT_ERAS = [
  ['1300s–1500s', 'Gunpowder cannons break medieval castle walls; fortresses are rebuilt low and thick.', 'Gunpowder came from China. Cast bronze and iron cannons could break medieval walls, so engineers rebuilt fortresses low, thick and angled.'],
  ['Late 1800s', 'Rifled barrels, breech loading, stronger explosives and recoil control.', 'France’s 75mm field gun of 1897 absorbed its own recoil, so it could keep firing without being moved back into place.'],
  ['1914–1918', 'Industrial bombardment and trench stalemate; guns fire from hidden positions.', 'Massed artillery, machine guns and barbed wire drove armies into trenches. Armies used balloons, aircraft and the sound of enemy guns to find their targets.'],
  ['1939–1945', 'Artillery on a vast scale; self-propelled guns and rocket launchers.', 'The British Royal Artillery alone grew to 960 regiments and over a million men.'],
  ['1945–1991', 'Missiles take over many roles; nuclear artillery in the Cold War.', 'Missiles took over many roles, and both superpowers even built nuclear artillery shells.'],
  ['1990s–today', 'Precision guidance, then drones and long-range strike alongside the guns.', 'Guided weapons became reliable from the 1990s. In Ukraine, artillery works alongside mass-produced drones and long-range missiles rather than being replaced by them.']
];

function ContextTimeline() {
  const { t } = useApp();
  const [sel, setSel] = useRemembered('context.era', null);
  return (
    <div className="my-3">
      <div className={`text-xs mb-2 ${t.muted}`}>Tap an era to read more.</div>
      <ol className={`border-l-2 pl-4 space-y-1 ${t.border}`}>
        {CONTEXT_ERAS.map(([when, what, more]) => (
          <li key={when} className="relative">
            <span className={`absolute -left-[23px] top-3 w-3 h-3 rounded-full ${sel === when ? 'bg-amber-500 ring-4 ring-amber-500/30' : 'bg-teal-500'}`} />
            <button type="button" onClick={() => setSel(sel === when ? null : when)} aria-expanded={sel === when}
              className={`w-full text-left rounded-lg px-2 py-1.5 ${sel === when ? t.info : ''}`}>
              <div className="text-sm font-bold flex items-center gap-1">{when}<ChevronDown size={14} className={`transition-transform ${sel === when ? 'rotate-180' : ''} ${t.muted}`} /></div>
              <div className={`text-sm ${t.muted}`}>{what}</div>
              {sel === when && <div className="mt-1 text-sm">{more}</div>}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Seeing → Deciding → Weapons: tap a box, or play the flow step by step.
const CONTEXT_LINKS = [
  { title: 'Seeing', items: 'Observers, drones, radars, satellites', more: 'Observers, drones, radars and satellites build up a shared picture of the battlefield. Weather and electronic jamming still limit what drones can see.' },
  { title: 'Deciding', items: 'Commanders, intelligence staff, legal advisers', more: 'Commanders, with intelligence staff and legal advisers, judge what the picture shows and whether any use of force would be lawful. Human judgement and the laws of war apply here.' },
  { title: 'Weapons', items: 'Artillery, rockets, missiles, aircraft', more: 'Artillery, rockets, missiles or aircraft act only once a human decision has been made.' }
];
function ContextConnect() {
  const { t } = useApp();
  const [sel, setSel] = useRemembered('context.link', null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return undefined;
    let i = 0; setSel(0);
    const id = setInterval(() => { i += 1; if (i >= CONTEXT_LINKS.length) { clearInterval(id); setPlaying(false); } else setSel(i); }, 2200);
    return () => clearInterval(id);
  }, [playing]);
  const Arrow = ({ lit }) => <div className={`flex items-center justify-center ${lit ? 'text-amber-500' : t.muted}`}><ArrowRight size={18} className="rotate-90 sm:rotate-0" /></div>;
  const cur = sel === null ? null : CONTEXT_LINKS[sel];
  return (
    <div className="my-3">
      <div className="flex flex-col sm:flex-row gap-2">
        {CONTEXT_LINKS.map((b, i) => (
          <React.Fragment key={b.title}>
            {i > 0 && <Arrow lit={sel !== null && sel >= i} />}
            <button type="button" onClick={() => { setPlaying(false); setSel(sel === i ? null : i); }} aria-pressed={sel === i}
              className={`flex-1 min-w-0 text-left rounded-lg border p-3 transition ${sel === i ? 'ring-2 ring-amber-500 ' + t.info : i === 1 ? t.info : t.card}`}>
              <div className="font-bold text-sm">{i + 1}. {b.title}</div>
              <div className={`mt-1 text-xs ${t.muted}`}>{b.items}</div>
            </button>
          </React.Fragment>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-3 flex-wrap">
        <Btn kind="ghost" onClick={() => setPlaying(true)}><Play size={14} className="inline mr-1" />{playing ? 'Playing…' : 'Play the flow'}</Btn>
        <span className={`text-xs ${t.muted}`}>Or tap a box. A simplified picture for general readers, not a procedure.</span>
      </div>
      {cur && (
        <div className={`mt-2 p-3 rounded-lg border text-sm ${t.border}`} aria-live="polite">
          <div className="font-bold">{cur.title}</div>
          <div className="mt-1">{cur.more}</div>
        </div>
      )}
    </div>
  );
}

// Defined outside ContextView so an open card is not rebuilt (and its video reset) on every tap.
function ContextCard({ card, id, n, title, minutes, hook, children }) {
  const { t } = useApp();
  const isOpen = card.open === id;
  return (
    <div id={id} className={`rounded-xl border ${t.card}`} style={{ scrollMarginTop: 'calc(4.5rem + env(safe-area-inset-top, 0px))' }}>
      <button type="button" className="w-full text-left p-4 flex items-start gap-3" onClick={() => card.toggle(id)} aria-expanded={isOpen}>
        <span className="shrink-0 w-7 h-7 rounded-full bg-teal-600 text-white text-sm font-bold flex items-center justify-center">{n}</span>
        <span className="flex-1 min-w-0">
          <span className="block font-bold text-lg leading-snug">{title}</span>
          {hook && <span className={`block text-sm mt-0.5 ${t.muted}`}>{hook}</span>}
          <span className={`block text-xs ${t.muted}`}>{minutes ? '~' + minutes + ' min read' : 'Reference'}</span>
        </span>
        <ArrowDown size={18} className={`shrink-0 mt-1 transition-transform ${isOpen ? 'rotate-180' : ''} ${t.muted}`} />
      </button>
      {isOpen && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  );
}

function ContextView() {
  const { setLib } = useApp();
  const { t, go } = useApp();
  const [open, setOpen] = useRemembered('context.open', CONTEXT.cards[0].id);
  // Show each term by the name the card asks for (often the plain words), with the abbreviation in brackets when the entry is filed under one.
  const terms = asList(CONTEXT.glossaryTerms).filter((k) => TERMS[k]).map((k) => ({ ...TERMS[k], shown: TERMS[k].term === k ? k : k + ' (' + TERMS[k].term + ')' }));

  // After a tap, bring the opened card's heading to just below the top bar (closing the card above would otherwise push it off screen).
  const [jump, setJump] = useState(null);
  useEffect(() => {
    if (!jump) return;
    const el = document.getElementById(jump);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
    setJump(null);
  }, [jump]);
  const card = { open, toggle: (id) => { const next = open === id ? null : id; setOpen(next); if (next) setJump(next); } };
  return (
    <div className="space-y-4">
      <div>
        <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>Start Here</div>
        <h1 className="text-2xl font-bold">{CONTEXT.title}</h1>
        <p className={`mt-1 ${t.muted}`}>{CONTEXT.intro}</p>
      </div>
      {CONTEXT.cards.map((c, i) => (
        <ContextCard card={card} key={c.id} id={c.id} n={i + 1} title={c.title} minutes={c.minutes} hook={c.hook}>
          {c.hook && <p className={`text-lg font-bold leading-snug ${t.link}`}>{c.hook}</p>}
          <p className="text-base font-semibold"><TermText text={c.lead} /></p>
          {c.diagram === 'timeline' && <ContextTimeline />}
          {c.diagram === 'connect' && <ContextConnect />}
          {c.paras.map((p, j) => <p key={j} className="text-base leading-relaxed"><TermText text={p} /></p>)}
          {asList(c.videos).length > 0 && (
            <div className="pt-1 sm:max-w-md">
              <VideoClip c={{ ...c.videos[0], ok: true }} />
            </div>
          )}
          {asList(c.didYouKnow).map((d, j) => (
            <div key={j} className={`p-3 rounded-lg border text-sm ${t.info}`}>
              <div className="font-bold flex items-center gap-1"><Lightbulb size={16} />Did you know?</div>
              <div className="mt-1">{d.text}</div>
              {d.source && <div className={`mt-1 text-xs ${t.muted}`}><a href={d.source.url} target="_blank" rel="noreferrer" className={`underline ${t.link}`}>{d.source.title}</a> · {d.source.publisher}</div>}
            </div>
          ))}
          {asList(c.sources).length > 0 && (
            <div className={`pt-3 border-t text-sm ${t.border} ${t.muted}`}>
              <SourcesFold sources={c.sources} about={CONTEXT.aboutSources} />
            </div>
          )}
        </ContextCard>
      ))}
      <ContextCard card={card} id="ctx-glossary" n={CONTEXT.cards.length + 1} title="Words You Will Meet">
        <dl className="space-y-2">
          {terms.map((g) => <div key={g.shown}><dt className="font-bold">{g.shown}</dt><dd className={`text-sm ${t.muted}`}>{g.plain}</dd></div>)}
        </dl>
        <Btn kind="ghost" onClick={() => { setLib((l) => ({ ...l, tab: 'Glossary' })); go('library'); }}>Open the full Glossary in Explore</Btn>
      </ContextCard>
      <ContextCard card={card} id="ctx-sources" n={CONTEXT.cards.length + 2} title="About Our Sources">
        <p className="text-sm">Every fact here comes from a public source we checked. These are the organisations behind them:</p>
        <dl className="space-y-2">
          {Object.entries(CONTEXT.aboutSources || {}).map(([name, ab]) => (
            <div key={name}><dt className="font-bold">{name}</dt><dd className={`text-sm ${t.muted}`}>{ab.kind}. <a href={ab.url} target="_blank" rel="noreferrer" className={`underline ${t.link}`}>About them</a></dd></div>
          ))}
        </dl>
        <p className={`text-xs ${t.muted}`}>Videos come from the Imperial War Museums (UK), the public broadcaster DW (Germany), The Wall Street Journal, The Economist and the ICRC.</p>
      </ContextCard>
      <div className={`p-4 rounded-xl border ${t.info}`}>
        <div className="font-bold">Where Next?</div>
        <div className="mt-1 text-sm">The Learn page has lessons on how real armies organise and use their artillery. Equipment names, Ranges and the Kill Chain view are in Explore.</div>
        <div className="mt-2 flex flex-wrap gap-2"><Btn onClick={() => go('home')}>Go to Learn</Btn></div>
      </div>
    </div>
  );
}

function DevelopmentsView({ embedded }) {
  const { t } = useApp();
  const [country, setCountry] = useRemembered('dev.country', null);
  const [topic, setTopic] = useRemembered('dev.topic', null);
  const [conf, setConf] = useRemembered('dev.conf', null);
  const [year, setYear] = useRemembered('dev.year', null);
  const [month, setMonth] = useRemembered('dev.month', null);
  const hasInsights = asList(DEVELOPMENTS.insights).length > 0;
  const [view, setView] = useRemembered('dev.view3', 'Key Insights');
  const panel = embedded ? (embedded === 'Key Insights' && hasInsights ? 'Key Insights' : 'News') : hasInsights ? view : 'News';
  const items = DEVELOPMENTS.items.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  // Dates are YYYY-MM-DD, YYYY-MM or YYYY. Items with only a year sit under "Month not stated".
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const yearOf = (i) => String(i.date).slice(0, 4);
  const monthOf = (i) => (String(i.date).length >= 7 ? String(i.date).slice(5, 7) : 'none');
  const years = uniq(items.map(yearOf)).sort().reverse();
  const inYear = items.filter((i) => !year || yearOf(i) === year);
  const months = uniq(inYear.map(monthOf)).sort((a, b) => (a === 'none') - (b === 'none') || b.localeCompare(a))
    .map((m) => ({ value: m, label: (m === 'none' ? 'Month not stated' : MONTHS[Number(m) - 1]) + ' (' + inYear.filter((i) => monthOf(i) === m).length + ')' }));
  // Featured armies A–Z, then Others (news from armies without their own lessons yet).
  const countries = uniq(items.map((i) => i.country)).sort(byCountry);
  const topics = uniq(items.map((i) => i.topic)).sort();
  const shown = items.filter((i) => (!year || yearOf(i) === year) && (!month || monthOf(i) === month) && (!country || i.country === country) && (!topic || i.topic === topic) && (!conf || i.confidence === conf));
  const filtered = year || month || country || topic || conf;
  return (
    <div className="space-y-4">
      {embedded ? <p className={`text-sm ${t.muted}`}>{panel === 'Key Insights' ? 'What each month\'s developments mean for fires, in a few short points. Updated ' + DEVELOPMENTS.updated + '.' : 'Open-source artillery news: what happened, what it means and what to watch next. Updated ' + DEVELOPMENTS.updated + '.'}</p> : (
      <div>
        <h1 className="text-2xl font-bold">Developments</h1>
        <p className={`mt-1 ${t.muted}`}>{'Open-source artillery news. Updated ' + DEVELOPMENTS.updated + '.'}</p>
      </div>
      )}
      {hasInsights && !embedded && (
        <div className="flex gap-2">
          {['Key Insights', 'News'].map((x) => <Chip key={x} on={panel === x} onClick={() => setView(x)}>{x}</Chip>)}
        </div>
      )}
      {panel === 'Key Insights' ? <InsightsPanel /> : (<>
      <div className="flex flex-wrap items-center gap-2">
        <Pick label="Year" value={year} options={years} onChange={(v) => { setYear(v); setMonth(null); }} />
        <Pick label="Month" value={month} options={months} onChange={setMonth} />
        <Pick label="Country" value={country} options={countries} onChange={setCountry} />
        <Pick label="Topic" value={topic} options={topics} onChange={setTopic} />
        <Pick label="Confidence" value={conf} options={uniq(items.map((i) => i.confidence))} onChange={setConf} />
        {filtered && <button type="button" className={`text-sm font-semibold ${t.link}`} onClick={() => { setYear(null); setMonth(null); setCountry(null); setTopic(null); setConf(null); }}>Clear filters</button>}
      </div>
      <p className={`text-sm ${t.muted}`}>{shown.length} of {items.length} items</p>
      {shown.length === 0 ? <Empty>No items match these filters.</Empty> : (
        <div className="grid grid-cols-2 gap-2 sm:gap-3">{shown.map((item) => <DevelopmentTile key={item.id} item={item} />)}</div>
      )}
      </>)}
    </div>
  );
}

// ---------- saved entries and notes ----------
function SavedView() {
  const { t, state, go } = useApp();
  const [show, setShow] = useState('All');
  const noted = Object.keys(state.notes).filter((id) => state.notes[id]);
  const ids = uniq(state.bookmarks.concat(noted)).filter((id) => ENTRY_BY_ID[id]).filter((id) =>
    show === 'All' || (show === 'Saved' ? state.bookmarks.includes(id) : noted.includes(id)));
  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['All', 'Saved', 'With notes'].map((x) => <Chip key={x} on={show === x} onClick={() => setShow(x)}>{x}</Chip>)}
      </div>
      {ids.length === 0 ? (
        <Empty>
          Nothing here yet. Open an entry and press Save or Add note.
          <div className="mt-3"><Btn kind="ghost" onClick={() => go('library')}>Open Explore</Btn></div>
        </Empty>
      ) : <div className="grid grid-cols-2 gap-2 sm:gap-3">{ids.map((id) => <EntryTile key={id} entry={ENTRY_BY_ID[id]} />)}</div>}
    </div>
  );
}

// ---------- feedback ----------
const FEEDBACK_KINDS = ['Kind Words', 'Suggestion', 'Correction', 'Content Request', 'App Problem', 'Privacy Request'];

// What Learners Say (owner, 4 Dec 2026): kind words learners allowed us to show, after the author approved them (/admin/feedback).
// Only on the website (the route exists); nothing shows until something is approved.
let KIND_WORDS_CACHE = null;
function useKindWords() {
  const [list, setList] = useState(KIND_WORDS_CACHE || []);
  useEffect(() => {
    if (KIND_WORDS_CACHE || typeof window === 'undefined' || !window.FIRES_ATLAS_FEEDBACK) return;
    fetch('/api/kind-words').then((r) => (r.ok ? r.json() : {})).then((j) => {
      KIND_WORDS_CACHE = Array.isArray(j) ? { words: j, rating: {} } : { words: asList(j && j.words), rating: (j && j.rating) || {} };
      setList(KIND_WORDS_CACHE);
    }).catch(() => {});
  }, []);
  return list && list.words ? list : { words: [], rating: {} };
}
// Stars, in halves. Read-only shows a value; with onPick, tapping the left half of a star gives a half (owner, 4 Dec 2026).
function Stars({ value = 0, onPick, size = 26 }) {
  const { t } = useApp();
  return (
    <span className="inline-flex items-center gap-0.5" role={onPick ? 'radiogroup' : 'img'} aria-label={(value || 0) + ' out of 5 stars'}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = value >= i ? 1 : value >= i - 0.5 ? 0.5 : 0;
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className={t.faint} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: fill * 100 + '%' }}><Star size={size} className="text-amber-500 fill-amber-500" /></span>
            {onPick && <>
              <button type="button" aria-label={(i - 0.5) + ' stars'} onClick={() => onPick(i - 0.5)} className="absolute inset-y-0 left-0 w-1/2" />
              <button type="button" aria-label={i + (i === 1 ? ' star' : ' stars')} onClick={() => onPick(i)} className="absolute inset-y-0 right-0 w-1/2" />
            </>}
          </span>
        );
      })}
    </span>
  );
}
function KindWords({ max = 3 }) {
  const { t } = useApp();
  const { words: list, rating } = useKindWords();
  const avg = rating && rating.average;
  if (!list.length && !avg) return null;
  return (
    <section className="space-y-3">
      <h2 className={`text-xl font-bold ${t.link}`}>What Learners Say</h2>
      {avg ? <div className="flex flex-wrap items-center gap-2"><Stars value={avg} size={20} /><span className="font-semibold">{avg.toFixed(1)}</span><span className={`text-sm ${t.muted}`}>from {rating.count} learners</span></div> : null}
      <div className="grid gap-2 sm:grid-cols-2">
        {list.slice(0, max).map((k, i) => (
          <figure key={i} className={`p-3 rounded-lg border ${t.card}`}>
            {k.rating ? <div className="mb-1"><Stars value={k.rating} size={14} /></div> : null}
            <blockquote className="text-sm sm:text-base leading-relaxed">“{k.text}”</blockquote>
            <figcaption className={`mt-1.5 text-xs font-semibold ${t.muted}`}>— {k.credit}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
const whereLabel = (where) => (ENTRY_BY_ID[where] ? ENTRY_BY_ID[where].title + ' (' + where + ')'
  : LESSON_BY_ID[where] ? 'Lesson: ' + LESSON_BY_ID[where].title : 'General');
const formLink = (f) => FEEDBACK_FORM_URL.replace('{text}', encodeURIComponent(feedbackText(f)));
const feedbackText = (f) => '[' + String(f.at).slice(0, 10) + '] ' + f.kind + ' | ' + whereLabel(f.where) + ' | content ' + f.version + '\n' + f.text;

// Privacy (owner, 4 Dec 2026, P55): what Fires Atlas collects, why, where it is kept, for how long, and how to ask.
// Keep in step with the Worker (worker/index.js) and the Feedback form; Herald owns the wording (P54).
function PrivacyView() {
  const { t, go } = useApp();
  const S = ({ h, children }) => <section className="space-y-1.5"><h2 className="text-lg font-bold">{h}</h2><div className="text-base leading-relaxed max-w-[70ch] space-y-1.5">{children}</div></section>;
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Privacy</h1>
        <p className={`mt-1 ${t.muted}`}>Fires Atlas collects as little as it can. This page says what, why, where it is kept and how to ask about it.</p>
      </div>
      <S h="On Your Device Only">
        <p>Your progress, saved entries, notes and settings stay in this browser. They are not sent to us. Clear Progress in More deletes them.</p>
      </S>
      <S h="Feedback You Send">
        <p>Your message, and only if you give them, your name, your email and a rating. We use your name only to credit kind words we show in the app, and your email only to reply or, if you tick the box, to send updates. Your email is never shown. We do not keep your IP address or browser details.</p>
        <p>Every update email has a way to stop them.</p>
      </S>
      <S h="Services We Use">
        <p>The site and feedback are hosted by Cloudflare, whose servers may be outside Singapore. Questions typed into Ask are sent to Google's Gemini service to write the answer. Videos play from YouTube and equipment photos load from Wikipedia when you open them; those services have their own privacy terms.</p>
      </S>
      <S h="How Long We Keep It">
        <p>Kind words are kept for as long as we show them. Other feedback, with any name and email, is deleted after two years. You can ask us to delete yours sooner.</p>
      </S>
      <S h="Your Requests">
        <p>To see, correct or delete your details, or to stop update emails, send Feedback and choose Privacy Request. Give the name or email you used so we can find it.</p>
        <div className="pt-1"><Btn onClick={() => go('feedback')}>Send a Privacy Request</Btn></div>
      </S>
      <p className={`text-xs ${t.faint}`}>Last updated 4 December 2026.</p>
    </div>
  );
}

function FeedbackView({ where }) {
  const { t, state, update, go } = useApp();
  const [about, setAbout] = useState(where || 'general');
  const [kind, setKind] = useState(where ? 'Correction' : 'Suggestion');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);
  const [name, setName] = useState(state.fbName || '');
  const [email, setEmail] = useState(state.fbEmail || '');
  const [updates, setUpdates] = useState(false);
  const [sent, setSent] = useState(null);
  const [delivery, setDelivery] = useState(null); // 'sending' | 'delivered' | 'failed'
  const inbox = feedbackStore.list(state);
  // On the website, feedback goes straight to the author through the site's own route. In Canvas it stays on the device.
  const route = typeof window !== 'undefined' && window.FIRES_ATLAS_FEEDBACK;

  const submit = () => {
    const record = {
      id: 'fb-' + Date.now(), at: new Date().toISOString(), kind, where: about,
      text: text.trim(), version: CONTENT.version
    };
    feedbackStore.add(update, record);
    if (name.trim() || email.trim()) update({ fbName: name.trim(), fbEmail: email.trim() });
    setSent(record);
    setText('');
    if (route) {
      setDelivery('sending');
      fetch(route, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: record.kind, where: record.where, about: whereLabel(record.where), text: record.text, version: record.version, name: name.trim(), email: email.trim(), updates: updates && /@/.test(email), ...(record.kind === 'Kind Words' && rating ? { rating } : {}) }) })
        .then((r) => setDelivery(r.ok ? 'delivered' : 'failed'))
        .catch(() => setDelivery('failed'));
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Feedback</h1>
        <p className={`mt-1 ${t.muted}`}>Tell us what helped, report an error, suggest an improvement or ask for a topic. Do not include classified or restricted information. Your name and email are optional.</p>
      </div>

      <Card>
        <div className="space-y-3">
          <div>
            <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.muted}`}>Type</div>
            <div className="flex flex-wrap gap-2">
              {FEEDBACK_KINDS.map((k) => <Chip key={k} on={kind === k} onClick={() => setKind(k)}>{k}</Chip>)}
            </div>
          </div>
          <div>
            <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.muted}`}>About</div>
            <div className="flex flex-wrap items-center gap-2 text-base">
              <span>{whereLabel(about)}</span>
              {about !== 'general' && <button type="button" className={`text-sm font-semibold ${t.link}`} onClick={() => setAbout('general')}>Make it general</button>}
            </div>
          </div>
          <div className="flex items-start gap-2">
            <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)}
              placeholder={kind === 'Kind Words' ? 'What helped you most? A lesson, a tool, a moment it clicked.' : kind === 'Privacy Request' ? 'What would you like: to see, correct or delete your details, or to stop update emails? Give the name or email you used.' : 'What should change, and where did you see it? A source helps for corrections.'}
              className={`flex-1 min-w-0 rounded-lg border p-3 text-base ${t.input}`} />
            <VoiceButton onText={(said) => setText((v) => addSpoken(v, said))} />
          </div>
          {kind === 'Kind Words' && (
            <div>
              <div className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${t.muted}`}>Your Rating (Optional)</div>
              <div className="flex items-center gap-3"><Stars value={rating} /><span className={rating ? 'font-semibold' : `text-sm ${t.muted}`}>{rating ? rating + ' / 5' : 'Drag to rate'}</span></div>
              <input type="range" min="0" max="5" step="0.5" value={rating} onChange={(e) => setRating(Number(e.target.value))} aria-label="Rating out of 5"
                className="mt-2 w-full max-w-xs accent-amber-500" />
            </div>
          )}
          <div className="grid gap-2 sm:grid-cols-2">
            <input type="text" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" autoComplete="name"
              className={`w-full min-h-[44px] rounded-lg border px-3 text-base ${t.input}`} />
            <input type="email" value={email} maxLength={120} onChange={(e) => setEmail(e.target.value)} placeholder="Email (optional)" autoComplete="email"
              className={`w-full min-h-[44px] rounded-lg border px-3 text-base ${t.input}`} />
          </div>
          {/@/.test(email) && (
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} className="mt-1" />
              <span>Send me an email when Fires Atlas has new updates</span>
            </label>
          )}
          {kind === 'Kind Words' && (
            <div className={`text-xs ${t.faint}`}>
              Kind words may appear in the app with your name. We use your name only to credit kind words we show, and your email only to reply or, if you tick the box, to send updates (each with a way to stop them). Your email is never shown. To see, correct or delete your details, choose Privacy Request. <button type="button" className={`underline ${t.link}`} onClick={() => go('privacy')}>Privacy</button>
            </div>
          )}
          {SpeechRec() && <div className={`text-xs ${t.faint}`}>{VOICE_NOTE}</div>}
          <Btn disabled={text.trim().length < 3} onClick={submit}><Send size={18} /> {kind === 'Kind Words' ? 'Send Kind Words' : 'Submit Feedback'}</Btn>
        </div>
      </Card>

      {sent && (
        <div className={`p-4 rounded-xl border ${t.good}`}>
          <div className="font-bold">{delivery === 'delivered' ? 'Sent to the author. Thank you.' : delivery === 'sending' ? 'Sending…' : 'Recorded. Thank you.'}</div>
          {delivery === 'delivered' ? (
            <div className="mt-1 text-sm">A copy is also kept in the list below, on this device.</div>
          ) : delivery === 'failed' ? (
            <div className="mt-1 text-sm">It could not be sent just now, so it is kept on this device. Copy it and send it to the person who shared this app with you, or try again later.</div>
          ) : delivery === 'sending' ? null : FEEDBACK_FORM_URL ? (
            <>
              <div className="mt-1 text-sm">One more step: send it to the author. {FEEDBACK_FORM_URL.includes('{text}') ? 'Your text is already filled in on the form.' : 'Copy your text, then paste it into the form.'}</div>
              <a href={formLink(sent)} target="_blank" rel="noreferrer"
                className={`mt-3 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg text-base font-semibold ${t.btn}`}><Send size={18} /> Send to the author</a>
            </>
          ) : (
            <div className="mt-1 text-sm">It is kept in the inbox below, on this device. To pass it on, copy it and send it to the person who shared this app with you.</div>
          )}
          <div className="mt-3"><CopyBox text={feedbackText(sent)} label="Copy This Feedback" /></div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">Your feedback on this device ({inbox.length})</h2>
          {inbox.length > 0 && <CopyBox text={() => inbox.map(feedbackText).join('\n\n')} label="Copy All" />}
        </div>
        {inbox.length === 0 ? <Empty>No feedback recorded on this device.</Empty> : inbox.map((f) => (
          <Card key={f.id}>
            <div className="flex flex-wrap items-center gap-1.5">
              <Tag tone="info">{f.kind}</Tag>
              <Tag>{String(f.at).slice(0, 10)}</Tag>
              <Tag>content {f.version}</Tag>
            </div>
            <div className={`mt-2 text-sm ${t.muted}`}>{whereLabel(f.where)}</div>
            <p className="mt-1 text-base leading-relaxed whitespace-pre-wrap max-w-[70ch]">{f.text}</p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              {FEEDBACK_FORM_URL && (
                <a href={formLink(f)} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 min-h-[40px] text-sm font-semibold ${t.link}`}><Send size={14} /> Send to the author</a>
              )}
              <button type="button" className={`inline-flex items-center gap-1 min-h-[40px] text-sm font-semibold ${t.muted}`}
                onClick={() => feedbackStore.remove(update, f.id)}><Trash2 size={14} /> Delete</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}


// ---------- welcome: the front page, shown on a first visit and from More > About ----------
// Shared totals (supporters and visits), kept by the website itself (worker/index.js). In Canvas there is no route, so no totals show.
// Read when used: the website sets window.FIRES_ATLAS_COUNT only after this file has loaded.
const counterBase = () => (typeof window !== 'undefined' && window.FIRES_ATLAS_COUNT ? window.FIRES_ATLAS_COUNT : '');
const COUNTER_ID = 'fires-atlas-aa21bb28'; // names the "already supported / visited" marks kept in the browser
const remember = {
  get: (k) => { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
  set: (k) => { try { window.localStorage.setItem(k, 'true'); } catch (e) { /* storage blocked */ } }
};
// action 'get' reads a total; 'hit' adds one and returns the new total. Gives up after 8 seconds.
const counter = (action, key) => {
  const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = setTimeout(() => { if (ctl) ctl.abort(); }, 8000);
  return fetch(counterBase() + '/' + key, { method: action === 'hit' ? 'POST' : 'GET', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
    .then((res) => {
      if (!res.ok) throw new Error('Counter responded ' + res.status);
      return res.json().then((d) => { if (!d || typeof d.value !== 'number') throw new Error('No value'); return d.value; });
    })
    .finally(() => clearTimeout(timer));
};

// The front page's sample entry, played the way a lesson plays it: What, then How, a pause, Why, then one check.
const SAMPLE = {
  what: ['A radar that detects shells, rockets and mortar bombs while they are in flight.'],
  how: ['It tracks a short part of the flight path and calculates back to the firing point, usually within seconds.'],
  why: ['A gun that is located quickly can be engaged before it moves. This is why modern guns fire and relocate, and why the radar itself limits how long it transmits.'],
  q: 'An enemy weapon-locating radar is watching your battery. What should your guns do?',
  options: ['Keep firing from the same position', 'Fire, then move before the reply arrives', 'Stop firing for the rest of the day', 'Fire only at night'],
  answer: 1,
  why2: 'The radar can locate a gun within seconds of its first round, so survival depends on leaving before counter-battery fire lands.'
};
function SampleEntry() {
  const { t } = useApp();
  const [stage, setStage] = useState(0); // 0 what, 1 how, 2 why, 3 check
  const [pick, setPick] = useState(null);
  const restart = () => { setStage(0); setPick(null); };
  return (
    <Card>
      <div className={`text-xs font-bold uppercase tracking-widest ${t.muted}`}>Sample Entry · Try It</div>
      <h3 className="text-xl font-bold mt-1 mb-3">Weapon-Locating Radar</h3>
      <div className="space-y-4">
        <Block kind="what" lines={SAMPLE.what} />
        {stage >= 1 && <Block kind="how" lines={SAMPLE.how} />}
        {stage === 1 && (
          <div className={`p-3 rounded-lg border text-base ${t.warn}`}>
            <span className="font-bold">Before You Go on:</span> why do you think it is done this way? Settle on an answer, then reveal.
          </div>
        )}
        {stage >= 2 && <Block kind="why" lines={SAMPLE.why} />}
        {stage >= 3 && (
          <div className="space-y-2">
            <div className="font-semibold">{SAMPLE.q}</div>
            {SAMPLE.options.map((o, i) => {
              const done = pick !== null;
              const tone = !done ? t.chip : i === SAMPLE.answer ? t.good : i === pick ? t.bad : t.chip;
              return (
                <button key={i} type="button" disabled={done} onClick={() => setPick(i)}
                  className={`w-full text-left p-3 rounded-lg border text-base ${tone}`}>{o}</button>
              );
            })}
            {pick !== null && (
              <div className={`p-3 rounded-lg border text-sm ${pick === SAMPLE.answer ? t.good : t.warn}`}>
                <span className="font-bold">{pick === SAMPLE.answer ? 'Correct. ' : 'Not quite. '}</span>{SAMPLE.why2}
              </div>
            )}
          </div>
        )}
        {stage < 3 ? (
          <Btn className="w-full sm:w-auto" onClick={() => setStage(stage + 1)}>
            {['Show how it works', 'Reveal why', 'Check your understanding'][stage]} <ArrowRight size={18} />
          </Btn>
        ) : pick !== null && (
          <div className="flex flex-wrap items-center gap-3">
            <span className={`text-sm italic ${t.muted}`}>Every lesson in the app works this way.</span>
            <button type="button" onClick={restart} className={`text-sm font-semibold ${t.link}`}>Try Again</button>
          </div>
        )}
      </div>
    </Card>
  );
}

// Show support (owner, 3 Dec 2026): lives in More, in "Help Fires Atlas" beside Feedback. One tap, counted once per browser.
function ShowSupportRow() {
  const { t } = useApp();
  const [supporters, setSupporters] = useState(null);
  const [supported, setSupported] = useState(!!remember.get('fires_atlas_supported_' + COUNTER_ID));
  const [supportError, setSupportError] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!counterBase()) return undefined;
    let live = true;
    counter('get', 'supporters').then((n) => { if (live) setSupporters(n); }).catch(() => {});
    return () => { live = false; };
  }, []);
  const support = () => {
    if (busy || supported) return;
    setBusy(true);
    setSupportError(false);
    counter('hit', 'supporters')
      .then((n) => { setSupporters(n); setSupported(true); remember.set('fires_atlas_supported_' + COUNTER_ID); })
      .catch(() => setSupportError(true))
      .finally(() => setBusy(false));
  };
  if (!counterBase()) return null;
  return (
    <button type="button" onClick={support} disabled={supported || busy} className="w-full flex items-center gap-3 text-left min-h-[48px]">
      <span className={supported ? t.link : t.muted}><Star size={20} fill={supported ? 'currentColor' : 'none'} /></span>
      <span className="flex-1">
        <span className="block font-semibold">{supported ? 'Supported. Thank You.' : busy ? 'Sending…' : 'Show Support'}</span>
        <span className={`block text-sm ${t.muted}`}>{supportError ? 'Not recorded. Check your connection and press again.'
          : supporters !== null ? supporters.toLocaleString('en-GB') + (supporters === 1 ? ' supporter' : ' supporters') + (supported ? ', including you' : '. One tap says this helped you.') : 'One tap says this helped you.'}</span>
      </span>
    </button>
  );
}

function WelcomeView({ first }) {
  const { t, update, back, go } = useApp();
  const start = (track) => { update({ welcomed: true, track: track || null }); if (track === 'new') go('context'); else if (!first) back(); };
  const H = ({ children }) => <h2 className={`text-xl font-bold ${t.link}`}>{children}</h2>;
  const parts = [
    ['Learn', 'The core course in short lessons. Questions test ideas, not names, with a hint and a second try.'],
    ['World', 'A globe of the armies, each with its own lessons, plus ' + LIVE_CONFLICTS.length + ' recent conflicts as case studies.'],
    ['Explore', 'Every entry, searchable by army, topic and force, and the visual tools: Videos, Ranges, Kill Chain and more.'],
    ['Review', 'Questions you missed come back until they stick, with your saved entries and notes kept together.'],
    ['Equipment Cards', 'Tap an underlined weapon or sensor for its photo, each army’s published figures and who uses it.'],
    ['Videos', 'Short clips of the equipment in action, with each army’s own footage first where it exists.'],
    ['Ranges and Military Map', 'Weapon ranges drawn as rings, and how the armies train together and compare.'],
    ['Kill Chain', 'Follow each army from finding a target to striking it, step by step, with sourced timings.'],
    ['Developments and Key Insights', 'Recent artillery news, what it means and what to watch, with a monthly round-up of takeaways.'],
    ['Ask', 'Ask a question in plain words; the answer comes from the entries, with links to them.']
  ];
  return (
    <div className="space-y-8">
      <section className="space-y-3 pt-2">
        <h1 className="text-4xl font-bold tracking-tight">Fires Atlas</h1>
        <p className={`text-lg ${t.muted}`}>A learning reference on artillery and fire support worldwide, built from open sources.</p>
        {first && (
          <div className="pt-1 space-y-2">
            <div className="font-semibold">How Much Do You Know About Artillery?</div>
            <div className="flex flex-wrap gap-2">
              <Btn onClick={() => start('new')}><Play size={18} /> New to Artillery</Btn>
              <Btn kind="ghost" onClick={() => start('some')}>Some Background</Btn>
              <Btn kind="ghost" onClick={() => start('expert')}>Gunner</Btn>
            </div>
            <div className={`text-xs ${t.muted}`}>New readers start with a short plain-English introduction. You can change this later in More.</div>
          </div>
        )}
        <p className={`text-sm ${t.muted}`}>{APP_DATA.length} entries · {LESSONS.length} lessons · {ALL_COUNTRIES.length} armies · {Object.keys(VIDEO_META).length} equipment cards · {Object.values(VIDEO_LINKS).reduce((a, l) => a + l.filter((c) => c.ok).length, 0)} videos</p>
      </section>

      <section className={`p-4 rounded-xl border space-y-2 ${t.info}`}>
        <h2 className="text-xl font-bold">Objectives</h2>
        <p className="text-base">After working through Fires Atlas, you should be able to:</p>
        <ol className="list-decimal pl-5 space-y-1.5 text-base leading-relaxed">
          <li><span className="font-semibold">Explain how fire support works end to end:</span> how fires are linked to manoeuvre, delivered, directed, protected and sustained, and why each part is done the way it is.</li>
          <li><span className="font-semibold">Compare Your Understanding with Other Militaries:</span> see how different armies organise, equip and employ their artillery for the same tasks.</li>
          <li><span className="font-semibold">Apply Lessons from Recent Conflicts:</span> recognise what has changed in finding targets, striking them and surviving the reply, and what that means for planning and protecting fires.</li>
          <li><span className="font-semibold">Think Critically About Your Own Practice:</span> question your assumptions with a wider view of the options other armies have chosen.</li>
        </ol>
      </section>

      <section className="space-y-3">
        <H>Why This Was Built</H>
        <p className="text-base leading-relaxed max-w-[70ch]">Artillery is changing quickly. Armies are rebuilding how they find targets, direct fire, survive counter-fire and sustain their guns. The lessons are spread across doctrine, journals and reports that few people have time to read.</p>
        <p className="text-base leading-relaxed max-w-[70ch]">Fires Atlas brings that open material into one place, in a form that can be learned in short sittings. Every entry answers three questions: what it is, how it works, and why it is built that way. Equipment cards and short videos then show the systems themselves.</p>
      </section>

      <section className="space-y-3">
        <H>How It Is Made</H>
        <p className="text-base leading-relaxed max-w-[70ch]">Fires Atlas is built only from public sources. Research is drafted with the Deep Research function of Google’s Gemini, and the app is built with Anthropic’s Claude. Every source is opened and checked before it goes in, each entry shows its sources and a confidence label (Confirmed, Reported or Analysis), and weak or unverifiable claims are left out.</p>
      </section>

      <section className="space-y-3">
        <H>What You Take Away</H>
        <p className="text-base leading-relaxed max-w-[70ch]">Every army must find, decide, strike, survive and sustain. Comparing how each does it shows you:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-base leading-relaxed">
          <li>Why each system exists and the task it serves</li>
          <li>The trade-offs behind each army’s choices: range or mobility, mass or precision, control or speed</li>
          <li>What is changing: drones, long-range fires, faster counter-battery fire</li>
          <li>Which lessons are proven in conflicts and which are only claimed</li>
          <li>How partners operate, and how others may fight</li>
          <li>Sharper questions about your own practice</li>
        </ul>
      </section>

      <SampleEntry />

      <section className="space-y-3">
        <H>Who It Is For</H>
        <p className="text-base leading-relaxed">Anyone who studies or practises fire support: gunners, fire support officers, planners, instructors and students. No background is needed: new readers start with a plain-English introduction.</p>
      </section>

      <section className="space-y-3">
        <H>What Is Inside</H>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {parts.map(([h, p]) => (
            <div key={h} className={`p-3 rounded-lg border min-w-0 ${t.card}`}>
              <div className="font-bold text-sm sm:text-base">{h}</div>
              <div className={`text-xs sm:text-sm mt-0.5 ${t.muted}`}>{p}</div>
            </div>
          ))}
        </div>
      </section>

      <KindWords max={4} />

      <section className="space-y-3">
        <H>Questions to Carry with You</H>
        <p className="text-base leading-relaxed max-w-[70ch]">The core lessons teach principles, using the United States as the worked example because its doctrine is openly published and explains its reasons. The country modules then show how each army does it. As you read, set both against what you know of your own force.</p>
        <ul className="list-disc pl-5 space-y-2 text-base leading-relaxed">
          <li>How does our own force do this, and why is it different?</li>
          <li>Which of their problems do we share, and which do we not have?</li>
          <li>What does their answer assume about size, money or ground that does not hold for us?</li>
          <li>Faced with the same lessons from recent conflicts, what would we do first?</li>
        </ul>
        <p className={`text-sm ${t.muted}`}>Keep your answers for internal discussion with your peers or team. Do not type details of your own force into the app.</p>
      </section>

      <section className="space-y-3">
        <H>Your Progress</H>
        <p className="text-base leading-relaxed max-w-[70ch]">Progress is kept in this browser on this device. To move it to another device or browser, go to More, then Your Progress, and press “Move to Another Device”.</p>
      </section>


      {first && <div className="flex flex-wrap gap-2"><Btn onClick={start}><Play size={18} /> Start learning</Btn></div>}
      <p className={`text-sm ${t.faint}`}>Content is drawn from open sources only. Videos play from YouTube; their content is the uploader’s.</p>
    </div>
  );
}

// ---------- more ----------
function Switch({ label, hint, on, onChange }) {
  const { t } = useApp();
  return (
    <button type="button" role="switch" aria-checked={!!on} onClick={() => onChange(!on)} className="w-full flex items-center gap-3 text-left min-h-[48px]">
      <span className="flex-1">
        <span className="block font-semibold">{label}</span>
        {hint && <span className={`block text-sm ${t.muted}`}>{hint}</span>}
      </span>
      <span className={`shrink-0 w-12 h-7 rounded-full p-1 transition-colors ${on ? (t.dark ? 'bg-teal-400' : 'bg-teal-700') : t.dark ? 'bg-slate-600' : 'bg-slate-300'}`}>
        <span className={`block w-5 h-5 rounded-full bg-white transition-transform ${on ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  );
}

function NavRow({ icon, label, hint, onClick }) {
  const { t } = useApp();
  return (
    <button type="button" onClick={onClick} className="w-full flex items-center gap-3 text-left min-h-[48px]">
      <span className={t.muted}>{icon}</span>
      <span className="flex-1">
        <span className="block font-semibold">{label}</span>
        {hint && <span className={`block text-sm ${t.muted}`}>{hint}</span>}
      </span>
      <ChevronRight size={18} className={t.faint} />
    </button>
  );
}

// Plain-text copy of the content, used as the baseline for the monthly research check.
const contentAsText = () => ['Fires Atlas content, version ' + CONTENT.version + ', released ' + CONTENT.released, '']
  .concat(APP_DATA.map((e) => [
    'ID: ' + e.id,
    'Topic: ' + topicName(e.topic) + ' | Country: ' + (e.country || '') + ' | Force: ' + e.force + ' | Section: ' + e.module,
    'Title: ' + e.title,
    'Confidence: ' + e.confidence + ' | As of: ' + e.asOf,
    'What: ' + asList(e.what).join(' '),
    'How: ' + asList(e.how).join(' '),
    'Why: ' + asList(e.why).join(' '),
    'Sources: ' + asList(e.sources).map((s) => s.title + ' (' + s.publisher + ', ' + s.year + ')').join('; '),
    ''
  ].join('\n'))).join('\n');

// Author tools are hidden from readers. Open the site once with ?author to show them on this device; ?author=off hides them again.
// This only hides the card: the content itself is public in the app anyway.
const authorMode = (() => {
  try {
    const q = new URLSearchParams(window.location.search).get('author');
    if (q !== null) { if (q === 'off') localStorage.removeItem('fa.author'); else localStorage.setItem('fa.author', '1'); }
    return localStorage.getItem('fa.author') === '1';
  } catch (err) { return false; }
})();

// Public total visits (each browser once per day, from the website's own counter). Today, week, month and unique visitors are on the author's private page.
function VisitTotal() {
  const { t } = useApp();
  const [n, setN] = useState(null);
  useEffect(() => { if (counterBase()) counter('get', 'visits').then(setN).catch(() => {}); }, []);
  if (n === null) return null;
  return <div className={`text-sm ${t.muted}`}>Total visits: <span className="font-semibold">{n.toLocaleString('en-GB')}</span></div>;
}

function MoreView() {
  const { t, state, update, go, storageOk } = useApp();
  const [paste, setPaste] = useState('');
  const [message, setMessage] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [moving, setMoving] = useState(false);
  const passed = LESSONS.filter((l) => (state.progress[l.id] || {}).passed).length;

  const restore = () => {
    try {
      const data = JSON.parse(paste);
      if (!data || typeof data !== 'object' || typeof data.progress !== 'object') throw new Error('shape');
      update({ ...DEFAULT_STATE, ...data });
      setPaste('');
      setMessage('Progress restored.');
    } catch (err) {
      setMessage('That text is not a Fires Atlas progress copy.');
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">More</h1>
      {!storageOk && <div className={`p-3 rounded-lg border text-sm ${t.bad}`}>Progress cannot be saved in this browser. Copy your progress below before you close the page.</div>}

      <Card>
        <div className={`divide-y ${t.dark ? 'divide-slate-700' : 'divide-slate-200'}`}>
          {/* More order (owner, 4 Dec 2026): What's New, About, Artillery in Context, Coming Next, Privacy */}
          <NavRow icon={<Star size={20} />} label="What's New" hint={'Content version ' + CONTENT.version + ', released ' + CONTENT.released} onClick={() => go('news')} />
          <NavRow icon={<Info size={20} />} label="About Fires Atlas" hint="What it is, who it is for, and questions to carry with you" onClick={() => go('welcome')} />
          <NavRow icon={<BookOpen size={20} />} label={CONTEXT.title} hint="A plain-English introduction for newcomers, with videos" onClick={() => go('context')} />
          {asList(ROADMAP).length > 0 && <NavRow icon={<Calendar size={20} />} label="Coming Next" hint={'Planned: ' + asList(ROADMAP).filter((m) => m.items.some((x) => x.kind === 'army')).flatMap((m) => m.items.filter((x) => x.kind === 'army').map((x) => x.title)).slice(0, 3).join(', ') + ' and more'} onClick={() => go('coming')} />}
          <NavRow icon={<Lock size={20} />} label="Privacy" hint="What we collect, why, and how to ask" onClick={() => go('privacy')} />
        </div>
      </Card>

      <Card>
        <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${t.muted}`}>Help Fires Atlas</div>
        <div className={`divide-y ${t.dark ? 'divide-slate-700' : 'divide-slate-200'}`}>
          <NavRow icon={<MessageSquare size={20} />} label="Feedback" hint="Kind words, a correction or an idea" onClick={() => go('feedback')} />
          <ShowSupportRow />
        </div>
      </Card>

      <Card>
        <div className={`divide-y ${t.dark ? 'divide-slate-700' : 'divide-slate-200'}`}>
          <div className="py-3">
            <div className="font-semibold">Your Starting Point</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {[['new', 'New to Artillery'], ['some', 'Some Background'], ['expert', 'Gunner']].map(([k, label]) => (
                <Chip key={k} on={state.track === k} onClick={() => update({ track: k })}>{label}</Chip>
              ))}
            </div>
          </div>
          <Switch label="Dark Theme" hint={state.themeSet ? 'Set by you' : 'Following your device setting'} on={t.dark} onChange={(v) => update({ dark: v, themeSet: true })} />
          {state.themeSet && <div className="py-2"><button type="button" onClick={() => update({ themeSet: false })} className={`text-sm font-semibold ${t.link}`}>Follow My Device Setting</button></div>}
          <Switch label="Free Study" hint="Open every lesson without passing the one before it" on={state.freeStudy} onChange={(v) => update({ freeStudy: v })} />
        </div>
      </Card>

      <Card>
        <div className="font-bold">Your Progress</div>
        <p className={`mt-1 text-sm ${t.muted}`}>{passed} of {LESSONS.length} lessons passed. Saved in this browser only.</p>
        {moving ? (<>
          <p className={`mt-2 text-sm ${t.muted}`}>Copy your progress here, then paste it into Restore on the other device or browser.</p>
          <div className="mt-2"><CopyBox text={() => JSON.stringify(state)} label="Copy My Progress" /></div>
          <textarea rows={3} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder="To restore, paste a progress copy here."
            className={`mt-3 w-full rounded-lg border p-3 text-sm font-mono ${t.input}`} />
        </>) : null}
        <div className="flex flex-wrap items-center gap-2 mt-2">
          {moving ? <Btn kind="ghost" disabled={!paste.trim()} onClick={restore}>Restore</Btn>
            : <Btn kind="ghost" onClick={() => setMoving(true)}><Copy size={16} /> Move to Another Device</Btn>}
          {confirmReset ? (
            // A second confirmation, spelling out what goes (owner, 3 Dec 2026). Cancel is the first button.
            <div role="alertdialog" aria-label="Clear your progress?" className={`w-full p-3 rounded-lg border space-y-2 ${t.bad}`}>
              <div className="font-bold">Clear Your Progress?</div>
              <p className="text-sm">This deletes, on this device: {passed} passed {passed === 1 ? 'lesson' : 'lessons'}, {Object.keys(state.review).length} review {Object.keys(state.review).length === 1 ? 'question' : 'questions'}, {state.bookmarks.length} saved {state.bookmarks.length === 1 ? 'entry' : 'entries'} and {Object.values(state.notes).filter(Boolean).length} {Object.values(state.notes).filter(Boolean).length === 1 ? 'note' : 'notes'}. It cannot be undone. To keep a copy, press Cancel, then Move to Another Device.</p>
              <div className="flex flex-wrap gap-2">
                <Btn kind="ghost" onClick={() => setConfirmReset(false)}>Cancel</Btn>
                <Btn onClick={() => { update({ ...DEFAULT_STATE, dark: state.dark, themeSet: state.themeSet, seenVersion: CONTENT.version, welcomed: true, track: state.track }); setConfirmReset(false); setMessage('Progress cleared.'); }}><Trash2 size={16} /> Yes, Clear Everything</Btn>
              </div>
            </div>
          ) : <Btn kind="ghost" onClick={() => setConfirmReset(true)}><Trash2 size={16} /> Clear Progress</Btn>}
        </div>
        {message && <div className={`mt-2 text-sm ${t.muted}`}>{message}</div>}
      </Card>

      {authorMode && <Card>
        <div className="font-bold">For the Author</div>
        <p className={`mt-1 text-sm ${t.muted}`}>A plain-text copy of every entry. Paste it into the monthly research prompt so the check starts from what the app says now.</p>
        <div className="mt-3"><CopyBox text={contentAsText} label="Copy All Content as Text" /></div>
        {counterBase() && <div className="mt-3">
          <a href="/admin/stats" target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg text-base font-semibold ${t.btn2}`}>Open Visitor Statistics</a>
          <p className={`mt-1 text-xs ${t.muted}`}>Today, last 7 days, this month and the total. Uses the same password as the feedback page.</p>
        </div>}
      </Card>}

      <VisitTotal />
      <div className={`text-sm leading-relaxed ${t.faint}`}>
        Fires Atlas · content version {CONTENT.version} · {APP_DATA.length} entries, {LESSONS.length} lessons, {GLOSSARY.length} terms.
        Built from open sources only. Each entry carries a confidence label and its sources; check the source before relying on a detail.
      </div>
    </div>
  );
}

// ==========================================
// ASK: questions answered from the entries in this app
// ==========================================
const STOP_WORDS = new Set(['the', 'and', 'for', 'are', 'was', 'what', 'why', 'how', 'who', 'does', 'did', 'with', 'that', 'this', 'from', 'into', 'about', 'which', 'when', 'where', 'their', 'they', 'have', 'has', 'between', 'explain', 'tell', 'can', 'you']);
const ASK_ENTRY_LIMIT = 14;

// Picks the entries most relevant to the question, so the request stays small as content grows.
function entriesForQuestion(question) {
  let words = question.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  GLOSSARY.forEach((g) => {
    [g.term].concat(g.aliases || []).forEach((k) => {
      if (new RegExp('\\b' + escapeRegExp(k) + '\\b', 'i').test(question)) {
        words = words.concat(String(g.full).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3));
      }
    });
  });
  words = uniq(words);
  return APP_DATA.map((e) => {
    const title = e.title.toLowerCase();
    const body = entryText(e);
    const score = words.reduce((n, w) => n + (title.includes(w) ? 3 : 0) + (body.includes(w) ? 1 : 0), 0);
    return { e, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, ASK_ENTRY_LIMIT).map((x) => x.e);
}

const entryForAsk = (e) => ({
  id: e.id, title: e.title, topic: topicName(e.topic), country: e.country, force: e.force,
  echelon: asList(e.echelon), section: e.module, confidence: e.confidence, asOf: e.asOf,
  what: e.what, how: e.how, why: e.why,
  sources: asList(e.sources).map((s) => s.title + ' (' + s.publisher + ', ' + s.year + ')')
});

async function askGemini(history, question) {
  const recent = history.filter((m) => m.role === 'user').slice(-2).map((m) => m.text).join(' ');
  const entries = entriesForQuestion(question + ' ' + recent);
  const latest = CHANGELOG.slice().sort((a, b) => (a.version < b.version ? 1 : -1))[0];
  const systemPrompt = [
    'You are an instructor explaining artillery and fire support to a military professional who is learning.',
    'Answer only from the ENTRIES below. They come from open sources.',
    'Structure the answer as what it is, how it works, and why it is done that way. Give the why most weight: reasoning, trade-offs and lessons.',
    'Cite the entries as footnote markers in square brackets, such as [1] or [2], placed right after the fact they support. Number them in the order you first use them. Do not write entry titles or ids in the text. If an entry has confidence Reported or Analysis, say so.',
    'If the ENTRIES do not answer the question, say: "That is not in the current content." Then name the closest titles from the INDEX. Do not add facts from outside the ENTRIES.',
    'Use plain sentences and short paragraphs. Do not use Markdown headings (#), tables or horizontal rules; use bold sparingly. Use British English spelling, but keep the official names of US units, documents and equipment as they are.',
    'End with one line in exactly this form, listing the entry ids in footnote order, so the first id is footnote [1]: Entries: id1, id2',
    '',
    'CONTENT VERSION: ' + CONTENT.version + ' (released ' + CONTENT.released + ')',
    'LATEST CHANGES: ' + JSON.stringify(latest || {}),
    'INDEX (all entry titles): ' + APP_DATA.map((e) => e.title).join(' | '),
    'ENTRIES: ' + JSON.stringify(entries.map(entryForAsk))
  ].join('\n');

  const contents = history.slice(-8).map((m) => ({ role: m.role, parts: [{ text: m.text }] }))
    .concat([{ role: 'user', parts: [{ text: question }] }]);

  const apiKey = ""; // API key populated by environment
  // On the website build, the page sets window.FIRES_ATLAS_ASK to its own server route, which holds the key.
  // In Canvas it is not set, and the call goes straight to Gemini as before.
  const proxy = typeof window !== 'undefined' && window.FIRES_ATLAS_ASK;
  const apiUrl = proxy || `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
  const payload = { contents, systemInstruction: { parts: [{ text: systemPrompt }] } };

  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      const text = data.candidates && data.candidates[0] && data.candidates[0].content &&
        data.candidates[0].content.parts && data.candidates[0].content.parts[0].text;
      if (!text) throw new Error('Empty answer');
      return text;
    } catch (err) {
      lastError = err;
      await new Promise((resolve) => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

// Splits the answer from its closing "Entries: id1, id2" line.
function splitAnswer(text) {
  const lines = String(text).trim().split('\n');
  const last = lines[lines.length - 1] || '';
  const match = last.match(/^\**Entries:?\**:?\s*(.*)$/i);
  if (!match) return { body: String(text).trim(), ids: [] };
  const ids = match[1].split(/[,\s]+/).map((x) => x.replace(/[^a-z0-9-]/gi, '')).filter((x) => ENTRY_BY_ID[x]);
  return { body: lines.slice(0, -1).join('\n').trim(), ids: uniq(ids) };
}

// Renders an answer: strips Markdown headings and rules, keeps bold and bullets, turns [n] into footnote links.
function AnswerText({ text, ids }) {
  const { t, go } = useApp();
  const refs = asList(ids);
  const inline = (str, key) => str.replace(/\s+(\[\d+\])/g, '$1').split(/(\*\*.*?\*\*|\[\d+\])/g).map((part, k) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={key + '-' + k}>{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[(\d+)\]$/);
    if (m) {
      const id = refs[Number(m[1]) - 1];
      return <sup key={key + '-' + k}>{id ? <button type="button" className={`px-px font-semibold ${t.link}`} onClick={() => go('entry', id)} title={ENTRY_BY_ID[id].title}>{m[1]}</button> : m[1]}</sup>;
    }
    return <React.Fragment key={key + '-' + k}>{part}</React.Fragment>;
  });
  return (
    <>
      {String(text).split('\n').filter((line) => line.trim() && !/^\s*([-*_]\s*){3,}$/.test(line)).map((line, j) => {
        const heading = /^\s*#{1,6}\s+/.test(line);
        const clean = line.replace(/^\s*#{1,6}\s+/, '').replace(/^\s*[*-]\s+/, '• ');
        return <div key={j} className={`${j > 0 ? 'mt-2' : ''} ${heading ? 'font-bold' : ''}`}>{inline(heading ? clean.replace(/\*\*/g, '') : clean, j)}</div>;
      })}
    </>
  );
}

function AskView() {
  const { t, state, go, chat, setChat } = useApp();
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  useEffect(() => {
    if (endRef.current && endRef.current.scrollIntoView) endRef.current.scrollIntoView({ block: 'end' });
  }, [chat, busy]);

  const upNext = nextLesson(state);
  const starters = ['Compare how the forces organise fire support at company level.']
    .concat(upNext ? ['Brief me on: ' + upNext.title] : [])
    .concat(['What changed in the latest content update?']);

  const send = async (raw) => {
    const question = String(raw || '').trim();
    if (!question || busy) return;
    const history = [];
    chat.forEach((m, i) => {
      const reply = chat[i + 1];
      if (m.role === 'user' && reply && reply.role === 'model' && !reply.error) history.push(m, reply);
    });
    setInput('');
    setChat(chat.concat([{ role: 'user', text: question }]));
    setBusy(true);
    try {
      const text = await askGemini(history, question);
      setChat((c) => c.concat([{ role: 'model', text }]));
    } catch (err) {
      setChat((c) => c.concat([{ role: 'model', error: true, text: 'The answer could not be fetched. Check the connection and send the question again.' }]));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Ask</h1>
          <p className={`mt-1 text-sm ${t.muted}`}>Answers are generated from the entries in this app. Questions are sent to Google's Gemini service: do not type classified, restricted or personal information.</p>
        </div>
        {chat.length > 0 && <Btn kind="ghost" onClick={() => setChat([])}>Clear</Btn>}
      </div>

      {chat.length === 0 && (
        <div className="space-y-2">
          {starters.map((s) => (
            <button key={s} type="button" onClick={() => send(s)} className={`w-full text-left min-h-[48px] px-4 py-3 rounded-lg border text-base ${t.card}`}>{s}</button>
          ))}
        </div>
      )}

      <div className="space-y-3">
        {chat.map((m, i) => {
          if (m.role === 'user') {
            return <div key={i} className="flex justify-end"><div className={`max-w-[85%] px-4 py-3 rounded-2xl rounded-br-sm text-base leading-relaxed ${t.btn}`}>{m.text}</div></div>;
          }
          const parsed = m.error ? { body: m.text, ids: [] } : splitAnswer(m.text);
          return (
            <div key={i} className={`max-w-[95%] px-4 py-3 rounded-2xl rounded-bl-sm border text-base leading-relaxed ${m.error ? t.bad : t.card}`}>
              <AnswerText text={parsed.body} ids={parsed.ids} />
              {parsed.ids.length > 0 && (
                <ol className={`mt-3 pt-2 border-t text-xs space-y-0.5 ${t.border} ${t.muted}`}>
                  {parsed.ids.map((id, n) => (
                    <li key={id} className="truncate"><span className="font-semibold">{n + 1}</span>{' '}
                      <button type="button" className={`underline underline-offset-2 ${t.link}`} onClick={() => go('entry', id)}>{ENTRY_BY_ID[id].title}</button></li>
                  ))}
                </ol>
              )}
            </div>
          );
        })}
        {busy && <div className={`text-sm ${t.muted}`}>Reading the entries…</div>}
        <div ref={endRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-end gap-2 scroll-mb-4">
        <textarea rows={2} value={input} disabled={busy}
          onChange={(e) => { setInput(e.target.value); e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px'; }}
          onFocus={(e) => { const el = e.target; setTimeout(() => el.scrollIntoView && el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 350); }}
          placeholder="Ask about an organisation, a procedure or a lesson"
          className={`flex-1 min-h-[48px] max-h-40 resize-none rounded-lg border px-4 py-3 text-base leading-snug ${t.input}`} />
        <VoiceButton disabled={busy} onText={(said) => setInput((v) => addSpoken(v, said))} />
        <button type="submit" aria-label="Send" disabled={busy || !input.trim()}
          className={`w-12 min-h-[48px] rounded-lg flex items-center justify-center disabled:opacity-40 ${t.btn}`}><Send size={18} /></button>
      </form>
      {SpeechRec() && <div className={`-mt-1 text-xs ${t.faint}`}>{VOICE_NOTE}</div>}
    </div>
  );
}

// ==========================================
// APP SHELL: navigation, header, tab bar
// ==========================================
const TABS = [
  { view: 'home', label: 'Learn', Icon: GraduationCap },
  { view: 'world', label: 'World', Icon: Globe },
  { view: 'library', label: 'Explore', Icon: Compass },
  { view: 'review', label: 'Review', Icon: RotateCcw },
  { view: 'more', label: 'More', Icon: Settings }
];
// The tab that stays lit while a deeper page is open.
const TAB_OF = { home: 'home', topic: 'home', lesson: 'home', library: 'library', entry: 'library', review: 'review', saved: 'review', more: 'more', world: 'world', conflict: 'world', news: 'more', coming: 'more', privacy: 'more', developments: 'world', dev: 'world', context: 'home', kit: 'library', feedback: 'more', ask: 'more', welcome: 'more', coverage: 'library' };

// Counts the visit once per page load, whichever page the reader lands on (not only the welcome page):
// unique visitors once per browser, ever; visits once per browser per day (Singapore date).
const countVisit = () => {
  if (!counterBase()) return;
  // Unique visitors: each browser once, ever (the same key as before, so earlier visitors are not counted again).
  const visitedKey = 'fires_atlas_visited_' + COUNTER_ID;
  if (!remember.get(visitedKey)) counter('hit', 'visitors').then(() => remember.set(visitedKey)).catch(() => {});
  // Visits: each browser once per day (Singapore date), so refreshing or opening more pages does not add more.
  const dayKey = 'fires_atlas_visit_day_' + COUNTER_ID;
  const sgToday = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
  let lastDay = null;
  try { lastDay = window.localStorage.getItem(dayKey); } catch (e) { /* storage blocked */ }
  if (lastDay !== sgToday) counter('hit', 'visits').then(() => { try { window.localStorage.setItem(dayKey, sgToday); } catch (e) { /* storage blocked */ } }).catch(() => {});
};

export default function App() {
  useEffect(countVisit, []);
  const [state, update, storageOk] = useStore();
  const [stack, setStack] = useState([{ view: 'home', param: null }]);
  const [lib, setLib] = useState({ tab: 'Home', query: '', filters: {} });
  const [chat, setChat] = useState([]);
  // While a text box has focus the phone keyboard is open: hide the bottom tab bar so it cannot sit over the box.
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const isText = (el) => el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit', 'range'].includes(el.type)));
    const on = (e) => { if (isText(e.target)) setTyping(true); };
    const off = (e) => { if (isText(e.target)) setTyping(false); };
    document.addEventListener('focusin', on);
    document.addEventListener('focusout', off);
    return () => { document.removeEventListener('focusin', on); document.removeEventListener('focusout', off); };
  }, []);
  const sysDark = useSystemDark();
  const t = theme(state.themeSet ? state.dark : sysDark);
  const cur = stack[stack.length - 1];

  // A browser that does not know the learner starts one release back, so the latest changes show until marked as read.
  useEffect(() => {
    if (!state.seenVersion) update({ seenVersion: previousVersion() });
  }, []);
  useEffect(toTop, [stack.length, cur.view]);

  const go = (view, param) => setStack((s) => s.concat([{ view, param: param === undefined ? null : param }]));
  const back = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const tab = (view) => { if (view === 'library') setLib((l) => ({ ...l, tab: 'Home' })); setStack([{ view, param: null }]); };

  const due = dueReviews(state).length;
  const unread = isNewer(CONTENT.version, state.seenVersion);
  const topicOfView = cur.view === 'topic' ? TOPICS.find((x) => x.key === cur.param) : cur.view === 'lesson' && LESSON_BY_ID[cur.param] ? TOPICS.find((x) => x.key === LESSON_BY_ID[cur.param].topic) : null;
  const activeTab = topicOfView && topicOfView.country ? 'world' : TAB_OF[cur.view] || 'home';
  const paramKey = typeof cur.param === 'string' ? cur.param : cur.param ? JSON.stringify(cur.param) : '';

  let page;
  if (cur.view === 'topic') page = <TopicView key={paramKey} topicKey={cur.param} />;
  else if (cur.view === 'lesson') page = <LessonView key={paramKey} lessonId={cur.param} />;
  else if (cur.view === 'library') page = <Library />;
  else if (cur.view === 'entry') page = <EntryView key={paramKey} id={cur.param} />;
  else if (cur.view === 'review') page = <ReviewView />;
  else if (cur.view === 'saved') { VIEW_MEMORY['review.sec'] = 'Saved'; page = <ReviewView key="saved" start="Saved" />; }
  else if (cur.view === 'world') page = <WorldView />;
  else if (cur.view === 'conflict') page = <ConflictView key={paramKey} id={cur.param} />;
  else if (cur.view === 'news') page = <NewsView />;
  else if (cur.view === 'coming') page = <ComingView />;
  else if (cur.view === 'privacy') page = <PrivacyView />;
  else if (cur.view === 'developments') page = <DevelopmentsView />;
  else if (cur.view === 'context') page = <ContextView />;
  else if (cur.view === 'videoreview') page = <VideoReview />;
  else if (cur.view === 'kit') page = cur.param && cur.param.n ? <KitCard key={paramKey} k={cur.param} onClose={back} /> : <Empty>Equipment not found.</Empty>;
  else if (cur.view === 'dev') { const it = DEVELOPMENTS.items.find((x) => x.id === cur.param); page = it ? <DevelopmentCard key={paramKey} item={it} startOpen onClose={back} /> : <Empty>This item is no longer listed.</Empty>; }
  else if (cur.view === 'feedback') page = <FeedbackView key={paramKey} where={cur.param ? cur.param.where : null} />;
  else if (cur.view === 'ask') page = <AskView />;
  else if (cur.view === 'more') page = <MoreView />;
  else if (cur.view === 'welcome') page = <WelcomeView />;
  else if (cur.view === 'coverage') page = <Coverage />;
  else if (!state.welcomed && !state.last && Object.keys(state.progress || {}).length === 0) page = <WelcomeView first />;
  else page = <HomeView />;

  const badge = (view) => (view === 'review' && due > 0 ? due : view === 'more' && unread ? '•' : null);

  return (
    <Ctx.Provider value={{ t, state, update, go, back, lib, setLib, storageOk, chat, setChat }}>
      <div className={`min-h-screen text-base ${t.page}`}>
        <header className={`sticky top-0 z-40 border-b ${t.nav}`}>
          <div className="max-w-4xl mx-auto px-4 h-14 flex items-center gap-2">
            {stack.length > 1 ? (
              <button type="button" aria-label="Back" onClick={back} className={`w-11 h-11 -ml-2 rounded-lg flex items-center justify-center ${t.muted}`}><ChevronLeft size={22} /></button>
            ) : null}
            <button type="button" onClick={() => tab('home')} className="font-bold text-lg tracking-tight">Fires Atlas</button>
            <button type="button" onClick={() => go('news')} title="What's New"
              className={`hidden sm:inline-block ml-1 px-2 py-0.5 rounded border text-xs font-medium ${unread ? t.info : t.chip}`}>v{CONTENT.version}{unread ? ' · new' : ''}</button>
            <nav className="hidden sm:flex items-center gap-1 ml-auto">
              {TABS.map(({ view, label }) => (
                <button key={view} type="button" onClick={() => tab(view)}
                  className={`min-h-[40px] px-3 rounded-lg text-sm font-semibold ${activeTab === view ? t.navOn : t.muted}`}>
                  {label}{badge(view) ? <span className="ml-1 px-1.5 rounded-full bg-teal-500 text-slate-950 text-xs">{badge(view)}</span> : null}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-1 ml-auto sm:ml-2">
              <button type="button" onClick={() => go('ask')} className={`min-h-[40px] px-3 rounded-lg inline-flex items-center gap-1.5 text-sm font-semibold ${t.btn2}`}><MessageSquare size={16} /> Ask</button>
              <button type="button" aria-label={t.dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => update({ dark: !t.dark, themeSet: true })}
                className={`w-11 h-11 rounded-lg flex items-center justify-center ${t.muted}`}>{t.dark ? <Sun size={20} /> : <Moon size={20} />}</button>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 pt-5 pb-28 sm:pb-12">
          {reviewMode() && cur.view !== 'videoreview' && (
            <button type="button" onClick={() => go('videoreview')} className={`w-full mb-4 p-3 rounded-lg border text-left text-sm font-semibold ${t.info}`}>
              Review mode: {pendingVideos().length} videos waiting for review. Open the review list →
            </button>
          )}
          {page}
          <div className={`mt-10 pt-4 border-t text-center text-sm font-medium ${t.border} ${t.muted}`}><div>Built from open sources · Researched with Gemini</div><div className="mt-0.5">Built with Claude · Curated by Ivan Toh</div></div>
        </main>

        <nav className={`sm:hidden fixed bottom-0 inset-x-0 z-40 border-t ${typing ? 'hidden' : ''} ${t.nav}`}>
          <div className="grid grid-cols-5">
            {TABS.map(({ view, label, Icon }) => (
              <button key={view} type="button" onClick={() => tab(view)}
                className={`relative min-h-[56px] flex flex-col items-center justify-center gap-0.5 text-xs font-medium ${activeTab === view ? t.navOn : t.muted}`}>
                <Icon size={20} />
                {label}
                {badge(view) ? <span className="absolute top-1.5 left-1/2 ml-2 min-w-[18px] px-1 rounded-full bg-teal-500 text-slate-950 text-[11px] leading-[18px] text-center">{badge(view)}</span> : null}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </Ctx.Provider>
  );
}
