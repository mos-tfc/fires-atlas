// Cloudflare Worker for Fires Atlas.
// Static files (public/) are served by Workers Static Assets. Only /api/* and /admin/* reach this code (see wrangler.jsonc).
// POST /api/ask passes the Ask page's request to Gemini with the key kept on the server.
// Set in Cloudflare (Worker > Settings > Variables and Secrets):
//   GEMINI_API_KEY  (Secret, required for Ask)
//   GEMINI_MODEL    (Text, optional; default below)
const DEFAULT_MODEL = 'gemini-3-flash-preview';
const MAX_BODY = 1500000; // characters; the app sends the selected entries plus the title index

async function ask(request, env) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
  // Only accept calls from pages on this same site.
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return new Response('Forbidden', { status: 403 });
  }
  if (!env.GEMINI_API_KEY) {
    return new Response('Ask is not set up on this site yet.', { status: 503 });
  }
  const body = await request.text();
  if (body.length > MAX_BODY) return new Response('Request too large', { status: 413 });

  const model = env.GEMINI_MODEL || DEFAULT_MODEL;
  const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
    body
  });
  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}

// ---------- feedback ----------
// POST /api/feedback stores one learner message in the KV namespace bound as FEEDBACK.
// GET /admin/feedback lists them for the author, behind a password (secret FEEDBACK_PASSWORD; any user name).
// Nothing identifying is stored: no IP address, no browser details.
// Title-case kinds (4 Dec 2026); the older spellings are still accepted from cached pages.
const FEEDBACK_KINDS = ['Kind Words', 'Suggestion', 'Correction', 'Content Request', 'App Problem', 'Privacy Request'];
const OLD_KINDS = { 'Content request': 'Content Request', 'App problem': 'App Problem' };
const KEEP_SECONDS = 2 * 365 * 24 * 3600; // feedback retention: two years (P55)
const clip = (v, n) => String(v == null ? '' : v).slice(0, n);

async function feedback(request, env) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return new Response('Forbidden', { status: 403 });
  if (!env.FEEDBACK) return new Response('Feedback storage is not set up yet.', { status: 503 });
  const raw = await request.text();
  if (raw.length > 6000) return new Response('Too long', { status: 413 });
  let d;
  try { d = JSON.parse(raw); } catch (e) { return new Response('Bad request', { status: 400 }); }
  const text = clip(d.text, 3000).trim();
  if (text.length < 3) return new Response('Empty', { status: 400 });
  const at = new Date().toISOString();
  const record = {
    at, text,
    kind: FEEDBACK_KINDS.includes(d.kind) ? d.kind : OLD_KINDS[d.kind] || 'Other',
    where: clip(d.where, 80), about: clip(d.about, 200), version: clip(d.version, 20)
  };
  // Kind words (owner, 4 Dec 2026): shown in the app only after the author approves them; credited by name if given, else "A learner".
  // Optional name and email on any message (owner, 4 Dec 2026). Email is private: never returned by any public route.
  const name = clip(d.name, 60).trim(); if (name) record.name = name;
  const email = clip(d.email, 120).trim(); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { record.email = email; record.updates = d.updates === true; }
  if (record.kind === 'Kind Words') {
    record.shown = false; // the author approves at /admin/feedback
    // Optional rating, 0.5 to 5 in half stars (owner, 4 Dec 2026).
    const r = Math.round(Number(d.rating) * 2) / 2;
    if (r >= 0.5 && r <= 5) record.rating = r;
  }
  // Newest first when listed: keys sort by (far future - now).
  const key = 'fb:' + String(9e15 - Date.now()).padStart(16, '0') + ':' + Math.random().toString(36).slice(2, 8);
  // Kept for two years, then deleted automatically (owner, 4 Dec 2026, P55); the author can delete sooner.
  // Kind words stay until the author deletes them (owner, 4 Dec 2026).
  if (record.kind !== 'Kind Words') record.expires = Math.floor(Date.now() / 1000) + KEEP_SECONDS;
  await env.FEEDBACK.put(key, JSON.stringify(record), record.expires ? { expiration: record.expires } : {});
  return new Response(JSON.stringify({ ok: true }), { status: 201, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function authorised(request, env) {
  if (!env.FEEDBACK_PASSWORD) return false;
  const h = request.headers.get('Authorization') || '';
  if (!h.startsWith('Basic ')) return false;
  let pair = '';
  try { pair = atob(h.slice(6)); } catch (e) { return false; }
  const pass = pair.slice(pair.indexOf(':') + 1);
  // Constant-time comparison.
  const a = new TextEncoder().encode(pass), b = new TextEncoder().encode(env.FEEDBACK_PASSWORD);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function adminFeedback(request, env) {
  if (!env.FEEDBACK_PASSWORD) return new Response('Set the FEEDBACK_PASSWORD secret first.', { status: 503 });
  if (!authorised(request, env)) {
    return new Response('Password required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Fires Atlas feedback", charset="UTF-8"', 'Cache-Control': 'no-store' } });
  }
  if (!env.FEEDBACK) return new Response('Feedback storage is not set up yet.', { status: 503 });
  const url = new URL(request.url);
  if (request.method === 'POST' && (url.searchParams.get('show') || url.searchParams.get('hide'))) {
    const k = url.searchParams.get('show') || url.searchParams.get('hide');
    const v = k.startsWith('fb:') ? await env.FEEDBACK.get(k, 'json') : null;
    if (v && v.kind === 'Kind Words') { v.shown = !!url.searchParams.get('show'); delete v.expires; await env.FEEDBACK.put(k, JSON.stringify(v)); } // kind words keep no expiry
    return Response.redirect(url.origin + '/admin/feedback', 303);
  }
  if (request.method === 'POST' && url.searchParams.get('delete')) {
    const k = url.searchParams.get('delete');
    if (k.startsWith('fb:')) await env.FEEDBACK.delete(k);
    return Response.redirect(url.origin + '/admin/feedback', 303);
  }
  const listed = await env.FEEDBACK.list({ prefix: 'fb:', limit: 200 });
  const rows = await Promise.all(listed.keys.map(async (k) => {
    const v = await env.FEEDBACK.get(k.name, 'json');
    return v ? { key: k.name, ...v } : null;
  }));
  const items = rows.filter(Boolean);
  if (url.searchParams.get('format') === 'emails') {
    // Everyone who asked for updates, one per line as name,email (for the author's mailing; newest 200 messages scanned).
    const seen = new Set(); const lines = ['name,email'];
    for (const f of items) if (f.email && f.updates && !seen.has(f.email.toLowerCase())) { seen.add(f.email.toLowerCase()); lines.push('"' + String(f.name || '').replace(/"/g, "'") + '",' + f.email); }
    return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="fires-atlas-updates.csv"', 'Cache-Control': 'no-store' } });
  }
  if (url.searchParams.get('format') === 'json') {
    return new Response(JSON.stringify(items, null, 2), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
  const list = items.map((f) => `<article><div class="meta"><b${f.kind === 'Privacy Request' ? ' style="color:#b91c1c"' : ''}>${esc(f.kind)}</b> · ${esc(f.at.slice(0, 16).replace('T', ' '))} UTC · content ${esc(f.version)}</div>
<div class="about">${esc(f.about || f.where)}</div><p>${esc(f.text)}</p>
<div class="meta">${f.rating ? '★ ' + f.rating + ' / 5 · ' : ''}${f.name ? 'From ' + esc(f.name) : 'No name'}${f.email ? ' · ' + esc(f.email) + (f.updates ? ' · <b>wants updates</b>' : '') : ''}${f.kind === 'Kind Words' && f.shown ? ' · <b>showing in the app</b>' : ''}</div>
<div class="row">${f.kind === 'Kind Words' ? `<form method="post" action="/admin/feedback?${f.shown ? 'hide' : 'show'}=${encodeURIComponent(f.key)}"><button>${f.shown ? 'Stop Showing' : 'Approve to Show'}</button></form>` : ''}
<form method="post" action="/admin/feedback?delete=${encodeURIComponent(f.key)}" onsubmit="return confirm('Delete this message?')"><button>Delete</button></form></div></article>`).join('\n');
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Fires Atlas feedback</title><style>
body{font:16px/1.5 system-ui,sans-serif;max-width:46rem;margin:0 auto;padding:1.5rem 16px;background:#f8fafc;color:#0f172a}
@media (prefers-color-scheme:dark){body{background:#0f172a;color:#e2e8f0}article{background:#1e293b!important;border-color:#334155!important}}
article{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;margin:10px 0}
.meta{font-size:13px;opacity:.75}.about{font-size:13px;opacity:.75;margin-top:2px}p{white-space:pre-wrap;margin:.5rem 0}
form{display:inline-block;margin-right:6px}.row{margin-top:6px}button{font:inherit;font-size:13px;padding:4px 10px;border-radius:6px;border:1px solid #94a3b8;background:transparent;color:inherit;cursor:pointer}
</style></head><body><h1>Fires Atlas feedback</h1><p>${items.length} message${items.length === 1 ? '' : 's'}${listed.list_complete ? '' : ' (newest 200 shown)'} · <a href="/admin/feedback?format=json">download as JSON</a> · <a href="/admin/feedback?format=emails">update list (CSV)</a></p>
${list || '<p>No feedback yet.</p>'}</body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}

// ---------- kind words ----------
// GET /api/kind-words: the kind words the author has approved, newest first (text, the name given or "A learner", month, rating). Nothing else leaves KV.
async function kindWords(request, env) {
  if (!env.FEEDBACK) return new Response('[]', { headers: { 'Content-Type': 'application/json' } });
  const listed = await env.FEEDBACK.list({ prefix: 'fb:', limit: 500 });
  const rows = await Promise.all(listed.keys.map((k) => env.FEEDBACK.get(k.name, 'json')));
  const out = rows.filter((v) => v && v.kind === 'Kind Words' && v.shown)
    .slice(0, 20).map((v) => ({ text: v.text, credit: v.name || 'A learner', month: String(v.at).slice(0, 7), ...(v.rating ? { rating: v.rating } : {}) }));
  // Average of every rating given (anonymous numbers); shown in the app only from 10 ratings up.
  const ratings = rows.filter((v) => v && typeof v.rating === 'number').map((v) => v.rating);
  const rating = ratings.length >= 10 ? { average: Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10, count: ratings.length } : { count: ratings.length };
  return new Response(JSON.stringify({ words: out, rating }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' } });
}

// ---------- shared totals ----------
// GET /api/count/<name> reads a total; POST adds one. Totals carried over from the earlier counter service on 19 Nov 2026.
// visits: each browser once per day (public total). visitors: each browser once, ever (private).
// visitors starts at 44: the old 'visits' total on 3 Dec 2026, when it still counted each browser once, ever.
const COUNT_START = { supporters: 7, visits: 27, visitors: 44 };
// Singapore date (UTC+8), daysAgo days back, as YYYY-MM-DD.
function sgDate(daysAgo) {
  return new Date(Date.now() + 8 * 3600 * 1000 - daysAgo * 86400 * 1000).toISOString().slice(0, 10);
}

// GET /admin/stats: visitor statistics for the author only, behind the same password as /admin/feedback.
// Public pages show only the total. Daily tallies start on the day this page was added (3 Dec 2026).
async function adminStats(request, env) {
  if (!env.FEEDBACK_PASSWORD) return new Response('Set the FEEDBACK_PASSWORD secret first.', { status: 503 });
  if (!authorised(request, env)) {
    return new Response('Password required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Fires Atlas statistics", charset="UTF-8"', 'Cache-Control': 'no-store' } });
  }
  if (!env.FEEDBACK) return new Response('Storage is not set up yet.', { status: 503 });
  let total = parseInt((await env.FEEDBACK.get('count:visits')) || '', 10);
  if (!Number.isFinite(total)) total = COUNT_START.visits;
  let uniques = parseInt((await env.FEEDBACK.get('count:visitors')) || '', 10);
  if (!Number.isFinite(uniques)) uniques = COUNT_START.visitors;
  const days = [];
  for (let i = 0; i < 60; i++) days.push(sgDate(i));
  const vals = await Promise.all(days.map(async (d) => parseInt((await env.FEEDBACK.get('day:visits:' + d)) || '0', 10) || 0));
  const byDay = Object.fromEntries(days.map((d, i) => [d, vals[i]]));
  const today = vals[0];
  const week = vals.slice(0, 7).reduce((a, b) => a + b, 0);
  const month = days.filter((d) => d.slice(0, 7) === days[0].slice(0, 7)).reduce((a, d) => a + byDay[d], 0);
  const data = { today, last7Days: week, thisMonth: month, total, uniqueVisitors: uniques, dates: 'Singapore time; daily tallies start 3 Dec 2026', byDay };
  if (new URL(request.url).searchParams.get('format') === 'json') {
    return new Response(JSON.stringify(data, null, 2), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
  const fmt = (n) => n.toLocaleString('en-GB');
  const rows = days.slice(0, 30).map((d) => `<tr><td>${d}</td><td>${fmt(byDay[d])}</td></tr>`).join('');
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Fires Atlas statistics</title><style>
body{font:16px/1.5 system-ui,sans-serif;max-width:640px;margin:0 auto;padding:16px;background:#f8fafc;color:#0f172a}
@media (prefers-color-scheme:dark){body{background:#0f172a;color:#e2e8f0}td,th{border-color:#334155}.tile{background:#1e293b;border-color:#334155}}
h1{font-size:24px;margin:8px 0 16px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.tile{border:1px solid #e2e8f0;border-radius:12px;padding:12px;background:#fff}.n{font-size:28px;font-weight:700}.l{font-size:14px;opacity:.75}
table{width:100%;border-collapse:collapse;margin-top:16px}td,th{text-align:left;padding:6px 4px;border-bottom:1px solid #e2e8f0}p{font-size:14px;opacity:.75}
</style></head><body><h1>Visitor statistics</h1>
<div class="grid"><div class="tile"><div class="n">${fmt(today)}</div><div class="l">Today</div></div>
<div class="tile"><div class="n">${fmt(week)}</div><div class="l">Last 7 days</div></div>
<div class="tile"><div class="n">${fmt(month)}</div><div class="l">This month</div></div>
<div class="tile"><div class="n">${fmt(total)}</div><div class="l">Total visits (shown publicly)</div></div>
<div class="tile"><div class="n">${fmt(uniques)}</div><div class="l">Unique visitors (private)</div></div></div>
<p>A visit is counted once per browser per day (Singapore time), so refreshing or opening several pages does not add more; coming back on another day does. Unique visitors count each browser once, ever. Until 3 December 2026 each browser was counted only once, so earlier repeat visits are not included. Daily tallies start on 3 December 2026.</p>
<table><thead><tr><th>Date</th><th>Visits</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

async function count(request, env, name) {
  if (!Object.prototype.hasOwnProperty.call(COUNT_START, name)) return new Response('Not found', { status: 404 });
  if (!env.FEEDBACK) return new Response('Storage is not set up yet.', { status: 503 });
  const key = 'count:' + name;
  let n = parseInt((await env.FEEDBACK.get(key)) || '', 10);
  if (!Number.isFinite(n)) n = COUNT_START[name];
  if (request.method === 'POST') {
    const origin = request.headers.get('Origin');
    if (origin && new URL(origin).host !== new URL(request.url).host) return new Response('Forbidden', { status: 403 });
    n += 1;
    await env.FEEDBACK.put(key, String(n));
    // Visits are also tallied per day (Singapore date) for the author's private statistics page.
    if (name === 'visits') {
      const dayKey = 'day:visits:' + sgDate(0);
      const d = parseInt((await env.FEEDBACK.get(dayKey)) || '0', 10) || 0;
      await env.FEEDBACK.put(dayKey, String(d + 1));
    }
  } else if (request.method !== 'GET') {
    return new Response('Method not allowed', { status: 405 });
  }
  return new Response(JSON.stringify({ value: n }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/ask') return ask(request, env);
    if (url.pathname === '/api/feedback') return feedback(request, env);
    if (url.pathname === '/api/kind-words') return kindWords(request, env);
    if (url.pathname.startsWith('/api/count/')) return count(request, env, url.pathname.slice('/api/count/'.length));
    if (url.pathname === '/admin/feedback') return adminFeedback(request, env);
    if (url.pathname === '/admin/stats') return adminStats(request, env);
    if (url.pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });
    return env.ASSETS.fetch(request);
  }
};
