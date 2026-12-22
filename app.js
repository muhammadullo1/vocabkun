"use strict";
(function () {

/* ================= ma'lumotlar ================= */
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const PACKS = window.PACKS || [];
const WD = window.WORDS || {};
const BASE = [];
LEVELS.forEach(l => (WD[l] || []).forEach(w => BASE.push({ en: w[0], uz: w[1], ex: w[2] || "", g: l, k: "w" })));
const SYN = window.SYN || {};
PACKS.forEach(p => p.items.forEach(w => BASE.push({ en: w[0], uz: w[1], ex: w[2] || "", g: p.id, k: p.kind === "phrases" ? "p" : "w", syn: p.cat === "exam" ? (SYN[w[0].toLowerCase()] || "") : "" })));
const synHTML = (w, c) => w.syn ? `<div class="${c || "w-syn"}"><b>Sinonim:</b> ${esc(w.syn)}</div>` : "";
const splitTitle = t => { const m = String(t).match(/^([^\p{L}\p{N}\s]+)\s*(.*)$/u); return m ? { e: m[1], n: m[2] || t } : { e: "", n: t }; };
const GROUPS = [
  ...LEVELS.map(l => ({ id: l, label: l, name: "Daraja " + l, e: "", type: "level" })),
  ...PACKS.map(p => { const s = splitTitle(p.title); return { id: p.id, label: p.title, name: s.n, e: s.e, type: p.kind === "phrases" ? "phrases" : (p.cat || "work") }; })
];
const ACCENTS = [["sky", "Osmon", "#0a9fe8"], ["violet", "Binafsha", "#5b5bd6"], ["olive", "Zaytun", "#5f7236"], ["ocean", "Dengiz", "#1f6fd8"], ["rose", "Atirgul", "#c43669"], ["emerald", "Zumrad", "#0a7f64"]];
const lbl = g => g.type === "level" ? "Daraja " + g.label : g.label;
const SECTIONS = [
  ["Tezkor", [["all", "Hammasi"], ["todo", "O'rganilmagan"], ["fav", "Sevimlilar"], ["mine", "Mening so'zlarim"]]],
  ["Darajalar (CEFR)", GROUPS.filter(g => g.type === "level").map(g => [g.id, lbl(g)])],
  ["Imtihonlar", GROUPS.filter(g => g.type === "exam").map(g => [g.id, lbl(g)])],
  ["Kundalik hayot", GROUPS.filter(g => g.type === "daily").map(g => [g.id, lbl(g)])],
  ["Kasb va iboralar", GROUPS.filter(g => g.type === "work" || g.type === "phrases").map(g => [g.id, lbl(g)]).concat([["phrases", "Barcha iboralar"]])]
].filter(x => x[1].length);
const SRC_OPTS = [].concat(...SECTIONS.map(x => x[1]));
const srcLabel = s => (SRC_OPTS.find(o => o[0] === s) || [0, s])[1];

/* ================= yordamchilar ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const lsDel = k => { try { localStorage.removeItem(k); } catch (e) {} };
const readJSON = k => { try { return JSON.parse(lsGet(k)); } catch (e) { return null; } };
const dayStr = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };

const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  volume: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  logout: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  cards: '<rect x="3" y="7" width="14" height="14" rx="3"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><path d="M12 17h.01"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  msg: '<path d="M4 5h16v11H9l-5 4z"/>',
  repeat: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
  phones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  lines: '<path d="M4 7h16M4 12h7M15 12h5M4 17h16"/>',
  moon: '<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  chevd: '<path d="M6 9l6 6 6-6"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 21l5-3 5 3-1.5-7"/>',
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>'
};
const ic = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;

/* ================= holat ================= */
const DEF = {
  known: {}, fav: {}, srs: {}, days: {}, path: { done: {}, part: {} }, gram: { tags: {}, ts: {} }, level: null, prof: { n: "", y: "", l: "", g: "", t: 0 }, custom: [], upd: 0, setT: 0,
  set: { mode: "system", accent: "sky", skin: 2, dir: "en-uz", goal: 10, notif: { on: false, min: 15, src: "all" } },
  stats: { streak: 0, best: 0, last: "", day: "", today: 0 }
};
let S = clone(DEF);
let U = null;
let sync = "", syncErr = "";
const ui = { psub: null, sec: null, cert: null, pexp: false, popen: {}, pstats: false, cal: null, les: null, tab: "home", lsrc: "all", psrc: "all", q: "", lim: 60, sess: null, pushed: false, notifMsg: "" };
const TABS = ["home", "library", "path", "practice", "profile"];
{ const t0 = lsGet("wu_tab"); if (TABS.includes(t0)) ui.tab = t0; }
const hasCfg = !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey);
let fbAuth = null, fbDb = null;

function normalize(d) {
  const o = clone(DEF);
  if (!d || typeof d !== "object") return o;
  const set = Object.assign({}, d.set || {});
  if (!set.skin) { set.skin = 2; if (!set.accent || set.accent === "violet") set.accent = "sky"; }
  return Object.assign(o, d, {
    set: Object.assign({}, o.set, set, { notif: Object.assign({}, o.set.notif, set.notif || {}) }),
    stats: Object.assign({}, o.stats, d.stats || {}),
    prof: Object.assign({ n: "", y: "", l: "", g: "", t: 0 }, d.prof || {}),
    gram: { tags: Object.assign({}, d.gram && d.gram.tags), ts: Object.assign({}, d.gram && d.gram.ts) }, known: d.known || {}, fav: d.fav || {}, srs: (d.srs && typeof d.srs === "object") ? d.srs : {}, days: (d.days && typeof d.days === "object") ? d.days : {}, path: { done: (d.path && d.path.done && typeof d.path.done === "object") ? d.path.done : {}, part: (d.path && d.path.part && typeof d.path.part === "object") ? d.path.part : {} }, level: (d.level && d.level.l) ? d.level : null, custom: Array.isArray(d.custom) ? d.custom : []
  });
}
const KEYFOR = id => "lugat2_data_" + id;
const KEY = () => KEYFOR(U ? U.id : "x");
function loadLocal() { S = normalize(readJSON(KEY())); resetItems(); applyTheme(); }

function mergeMap(a, b) { const o = Object.assign({}, a); for (const k in b) { if (!(k in o) || Math.abs(b[k]) > Math.abs(o[k])) o[k] = b[k]; } return o; }
function mergeData(l, r) {
  r = normalize(r);
  const o = clone(l);
  o.known = mergeMap(l.known, r.known);
  o.fav = mergeMap(l.fav, r.fav);
  o.days = Object.assign({}, l.days); for (const k in r.days) { const a = o.days[k] || [0, 0], b = r.days[k] || [0, 0]; o.days[k] = [Math.max(a[0], b[0]), Math.max(a[1], b[1])]; }
  o.path = { done: Object.assign({}, l.path && l.path.done), part: {} }; for (const src of [l.path && l.path.part, r.path && r.path.part]) for (const id in (src || {})) { const t = o.path.part[id] = o.path.part[id] || {}; for (const k in src[id]) { const a = t[k], b = src[id][k]; if (!a || (b.p || 0) > (a.p || 0)) t[k] = b; } } for (const k in r.path.done) { const a = o.path.done[k], b = r.path.done[k]; if (!a || (b.s || 0) > (a.s || 0)) o.path.done[k] = b; }
  o.gram = { tags: {}, ts: {} }; for (const k of ["tags", "ts"]) for (const src of [l.gram && l.gram[k], r.gram && r.gram[k]]) for (const id in (src || {})) { const a = o.gram[k][id], b = src[id]; if (Array.isArray(b) && (!a || (b[1] || 0) > (a[1] || 0))) o.gram[k][id] = b; }
  o.prof = ((r.prof && r.prof.t || 0) > (l.prof && l.prof.t || 0)) ? r.prof : Object.assign({ n: "", y: "", l: "", g: "", t: 0 }, l.prof);
  o.level = ((r.level && r.level.t || 0) > (l.level && l.level.t || 0)) ? r.level : (l.level || r.level || null);
  o.srs = Object.assign({}, l.srs); for (const k in r.srs) { if (!o.srs[k] || (r.srs[k].t || 0) > (o.srs[k].t || 0)) o.srs[k] = r.srs[k]; }
  const cm = new Map();
  r.custom.concat(l.custom).forEach(c => { const p = cm.get(c.en); if (!p || (c.t || 0) >= (p.t || 0)) cm.set(c.en, c); });
  o.custom = Array.from(cm.values());
  if ((r.setT || 0) > (l.setT || 0)) { o.set = r.set; o.setT = r.setT; }
  const ls = l.stats, rs = r.stats;
  if ((rs.last || "") > (ls.last || "")) o.stats = Object.assign({}, rs);
  else if ((rs.last || "") === (ls.last || "")) o.stats = Object.assign({}, ls, { streak: Math.max(ls.streak, rs.streak), today: ls.day === rs.day ? Math.max(ls.today, rs.today) : (ls.day > rs.day ? ls.today : rs.today), day: ls.day > rs.day ? ls.day : rs.day });
  o.stats.best = Math.max(ls.best || 0, rs.best || 0);
  o.upd = Math.max(l.upd || 0, r.upd || 0);
  return o;
}

let saveT = null;
function persist() {
  S.upd = Date.now();
  lsSet(KEY(), JSON.stringify(S));
  if (fbDb && U && !U.guest) { clearTimeout(saveT); saveT = setTimeout(pushRemote, 1500); }
}
async function pushRemote() {
  if (!fbDb || !U || U.guest) return;
  try { await fbDb.collection("users").doc(U.id).set(Object.assign({ d: JSON.stringify(S), upd: S.upd, email: U.email || "" }, S.prof && S.prof.n ? { ism: S.prof.n, tugilganYil: S.prof.y || "", ingliztiliDarajasi: S.prof.l || "", maqsad: S.prof.g || "" } : {})); sync = "ok"; syncErr = ""; }
  catch (e) { sync = "err"; syncErr = (e && (e.code || e.message)) || "noma'lum"; }
}
async function pullRemote() {
  if (!fbDb || !U || U.guest) return false;
  try {
    const d = await fbDb.collection("users").doc(U.id).get();
    if (d.exists) { const r = JSON.parse(d.data().d || "{}"); S = mergeData(S, r); resetItems(); applyTheme(); }
    lsSet(KEY(), JSON.stringify(S));
    await pushRemote();
    return true;
  } catch (e) { sync = "err"; syncErr = (e && (e.code || e.message)) || "noma'lum"; return false; }
}

/* ================= mavzu ================= */
function effMode() { const m = S.set.mode; return m === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : m; }
function applyTheme() {
  const r = document.documentElement;
  r.setAttribute("data-mode", effMode());
  r.setAttribute("data-accent", S.set.accent);
  lsSet("lugat2_theme", JSON.stringify({ mode: S.set.mode, accent: S.set.accent }));
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", getComputedStyle(document.body).backgroundColor);
}
try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (S.set.mode === "system") { applyTheme(); } }); } catch (e) {}

/* ================= so'zlar to'plami ================= */
let _all = null;
function resetItems() { _all = null; }
function ITEMS() {
  if (_all) return _all;
  const c = S.custom.filter(x => !x.del).map(x => ({ en: x.en, uz: x.uz, ex: x.ex || "", g: "mine", k: "w" }));
  _all = BASE.concat(c);
  return _all;
}
const isKnown = en => (S.known[en] || 0) > 0;
const isFav = en => (S.fav[en] || 0) > 0;
/* Takrorlash: Leitner qutilari, oraliq kunlarda */
function logDay(ok) {
  const k = dayStr(), e = S.days[k] || [0, 0];
  S.days[k] = [e[0] + 1, e[1] + (ok ? 1 : 0)];
  const ks = Object.keys(S.days); if (ks.length > 120) ks.sort().slice(0, ks.length - 120).forEach(x => delete S.days[x]);
}
function weekStats() {
  const names = ["Yak", "Du", "Se", "Chor", "Pay", "Ju", "Sha"], out = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const e = S.days[dayStr(d)] || [0, 0]; out.push({ n: names[d.getDay()], r: e[0], c: e[1], today: i === 0 }); }
  return out;
}
const stageOf = en => { const e = S.srs[en]; if (!e) return isFav(en) ? 0 : -1; return e.b <= 1 ? 1 : (e.b <= 3 ? 2 : 3); };
const STAGES = [["Saqlangan", "Belgilaganlaringiz", "star"], ["O'rganilmoqda", "Mashqda", "repeat"], ["O'rganildi", "Yaxshi bilasiz", "check"], ["Mustahkam", "Uzoq eslab qolingan", "cards"]];
function stagesHTML() {
  const cnt = [0, 0, 0, 0]; Object.keys(S.srs).forEach(en => { cnt[stageOf(en)]++; });
  Object.keys(S.fav).forEach(en => { if (isFav(en) && !S.srs[en]) cnt[0]++; });
  const rows = STAGES.map((g, i) => `<button class="stg s${i}" data-a="stage" data-v="${i}"><span class="sn">${cnt[i]}</span><span class="slb">${g[0]}</span></button>`);
  return `<section><div class="sec"><h2>Mening so'zlarim</h2></div><div class="card sstrip">${rows.join("")}</div></section>`;
}
const INTERVALS = [1, 2, 4, 8, 16, 32];
const isDue = en => { const e = S.srs[en]; return !!e && e.d <= dayStr(); };
function srsUpdate(en, ok) {
  const e = S.srs[en], today = dayStr();
  let b = 0;
  if (ok) { b = e ? (e.d <= today ? Math.min(e.b + 1, 5) : e.b) : 0; }
  const d = new Date(); d.setDate(d.getDate() + (ok ? INTERVALS[b] : 0));
  if (ok && e && e.d > today) { S.srs[en] = { b: e.b, d: e.d, t: Date.now() }; return; }
  S.srs[en] = { b, d: dayStr(d), t: Date.now() };
}
function dedupe(a) { const m = new Map(); a.forEach(x => { if (!m.has(x.en)) m.set(x.en, x); }); return Array.from(m.values()); }
function itemsFor(src) {
  const A = ITEMS();
  switch (src) {
    case "all": return dedupe(A.filter(x => x.k === "w"));
    case "phrases": return A.filter(x => x.k === "p");
    case "fav": return dedupe(A.filter(x => isFav(x.en)));
    case "due": return dedupe(A.filter(x => isDue(x.en)));
    case "stg0": case "stg1": case "stg2": case "stg3": return dedupe(A.filter(x => stageOf(x.en) === +src[3]));
    case "mine": return A.filter(x => x.g === "mine");
    case "todo": return dedupe(A.filter(x => x.k === "w" && !isKnown(x.en)));
    default: return A.filter(x => x.g === src);
  }
}
const gLabel = id => id === "mine" ? "Mening" : ((GROUPS.find(x => x.id === id) || { label: id }).label);

/* ================= seriya va maqsad ================= */
function touchDay() {
  const t = dayStr(), st = S.stats;
  if (st.day !== t) { st.day = t; st.today = 0; }
  if (st.last !== t) { st.streak = st.last === yesterday() ? st.streak + 1 : 1; st.last = t; st.best = Math.max(st.best || 0, st.streak); }
}
const streakNow = () => (S.stats.last === dayStr() || S.stats.last === yesterday()) ? S.stats.streak : 0;
const todayCount = () => S.stats.day === dayStr() ? S.stats.today : 0;
function setKnown(en, v) {
  const was = isKnown(en);
  S.known[en] = (v ? 1 : -1) * Date.now();
  if (v && !was) { touchDay(); S.stats.today++; if (S.stats.today === S.set.goal) setTimeout(() => toast("Bugungi maqsadga erishdingiz! 🎉"), 250); }
  persist();
}
function setFav(en, v) { S.fav[en] = (v ? 1 : -1) * Date.now(); persist(); }

/* ================= Firebase va kirish ================= */
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function initFirebase() {
  if (!hasCfg) return false;
  try {
    const B = "https://www.gstatic.com/firebasejs/10.12.2/";
    if (!window.firebase) await loadScript(B + "firebase-app-compat.js");
    await Promise.all([loadScript(B + "firebase-auth-compat.js"), loadScript(B + "firebase-firestore-compat.js")]);
    if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
    fbAuth = firebase.auth(); fbDb = firebase.firestore();
    return true;
  } catch (e) { return false; }
}
function authErrMsg(e) {
  const m = {
    "auth/unauthorized-domain": "Bu sayt manzili Firebase'da ruxsat etilmagan. Authentication → Settings → Authorized domains ga qo'shing.",
    "auth/network-request-failed": "Internet yo'q yoki aloqa uzildi.",
    "auth/operation-not-allowed": "Firebase'da Google kirish yoqilmagan (Authentication → Sign-in method).",
    "auth/internal-error": "Firebase ichki xatosi. Sozlamalarni tekshiring."
  };
  return m[e.code] || ("Kirishda xatolik: " + (e.code || e.message));
}
async function googleLogin() {
  if (!fbAuth) { toast(hasCfg ? "Google xizmati yuklanmadi. Internetni tekshiring." : "Google kirish sozlanmagan (config.js bo'sh)."); return; }
  const p = new firebase.auth.GoogleAuthProvider();
  p.setCustomParameters({ prompt: "select_account" });
  try { await fbAuth.signInWithPopup(p); }
  catch (e) {
    if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") {
      try { await fbAuth.signInWithRedirect(p); } catch (e2) { toast(authErrMsg(e2)); }
    } else if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") toast(authErrMsg(e));
  }
}
function onUser(u) {
  const nu = { id: u.uid, email: u.email || "", name: u.displayName || "", photo: u.photoURL || "" };
  const first = !U || U.id !== nu.id;
  U = nu; lsSet("lugat2_user", JSON.stringify(U));
  if (first) {
    loadLocal();
    const g = readJSON(KEYFOR("guest"));
    if (g) { S = mergeData(S, normalize(g)); lsDel(KEYFOR("guest")); resetItems(); persist(); }
  }
  render();
  pullRemote().then(ok => { if (ok && !ui.sess) render(); if (ok && !(S.prof && S.prof.n)) showOnb(true); });
}
function logout() {
  if (U && !U.guest && fbAuth) { try { fbAuth.signOut(); } catch (e) {} }
  U = null; lsDel("lugat2_user"); S = clone(DEF); resetItems(); ui.tab = "home"; ui.sess = null; applyTheme(); render();
}

/* ================= eslatma ================= */
async function sendNotif() {
  if (!("Notification" in window) || Notification.permission !== "granted") return false;
  const all = itemsFor(S.set.notif.src), unk = all.filter(w => !isKnown(w.en)), arr = unk.length ? unk : all;
  if (!arr.length) return false;
  const w = arr[Math.floor(Math.random() * arr.length)];
  try {
    const reg = await navigator.serviceWorker.ready;
    await reg.showNotification("Tarjimasini bilasizmi?", { body: w.en, tag: "lugat-word", renotify: true, icon: "icon-192.png", badge: "icon-192.png", data: { en: w.en, uz: w.uz }, actions: [{ action: "answer", title: "Javobni ko'rish" }] });
    return true;
  } catch (e) { return false; }
}
setInterval(() => {
  if (!U || !S.set.notif.on || !("Notification" in window) || Notification.permission !== "granted") return;
  const last = +lsGet("lugat2_last") || 0;
  if (Date.now() - last >= S.set.notif.min * 60000) { lsSet("lugat2_last", String(Date.now())); sendNotif(); }
}, 15000);

/* ================= UI bo'laklari ================= */
let toastT = null;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2800); }
const speak = (t, rate) => { try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = rate || 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
const firstName = () => U && U.guest ? "Do'st" : (U && U.name ? U.name.split(" ")[0] : (U && U.email ? U.email.split("@")[0] : "Do'st"));
function avatar() {
  if (U && U.photo) return `<img class="av" src="${esc(U.photo)}" referrerpolicy="no-referrer" alt="">`;
  return `<div class="av">${esc((firstName()[0] || "D").toUpperCase())}</div>`;
}
function greet() { const h = new Date().getHours(); return h < 11 ? "Xayrli tong" : h < 18 ? "Xayrli kun" : "Xayrli kech"; }
function ring(p, size = 88, sw = 9) {
  const r = (size - sw) / 2, c = 2 * Math.PI * r, h = size / 2;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="${sw}"/><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="#fff" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, p))}" transform="rotate(-90 ${h} ${h})"/></svg>`;
}
const picker = (sel, act) => `<button class="pick" data-a="openPicker" data-act="${act}"><span><small>Bo'lim</small><b>${esc(srcLabel(sel))}</b></span>${ic("chev", 20)}</button>`;
const seg = (act, opts, val) => `<div class="seg">${opts.map(([v, l]) => `<button class="${String(v) === String(val) ? "on" : ""}" data-a="${act}" data-v="${esc(v)}">${esc(l)}</button>`).join("")}</div>`;
const pct = (k, t) => t ? Math.round(k / t * 100) : 0;
function groupCounts() {
  const c = {};
  BASE.forEach(x => { const o = c[x.g] || (c[x.g] = { t: 0, k: 0 }); o.t++; if (isKnown(x.en)) o.k++; });
  return c;
}
function wotd() {
  const A = itemsFor("all"); if (!A.length) return null;
  let h = 0; for (const ch of dayStr()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return A[h % A.length];
}
const wordRow = w => `<div class="w"><div class="w-main"><div class="w-en"><b>${esc(w.en)}</b><button class="mini" data-a="say" data-en="${esc(w.en)}" aria-label="Talaffuz">${ic("volume", 18)}</button><span class="gtag">${esc(gLabel(w.g))}</span></div><div class="w-uz">${esc(w.uz)}</div>${w.ex ? `<div class="w-ex">${esc(w.ex)}</div>` : ""}${synHTML(w)}</div><div class="w-act"><button class="round fav${isFav(w.en) ? " on" : ""}" data-a="fav" data-en="${esc(w.en)}" aria-label="Sevimli">${ic("star", 20)}</button><button class="round ok${isKnown(w.en) ? " on" : ""}" data-a="known" data-en="${esc(w.en)}" aria-label="Bilaman">${ic("check", 20)}</button></div></div>`;

/* ================= ko'rinishlar ================= */
function viewLogin() {
  return `<div class="login"><img class="logo-img" src="icon.svg" alt="WordUz" width="96" height="96"><h1>WordUz</h1>
  <p class="sub" style="max-width:300px">Inglizcha so'zlar va iboralar: A1 dan IELTS gacha, mavzular bo'yicha.</p>
  <button class="gbtn" data-a="login"><span class="g"><b>G</b></span>Google bilan kirish</button>
  <button class="link" data-a="guest">Hisobsiz davom etish</button>
  <p class="note">${hasCfg ? "Google bilan kirsangiz, o'rgangan so'zlaringiz hamma telefoningizda saqlanadi." : "Google kirish hali sozlanmagan (config.js bo'sh). Hozircha hisobsiz davom eting."}</p></div>`;
}

function dueBanner() {
  const n = itemsFor("due").length;
  return n ? `<button class="hrow hot" data-a="startDue"><span class="mi">${ic("repeat", 22)}</span><span class="mid"><b>Takrorlash vaqti</b><small>${n} ta so'z kutmoqda</small></span><i class="badge">${n}</i>${ic("chev", 20)}</button>` : "";
}
/* ----- ilovani o'rnatish taklifi va internet holati ----- */
let installEvt = null;
const installCard = () => installEvt && !lsGet("wu_noinstall") ? `<section class="card inst"><b>WordUz'ni o'rnating</b><div class="sub">Bosh ekrandan ochiladi va internetsiz ishlaydi</div><div class="inst-row"><button class="btn" data-a="install">O'rnatish</button><button class="btn soft" data-a="installLater">Keyinroq</button></div></section>` : "";
const redrawHome = () => { if (U && !ui.sess && !ui.sec && ui.tab === "home") render(); };
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; redrawHome(); });
window.addEventListener("appinstalled", () => { installEvt = null; redrawHome(); });
function viewHome() {
  if (ui.sec) return viewSection();
  const goal = S.set.goal, t = todayCount(), st = streakNow(), w = wotd(), cnt = groupCounts();
  const A = itemsFor("all"), kn = A.filter(x => isKnown(x.en)).length;
  const nFav = itemsFor("fav").length, nMine = itemsFor("mine").length, nPh = itemsFor("phrases").length;
  const typeOf = t => GROUPS.filter(g => g.type === t);
  const cardOf = g => { const c = cnt[g.id] || { t: 0, k: 0 }; return `<button class="lv${g.type === "level" ? "" : " wide"}" data-a="openSrc" data-v="${esc(g.id)}"><b>${g.type === "level" ? esc(g.label) : (g.e ? esc(g.e) + " " : "") + esc(g.name)}</b><small>${c.k} / ${c.t}</small><div class="bar"><i style="width:${pct(c.k, c.t)}%"></i></div></button>`; };
  const tileOf = g => { const c = cnt[g.id] || { t: 0, k: 0 }; return `<button class="tile" data-a="openSrc" data-v="${esc(g.id)}"><span class="ti">${g.e ? esc(g.e) : ic("book")}</span><b>${esc(g.name)}</b><small>${c.k} / ${c.t}</small><div class="bar"><i style="width:${pct(c.k, c.t)}%"></i></div></button>`; };
  const rowOf = g => { const c = cnt[g.id] || { t: 0, k: 0 }; return `<button class="lrow" data-a="openSrc" data-v="${esc(g.id)}"><span class="ti" style="margin:0">${g.e ? esc(g.e) : ic("book")}</span><span class="mid"><b>${esc(g.name)}</b><div class="bar"><i style="width:${pct(c.k, c.t)}%"></i></div></span><span class="cnt">${c.k}/${c.t}</span></button>`; };
  const exam = typeOf("exam"), daily = typeOf("daily"), work = typeOf("work").concat(typeOf("phrases"));
  return `<header class="hhead"><div class="brand"><img src="icon.svg" alt="" width="30" height="30"><b>WordUz</b></div><span class="schip">${ic("flame", 18)} ${st} kun seriya</span></header>
  ${installCard()}
  <div class="hgrid"><section class="card goal"><div class="sub">Bugungi maqsad</div><div class="goal-n">${t} / ${goal} <span>so'z</span></div><div class="bar"><i style="width:${Math.min(100, pct(t, goal))}%"></i></div><button class="btn" data-a="quick">${t ? "Davom etish" : "Mashq boshlash"} ${ic("chev", 18)}</button></section>
  ${dueBanner()}
  ${w ? `<section class="card wotd"><div class="sub">Kun so'zi</div><div class="wrow"><div><div class="big-en">${esc(w.en)}</div><div class="w-uz">${esc(w.uz)}</div>${w.ex ? `<div class="w-ex">${esc(w.ex)}</div>` : ""}</div><div class="w-act"><button class="round" data-a="say" data-en="${esc(w.en)}" aria-label="Talaffuz">${ic("volume", 20)}</button><button class="round fav${isFav(w.en) ? " on" : ""}" data-a="fav" data-en="${esc(w.en)}" aria-label="Sevimli">${ic("star", 20)}</button></div></div></section>` : ""}</div>
  <div class="sec"><h2>Bo'limlar</h2></div>
  <div class="mgrid">
    <button class="mtile wide" data-a="sec" data-v="zero"><b>0 dan</b><small>Alifbodan boshlab, ketma-ket darslar</small><span class="mic">${ic("zap", 38)}</span></button>
    <button class="mtile" data-a="sec" data-v="levels"><b>Darajalar</b><small>A1 dan C1 gacha</small><span class="mic">${ic("chart", 34)}</span></button>
    <button class="mtile" data-a="sec" data-v="topics"><b>Mavzular</b><small>Kundalik hayot</small><span class="mic">${ic("home", 34)}</span></button>
    <button class="mtile" data-a="sec" data-v="exams"><b>Imtihonlar</b><small>IELTS, TOEFL, SAT, GRE</small><span class="mic">${ic("star", 34)}</span></button>
    <button class="mtile" data-a="sec" data-v="work"><b>Kasb va iboralar</b><small>Ish va muloqot</small><span class="mic">${ic("msg", 34)}</span></button>
    <button class="mtile wide" data-a="sec" data-v="certs"><b>Sertifikatlar</b><small>Darajani tugating va sertifikat oling</small><span class="mic">${ic("award", 38)}</span></button>
  </div>`;
}

const SEC_T = { levels: ["Darajalar", g => g.type === "level"], topics: ["Mavzular", g => g.type === "daily"], exams: ["Imtihonlar", g => g.type === "exam"], work: ["Kasb va iboralar", g => g.type === "work" || g.type === "phrases"] };
const secHead = t => `<div class="sess-top"><button class="icon-btn" data-a="secBack" aria-label="Orqaga">${ic("back")}</button><b class="les-t">${t}</b><span></span></div>`;
function zeroRows() {
  const cur = zcur();
  return ZL.map((z, gi) => { const d = pdone(z.id), lock = gi > cur, parts = (S.path.part || {})[z.id], tn = z.kind === "tense";
    return `<button class="lrow zrow${d ? " done" : ""}${gi === cur ? " cur" : ""}${lock ? " lock" : ""}${tn ? " gram" : ""}" data-a="zles" data-v="${z.id}"><span class="ti zn">${d ? ic("check", 20) : lock ? ic("lock", 18) : z.i}</span><span class="mid"><span class="zt"><b>${esc(z.t)}</b>${tn ? `<small class="sub">Grammatika · ${esc(z.tn.u)}</small>` : ""}</span>${d ? `<span class="pstars sm">${[1, 2, 3].map(n => `<i class="${n <= d.s ? "f" : ""}">★</i>`).join("")}</span>` : ""}</span>${gi === cur ? `<em class="tag y">${parts ? "davom eting" : "boshlang"}</em>` : ic("chev", 18)}</button>`; }).join("");
}
function viewSection() {
  const s = ui.sec;
  if (s === "zero") { const dn = ZL.filter(z => pdone(z.id)).length;
    return secHead("0 dan") + `<div class="card zhead"><b>Ingliz tilini noldan boshlang</b><p class="sub" style="margin:4px 0 8px">Alifbodan boshlab eng kerakli so'zlargacha. Darslar ketma-ket ochiladi.</p><div class="bar"><i style="width:${pct(dn, ZL.length)}%"></i></div><div class="sub" style="margin-top:6px">${dn} / ${ZL.length} dars</div></div>${(() => { const w = weakTag(); return w ? `<div class="card weak"><b>Qiynalayotgan mavzu: «${esc(GC.TAGS[w][0])}»</b><p class="sub">${esc(GC.TAGS[w][1])}</p><button class="btn" data-a="tFocus" data-v="${w}">Takrorlash</button></div>` : ""; })()}<div class="wgrid">${zeroRows()}</div>`; }
  if (s === "certs") return secHead(ui.cert ? "Sertifikat" : "Sertifikatlar") + (ui.cert ? certView(ui.cert) : certsHTML());
  const cnt = groupCounts(), def = SEC_T[s];
  const rows = GROUPS.filter(def[1]).map(g => { const c = cnt[g.id] || { t: 0, k: 0 };
    return `<button class="lrow" data-a="openSrc" data-v="${esc(g.id)}"><span class="ti" style="margin:0">${g.type === "level" ? `<b class="lvl-l">${esc(g.label)}</b>` : g.e ? esc(g.e) : ic("book")}</span><span class="mid"><b>${g.type === "level" ? esc(LV_NAME[g.label] || g.name) : esc(g.name)}</b><div class="bar"><i style="width:${pct(c.k, c.t)}%"></i></div></span>${ic("chev", 18)}</button>`; }).join("");
  const extra = s === "work" ? `<button class="lrow" data-a="openSrc" data-v="phrases"><span class="ti" style="margin:0">${ic("msg")}</span><span class="mid"><b>Barcha iboralar</b></span>${ic("chev", 18)}</button>` : s === "levels" ? `<button class="lrow" data-a="tab" data-v="path"><span class="ti" style="margin:0">${ic("map")}</span><span class="mid"><b>Yo'l xaritasi</b><small class="sub">Darslar bilan o'rganish</small></span>${ic("chev", 18)}</button>` : "";
  return secHead(def[0]) + `<div class="wgrid">${extra}${rows}</div>`;
}
/* ----- sertifikatlar ----- */
function certInfo(l) { const ls = PL.filter(x => x.l === l), dn = ls.filter(x => pdone(x.id)); return { l, n: ls.length, d: dn.length, got: ls.length > 0 && dn.length === ls.length, t: Math.max(0, ...dn.map(x => pdone(x.id).t || 0)) }; }
const certName = () => (S.prof && S.prof.n) || lsGet("worduz_cname") || (U && !U.guest ? firstName() : "");
const dmy = t => { const d = new Date(t || Date.now()); return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + d.getFullYear(); };
function certsHTML() {
  return `<p class="sub" style="margin:0 2px 12px">Yo'l xaritasida daraja darslarining hammasini tugating — sertifikat ochiladi.</p><div class="wgrid">` + LEVELS.map(l => {
    const c = certInfo(l);
    return `<button class="lrow${c.got ? " earned" : ""}" ${c.got ? `data-a="certOpen" data-v="${l}"` : `data-a="tab" data-v="path"`}><span class="ti" style="margin:0"><b class="lvl-l">${l}</b></span><span class="mid"><b>${LV_NAME[l]}</b>${c.got ? `<small class="sub">Tayyor — ko'rish</small>` : `<div class="bar"><i style="width:${pct(c.d, c.n)}%"></i></div>`}</span>${c.got ? ic("award", 22) : ic("lock", 20)}</button>`;
  }).join("") + `</div>`;
}
function certView(l) {
  const c = certInfo(l), nm = certName();
  return `<div class="cert"><div class="cert-in"><img src="icon.svg" width="46" height="46" alt="" style="border-radius:12px"><div class="cert-w">WORDUZ</div><div class="cert-k">SERTIFIKAT</div><div class="cert-rule"><i></i></div><div class="cert-s">Ushbu sertifikat egasi</div><div class="cert-n">${esc(nm || "Ismingiz")}</div><div class="cert-s">WordUz ilovasida</div><div class="cert-lv">${l} · ${LV_NAME[l]} daraja</div><div class="cert-s">lug'at darslarini muvaffaqiyatli tugatdi.</div><div class="cert-foot"><div class="cert-d">${dmy(c.t)}<small>SANA</small></div><div class="cert-seal"><span>${l}</span></div><div class="cert-d">WordUz<small>ILOVA</small></div></div></div></div>
  <p class="sub" style="font-size:12.5px;margin:10px 2px">Bu WordUz ilovasi ichidagi yutuq sertifikati. U rasmiy CEFR yoki xalqaro imtihon sertifikati emas.</p>
  <div class="row2"><button class="btn soft" data-a="certName">Ismni o'zgartirish</button><button class="btn" data-a="certDl" data-v="${l}">Rasm sifatida saqlash</button></div>`;
}
function certPng(l, logo) {
  const c = certInfo(l), nm = certName() || "Ism Familiya", W = 1600, H = 1131, cv = document.createElement("canvas");
  cv.width = W; cv.height = H; const x = cv.getContext("2d"), cx = W / 2;
  const NAVY = "#0b2545", BLUE = "#0a8fd8", GOLD1 = "#e9c85a", GOLD2 = "#b8891c", INK = "#4a5a6b";
  const SERIF = 'Georgia, "Times New Roman", serif', SANS = '"Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  const goldG = (x0, y0, x1, y1) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, GOLD1); g.addColorStop(.5, GOLD2); g.addColorStop(1, GOLD1); return g; };
  const txt = (s, X, Y, font, color, ls) => { x.save(); x.font = font; x.fillStyle = color; x.textAlign = "center"; x.translate(X + (ls || 0) / 2, Y); try { x.letterSpacing = (ls || 0) + "px"; } catch (e) {} x.fillText(s, 0, 0); x.restore(); };
  /* fon */
  x.fillStyle = "#fffdf7"; x.fillRect(0, 0, W, H);
  let g = x.createRadialGradient(0, 0, 0, 0, 0, 700); g.addColorStop(0, "rgba(10,143,216,.16)"); g.addColorStop(1, "rgba(10,143,216,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  g = x.createRadialGradient(W, H, 0, W, H, 700); g.addColorStop(0, "rgba(233,200,90,.20)"); g.addColorStop(1, "rgba(233,200,90,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.save(); x.strokeStyle = "rgba(11,37,69,.035)"; x.lineWidth = 2; for (let i = -H; i < W; i += 26) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + H, H); x.stroke(); } x.restore();
  /* ramka */
  x.strokeStyle = NAVY; x.lineWidth = 16; x.strokeRect(36, 36, W - 72, H - 72);
  x.strokeStyle = goldG(0, 0, W, H); x.lineWidth = 5; x.strokeRect(62, 62, W - 124, H - 124);
  x.strokeStyle = NAVY; x.lineWidth = 1.5; x.strokeRect(76, 76, W - 152, H - 152);
  /* burchak bezaklari */
  const corner = (X, Y, sx, sy) => {
    x.save(); x.translate(X, Y); x.scale(sx, sy);
    x.fillStyle = NAVY; x.beginPath(); x.moveTo(0, 0); x.lineTo(150, 0); x.lineTo(0, 150); x.closePath(); x.fill();
    x.fillStyle = goldG(0, 0, 120, 120); x.beginPath(); x.moveTo(26, 26); x.lineTo(112, 26); x.lineTo(26, 112); x.closePath(); x.fill();
    x.strokeStyle = "#fffdf7"; x.lineWidth = 3; x.beginPath(); x.moveTo(44, 44); x.lineTo(96, 44); x.lineTo(44, 96); x.closePath(); x.stroke();
    x.restore();
  };
  corner(36, 36, 1, 1); corner(W - 36, 36, -1, 1); corner(36, H - 36, 1, -1); corner(W - 36, H - 36, -1, -1);
  /* logotip */
  if (logo) { x.save(); x.beginPath(); const r = 22, lx = cx - 48, ly = 108, s = 96; x.moveTo(lx + r, ly); x.arcTo(lx + s, ly, lx + s, ly + s, r); x.arcTo(lx + s, ly + s, lx, ly + s, r); x.arcTo(lx, ly + s, lx, ly, r); x.arcTo(lx, ly, lx + s, ly, r); x.closePath(); x.clip(); x.drawImage(logo, lx, ly, s, s); x.restore(); }
  txt("WORDUZ", cx, 250, "700 26px " + SANS, BLUE, 10);
  /* sarlavha */
  txt("SERTIFIKAT", cx, 350, "700 112px " + SERIF, NAVY, 16);
  const rule = (Y, half) => { x.strokeStyle = goldG(cx - half, Y, cx + half, Y); x.lineWidth = 3; x.beginPath(); x.moveTo(cx - half, Y); x.lineTo(cx - 22, Y); x.moveTo(cx + 22, Y); x.lineTo(cx + half, Y); x.stroke(); x.fillStyle = goldG(cx - 12, Y - 12, cx + 12, Y + 12); x.beginPath(); x.moveTo(cx, Y - 11); x.lineTo(cx + 11, Y); x.lineTo(cx, Y + 11); x.lineTo(cx - 11, Y); x.closePath(); x.fill(); };
  rule(388, 330);
  txt("DARAJA YUTUG'I UCHUN", cx, 436, "600 24px " + SANS, INK, 6);
  txt("Ushbu sertifikat egasi", cx, 492, "italic 30px " + SERIF, INK, 0);
  /* ism */
  let fs = 108; x.font = "italic 700 " + fs + "px " + SERIF; while (x.measureText(nm).width > 1150 && fs > 48) { fs -= 4; x.font = "italic 700 " + fs + "px " + SERIF; }
  const nw = Math.max(620, Math.min(1180, x.measureText(nm).width + 120));
  txt(nm, cx, 600, "italic 700 " + fs + "px " + SERIF, NAVY, 0);
  x.strokeStyle = goldG(cx - nw / 2, 0, cx + nw / 2, 0); x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx - nw / 2, 632); x.lineTo(cx + nw / 2, 632); x.stroke();
  /* matn */
  txt("WordUz ilovasida", cx, 694, "30px " + SERIF, INK, 0);
  txt(l + "  ·  " + LV_NAME[l] + " daraja", cx, 750, "700 46px " + SERIF, BLUE, 0);
  txt("lug'at darslarini muvaffaqiyatli tugatdi.", cx, 800, "30px " + SERIF, INK, 0);
  /* sana */
  const side = (X, top, bot) => { txt(top, X, 930, "700 30px " + SERIF, NAVY, 0); x.strokeStyle = INK; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X - 150, 944); x.lineTo(X + 150, 944); x.stroke(); txt(bot, X, 976, "600 19px " + SANS, INK, 4); };
  side(300, dmy(c.t), "SANA");
  side(W - 300, "WordUz", "ILOVA");
  /* muhr (medal) */
  const my = 912, R = 84;
  x.save(); x.translate(cx, my);
  x.fillStyle = BLUE; x.beginPath(); x.moveTo(-52, 38); x.lineTo(-84, 98); x.lineTo(-56, 88); x.lineTo(-36, 108); x.lineTo(-4, 52); x.closePath(); x.fill();
  x.fillStyle = NAVY; x.beginPath(); x.moveTo(52, 38); x.lineTo(84, 98); x.lineTo(56, 88); x.lineTo(36, 108); x.lineTo(4, 52); x.closePath(); x.fill();
  x.shadowColor = "rgba(11,37,69,.28)"; x.shadowBlur = 18; x.shadowOffsetY = 6;
  x.fillStyle = goldG(-R, -R, R, R); x.beginPath();
  for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, rr = i % 2 ? R - 8 : R + 6; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  x.closePath(); x.fill(); x.shadowColor = "transparent";
  x.strokeStyle = "#fff6cf"; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, R - 20, 0, 7); x.stroke();
  const ig = x.createLinearGradient(0, -R, 0, R); ig.addColorStop(0, "#fff0b0"); ig.addColorStop(1, "#d9aa2c"); x.fillStyle = ig; x.beginPath(); x.arc(0, 0, R - 26, 0, 7); x.fill();
  x.restore();
  txt(l, cx, my + 20, "700 56px " + SERIF, NAVY, 0);
  x.fillStyle = NAVY; for (let i = -1; i <= 1; i++) { x.beginPath(); const sx = cx + i * 24, sy = my - 36, rr = 9; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? rr * .45 : rr; x.lineTo(sx + Math.cos(a) * q, sy + Math.sin(a) * q); } x.closePath(); x.fill(); }
  txt("WordUz ilovasi ichidagi yutuq sertifikati. Rasmiy CEFR yoki xalqaro imtihon sertifikati emas.", cx, 1042, "18px " + SANS, "#7a8896", 0);
  return cv;
}
function certImg() { return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = "icon-192.png"; }); }

function listHTML() {
  const q = ui.q.trim().toLowerCase();
  let L = itemsFor(ui.lsrc);
  if (q) L = L.filter(w => w.en.toLowerCase().includes(q) || w.uz.toLowerCase().includes(q));
  if (!L.length) return `<div class="empty">${q ? "Hech narsa topilmadi." : ui.lsrc === "fav" ? "Hali sevimli yozuv yo'q. So'z yonidagi ★ ni bosing." : ui.lsrc === "mine" ? "Hali o'z so'zingiz yo'q. Yuqoridagi + tugmasi bilan qo'shing." : "Bu bo'limda yozuv yo'q."}</div>`;
  return '<div class="wgrid">' + L.slice(0, ui.lim).map(wordRow).join("") + '</div>' + (L.length > ui.lim ? `<button class="btn soft" data-a="more">Yana ko'rsatish</button>` : "");
}
function viewLibrary() {
  return `<header class="top"><h1>So'zlar</h1><button class="icon-btn" data-a="addWord" aria-label="So'z qo'shish">${ic("plus")}</button></header>
  <div class="card lfind">${picker(ui.lsrc, "lsrc")}</div><div class="search">${ic("search", 18)}<input id="q" type="search" placeholder="Qidirish: inglizcha yoki o'zbekcha" value="${esc(ui.q)}" autocomplete="off"></div>
  <div id="list">${listHTML()}</div>`;
}

function viewPractice() {
  const nd = itemsFor("due").length;
  const pt = (v, i, t, d) => `<button class="ptile" data-a="start" data-v="${v}"><span class="mi">${ic(i, 24)}</span><b>${t}</b><small>${d}</small></button>`;
  return `<header class="top"><h1>Mashq</h1></header>
  <div class="card pset">${picker(ui.psrc, "psrc")}<div class="pdir"><span class="sub">Yo'nalish</span>${seg("setDir", [["en-uz", "EN → UZ"], ["uz-en", "UZ → EN"]], S.set.dir)}</div></div>
  <button class="hrow${nd ? " hot" : ""}" data-a="startDue"><span class="mi">${ic("repeat", 24)}</span><span class="mid"><b>Takrorlash</b><small>${nd ? nd + " ta so'z kutmoqda" : "Hozircha takrorlanadigan so'z yo'q"}</small></span>${nd ? `<i class="badge">${nd}</i>` : ""}${ic("chev", 20)}</button>
  <div class="sec"><h2>Mashq turlari</h2></div>
  <div class="pgrid">
    ${pt("cards", "cards", "Kartalar", "Bilaman / Bilmayman")}
    ${pt("quiz", "quiz", "Test", "4 ta javobdan tanlang")}
    ${pt("type", "pen", "Yozish", "Tarjimani yozing")}
    ${pt("fill", "lines", "Bo'sh joy", "Tushgan so'zni yozing")}
    ${pt("listen", "phones", "Eshitib yozing", "Eshiting va yozing")}
    ${pt("match", "grid", "Juftlash", "So'z va tarjima")}
  </div>
  <button class="hrow" data-a="levelTest"><span class="mi">${ic("star", 24)}</span><span class="mid"><b>Daraja testi</b><small>${S.level ? "Oxirgi natija: " + esc(S.level.l) : "20 ta savol, A1–C1 darajangizni aniqlang"}</small></span>${ic("chev", 20)}</button>
  ${stagesHTML()}`;
}

function statsCard(top) {
  const w = weekStats(), mx = Math.max(1, ...w.map(x => x.r)), tr = w.reduce((a, x) => a + x.r, 0), tc = w.reduce((a, x) => a + x.c, 0);
  const total = Object.values(S.days).reduce((a, x) => a + x[0], 0), nSrs = Object.keys(S.srs).length;
  const bars = w.map(x => `<div class="wk${x.today ? " now" : ""}"><span class="wn">${x.r || ""}</span><div class="wb"><i style="height:${x.r ? Math.max(8, Math.round(x.r / mx * 100)) : 0}%"></i></div><span class="wd">${x.n}</span></div>`).join("");
  return `<div class="card">${top || ""}<b>Statistika</b><p class="sub" style="margin:4px 0 0">So'nggi 7 kunda javob berilgan savollar</p><div class="wkchart">${bars}</div>
    ${top ? "" : `<div class="stat3 flat"><div><b>${tr}</b><span>bu hafta</span></div><div><b>${tr ? Math.round(tc / tr * 100) : 0}%</b><span>to'g'ri javob</span></div><div><b>${nSrs}</b><span>takrorlashda</span></div></div>
    <p class="sub" style="margin:10px 0 0">Jami javoblar: ${total}</p>`}</div>`;
}
function viewProfile() {
  const cnt = groupCounts(), A = itemsFor("all"), kn = A.filter(x => isKnown(x.en)).length, N = S.set.notif;
  const perm = ("Notification" in window) ? Notification.permission : "yo'q";
  const mine = S.custom.filter(c => !c.del);
  const account = U.guest
    ? `<div class="acc">${avatar()}<div class="mid"><b>Hisobsiz rejim</b><span class="sub">Ma'lumot faqat shu telefonda</span></div></div><button class="gbtn" style="max-width:none" data-a="login"><span class="g"><b>G</b></span>Google bilan kirish</button><p class="sub" style="margin-top:8px">Kirsangiz, hozirgi natijalaringiz akkauntga qo'shiladi.</p>`
    : `<div class="acc">${avatar()}<div class="mid"><b>${esc((S.prof && S.prof.n) || U.name || firstName())}</b><span class="sub">${esc(U.email)}</span><a class="sub" data-a="onb" style="text-decoration:underline;cursor:pointer">Ma'lumotlarim</a></div><button class="icon-btn" data-a="logout" aria-label="Chiqish">${ic("logout")}</button></div>${sync === "err" ? `<p class="sub" style="margin-top:10px">Sinxronlanmadi. Xato: <b>${esc(syncErr || "nomalum")}</b>. Ilovani yopib qayta ochsangiz, qayta uriniladi.</p>` : ""}`;
  const sub = ui.psub;
  if (sub) {
    const T = { look: "Ko'rinish", learn: "O'rganish", notif: "Eslatmalar", mine: "O'z so'zlarim" }[sub] || "Sozlamalar";
    const body = {
      look: `<div class="card"><b>Rejim</b>${seg("setMode", [["system", "Tizim"], ["light", "Kunduzgi"], ["dark", "Tungi"]], S.set.mode)}<label class="l">Rang</label><div class="sw-row">${ACCENTS.map(a => `<button class="sw" style="background:${a[2]}" data-a="setAccent" data-v="${a[0]}" aria-label="${a[1]}">${S.set.accent === a[0] ? ic("check", 20) : ""}</button>`).join("")}</div></div>`,
      learn: `<div class="card"><label class="l" style="margin-top:0">Yo'nalish</label>${seg("setDir", [["en-uz", "EN → UZ"], ["uz-en", "UZ → EN"]], S.set.dir)}<label class="l">Kunlik maqsad (yangi so'z)</label>${seg("setGoal", [[5, "5"], [10, "10"], [20, "20"], [30, "30"]], S.set.goal)}</div>`,
      notif: `<div class="card"><div class="line"><div><b>Eslatma bildirishnomasi</b><div class="sub">«Tarjimasini bilasizmi?» deb so'raydi</div></div><button class="toggle${N.on ? " on" : ""}" data-a="notifToggle" aria-label="Eslatma"></button></div>
    <label class="l">Qaysi bo'limdan</label><select class="field" id="nsrc">${SECTIONS.map(([t, items]) => `<optgroup label="${esc(t)}">${items.map(o => `<option value="${esc(o[0])}"${N.src === o[0] ? " selected" : ""}>${esc(o[1])}</option>`).join("")}</optgroup>`).join("")}</select>
    <label class="l">Necha daqiqada bir marta</label><input class="field" id="nmin" type="number" min="1" max="1440" value="${N.min}">
    <button class="btn soft" style="margin-top:12px" data-a="notifTest">${ic("bell", 18)} Sinab ko'rish</button>
    <p class="sub" style="margin-top:8px">Ruxsat: ${esc(perm)}. Hozircha ilova ochiq yoki fonda turganda ishlaydi, ekran o'chiq paytda kelishi kafolatlanmagan.${ui.notifMsg ? "<br><b>" + esc(ui.notifMsg) + "</b>" : ""}</p></div>`,
      mine: `<div class="card"><div class="line"><b>So'zlar (${mine.length})</b><button class="icon-btn" style="width:38px;height:38px" data-a="addWord" aria-label="Qo'shish">${ic("plus", 20)}</button></div>
    ${mine.length ? mine.map(c => `<div class="mine"><div><b>${esc(c.en)}</b><div class="sub">${esc(c.uz)}</div></div><button class="mini" data-a="delWord" data-en="${esc(c.en)}" aria-label="O'chirish">${ic("trash", 18)}</button></div>`).join("") : `<p class="sub" style="margin-top:6px">Hali o'z so'zingiz yo'q. + tugmasi bilan qo'shing.</p>`}</div>`
    }[sub] || "";
    return `<header class="top sub-top"><button class="icon-btn" data-a="pback" aria-label="Orqaga">${ic("back")}</button><h1>${T}</h1><span style="width:44px"></span></header>${body}`;
  }
  const acn = (ACCENTS.find(a => a[0] === S.set.accent) || ACCENTS[0])[1];
  const row = (v, i, t, val) => `<button class="srow" data-a="psub" data-v="${v}"><span class="si2">${ic(i, 22)}</span><b>${t}</b><span class="sv">${esc(val)}</span>${ic("chev", 20)}</button>`;
  const top = `<div class="stat3"><div><b>${streakNow()}</b><span>kun seriya</span></div><div><b>${kn}</b><span>o'rganilgan so'z</span></div><div><b>${S.stats.best || 0}</b><span>eng uzun seriya</span></div></div>`;
  return `<header class="top"><h1>Profil</h1></header>
  <div class="card">${account}</div>
  ${statsCard(top)}
  <div class="card slist">${row("look", "moon", "Ko'rinish", acn)}${row("learn", "book", "O'rganish", (S.set.dir === "en-uz" ? "EN → UZ" : "UZ → EN") + " · " + S.set.goal + " ta")}${row("notif", "bell", "Eslatmalar", N.on ? "Yoqilgan" : "O'chiq")}${row("mine", "plus", "O'z so'zlarim", String(mine.length))}</div>
  ${U.guest ? `<button class="btn no" data-a="logout">Chiqish</button>` : ""}`;
}

/* ----- mashq sessiyasi ----- */
const ex_ok = w => { if (!w.ex) return false; try { return new RegExp("(^|[^\\p{L}])" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^\\p{L}]|$)", "iu").test(w.ex); } catch (e) { return false; } };
const blankOf = w => w.ex.replace(new RegExp("(^|[^\\p{L}])" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^\\p{L}]|$)", "iu"), (m, a, b) => a + "_____" + b);
function startSess(mode, srcOv) {
  const src = srcOv || ui.psrc;
  let all = itemsFor(src);
  if (!all.length) { toast(src === "due" ? "Hozircha takrorlash kerak so'z yo'q." : "Bu to'plamda hali yozuv yo'q."); return; }
  const pool = src === "due" ? itemsFor("all").concat(itemsFor("phrases")) : all;
  if (mode === "quiz" && pool.length < 4) { toast("Test uchun kamida 4 ta yozuv kerak."); return; }
  if (mode === "fill") { all = all.filter(ex_ok); if (all.length < 3) { toast("Bu bo'limda misol gapli so'zlar yetarli emas. Boshqa bo'limni tanlang."); return; } }
  if (mode === "match" && all.length < 5) { toast("Juftlash uchun kamida 5 ta yozuv kerak."); return; }
  const dueSet = new Set(itemsFor("due").map(x => x.en));
  const dues = shuffle(all.filter(w => dueSet.has(w.en))), unk = shuffle(all.filter(w => !dueSet.has(w.en) && !isKnown(w.en))), kn = shuffle(all.filter(w => !dueSet.has(w.en) && isKnown(w.en)));
  let q = dues.concat(unk, kn).slice(0, mode === "cards" ? 20 : 10);
  if (mode === "match") q = q.slice(0, Math.floor(q.length / 5) * 5);
  ui.sess = { mode, src: srcOv || "", q, all: pool, i: 0, ok: 0, bad: 0, flip: false, ans: null, opts: null, res: null, wrong: [], done: false, r: 0, mt: null };
  prepQ();
  if (!ui.pushed) { history.pushState({ tab: ui.tab, sess: 1 }, ""); ui.pushed = true; }
  render(); scrollTo(0, 0);
}
function mtRound(s) { const ws = s.q.slice(s.r * 5, s.r * 5 + 5); s.mt = { ws, L: shuffle(ws.map(w => w.en)), R: shuffle(ws.map(w => w.en)), sel: null, got: new Set(), miss: new Set(), flash: null }; }
function prepQ() {
  const s = ui.sess; s.flip = false; s.ans = null; s.res = null;
  if (s.mode === "match") { if (!s.mt) mtRound(s); return; }
  if (s.mode === "listen") speak(s.q[s.i].en);
  if (s.mode === "quiz") {
    const w = s.q[s.i], lab = x => (s.test || S.set.dir === "en-uz") ? x.uz : x.en, L = lab(w), seen = new Set([L]), d = [];
    for (const x of shuffle(s.all.filter(x => x.en !== w.en))) { const l = lab(x); if (!seen.has(l)) { seen.add(l); d.push(x); } if (d.length === 3) break; }
    s.opts = shuffle([w].concat(d));
  }
}
function advance() {
  const s = ui.sess; s.i++;
  if (s.i >= s.q.length) { s.done = true; if (s.test) { const t = levelOutcome(s.lv); S.level = { l: t < 0 ? "A1" : LEVELS[t], t: Date.now() }; persist(); } }
  else prepQ();
  render(); scrollTo(0, 0);
}
function answerResult(w, ok) {
  const s = ui.sess;
  if (s.test) { if (ok) { s.ok++; s.lv[w.g] = (s.lv[w.g] || 0) + 1; } else { s.bad++; } return; }
  touchDay();
  srsUpdate(w.en, ok); logDay(ok);
  if (ok) { s.ok++; setKnown(w.en, true); } else { s.bad++; s.wrong.push(w); if (isKnown(w.en)) setKnown(w.en, false); else persist(); }
}
const norm = s => String(s).toLowerCase().replace(/[’‘`ʻʼ´]/g, "'").replace(/\(.*?\)/g, "").replace(/[.,!?;:]/g, "").replace(/\s+/g, " ").trim();
const accepted = (w, mode) => (mode === "fill" || mode === "listen") ? [norm(w.en)] : S.set.dir === "en-uz" ? w.uz.split(/[,;]/).map(norm).filter(Boolean).concat([norm(w.uz)]) : [norm(w.en)];

function viewSess() {
  const s = ui.sess, n = s.q.length;
  if (s.done && s.test) return levelResultView(s);
  if (s.done) {
    const p = pct(s.ok, n);
    return `<div class="sess-top"><button class="icon-btn" data-a="endSess" aria-label="Yopish">${ic("x")}</button><div class="bar"><i style="width:100%"></i></div><span>${n}/${n}</span></div>
    <div class="card c" style="padding:28px 16px"><div class="sub">Natija</div><div class="score">${s.ok}<span class="sub" style="font-size:26px">/${n}</span></div><p>${p >= 80 ? "Ajoyib! 🎉" : p >= 50 ? "Yaxshi, davom eting!" : "Hechqisi yo'q, takrorlash yordam beradi."}</p></div>
    ${s.wrong.length ? `<div class="sec"><h2>Takrorlash kerak</h2></div>${s.wrong.map(wordRow).join("")}` : ""}
    <div class="row2" style="margin-top:12px"><button class="btn soft" data-a="endSess">Chiqish</button><button class="btn" data-a="start" data-v="${s.mode}" data-src="${esc(s.src || "")}">Yana</button></div>`;
  }
  if (s.mode === "match") return matchView(s, n);
  const w = s.q[s.i], en2uz = s.test || S.set.dir === "en-uz", front = en2uz ? w.en : w.uz, back = en2uz ? w.uz : w.en;
  const top = `<div class="sess-top"><button class="icon-btn" data-a="endSess" aria-label="Yopish">${ic("x")}</button><div class="bar"><i style="width:${s.i / n * 100}%"></i></div><span>${Math.min(s.i + (s.mode === "match" ? 0 : 1), n)}/${n}</span></div>`;
  if (s.mode === "cards") {
    return top + `<div class="flipwrap"><div class="flipper${s.flip ? " is" : ""}" id="flipper" data-a="flip">
      <div class="face"><span class="gtag">${esc(gLabel(w.g))}</span><div class="big">${esc(front)}</div><button class="round say2" data-a="say" data-en="${esc(w.en)}" aria-label="Talaffuz">${ic("volume", 24)}</button><div class="hint">Ag'darish uchun bosing</div></div>
      <div class="face back"><button class="mini say" data-a="say" data-en="${esc(w.en)}" aria-label="Talaffuz">${ic("volume", 20)}</button><div class="big">${esc(back)}</div>${w.ex ? `<div class="ex">${esc(w.ex)}</div>` : ""}${synHTML(w, "ex syn")}</div></div></div>
      <div class="row2"><button class="btn plain" data-a="cardNo">Bilmayman</button><button class="btn" data-a="cardYes">Bilaman</button></div><p class="keys">Klaviatura: Probel — ag'darish · ← Bilmayman · → Bilaman · Esc — chiqish</p>`;
  }
  if (s.mode === "quiz") {
    return top + `<div class="card q-card"><span class="gtag">${esc(gLabel(w.g))}</span><div class="big">${esc(front)}</div></div>` +
      s.opts.map((o, i) => { let c = ""; if (s.ans !== null) { if (o.en === w.en) c = " right"; else if (i === s.ans) c = " wrong"; } return `<button class="opt${c}" data-a="pick" data-v="${i}"${s.ans !== null ? " disabled" : ""}>${esc(en2uz ? o.uz : o.en)}</button>`; }).join("") +
      (s.ans !== null ? `<button class="btn" data-a="next">Keyingisi ${ic("chev", 18)}</button>` : "") + `<p class="keys">1–4 — javob tanlash · Enter — keyingisi · Esc — chiqish</p>`;
  }
  const r = s.res, fl = s.mode === "fill", ls = s.mode === "listen";
  const qHTML = fl ? `<div class="card q-card"><span class="gtag">${esc(gLabel(w.g))}</span><div class="big sm">${esc(blankOf(w))}</div><div class="sub" style="margin-top:10px">Tushib qolgan so'z: ${esc(w.uz)}</div></div>`
    : ls ? `<div class="card q-card listen"><button class="play" data-a="say" data-en="${esc(w.en)}" aria-label="Eshitish">${ic("volume", 36)}</button><div class="sub">Eshiting va eshitganingizni yozing</div><button class="tlink acc" data-a="saySlow" data-en="${esc(w.en)}">Sekinroq eshitish</button></div>`
    : `<div class="card q-card"><span class="gtag">${esc(gLabel(w.g))}</span><div class="big">${esc(front)}</div><div class="sub" style="margin-top:8px">${en2uz ? "O'zbekcha" : "Inglizcha"} tarjimasini yozing</div></div>`;
  const shown = (fl || ls) ? w.en + " — " + w.uz : back;
  const ph = (fl || ls) ? "Inglizcha so'z" : (en2uz ? "O'zbekcha tarjimasi" : "Inglizcha tarjimasi");
  return top + qHTML + `
    ${r ? `<div class="fb ${r.ok ? "ok" : "no"}">${r.ok ? "To'g'ri!" : (r.shown ? "Javob:" : "Noto'g'ri")}<small>${esc(shown)}</small></div><button class="btn" data-a="next" id="nextBtn">Keyingisi ${ic("chev", 18)}</button>`
      : `<form id="tf" autocomplete="off"><input class="field" id="ans" placeholder="${ph}" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn" style="margin-top:12px">Tekshirish</button><button type="button" class="tlink" data-a="reveal">Bilmayman, javobni ko'rsat</button></form>${fl ? `<details class="yordam"><summary>Yordam</summary>Birinchi harfi "${esc(w.en.charAt(0))}"</details>` : ""}`}`;
}

function levelOutcome(lv) {
  let top = -1;
  for (let i = 0; i < LEVELS.length; i++) { if ((lv[LEVELS[i]] || 0) >= 3) top = i; else break; }
  return top;
}
function levelResultView(s) {
  const n = s.q.length, top = levelOutcome(s.lv), cur = top < 0 ? null : LEVELS[top], next = LEVELS[top + 1];
  const rows = LEVELS.map(L => { const c = s.lv[L] || 0; return `<div class="line" style="display:block"><div style="display:flex;justify-content:space-between;font-size:14px"><span>Daraja ${L}</span><span class="sub">${c}/4</span></div><div class="bar" style="margin-top:6px"><i style="width:${c / 4 * 100}%"></i></div></div>`; }).join("");
  const head = cur ? (next ? `Sizning darajangiz: <b>${cur}</b>` : `Sizning darajangiz: <b>${cur}</b> yoki undan yuqori`) : "Boshlang'ich daraja";
  const tip = !cur ? "A1 dan boshlashni tavsiya qilamiz." : next ? `Yangi so'zlar uchun ${next} dan boshlang, ${cur} so'zlarini esa takrorlab turing.` : "Imtihon bo'limlariga (IELTS, TOEFL, SAT, GRE) o'tishingiz mumkin.";
  const go = cur ? (next || cur) : "A1";
  return `<div class="sess-top"><button class="icon-btn" data-a="endSess" aria-label="Yopish">${ic("x")}</button><div class="bar"><i style="width:100%"></i></div><span>${n}/${n}</span></div>
    <div class="card c" style="padding:26px 16px"><div class="sub">Test natijasi: ${s.ok}/${n}</div><div class="lvl-big">${cur || "A1"}</div><p>${head}</p><p class="sub">${tip}</p></div>
    <div class="card"><b>Darajalar bo'yicha</b>${rows}</div>
    <p class="sub c" style="margin:6px 0 12px">Bu qisqa test taxminiy natija beradi. Aniqroq baho uchun mashqlarda davom eting.</p>
    <div class="row2"><button class="btn soft" data-a="endSess">Chiqish</button><button class="btn" data-a="openSrc" data-v="${go}">${go} so'zlarini ochish</button></div>`;
}
function matchView(s, n) {
  const m = s.mt, en2uz = S.set.dir === "en-uz";
  const cell = (side, k) => {
    const w = m.ws.find(x => x.en === k), t = (side === "L") === en2uz ? w.en : w.uz, got = m.got.has(k);
    const cls = (got ? " got" : "") + (m.sel && m.sel.side === side && m.sel.k === k ? " sel" : "") + (m.flash && m.flash.some(f => f[0] === side && f[1] === k) ? " bad" : "");
    return `<button class="mt${cls}" data-a="mt" data-side="${side}" data-k="${esc(k)}"${got ? " disabled" : ""}>${esc(t)}</button>`;
  };
  return `<div class="sess-top"><button class="icon-btn" data-a="endSess" aria-label="Yopish">${ic("x")}</button><div class="bar"><i style="width:${s.i / n * 100}%"></i></div><span>${s.i}/${n}</span></div>
    <h2 class="mt-h">Juftini toping</h2><p class="sub" style="margin:0 0 12px">Chap va o'ng ustundan bittadan bosing</p>
    <div class="mtgrid">${m.L.map((k, i) => cell("L", k) + cell("R", m.R[i])).join("")}</div>`;
}
function navHTML() {
  const t = [["home", "Bosh", "home"], ["library", "So'zlar", "book"], ["path", "Xarita", "map"], ["practice", "Mashq", "zap"], ["profile", "Profil", "user"]];
  return `<div class="in">${t.map(x => `<button class="${ui.tab === x[0] ? "on" : ""}" data-a="tab" data-v="${x[0]}">${ic(x[2], 22)}${x[1]}</button>`).join("")}</div>`;
}

function render() {
  const app = $("#app"), nav = $("#nav");
  document.body.classList.toggle("shell", !!U && !ui.sess && !ui.les);
  document.body.classList.toggle("pathbg", !!U && !ui.sess && (!!ui.les || ui.tab === "path"));
  if (!U) { app.className = "nonav"; app.innerHTML = viewLogin(); nav.style.display = "none"; return; }
  if (ui.les) { app.className = "nonav"; app.innerHTML = viewLes(); nav.style.display = "none"; return; }
  if (ui.sess) { app.className = "nonav"; app.innerHTML = viewSess(); nav.style.display = "none"; const a = $("#ans"); if (a) a.focus(); const nb = $("#nextBtn"); if (nb) nb.focus(); return; }
  app.className = ""; nav.style.display = ""; nav.innerHTML = navHTML();
  app.innerHTML = ({ home: viewHome, library: viewLibrary, path: viewPath, practice: viewPractice, profile: viewProfile })[ui.tab]();
  const c = document.querySelector(".chip.on"); if (c) c.scrollIntoView({ inline: "center", block: "nearest" });
}
function go(tab) {
  if (TABS.includes(tab)) lsSet("wu_tab", tab);
  if (ui.tab !== tab) history.pushState({ tab: tab }, "");
  ui.tab = tab; ui.psub = null; ui.sess = null; ui.les = null; ui.pstats = false; ui.sec = null; ui.cert = null; render(); scrollTo(0, 0);
}
/* ----- tablar orasida surish (chapga/o'ngga) ----- */
(function () {
  let x0 = 0, y0 = 0, t0 = 0, ok = false;
  const blocked = el => !!(el && el.closest && el.closest("input,textarea,select,.hscroll,.chips,.flipper,.wkchart,#sheet,[data-noswipe]"));
  document.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) { ok = false; return; }
    const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); ok = !blocked(e.target);
  }, { passive: true });
  document.addEventListener("touchend", e => {
    if (!ok) return; ok = false;
    if (!U || ui.sess || ui.les || ui.sec || ui.cert || ui.pstats || ui.psub) return;
    const sh = $("#sheet"); if (sh && sh.classList.contains("open")) return;
    const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6 || Date.now() - t0 > 700) return;
    const n = TABS.indexOf(ui.tab) + (dx < 0 ? 1 : -1);
    if (n < 0 || n >= TABS.length) return;
    go(TABS[n]);
    const ap = $("#app"); ap.classList.remove("swl", "swr"); void ap.offsetWidth; ap.classList.add(dx < 0 ? "swl" : "swr");
  }, { passive: true });
})();
window.addEventListener("popstate", e => {
  if (ui.psub) { ui.psub = null; render(); return; }
  if (ui.les) { ui.les = null; render(); return; }
  if (ui.sec) { if (ui.cert) ui.cert = null; else ui.sec = null; render(); return; }
  if (ui.pstats) { ui.pstats = false; render(); return; }
  if (ui.sess) { ui.sess = null; ui.pushed = false; render(); return; }
  ui.tab = (e.state && e.state.tab) || "home"; render();
});

/* ----- profil ma'lumotlari (birinchi kirishda) ----- */
const OB_LV = ["Bilmayman", "A1", "A2", "B1", "B2", "C1"], OB_GOAL = ["Umumiy ingliz tili", "IELTS", "SAT", "TOEFL", "Ish va karyera", "Chet elda o'qish", "Boshqa"];
function showOnb(must) {
  if (!U || U.guest) return;
  const P = S.prof || {}, chips = (name, a, v) => `<div class="obc">${a.map(x => `<label><input type="radio" name="${name}" value="${esc(x)}"${x === v ? " checked" : ""}><span>${esc(x)}</span></label>`).join("")}</div>`;
  openSheet(`<h3 style="margin:0 0 4px">${must ? "Tanishib olaylik" : "Ma'lumotlarim"}</h3>
  <p class="sub" style="margin:0 0 10px">Ism-familiyangiz sertifikatda yoziladi. Boshqa maydonlar ixtiyoriy.</p>
  <label class="l">Ism Familiya *</label><input class="field" id="ob-n" maxlength="40" autocomplete="name" value="${esc(P.n || U.name || "")}" placeholder="Masalan: Ali Valiyev">
  <label class="l">Tug'ilgan yil</label><input class="field" id="ob-y" type="number" inputmode="numeric" min="1940" max="2020" value="${esc(P.y || "")}" placeholder="Masalan: 2005">
  <label class="l">Ingliz tili darajangiz</label>${chips("ob-l", OB_LV, P.l)}
  <label class="l">Maqsadingiz</label>${chips("ob-g", OB_GOAL, P.g)}
  <p class="sub" style="margin:10px 0">Bu ma'lumotlar hisobingiz bilan saqlanadi va ilova egasiga ko'rinadi (faqat statistika va sertifikat uchun).</p>
  <button class="btn" data-a="onbSave">Saqlash</button>${must ? "" : `<button class="btn soft" style="margin-top:8px" data-a="closeSheet">Bekor qilish</button>`}`);
  if (must) { $("#sheet .panel").classList.add("full"); const sc = document.querySelector("#sheet .scrim"); if (sc) sc.removeAttribute("data-a"); }
}
/* ----- pastki oyna (o'z so'z qo'shish) ----- */
function openSheet(html) { const s = $("#sheet"); s.innerHTML = `<div class="scrim" data-a="closeSheet"></div><div class="panel">${html}</div>`; s.classList.add("open"); }
function closeSheet() { const s = $("#sheet"); s.classList.remove("open"); s.innerHTML = ""; }

/* ================= amallar ================= */
const ACT = {
  tab: el => go(el.dataset.v),
  plv: el => { const l = el.dataset.v, cur = ui.popen[l] !== undefined ? ui.popen[l] : l === PL[Math.min(pcur(), PL.length - 1)].l; ui.popen[l] = !cur; render(); },
  psub: el => { ui.psub = el.dataset.v; history.pushState({ tab: ui.tab, psub: 1 }, ""); render(); scrollTo(0, 0); },
  pback: () => history.back(),
  openSrc: el => { ui.lsrc = el.dataset.v; ui.q = ""; ui.lim = 60; go("library"); },
  lsrc: el => { ui.lsrc = el.dataset.v; ui.lim = 60; render(); },
  psrc: el => { ui.psrc = el.dataset.v; render(); },
  openPicker: el => {
    const act = el.dataset.act, cur = act === "lsrc" ? ui.lsrc : ui.psrc, cnt = groupCounts();
    const sec = SECTIONS.map(([t, items]) => `<div class="pk-sec">${esc(t)}</div>` + items.map(([id, l]) => { return `<button class="pk-item${id === cur ? " on" : ""}" data-a="pickSrc" data-act="${act}" data-v="${esc(id)}">${esc(l)}</button>`; }).join("")).join("");
    openSheet(`<h2>Bo'limni tanlang</h2><div class="pk-list">${sec}</div>`);
    const on = document.querySelector(".pk-item.on"); if (on) on.scrollIntoView({ block: "center" });
  },
  pickSrc: el => { ui[el.dataset.act] = el.dataset.v; if (el.dataset.act === "lsrc") ui.lim = 60; closeSheet(); render(); },
  more: () => { ui.lim += 60; const l = $("#list"); if (l) l.innerHTML = listHTML(); },
  say: (el, e) => { e.stopPropagation(); speak(el.dataset.en); },
  fav: (el) => { const v = !isFav(el.dataset.en); setFav(el.dataset.en, v); el.classList.toggle("on", v); },
  known: (el) => { const v = !isKnown(el.dataset.en); setKnown(el.dataset.en, v); el.classList.toggle("on", v); },
  quick: () => { if (itemsFor("due").length) return ACT.startDue(); ui.psrc = itemsFor("todo").length ? "todo" : "all"; startSess("cards"); },
  start: el => startSess(el.dataset.v, el.dataset.src),
  startDue: () => startSess("cards", "due"),
  stage: el => startSess("cards", "stg" + el.dataset.v),
  levelTest: () => {
    const q = []; LEVELS.forEach(L => { q.push(...shuffle(itemsFor(L)).slice(0, 4)); });
    if (q.length < 20) { toast("Test uchun so'zlar yetarli emas."); return; }
    ui.sess = { mode: "quiz", test: true, src: "", q, all: itemsFor("all"), i: 0, ok: 0, bad: 0, flip: false, ans: null, opts: null, res: null, wrong: [], done: false, r: 0, mt: null, lv: {} };
    prepQ();
    if (!ui.pushed) { history.pushState({ tab: ui.tab, sess: 1 }, ""); ui.pushed = true; }
    render(); scrollTo(0, 0);
  },
  mt: el => {
    const s = ui.sess, m = s.mt, k = el.dataset.k, side = el.dataset.side;
    if (!m || m.got.has(k)) return;
    if (!m.sel || m.sel.side === side) { m.sel = { side, k }; return render(); }
    const a = m.sel.k, as = m.sel.side; m.sel = null;
    if (a === k) {
      m.got.add(k); answerResult(m.ws.find(x => x.en === k), !m.miss.has(k)); s.i++;
      if (m.got.size === m.ws.length) { if ((s.r + 1) * 5 >= s.q.length) s.done = true; else { s.r++; mtRound(s); } }
    } else {
      m.miss.add(a); m.miss.add(k); m.flash = [[as, a], [side, k]];
      setTimeout(() => { if (ui.sess === s && s.mt === m) { m.flash = null; render(); } }, 500);
    }
    render();
  },
  exportData: () => {
    const blob = new Blob([JSON.stringify({ app: "worduz", v: 1, exported: new Date().toISOString(), data: S }, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "worduz-natijalar-" + dayStr() + ".json";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); toast("Fayl saqlandi");
  },
  importData: () => { const f = $("#impf"); if (f) f.click(); },
  endSess: () => { if (ui.pushed) history.back(); else { ui.sess = null; render(); } },
  flip: () => { const f = $("#flipper"); if (f) { ui.sess.flip = !ui.sess.flip; f.classList.toggle("is", ui.sess.flip); } },
  saySlow: el => speak(el.dataset.en, 0.6),
  cardYes: () => { const s = ui.sess; answerResult(s.q[s.i], true); advance(); },
  cardNo: () => { const s = ui.sess; answerResult(s.q[s.i], false); advance(); },
  pick: el => { const s = ui.sess; if (s.ans !== null) return; const i = +el.dataset.v; s.ans = i; answerResult(s.q[s.i], s.opts[i].en === s.q[s.i].en); render(); },
  next: () => advance(),
  check: () => { const s = ui.sess; if (s.res) return; const inp = $("#ans"), v = norm(inp.value); if (!v) return; const w = s.q[s.i], ok = accepted(w, s.mode).indexOf(v) >= 0; s.res = { ok }; answerResult(w, ok); render(); },
  reveal: () => { const s = ui.sess; if (s.res) return; s.res = { ok: false, shown: true }; answerResult(s.q[s.i], false); render(); },
  setDir: el => { S.set.dir = el.dataset.v; S.setT = Date.now(); persist(); render(); },
  setMode: el => { S.set.mode = el.dataset.v; S.setT = Date.now(); persist(); applyTheme(); render(); },
  setAccent: el => { S.set.accent = el.dataset.v; S.setT = Date.now(); persist(); applyTheme(); render(); },
  setGoal: el => { S.set.goal = +el.dataset.v; S.setT = Date.now(); persist(); render(); },
  notifToggle: async () => {
    const N = S.set.notif;
    if (!N.on) {
      if (!("Notification" in window)) { ui.notifMsg = "Bu brauzer bildirishnomani qo'llamaydi."; return render(); }
      let p = Notification.permission; if (p !== "granted") p = await Notification.requestPermission();
      if (p !== "granted") { ui.notifMsg = "Ruxsat berilmadi. Brauzer sozlamalaridan bildirishnomaga ruxsat bering."; return render(); }
      N.on = true; lsSet("lugat2_last", String(Date.now())); ui.notifMsg = "Yoqildi.";
    } else { N.on = false; ui.notifMsg = "O'chirildi."; }
    S.setT = Date.now(); persist(); render();
  },
  notifTest: async () => {
    if (!("Notification" in window)) { ui.notifMsg = "Bu brauzer bildirishnomani qo'llamaydi."; return render(); }
    if (Notification.permission !== "granted") { const p = await Notification.requestPermission(); if (p !== "granted") { ui.notifMsg = "Ruxsat berilmadi."; return render(); } }
    ui.notifMsg = (await sendNotif()) ? "Sinov bildirishnomasi yuborildi." : "Yuborib bo'lmadi."; render();
  },
  login: () => googleLogin(),
  guest: () => { U = { id: "guest", email: "", name: "", photo: "", guest: true }; lsSet("lugat2_user", JSON.stringify(U)); loadLocal(); render(); },
  logout: () => { if (U && U.guest || confirm("Akkauntdan chiqasizmi?")) logout(); },
  addWord: () => openSheet(`<h2>Yangi so'z</h2><p class="sub">Faqat o'zingiz uchun, hisobingizda saqlanadi.</p><form id="af" autocomplete="off"><label class="l">Inglizcha</label><input class="field" id="a-en" required autocapitalize="off"><label class="l">O'zbekcha</label><input class="field" id="a-uz" required><label class="l">Misol (ixtiyoriy)</label><input class="field" id="a-ex"><div class="row2" style="margin-top:16px"><button type="button" class="btn soft" data-a="closeSheet">Bekor</button><button class="btn">Saqlash</button></div></form>`),
  closeSheet: () => closeSheet(),
  delWord: el => { const en = el.dataset.en, c = S.custom.find(x => x.en === en); if (c) { c.del = true; c.t = Date.now(); resetItems(); persist(); render(); } }
};
document.addEventListener("click", e => { const el = e.target.closest("[data-a]"); if (!el) return; const f = ACT[el.dataset.a]; if (f) f(el, e); });
document.addEventListener("submit", e => {
  if (e.target.id === "tf") { e.preventDefault(); ACT.check(); }
  if (e.target.id === "af") {
    e.preventDefault();
    const en = $("#a-en").value.trim(), uz = $("#a-uz").value.trim(), ex = $("#a-ex").value.trim();
    if (!en || !uz) return;
    const dup = ITEMS().some(x => x.en.toLowerCase() === en.toLowerCase());
    if (dup) { toast("Bu so'z allaqachon bor."); return; }
    S.custom = S.custom.filter(c => c.en !== en);
    S.custom.push({ en, uz, ex, t: Date.now() }); resetItems(); persist(); closeSheet(); toast("Qo'shildi"); render();
  }
});
document.addEventListener("input", e => { if (e.target.id === "q") { ui.q = e.target.value; ui.lim = 60; const l = $("#list"); if (l) l.innerHTML = listHTML(); } });
document.addEventListener("change", e => {
  if (e.target.id === "impf") {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    if (f.size > 8e6) { toast("Fayl juda katta."); e.target.value = ""; return; }
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const j = JSON.parse(rd.result), d = j && j.data ? j.data : j;
        if (!d || typeof d !== "object" || (!d.known && !d.fav && !d.custom)) throw new Error("bad");
        S = mergeData(S, normalize(d)); resetItems(); applyTheme(); persist(); render();
        toast("Tiklandi: " + Object.keys(S.known).filter(isKnown).length + " ta o'rganilgan so'z");
      } catch (err) { toast("Fayl noto'g'ri yoki buzilgan."); }
    };
    rd.onerror = () => toast("Faylni o'qib bo'lmadi.");
    rd.readAsText(f); e.target.value = "";
    return;
  }
  if (e.target.id === "nmin") { S.set.notif.min = Math.max(1, Math.min(1440, parseInt(e.target.value) || 15)); S.setT = Date.now(); persist(); render(); }
  if (e.target.id === "nsrc") { S.set.notif.src = e.target.value; S.setT = Date.now(); persist(); }
});
document.addEventListener("visibilitychange", async () => {
  if (document.visibilityState === "visible" && U && !U.guest && fbDb) {
    const ok = await pullRemote(); const a = document.activeElement;
    if (ok && !ui.sess && !(a && /INPUT|SELECT|TEXTAREA/.test(a.tagName))) render();
  }
});

/* ================= Yo'l xaritasi (darslar) ================= */
const LV_NAME = { A1: "Boshlang'ich", A2: "Elementar", B1: "O'rta", B2: "O'rta-yuqori", C1: "Ilg'or" };
const PL = [];
LEVELS.forEach(l => {
  const ws = dedupe((WD[l] || []).map(w => ({ en: w[0], uz: w[1], ex: w[2] || "", g: l, k: "w" })));
  const n = Math.max(1, Math.round(ws.length / 10));
  for (let i = 0; i < n; i++) PL.push({ id: l + "-" + (i + 1), l, i: i + 1, ws: ws.slice(Math.floor(i * ws.length / n), Math.floor((i + 1) * ws.length / n)) });
});
const ZL = (window.ZERO || []).map((z, i) => { const id = "Z-" + (i + 1);
  if (z.tense) { const tn = (window.TENSES || {})[z.tense]; return tn ? { id, l: "Z", t: tn.t, kind: "tense", tid: z.tense, tn, ws: [] } : null; }
  return { id, l: "Z", t: z.t, ns: !!z.ns, nr: !!z.nr, ws: dedupe(z.w.map(w => ({ en: w[0], uz: w[1], ex: w[2] || "", g: "Z", k: "w", lid: id }))) };
}).filter(Boolean).map((z, k) => (z.i = k + 1, z));
const plOf = p => p.l === "Z" ? ZL : PL, findLes = id => PL.find(x => x.id === id) || ZL.find(x => x.id === id), lname = p => p.t || "Lesson " + p.i;
const pdone = id => S.path.done[id];
const zcur = () => { const k = ZL.findIndex(x => !pdone(x.id)); return k < 0 ? ZL.length : k; };
const pcur = () => { const k = PL.findIndex(x => !pdone(x.id)); return k < 0 ? PL.length : k; };
const DAYN = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
function weekDots() {
  const now = new Date(), dow = (now.getDay() + 6) % 7, out = [];
  for (let i = 0; i < 7; i++) { const d = new Date(now); d.setDate(now.getDate() - dow + i); const e = S.days[dayStr(d)]; out.push({ n: DAYN[i], on: !!(e && e[0] > 0), today: i === dow, fut: i > dow }); }
  return out;
}
function viewPath() {
  if (ui.pstats) return viewPStats();
  const cur = pcur(), at = PL[Math.min(cur, PL.length - 1)], nDone = Object.keys(S.path.done).filter(id => PL.some(x => x.id === id)).length;
  const lsAt = PL.filter(x => x.l === at.l), dAt = lsAt.filter(x => pdone(x.id)).length, st = streakNow();
  const dots = weekDots().map(d => `<div class="wdot${d.on ? " on" : ""}${d.today ? " now" : ""}${d.fut ? " fut" : ""}"><i>${d.on ? ic("check", 16) : ""}</i><span>${d.n}</span></div>`).join("");
  const head = `<div class="pth-head${ui.pexp ? " open" : ""}"><button class="ph-row" data-a="pHead"><span class="ph-t"><b>Daraja ${at.l}</b><small>Keyingi dars: ${at.i}</small></span><span class="ph-fl">${ic("flame", 22)}<b>${st}</b></span><span class="ph-ch">${ic("chevd", 22)}</span></button>
    ${ui.pexp ? `<div class="ph-more"><div class="wdots">${dots}</div><button class="btn soft" data-a="pStats">${ic("chart", 20)} Statistikani ko'rish</button></div>` : ""}</div>`;
  let body = "";
  LEVELS.forEach(l => {
    const ls = PL.filter(x => x.l === l), dn = ls.filter(x => pdone(x.id)).length;
    const open = ui.popen[l] !== undefined ? ui.popen[l] : l === at.l;
    body += `<button class="pth-lv${dn === ls.length ? " full" : ""}${open ? " open" : ""}" data-a="plv" data-v="${l}" aria-expanded="${open}"><b>${l}</b><span>${LV_NAME[l]} · ${dn}/${ls.length} dars</span><i class="lvc">${ic("chevd", 20)}</i></button>`;
    if (!open) return;
    body += `<div class="pth-nodes">`;
    ls.forEach((x, k) => {
      const gi = PL.indexOf(x), d = pdone(x.id), isCur = gi === cur, lock = gi > cur;
      const off = [0, 44, 66, 44, 0, -44, -66, -44][k % 8];
      const pn = ((S.path.part || {})[x.id] ? Object.keys(S.path.part[x.id]).filter(k => partsFor(x).includes(k)).length : 0), badge = !d && pn ? `<span class="pprog">${pn}/${partsFor(x).length}</span>` : "";
      const stars = badge + (d ? `<span class="pstars">${[1, 2, 3].map(n => `<i class="${n <= d.s ? "f" : ""}">★</i>`).join("")}</span>` : "");
      body += `<button class="pn ${d ? "done" : isCur ? "cur" : "lock"}" style="--x:${off}px" data-a="pnode" data-v="${x.id}" aria-label="Dars ${x.i}">${isCur ? `<span class="pgo">BOSHLASH</span>` : ""}<span class="hx"><span class="hf">${lock ? ic("lock", 28) : d ? ic("check", 30) : x.i}</span></span>${stars}</button>`;
    });
    body += `</div>`;
  });
  return `<header class="top"><div><h1>Yo'l xaritasi</h1><div class="sub">${nDone}/${PL.length} dars tugatildi</div></div></header>${head}<div class="pth">${body}</div>`;
}
function viewPStats() {
  const now = new Date(), c = ui.cal || (ui.cal = { y: now.getFullYear(), m: now.getMonth() });
  const first = new Date(c.y, c.m, 1), lead = (first.getDay() + 6) % 7, dim = new Date(c.y, c.m + 1, 0).getDate();
  const MN = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];
  let cells = DAYN.map(n => `<b class="cw">${n}</b>`).join("") + '<i></i>'.repeat(lead);
  for (let d = 1; d <= dim; d++) {
    const key = c.y + "-" + String(c.m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0"), e = S.days[key], a = e ? e[0] : 0;
    cells += `<span class="cd${a ? " a" + (a >= 30 ? 3 : a >= 10 ? 2 : 1) : ""}${key === dayStr() ? " now" : ""}">${d}</span>`;
  }
  const ans = Object.values(S.days).reduce((a, x) => a + x[0], 0), cor = Object.values(S.days).reduce((a, x) => a + x[1], 0);
  const lessons = Object.keys(S.path.done).filter(id => PL.some(x => x.id === id)).length;
  const month = Object.keys(S.days).filter(k => k.startsWith(c.y + "-" + String(c.m + 1).padStart(2, "0")) && S.days[k][0] > 0).length;
  return `<div class="sess-top"><button class="icon-btn" data-a="pStatsBack" aria-label="Orqaga">${ic("back")}</button><b class="les-t">Statistika</b><span></span></div>
  <div class="stat3"><div><b>${ic("flame", 22)} ${streakNow()}</b><span>seriya (kun)</span></div><div><b>${S.stats.best || 0}</b><span>eng uzun seriya</span></div><div><b>${lessons}</b><span>tugatilgan dars</span></div></div>
  <div class="card"><div class="calh"><button class="icon-btn" data-a="calMove" data-v="-1" aria-label="Oldingi oy">${ic("back")}</button><b>${MN[c.m]} ${c.y}</b><button class="icon-btn" data-a="calMove" data-v="1" aria-label="Keyingi oy">${ic("chev")}</button></div>
  <div class="cal">${cells}</div><p class="sub" style="margin:10px 0 0">Shu oyda ${month} kun mashq qildingiz</p></div>
  ${statsCard()}
  <div class="stat3 flat"><div><b>${ans}</b><span>jami javob</span></div><div><b>${pct(cor, ans)}%</b><span>to'g'ri</span></div><div><b>${Object.keys(S.srs).length}</b><span>takrorlashda</span></div></div>`;
}

/* ----- dars oynasi ----- */
const later = (f, ms) => { const L = ui.les, tk = L && L.tk; setTimeout(() => { if (ui.les && ui.les === L && L.tk === tk) f(); }, ms); };
const lesPool = w => { if (w.g === "Z") { const z = ZL.find(x => x.id === w.lid); return z ? z.ws : []; } const A = (PL.find(x => x.l === w.g) || { ws: [] }); const lv = dedupe((WD[w.g] || []).map(x => ({ en: x[0], uz: x[1], ex: x[2] || "", g: w.g }))); return lv.length > 6 ? lv : dedupe(BASE.filter(x => x.k === "w")); };
function distract(w, n, key) {
  const pool = shuffle(lesPool(w).filter(o => o.en !== w.en && o[key] !== w[key] && !(o[key] || "").includes(w[key]) && !(w[key] || "").includes(o[key] || "~")));
  const out = []; for (const o of pool) { if (!out.some(x => x[key] === o[key])) out.push(o); if (out.length >= n) break; }
  return out;
}
const hasTTS = () => { try { return !!window.speechSynthesis; } catch (e) { return false; } };
const PART_N = { play: "O'ynash", read: "O'qish", listen: "Tinglash" };
function partsFor(p) {
  const a = ["play"]; if (p.l === "Z") return a;
  if ((window.READ || {})[p.l]) a.push("read");
  if (hasTTS() && (window.LISTEN || {})[p.l]) a.push("listen");
  return a;
}
const partDone = (id, k) => !!(pdone(id) || ((S.path.part || {})[id] || {})[k]);
function lesSteps(L) {
  if (L.p.kind === "tense") return L.p.focus ? ["tip", "tbuild"] : ["tinfo", "tbuild"];
  return L.part === "read" ? ["read"] : L.part === "listen" ? ["listen"] : L.p.ns ? ["learn", "match", "quiz"] : ["learn", "match", "quiz", "spell"];
}
function lesStartP(p) {
  const L = ui.les = { p, part: "play", steps: [], si: -1, ok: 0, tot: 0, wrong: [], res: {}, tk: 0, g: null, fin: null, tagc: {} };
  L.steps = lesSteps(L); history.pushState({ tab: "path", les: 1 }, ""); lesNextStep();
}
function gramRec(tid, f, tags, ok) {
  const G = S.gram = S.gram || { tags: {}, ts: {} }, fl = (f || "").split(",").filter(Boolean);
  const t = G.ts[tid] = G.ts[tid] || [0, 0]; t[1]++; if (ok) t[0]++;
  new Set(fl.concat(tags)).forEach(k => { const a = G.tags[k] = G.tags[k] || [0, 0]; a[1]++; if (tags.includes(k)) a[0]++; });
  persist();
}
function weakTag() { const G = (S.gram && S.gram.tags) || {}; let b = null; for (const k in G) { const [bad, att] = G[k]; if (att >= 4 && bad / att >= 0.4 && window.GC && GC.TAGS[k] && (!b || bad / att > b[1])) b = [k, bad / att]; } return b ? b[0] : null; }
function lesStart(id, part) {
  const p = findLes(id); if (!p) return;
  const L = ui.les = { p, part: part || "play", steps: [], si: -1, ok: 0, tot: 0, wrong: [], res: {}, tk: 0, g: null, fin: null, tagc: {} };
  L.steps = lesSteps(L);
  history.pushState({ tab: "path", les: 1 }, "");
  lesNextStep();
}
function lesNextStep() {
  lesStopAudio(); const L = ui.les; L.tk++; L.si++;
  if (L.si >= L.steps.length) { lesFinish(); render(); scrollTo(0, 0); return; }
  const t = L.steps[L.si], ws = L.p.ws;
  if (t === "learn" || t === "tinfo" || t === "tip") L.g = {};
  else if (t === "tbuild") L.g = { i: 0, st: null, q: L.p.focus ? L.p.qs : L.p.tn.q.map(q => ({ uz: q[0], ok: q[1], f: q[2], h: q[3], tid: L.p.tid })) };
  else if (t === "match") { const n = ws.length, r = Math.ceil(n / 5), sh = shuffle(ws); L.g = { r: 0, rounds: Array.from({ length: r }, (_, i) => sh.slice(Math.floor(i * n / r), Math.floor((i + 1) * n / r))), sel: null, got: [], mis: {}, bad: null }; }
  else if (t === "quiz") { L.g = { q: shuffle(ws), i: 0, ans: null }; lesQuizQ(); }
  else if (t === "spell") { L.g = { q: shuffle(ws), i: 0, st: null }; lesSpellQ(); }
  else if (t === "read") { L.g = lesTextInit("read"); }
  else if (t === "listen") { L.g = lesTextInit("listen"); }
  render(); scrollTo(0, 0);
}
function lesAns(w, ok) {
  const L = ui.les; L.tot++; if (ok) L.ok++; else if (!L.wrong.some(x => x.en === w.en)) L.wrong.push(w);
  L.res[w.en] = (L.res[w.en] !== false) && ok; logDay(ok);
}
function lesFinish() {
  const L = ui.les, p = pct(L.ok, L.tot), pass = p >= 60, stars = p >= 90 ? 3 : p >= 75 ? 2 : 1, id = L.p.id;
  touchDay();
  if (L.p.kind === "tense") {
    const tg = Object.entries(L.tagc || {}).filter(e => e[1] >= 2).sort((a, b) => b[1] - a[1])[0];
    if (L.p.focus) { persist(); L.fin = { p, pass, stars, all: false, weak: tg ? tg[0] : null }; return; }
  }
  if (L.part === "play" && !L.p.nr) L.p.ws.forEach(w => srsUpdate(w.en, L.res[w.en] !== false));
  if (pass) {
    S.path.part = S.path.part || {}; const t = S.path.part[id] = S.path.part[id] || {}, o = t[L.part];
    if (!o || p > o.p) t[L.part] = { p, s: stars, t: Date.now() };
    if (partsFor(L.p).every(k => t[k])) {
      const avg = Math.max(1, Math.round(partsFor(L.p).reduce((a, k) => a + t[k].s, 0) / partsFor(L.p).length)), old = pdone(id);
      S.path.done[id] = { s: Math.max(avg, old ? old.s : 0), t: Date.now() };
    }
  }
  persist();
  const tg2 = Object.entries(L.tagc || {}).filter(e => e[1] >= 2).sort((a, b) => b[1] - a[1])[0];
  L.fin = { p, pass, stars, all: !!pdone(id), weak: tg2 ? tg2[0] : null };
}
const lesTop = (L, t, n, of) => `<div class="sess-top"><button class="icon-btn" data-a="lesExit" aria-label="Orqaga">${ic("back")}</button><b class="les-t">${lname(L.p)} · ${t}</b><span></span></div>${of ? `<div class="bar"><i style="width:${Math.round(n / of * 100)}%"></i></div><div class="lcount"><b>${n}</b>/${of}</div>` : ""}`;
const spk = en => `<button class="mini" data-a="say" data-en="${esc(en)}" aria-label="Eshitish">${ic("volume", 18)}</button>`;

function viewLes() {
  const L = ui.les;
  if (L.fin) return viewLesDone(L);
  const t = L.steps[L.si], g = L.g, w0 = g && g.q ? g.q[g.i] : null;
  if (t === "learn") {
    return lesTop(L, "O'rganish") + `<p class="sub" style="margin:0 0 10px">Avval 10 ta so'zni ko'rib chiqing, so'ng o'yinlar boshlanadi.</p>` +
      L.p.ws.map(w => `<div class="card lw"><div class="lw-t"><b>${esc(w.en)}</b>${spk(w.en)}</div><div class="lw-u">${esc(w.uz)}</div>${w.ex ? `<div class="sub">${esc(w.ex)}</div>` : ""}</div>`).join("") +
      `<button class="btn" data-a="lesNext" style="margin:6px 0 90px">Boshladik</button>`;
  }
  if (t === "tinfo") { const T = L.p.tn;
    return lesTop(L, "Zamon") + `<div class="card tn-h"><h2>${esc(T.t)}</h2><div class="sub">${esc(T.u)}</div>${T.about.map(x => `<p>${esc(x)}</p>`).join("")}</div>
    <div class="sec"><h2>Formula</h2></div>${T.form.map(f => `<div class="card fm"><b>${esc(f[0])}</b><pre>${esc(f[1])}</pre></div>`).join("")}
    <div class="sec"><h2>Qachon ishlatiladi</h2></div><div class="card"><ul class="ul">${T.use.map(x => `<li>${esc(x)}</li>`).join("")}</ul><div class="sub" style="margin-top:8px"><b>Signal so'zlar:</b> ${esc(T.sig)}</div></div>
    <div class="sec"><h2>Misollar</h2></div>${T.ex.map(e => `<div class="card lw"><div class="lw-t"><b>${esc(e[0])}</b>${spk(e[0])}</div><div class="lw-u">${esc(e[1])}</div></div>`).join("")}
    <button class="btn" data-a="lesNext" style="margin:8px 0 90px">Mashqni boshlash</button>`; }
  if (t === "tip") { const k = L.p.tag, TG = GC.TAGS[k];
    return lesTop(L, "Takrorlash") + `<div class="card tn-h"><h2>${esc(TG[0])}</h2><p>${esc(TG[1])}</p></div><p class="sub">Endi shu mavzu bo'yicha ${L.p.qs.length} ta gap tuzing.</p><button class="btn" data-a="lesNext" style="margin:8px 0 90px">Boshladik</button>`; }
  if (t === "tbuild") { const q = g.q[g.i], r = g.st, TG = GC.TAGS;
    return lesTop(L, "Gap tuzish", g.i, g.q.length) + `<div class="card tq"><div class="sub">Inglizchaga tarjima qiling</div><div class="tq-u">${esc(q.uz)}</div>${q.h ? `<div class="tq-h">So'zlar: ${esc(q.h)}</div>` : ""}
    <textarea id="tin" rows="2" placeholder="Inglizcha gapni yozing…" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" ${r ? "disabled" : ""}>${esc(g.val || "")}</textarea></div>
    ${r ? `<div class="card tr ${r.ok ? "ok" : "bad"}"><b>${r.ok ? "To'g'ri! ✓" : "Xato"}</b>${r.ok ? "" : `<ul class="ul">${r.msgs.map(m => `<li><em class="tg">${esc(TG[m.tag][0])}</em> ${esc(m.text)}</li>`).join("")}</ul><div class="tr-a"><span class="sub">To'g'ri javob:</span><br><b>${esc(r.best)}</b></div>`}</div>
    <button class="btn" data-a="tNext" style="margin:6px 0 90px">${g.i + 1 >= g.q.length ? "Natijani ko'rish" : "Davom"}</button>`
    : `<div class="row2"><button class="btn soft" data-a="tSkip">Bilmayman</button><button class="btn" data-a="tCheck">Tekshirish</button></div>`}`; }
  if (t === "match") {
    const m = g.rounds[g.r], n = L.p.ws.length;
    const L1 = shuffle0(m, g.r, 1), R1 = shuffle0(m, g.r, 2);
    const cell = (w, side) => { const key = side + w.en, got = g.got.includes(w.en), sel = g.sel && g.sel.side === side && g.sel.en === w.en, bad = g.bad && g.bad.includes(key); return `<button class="mt${got ? " got" : sel ? " sel" : ""}${bad ? " bad" : ""}" data-a="lmTap" data-side="${side}" data-en="${esc(w.en)}"${got ? " disabled" : ""}>${esc(side === "L" ? w.en : w.uz)}</button>`; };
    return lesTop(L, "Moslashtirish", g.r, g.rounds.length) + `<p class="q-h">So'zlarni tarjimasi bilan moslang</p><div class="mtgrid">${L1.map((w, i) => cell(w, "L") + cell(R1[i], "R")).join("")}</div>`;
  }
  if (t === "quiz") {
    return lesTop(L, "Quiz", g.i, g.q.length) + `<div class="card bigw">${esc(w0.en)}${spk(w0.en)}</div>` +
      g.opts.map((o, i) => { let c = ""; if (g.ans !== null) { if (o.en === w0.en) c = " right"; else if (i === g.ans) c = " wrong"; } return `<button class="opt lo${c}" data-a="lqPick" data-v="${i}"${g.ans !== null ? " disabled" : ""}><i class="lt">${"ABCD"[i]}</i>${esc(o.uz)}</button>`; }).join("");
  }
  if (t === "spell") {
    const sl = g.slots.map((s, i) => s.fixed ? `<span class="sl fx">${esc(s.c === " " ? "" : s.c)}</span>` : `<button class="sl${s.f !== null ? " fl" : ""}${g.st ? " " + g.st : ""}" data-a="lsSlot" data-v="${i}">${s.f !== null ? esc(g.tiles[s.f].c.toUpperCase()) : ""}</button>`).join("");
    const tl = g.tiles.map((x, i) => `<button class="tl${x.used ? " used" : ""}" data-a="lsTile" data-v="${i}"${x.used || g.st ? " disabled" : ""}>${esc(x.c.toUpperCase())}</button>`).join("");
    return lesTop(L, "Imlo mashqi", g.i, g.q.length) + `<p class="sub c" style="text-align:center;margin:18px 0 4px">Inglizcha so'zni yozing</p><div class="spell-w">${esc(w0.uz)}</div><div class="slots">${sl}</div>
      ${g.st === "bad" ? `<div class="spell-fix">To'g'risi: <b>${esc(w0.en)}</b> ${spk(w0.en)}</div><button class="btn" data-a="lsNext">Davom</button>` : `<div class="tiles">${tl}</div><div style="text-align:center"><button class="link" data-a="lsBack">${ic("back", 16)} O'chirish</button></div>`}`;
  }
  if (t === "read") {
    const n = g.qs.length, q = g.qs[g.i], a = g.ans[g.i];
    const bub = g.qs.map((x, k) => `<button class="qb${k === g.i ? " cur" : ""}${g.ans[k] !== null ? (x.o[g.ans[k]].ok ? " ok" : " no") : ""}" data-a="lrGoto" data-v="${k}">${k + 1}</button>`).join("");
    return lesTop(L, "O'qish") + `<div class="card read-p">${esc(g.text)}</div><div class="lq-h"><span class="sub tl2">Savol ${g.i + 1} / ${n}</span><div class="qbs">${bub}</div></div><p class="q-h">${esc(q.q)}</p>` +
      q.o.map((o, i) => { let c = ""; if (a !== null) { if (o.ok) c = " right"; else if (i === a) c = " wrong"; } return `<button class="opt${c}" data-a="lrPick" data-v="${i}"${a !== null ? " disabled" : ""}>${esc(o.t)}</button>`; }).join("") +
      `<div class="qnav"><button class="rb" data-a="lrPrev"${g.i === 0 ? " disabled" : ""} aria-label="Oldingi">${ic("back", 22)}</button><button class="rb go" data-a="lrNext"${a === null ? " disabled" : ""} aria-label="Keyingi">${g.i === n - 1 ? ic("check", 24) : ic("chev", 24)}</button></div>`;
  }
  if (t === "listen") {
    const n = g.qs.length, mm = x => String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(Math.floor(x % 60)).padStart(2, "0"), done = g.checked, all = g.sel.every(v => v !== null);
    const qs = g.qs.map((q, k) => `<div class="lqz"><div class="sub tl2">Savol ${k + 1} / ${n}</div><p class="q-h">${esc(q.q)}</p>` + q.o.map((o, i) => { let c = ""; if (done) { if (o.ok) c = " right"; else if (i === g.sel[k]) c = " wrong"; } else if (i === g.sel[k]) c = " pick"; return `<button class="opt${c}" data-a="llPick" data-q="${k}" data-v="${i}"${done ? " disabled" : ""}>${esc(o.t)}</button>`; }).join("") + `</div>`).join("");
    return lesTop(L, "Tinglash") + `<div class="card player"><button class="playbtn sm" data-a="llPlay" aria-label="Ijro">${ic(g.playing ? "x" : "play", 26)}</button><div class="pl-r"><div class="pl-bar"><i id="lpb" style="width:${Math.round(g.prog * 100)}%"></i></div><div class="pl-t"><span id="lpt">${mm(g.prog * g.dur)}</span><span>${mm(g.dur)}</span></div></div></div>` + qs +
      (done ? `<div class="card" style="margin-top:6px"><b>Matn</b><p class="sub" style="margin:6px 0 0;font-size:15px;line-height:1.55;color:var(--text)">${esc(g.text)}</p></div>` : "") +
      `<div class="qfix"><button class="btn" data-a="${done ? "lesNext" : "llCheck"}"${!done && !all ? " disabled" : ""}>${done ? "Davom" : "Tekshirish"}</button></div>`;
  }
  return "";
}
function shuffle0(a, r, k) { const o = a.slice(); let s = (r + 1) * 7919 * k; for (let i = o.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }
function partList(p) {
  return `<div class="card" style="margin-top:12px">${partsFor(p).map(k => `<div class="ls-chk"><i class="${partDone(p.id, k) ? "ok" : ""}">${partDone(p.id, k) ? ic("check", 18) : ""}</i><span>${PART_N[k]}</span><em class="tag${partDone(p.id, k) ? " g" : " y"}">${partDone(p.id, k) ? "bajarildi" : "majburiy"}</em></div>`).join("")}</div>`;
}
function viewLesDone(L) {
  const f = L.fin, nx = L.p.focus ? null : plOf(L.p)[plOf(L.p).indexOf(L.p) + 1], nm = L.p.focus ? "Takrorlash" : L.p.kind === "tense" ? "Zamon darsi" : PART_N[L.part];
  const msg = !f.pass ? "Qism o'tilishi uchun kamida 60% kerak. Yana urinib ko'ring." : f.all ? (f.stars === 3 ? "Ajoyib! Dars to'liq tugadi 🎉" : "Dars to'liq tugadi! Keyingisiga o'tishingiz mumkin.") : "Qism bajarildi! Darsni tugatish uchun qolganlarini ham bajaring.";
  return `<div class="sess-top"><button class="icon-btn" data-a="lesExit" aria-label="Yopish">${ic("x")}</button><b class="les-t">${lname(L.p)} · ${nm}</b><span></span></div>
  <div class="card c done-c"><div class="big-stars">${[1, 2, 3].map(n => `<i class="${f.pass && n <= f.stars ? "f" : ""}">★</i>`).join("")}</div><div class="score">${f.p}<span class="sub" style="font-size:26px">%</span></div>
  <p>${msg}</p><div class="sub">${L.ok}/${L.tot} to'g'ri javob</div></div>
  ${L.p.focus || L.p.kind === "tense" ? "" : partList(L.p)}
  ${f.weak ? `<div class="card weak"><b>Siz «${esc(GC.TAGS[f.weak][0])}» mavzusida qiynalyapsiz</b><p class="sub">${esc(GC.TAGS[f.weak][1])}</p><button class="btn" data-a="tFocus" data-v="${f.weak}">Shu mavzuni takrorlash</button></div>` : ""}
  ${L.wrong.length ? `<div class="sec"><h2>Takrorlash kerak</h2></div>${L.wrong.map(wordRow).join("")}` : ""}
  <div class="row2" style="margin-top:12px"><button class="btn soft" data-a="lesBack">${L.p.focus ? "Yopish" : "Darsga qaytish"}</button>${L.p.focus ? `<button class="btn" data-a="lesAgain">Yana takrorlash</button>` : f.pass && f.all && nx ? `<button class="btn" data-a="lesNextLesson">Keyingi dars</button>` : f.pass ? `<button class="btn" data-a="lesExit">${L.p.kind === "tense" || L.p.l === "Z" ? "Yopish" : "Xaritaga"}</button>` : `<button class="btn" data-a="lesAgain">Qayta urinish</button>`}</div>`;
}
const PART_I = { play: ["cards", "o'rganish, moslashtirish, quiz va imlo"], read: ["book", "matnni o'qing va savollarga javob bering"], listen: ["phones", "tinglang va savollarga javob bering"] };
function lessonSheet(id) {
  const p = findLes(id), d = pdone(id), ps = partsFor(p), nd = ps.filter(k => partDone(id, k)).length, TN = p.kind === "tense";
  openSheet(`<div class="ls-h"><h2>${esc(lname(p))}</h2>${p.l === "Z" ? (TN ? `<span class="chip2 g">Grammatika</span>` : "") : `<span class="chip2">${p.ws.length} so'z</span><span class="chip2 g">${p.l}</span>`}${d ? `<span class="pstars" style="margin-left:auto">${[1, 2, 3].map(n => `<i class="${n <= d.s ? "f" : ""}">★</i>`).join("")}</span>` : ""}</div>
  ${TN || ps.length === 1 ? "" : `<div class="ls-sec"><span>QAYSI BIRINI BOSHLAYSIZ?</span><em>${nd}/${ps.length}</em></div><p class="sub" style="margin:0 0 12px">Hammasi majburiy. Tartibini o'zingiz tanlang.</p><div class="bar" style="margin:0 0 6px"><i style="width:${nd / ps.length * 100}%"></i></div><p class="lprog">${nd} / ${ps.length} bajarildi</p>`}
  ${ps.map(k => `<button class="ls-row ls-btn${partDone(id, k) ? " done" : ""}" data-a="lesGo" data-id="${id}" data-part="${k}"><span class="mi">${ic(PART_I[k][0], 24)}</span><span><b>${TN ? "Zamon darsi" : PART_N[k]}</b><small>${TN ? "tushuntirish va gap tuzish mashqlari" : (k === "play" ? p.ws.length + " so'z · " : "") + PART_I[k][1]}</small></span><em class="tag${partDone(id, k) ? " g" : " y"}">${partDone(id, k) ? "bajarildi" : "majburiy"}</em></button>`).join("")}`);
}
Object.assign(ACT, {
  pnode: el => { const id = el.dataset.v, gi = PL.findIndex(x => x.id === id); if (gi > pcur()) { toast("Avval oldingi darsni tugating 🔒"); return; } lessonSheet(id); },
  lesGo: el => { closeSheet(); lesStart(el.dataset.id, el.dataset.part || "play"); },
  lesBack: () => { if (ui.les.p.focus) { lesStopAudio(); ui.les = null; render(); scrollTo(0, 0); return; } const id = ui.les.p.id; lesStopAudio(); ui.les = null; render(); scrollTo(0, 0); lessonSheet(id); },
  lesExit: () => { lesStopAudio(); const L = ui.les; if (L && !L.fin && L.tot > 0 && !confirm("Darsdan chiqsangiz, bu urinish natijasi saqlanmaydi. Chiqaymi?")) return; ui.les = null; render(); scrollTo(0, 0); },
  lesNext: () => lesNextStep(),
  tCheck: () => { const L = ui.les, g = L.g, q = g.q[g.i], v = ($("#tin") || {}).value || ""; if (!v.trim()) { toast("Avval gapni yozing"); return; }
    const r = GC.check(v, q.ok, { q: /(^|,)q(,|$)/.test(q.f) }); g.st = r; g.val = v; lesAnsRaw(r.ok); r.tags.forEach(k => L.tagc[k] = (L.tagc[k] || 0) + 1); gramRec(q.tid, q.f, r.tags, r.ok); render(); },
  tSkip: () => { const L = ui.les, g = L.g, q = g.q[g.i], r = GC.check("-", q.ok, { q: /(^|,)q(,|$)/.test(q.f) }); r.msgs = [{ tag: "words", text: "Bu gapni tuzib ko'ring, keyingisida hammasi osonroq bo'ladi." }]; g.st = r; g.val = ""; lesAnsRaw(false); gramRec(q.tid, q.f, [], false); render(); },
  tNext: () => { const L = ui.les, g = L.g; g.i++; g.st = null; g.val = ""; if (g.i >= g.q.length) { lesNextStep(); return; } render(); scrollTo(0, 0); setTimeout(() => { const t = $("#tin"); if (t) t.focus(); }, 60); },
  tFocus: el => { const k = el.dataset.v, pool = []; (ZL.filter(z => z.kind === "tense" && pdone(z.id)).length ? ZL.filter(z => z.kind === "tense" && pdone(z.id)) : ZL.filter(z => z.kind === "tense")).forEach(z => z.tn.q.forEach(q => { if ((q[2] || "").split(",").includes(k)) pool.push({ uz: q[0], ok: q[1], f: q[2], h: q[3], tid: z.tid }); }));
    if (pool.length < 4) { const cu = ui.les && ui.les.p && ui.les.p.tid; ZL.filter(z => z.kind === "tense" && (cu ? z.tid === cu : pdone(z.id))).forEach(z => z.tn.q.forEach(q => { if (!pool.some(x => x.uz === q[0])) pool.push({ uz: q[0], ok: q[1], f: q[2], h: q[3], tid: z.tid }); })); }
    const qs = shuffle(pool).slice(0, 6); if (qs.length < 3) { toast("Bu mavzu uchun hali mashq yo'q"); return; }
    ui.les = null; lesStartP({ id: "focus", l: "Z", i: 0, t: "Takrorlash", kind: "tense", focus: true, tag: k, qs, ws: [] }); },
  lesAgain: () => { const p = ui.les.p, k = ui.les.part; ui.les = null; if (p.focus) ACT.tFocus({ dataset: { v: p.tag } }); else lesStart(p.id, k); },
  lesNextLesson: () => { const p = ui.les.p, nx = plOf(p)[plOf(p).indexOf(p) + 1]; ui.les = null; render(); scrollTo(0, 0); if (nx) lessonSheet(nx.id); },
  sec: el => { ui.sec = el.dataset.v; ui.cert = null; history.pushState({ tab: "home", sec: 1 }, ""); render(); scrollTo(0, 0); },
  zles: el => { const gi = ZL.findIndex(x => x.id === el.dataset.v); if (gi > zcur()) { toast("Avval oldingi darsni tugating"); return; } lessonSheet(el.dataset.v); },
  secBack: () => { if (ui.cert) ui.cert = null; else ui.sec = null; render(); scrollTo(0, 0); },
  certOpen: el => { ui.cert = el.dataset.v; history.pushState({ tab: "home", sec: 1 }, ""); render(); scrollTo(0, 0); },
  onbSave: () => { const n = ($("#ob-n").value || "").trim().replace(/\s+/g, " ").slice(0, 40); if (n.length < 3 || !/\s/.test(n)) { toast("Ism va familiyangizni yozing"); return; }
    const y = ($("#ob-y").value || "").trim(); if (y && (+y < 1940 || +y > 2020)) { toast("Tug'ilgan yilni to'g'ri yozing"); return; }
    S.prof = { n, y, l: ($("input[name=ob-l]:checked") || {}).value || "", g: ($("input[name=ob-g]:checked") || {}).value || "", t: Date.now() }; lsSet("worduz_cname", n); persist(); closeSheet(); toast("Saqlandi"); render(); },
  onb: () => showOnb(false),
  certName: () => { const v = prompt("Sertifikatdagi ismingiz:", certName()); if (v !== null) { lsSet("worduz_cname", v.trim().slice(0, 40)); if (v.trim()) { S.prof.n = v.trim().slice(0, 40); S.prof.t = Date.now(); persist(); } render(); } },
  certDl: async el => { try { const lg = await certImg(); certPng(el.dataset.v, lg).toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "worduz-sertifikat-" + el.dataset.v + ".png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast("Sertifikat saqlandi"); }); } catch (e) { toast("Saqlab bo'lmadi"); } },
  pHead: () => { ui.pexp = !ui.pexp; render(); },
  pStats: () => { ui.pstats = true; history.pushState({ tab: "path", sub: 1 }, ""); render(); scrollTo(0, 0); },
  pStatsBack: () => { ui.pstats = false; render(); scrollTo(0, 0); },
  calMove: el => { const c = ui.cal, m = c.m + +el.dataset.v; c.y += Math.floor(m / 12); c.m = ((m % 12) + 12) % 12; render(); },
  /* moslashtirish */
  lmTap: el => {
    const g = ui.les.g, side = el.dataset.side, en = el.dataset.en; if (g.bad) return;
    if (!g.sel || g.sel.side === side) { g.sel = { side, en }; render(); return; }
    const a = g.sel.en, b = en;
    if (a === b) { g.got.push(a); g.sel = null; render(); if (g.got.length === g.rounds[g.r].length) { later(() => { g.rounds[g.r].forEach(w => lesAns(w, !g.mis[w.en])); g.r++; g.got = []; if (g.r >= g.rounds.length) lesNextStep(); else render(); }, 450); } return; }
    g.mis[a] = 1; g.mis[b] = 1; g.bad = [g.sel.side + a, side + b]; g.sel = null; render();
    later(() => { g.bad = null; render(); }, 600);
  },
  /* quiz */
  lqPick: el => {
    const L = ui.les, g = L.g; if (g.ans !== null) return; const i = +el.dataset.v, w = g.q[g.i], ok = g.opts[i].en === w.en;
    g.ans = i; lesAns(w, ok); render(); later(() => { g.i++; if (g.i >= g.q.length) lesNextStep(); else { g.ans = null; lesQuizQ(); render(); } }, ok ? 650 : 1400);
  },
  /* imlo */
  lsTile: el => {
    const g = ui.les.g; if (g.st) return; const i = +el.dataset.v, t = g.tiles[i]; if (t.used) return;
    const s = g.slots.find(x => !x.fixed && x.f === null); if (!s) return; s.f = i; t.used = true; lesSpellCheck(); render();
  },
  lsSlot: el => { const g = ui.les.g; if (g.st) return; const s = g.slots[+el.dataset.v]; if (s.f === null) return; g.tiles[s.f].used = false; s.f = null; render(); },
  lsBack: () => { const g = ui.les.g; if (g.st) return; for (let i = g.slots.length - 1; i >= 0; i--) { const s = g.slots[i]; if (!s.fixed && s.f !== null) { g.tiles[s.f].used = false; s.f = null; break; } } render(); },
  lsNext: () => lesSpellNext(),
  /* o'qish */
  lrPick: el => {
    const L = ui.les, g = L.g; if (g.ans[g.i] !== null) return; const i = +el.dataset.v, ok = g.qs[g.i].o[i].ok;
    g.ans[g.i] = i; lesAnsRaw(ok); render();
  },
  lrGoto: el => { const g = ui.les.g, k = +el.dataset.v; if (k > g.i && g.ans[g.i] === null) return; g.i = k; render(); },
  lrPrev: () => { const g = ui.les.g; if (g.i > 0) { g.i--; render(); scrollTo(0, 0); } },
  lrNext: () => { const g = ui.les.g; if (g.ans[g.i] === null) return; if (g.i >= g.qs.length - 1) lesNextStep(); else { g.i++; render(); scrollTo(0, 0); } },
  /* tinglash */
  llPlay: () => lesPlayToggle(),
  llPick: el => { const g = ui.les.g; if (g.checked) return; g.sel[+el.dataset.q] = +el.dataset.v; render(); },
  llCheck: () => { const g = ui.les.g; if (g.checked || !g.sel.every(v => v !== null)) return; g.checked = true; lesStopAudio(); g.qs.forEach((q, k) => lesAnsRaw(q.o[g.sel[k]].ok)); render(); scrollTo(0, 0); }
});
function lesAnsRaw(ok) { const L = ui.les; L.tot++; if (ok) L.ok++; logDay(ok); }
function lesTextInit(kind) {
  const L = ui.les, l = L.p.l, arr = (kind === "read" ? window.READ : window.LISTEN)[l], it = arr[(L.p.i - 1) % arr.length];
  const mk = (q, o, a) => ({ q, o: shuffle(o.map((t, i) => ({ t, ok: i === a }))) });
  if (kind === "read") {
    const more = ((window.READ_MORE || {})[l] || [])[(L.p.i - 1) % arr.length], qs = it[2].map(x => mk(x[0], x[1], x[2]));
    let text = it[1]; if (more) { text += "\n\n" + more[0]; more[1].forEach(x => qs.push(mk(x[0], x[1], x[2]))); }
    return { qs, text, i: 0, ans: qs.map(() => null) };
  }
  const qs = it[2].map(x => mk(x[0], [x[1], x[2], x[3], x[4]], 0)), words = it[1].split(/\s+/).length;
  return { qs, text: it[1], sel: qs.map(() => null), checked: false, playing: false, prog: 0, dur: Math.max(8, Math.round(words / 2.4)), iv: 0, t0: 0 };
}
function lesStopAudio() { try { speechSynthesis.cancel(); } catch (e) {} const L = ui.les; if (L && L.g && L.g.iv) { clearInterval(L.g.iv); L.g.iv = 0; L.g.playing = false; } }
function lesPlayToggle() {
  const L = ui.les, g = L.g; if (g.playing) { lesStopAudio(); g.prog = 0; render(); return; }
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(g.text); u.lang = "en-US"; u.rate = 0.9; u.onend = () => { if (ui.les === L && L.g === g && g.playing) { clearInterval(g.iv); g.iv = 0; g.playing = false; g.prog = 1; render(); } }; u.onerror = u.onend; speechSynthesis.speak(u); } catch (e) { toast("Ovoz ishlamadi"); return; }
  g.playing = true; g.prog = 0; g.t0 = Date.now(); clearInterval(g.iv);
  g.iv = setInterval(() => { if (ui.les !== L || L.g !== g) { clearInterval(g.iv); return; } g.prog = Math.min(0.99, (Date.now() - g.t0) / 1000 / g.dur); const b = $("#lpb"), t = $("#lpt"); if (b) b.style.width = Math.round(g.prog * 100) + "%"; if (t) { const x = g.prog * g.dur; t.textContent = String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(Math.floor(x % 60)).padStart(2, "0"); } }, 250);
  render();
}
function lesQuizQ() { const g = ui.les.g, w = g.q[g.i]; g.opts = shuffle([w].concat(distract(w, 3, "uz"))); setTimeout(() => { if (ui.les && ui.les.g === g && g.q[g.i] === w) speak(w.en); }, 250); }
function lesSpellQ() {
  const g = ui.les.g, w = g.q[g.i], low = w.en.toLowerCase();
  g.slots = Array.from(low).map(c => /\p{L}/u.test(c) ? { c, f: null } : { c, fixed: true });
  const need = g.slots.filter(s => !s.fixed).map(s => s.c), abc = "abcdefghijklmnoprstuvwy", extra = [];
  for (let k = 0; k < (need.length <= 4 ? 3 : 2); k++) extra.push(abc[Math.floor(Math.random() * abc.length)]);
  g.tiles = shuffle(need.concat(extra)).map(c => ({ c, used: false })); g.st = null;
}
function lesSpellCheck() {
  const g = ui.les.g, w = g.q[g.i]; if (g.slots.some(s => !s.fixed && s.f === null)) return;
  const guess = g.slots.map(s => s.fixed ? s.c : g.tiles[s.f].c).join(""), ok = guess === w.en.toLowerCase();
  g.st = ok ? "ok" : "bad"; lesAns(w, ok); if (ok) later(lesSpellNext, 700);
}
function lesSpellNext() { const L = ui.les, g = L.g; L.tk++; g.i++; if (g.i >= g.q.length) lesNextStep(); else { lesSpellQ(); render(); } }

/* ================= klaviatura (kompyuter uchun) ================= */
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = e.target.tagName || "", typing = /INPUT|TEXTAREA|SELECT/.test(tag), onBtn = tag === "BUTTON";
  if (e.key === "Escape") { if ($("#sheet").classList.contains("open")) closeSheet(); else if (ui.les) ACT.lesExit(); else if (ui.sess) ACT.endSess(); return; }
  if (ui.les && !ui.les.fin && ui.les.steps[ui.les.si] === "tbuild" && e.key === "Enter" && !e.shiftKey && !onBtn && !$("#sheet").classList.contains("open")) { e.preventDefault(); (ui.les.g.st ? ACT.tNext : ACT.tCheck)(); return; }
  if (ui.les && !ui.les.fin && !typing && !$("#sheet").classList.contains("open")) {
    const L = ui.les, t = L.steps[L.si], g = L.g;
    if (t === "spell" && g.st !== "bad") { if (/^[a-z]$/i.test(e.key)) { const i = g.tiles.findIndex(x => !x.used && x.c === e.key.toLowerCase()); if (i >= 0) ACT.lsTile({ dataset: { v: String(i) } }); return; } if (e.key === "Backspace") { ACT.lsBack(); return; } }
    else if (t === "spell" && e.key === "Enter") { lesSpellNext(); return; }
    else if (t === "quiz" && /^[1-4]$/.test(e.key) && g.opts && g.opts[+e.key - 1]) { ACT.lqPick({ dataset: { v: String(+e.key - 1) } }); return; }
    else if (t === "read" && /^[1-4]$/.test(e.key) && g.qs[g.i].o[+e.key - 1]) { ACT.lrPick({ dataset: { v: String(+e.key - 1) } }); return; }
    else if (t === "read" && (e.key === "ArrowRight" || e.key === "Enter") && !onBtn) { ACT.lrNext(); return; }
    else if (e.key === "Enter" && !onBtn && t === "learn") { e.preventDefault(); ACT.lesNext(); return; }
  }
  if (!ui.sess && !typing && e.key === "/" && ui.tab === "library") { const q = $("#q"); if (q) { e.preventDefault(); q.focus(); } return; }
  if (!ui.sess || typing || $("#sheet").classList.contains("open")) return;
  const s = ui.sess; if (s.done) return;
  const go = e.key === "Enter" || e.key === " ";
  if (s.mode === "cards") {
    if (go && !onBtn || e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); ACT.flip(); }
    else if (e.key === "ArrowRight") ACT.cardYes(); else if (e.key === "ArrowLeft") ACT.cardNo();
  } else if (s.mode === "quiz") {
    if (s.ans === null && /^[1-4]$/.test(e.key) && s.opts[+e.key - 1]) ACT.pick({ dataset: { v: String(+e.key - 1) } });
    else if (s.ans !== null && go && !onBtn) { e.preventDefault(); advance(); }
  } else if (s.mode === "type" || s.mode === "fill" || s.mode === "listen") {
    if (s.res && go && !onBtn) { e.preventDefault(); advance(); }
  }
});

/* ================= ishga tushirish ================= */
let connecting = false;
async function connect() {
  if (fbAuth || connecting) return;
  connecting = true;
  const ok = await initFirebase();
  connecting = false;
  if (!ok) return;
  try { await fbAuth.getRedirectResult(); } catch (e) { toast(authErrMsg(e)); }
  fbAuth.onAuthStateChanged(u => {
    if (u) onUser(u);
    else if (U && !U.guest) { U = null; lsDel("lugat2_user"); S = clone(DEF); resetItems(); render(); }
  });
}
window.addEventListener("online", () => { if (fbAuth) pushRemote(); else connect(); });
window.addEventListener("offline", () => toast("Internet yo'q. Natijalar shu qurilmada saqlanadi."));
Object.assign(ACT, {
  install: async () => { const e = installEvt; if (!e) return; installEvt = null; e.prompt(); await e.userChoice; redrawHome(); },
  installLater: () => { lsSet("wu_noinstall", "1"); render(); }
});
(async function boot() {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  history.replaceState({ tab: "home" }, "");
  const cached = readJSON("lugat2_user");
  if (cached && cached.id) { U = cached; loadLocal(); }
  render();
  await connect();
})();

})();
