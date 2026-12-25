// DIGIMATH Manager – private course management (students, schedule, lessons, payments, money, receipts)
// Data: Apps Script "DIGIMATH Tests" (mstatus / mpass / mget / mset) → private sheet "DIGIMATH Manager Data"
var API = 'https://script.google.com/macros/s/AKfycbxfvQyCjaIIEAXpivAZnE019Kzxjywi59ZlFEDXOQnfKQtic1r9AUwsoFYWYZ-FPaf_DQ/exec';
var KEYS = ['students', 'schedule', 'lessons', 'payments', 'money', 'receipts', 'settings'];
var MON = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
var MONS = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'İyn', 'İyl', 'Avq', 'Sen', 'Okt', 'Noy', 'Dek'];
var WD = ['', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə', 'Bazar'];
var WDS = ['', 'B.e.', 'Ç.a.', 'Ç.', 'C.a.', 'C.', 'Ş.', 'B.'];
var TABS = [['home', 'Əsas'], ['les', 'Dərslər'], ['pay', 'Ödənişlər'], ['stu', 'Şagirdlər'], ['sch', 'Cədvəl'], ['money', 'Gəlir-xərc'], ['rec', 'Qəbzlər']];
var DB = null, PW = '', TAB = 'home', DIRTY = {}, SAVET = null, SAVING = false;
var UI = { ym: ym(new Date()), sids: [], sk: 's', q: '' };
try { UI.sids = JSON.parse(localStorage.getItem('dm_mfilt') || '[]'); } catch (e) {}

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function p2(n) { return ('0' + n).slice(-2); }
function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function ym(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1); }
function today() { return iso(new Date()); }
function pd(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +(a[2] || 1)); }
function dow(s) { return pd(s).getDay() || 7; }
function ymName(m) { var a = m.split('-'); return MON[+a[1] - 1] + ' ' + a[0]; }
function dName(s) { var d = pd(s); return d.getDate() + ' ' + MON[d.getMonth()]; }
function dShort(s) { var d = pd(s); return d.getDate() + ' ' + MONS[d.getMonth()]; }
function addM(m, k) { var d = pd(m + '-01'); d.setMonth(d.getMonth() + k); return ym(d); }
function daysIn(m) { var d = pd(m + '-01'); return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); }
function money(n) { n = Math.round((+n || 0) * 100) / 100; return n.toLocaleString('az-AZ').replace(/\u00a0/g, ' ') + ' ₼'; }
function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
function toast(t) { var e = $('toast'); e.textContent = t; e.style.display = 'block'; clearTimeout(e._t); e._t = setTimeout(function () { e.style.display = 'none'; }, 2200); }
function num(v) { v = String(v || '').replace(',', '.').replace(/[^\d.\-]/g, ''); return v === '' ? 0 : +v; }

// ---------- server ----------
function api(fn, args) {
  return fetch(API, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args || [] }) })
    .then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error || 'Xəta'); return j.data; });
}
function mark(k) { DIRTY[k] = 1; syncLbl('Yadda saxlanır…'); clearTimeout(SAVET); SAVET = setTimeout(save, 700); }
var BASE = {}, FULLSAVE = false;
function snap() { BASE = { lessons: JSON.parse(JSON.stringify(DB.lessons || {})), payments: JSON.parse(JSON.stringify(DB.payments || [])) }; }
// three-way merge: server copy + only what changed here since the last sync (so two devices never undo each other)
function mergeL(base, loc, srv) {
  var r = JSON.parse(JSON.stringify(srv || {})), ids = {};
  Object.keys(base || {}).concat(Object.keys(loc || {})).forEach(function (k) { ids[k] = 1; });
  Object.keys(ids).forEach(function (sid) {
    var b = (base || {})[sid] || {}, l = (loc || {})[sid], ds = {};
    if (!l && (base || {})[sid]) { delete r[sid]; return; }
    l = l || {}; Object.keys(b).concat(Object.keys(l)).forEach(function (d) { ds[d] = 1; });
    Object.keys(ds).forEach(function (d) { if (l[d] !== b[d]) { r[sid] = r[sid] || {}; if (l[d] === undefined) delete r[sid][d]; else r[sid][d] = l[d]; } });
  });
  return r;
}
function mergeP(base, loc, srv) {
  var bm = {}, lm = {}, r = (srv || []).slice();
  (base || []).forEach(function (p) { bm[p.id] = JSON.stringify(p); }); (loc || []).forEach(function (p) { lm[p.id] = p; });
  Object.keys(bm).concat(Object.keys(lm)).forEach(function (id) {
    var l = lm[id], ch = (l ? JSON.stringify(l) : undefined) !== bm[id]; if (!ch) return;
    r = r.filter(function (p) { return p.id != id; }); if (l) r.push(l);
  });
  return r;
}
function save() {
  if (SAVING) { SAVET = setTimeout(save, 600); return; }
  var ks = Object.keys(DIRTY); if (!ks.length) return;
  DIRTY = {}; SAVING = true;
  var need = !FULLSAVE && (ks.indexOf('lessons') >= 0 || ks.indexOf('payments') >= 0); FULLSAVE = false;
  (need ? api('mget', [PW]) : Promise.resolve(null)).then(function (srv) {
    if (srv) {
      if (ks.indexOf('lessons') >= 0) DB.lessons = mergeL(BASE.lessons, DB.lessons, srv.lessons);
      if (ks.indexOf('payments') >= 0) DB.payments = mergeP(BASE.payments, DB.payments, srv.payments);
    }
    var o = {}; ks.forEach(function (k) { o[k] = DB[k]; });
    return api('mset', [PW, o]);
  }).then(function () {
    SAVING = false; if (need) { snap(); if (!$('sheet') || $('sheet').style.display != 'block') render(); }
    syncLbl(Object.keys(DIRTY).length ? 'Yadda saxlanır…' : '✓ Saxlanıldı');
  }).catch(function (e) { SAVING = false; ks.forEach(function (k) { DIRTY[k] = 1; }); syncLbl('⚠ Saxlanmadı'); toast('Saxlanmadı: ' + e.message + ' — yenidən cəhd edilir'); SAVET = setTimeout(save, 4000); });
}
// coming back to the app (other device may have changed things): reload fresh data
document.addEventListener('visibilitychange', function () {
  if (document.hidden || !DB || !PW || SAVING || Object.keys(DIRTY).length) return;
  api('mget', [PW]).then(function (d) { if (SAVING || Object.keys(DIRTY).length) return; DB = d || {}; norm(); snap(); if ($('main') && $('sheet').style.display != 'block') render(); syncLbl('✓'); }).catch(function () {});
});
function syncLbl(t) { var e = $('sync'); if (e) e.textContent = t; }
window.addEventListener('beforeunload', function (e) { if (Object.keys(DIRTY).length || SAVING) { e.preventDefault(); e.returnValue = ''; } });

// ---------- data helpers ----------
function S(id) { for (var i = 0; i < DB.students.length; i++) if (DB.students[i].id == id) return DB.students[i]; return null; }
function nm(s) { return s ? (s.first + (s.last ? ' ' + s.last : '')) : '?'; }
// groups = students who share a lesson slot (e.g. SAT: Nazim, Ismayil, Munir); order = the original (Excel) order, group members kept together
var GCOL = ['#FFE599', '#D9F2D0', '#CFE8FF', '#F9D5E5', '#E4D7FF', '#FFD8B0', '#D0F0F0'];
// groups (same colour, kept together): saved on each student as s.grp; first time they are taken from shared lesson slots
function groups() {
  var g = {}, keys = {}, n = 0;
  DB.students.forEach(function (s) { if (s.grp) { if (keys[s.grp] == null) keys[s.grp] = n++; g[s.id] = keys[s.grp]; } });
  return g;
}
function grpInit() {
  if (DB.settings.grp1) return;
  var n = 0; DB.schedule.forEach(function (c) {
    if (c.sids.length < 2 || c.sids.length > 6) return;
    var k = null; c.sids.forEach(function (x) { var s = S(x); if (s && s.grp && !k) k = s.grp; });
    k = k || 'g' + (++n); c.sids.forEach(function (x) { var s = S(x); if (s && !s.grp) s.grp = k; });
  });
  // requested: Iman → DİM group (Mehin, Teymur, Aqil); Aylin → SAT group (Ayşə, Amina)
  [['s24', 's18'], ['s23', 's21']].forEach(function (p) { var a = S(p[0]), b = S(p[1]); if (a && b && b.grp && !a.grp) joinGrp(a, b.grp); });
  DB.settings.grp1 = 1; mark('students'); mark('settings');
}
// put a student into a group and right after its last member
function joinGrp(s, k) {
  s.grp = k; if (!k) return;
  var arr = DB.students.filter(function (x) { return x.id != s.id; }), last = -1;
  arr.forEach(function (x, i) { if (x.grp == k) last = i; });
  arr.splice(last + 1, 0, s); DB.students = arr;
}
function ordFn() {
  var g = groups(), idx = {}, first = {};
  DB.students.forEach(function (s, i) { idx[s.id] = i; var k = g[s.id]; if (k != null && first[k] == null) first[k] = i; });
  var man = DB.settings && DB.settings.manual;
  return function (a, b) {
    if (a.kind != b.kind) return a.kind < b.kind ? -1 : 1;
    if (man) return idx[a.id] - idx[b.id];
    var ka = g[a.id] != null ? first[g[a.id]] : idx[a.id], kb = g[b.id] != null ? first[g[b.id]] : idx[b.id];
    return ka - kb || idx[a.id] - idx[b.id];
  };
}
function act(kind) { return DB.students.filter(function (s) { return s.active && (!kind || s.kind == kind); }).sort(ordFn()); }
function slotsOf(sid) { return DB.schedule.filter(function (c) { return c.sids.indexOf(sid) >= 0; }); }
function L(sid) { return DB.lessons[sid] || (DB.lessons[sid] = {}); }
function price(s) { return s.pkg == 'n' && s.n ? s.fee / s.n : 0; }
// fill planned lessons from the weekly schedule (never overwrites existing days); from = first date allowed
function fillFrom(sid, m, from) {
  var sl = slotsOf(sid); if (!sl.length) return 0;
  var ds = {}; sl.forEach(function (c) { ds[c.day] = 1; });
  var l = L(sid), n = 0, dn = daysIn(m);
  for (var i = 1; i <= dn; i++) { var d = m + '-' + p2(i); if (d < from || l[d] || !ds[dow(d)]) continue; l[d] = 'p'; n++; }
  return n;
}
function hasMonth(sid, m) { var l = DB.lessons[sid]; if (!l) return false; for (var d in l) if (d.slice(0, 7) == m) return true; return false; }
function autoFill(m) {
  return; // months are filled only with the "Cədvəldən doldur" button
  if (m < ym(new Date())) return;
  var ch = 0;
  act().forEach(function (s) { if (!hasMonth(s.id, m)) ch += fillFrom(s.id, m, m == ym(new Date()) ? today() : m + '-01'); });
  if (ch) mark('lessons');
}
// after the schedule changes: planned (not yet done) future lessons are rebuilt from the new schedule
function rebuild(sids) {
  var t = today(), m = ym(new Date());
  sids.forEach(function (sid) {
    var l = L(sid), had = {}; for (var d in l) { had[d.slice(0, 7)] = 1; if (d >= t && l[d] == 'p') delete l[d]; }
    [m, addM(m, 1)].forEach(function (mm) { if (had[mm]) fillFrom(sid, mm, t); });
  });
  mark('lessons');
}
// payment status of every lesson + balance (FIFO: each payment covers the earliest unpaid lessons)
function payInfo(sid) {
  var s = S(sid), l = DB.lessons[sid] || {}, from = (DB.settings && DB.settings.payFrom) || '2000-01-01';
  var ps = DB.payments.filter(function (p) { return p.sid == sid; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var mpaid = {}, np = ps.filter(function (p) { return p.cover != 'm'; });
  ps.forEach(function (p) { if (p.cover == 'm') mpaid[p.month || p.date.slice(0, 7)] = 1; });
  var ds = Object.keys(l).filter(function (d) { return d >= from && l[d][0] != 'c' && l[d] != 'x'; }).sort();
  var tag = {}, q = [], t = today();
  ds.forEach(function (d) {
    var o = l[d][1];
    if (o == '1') tag[d] = 1; else if (o == '0') tag[d] = 0;
    else if (DB.settings.manualPaid) tag[d] = 0;
    else if (s && s.pkg == 'm') tag[d] = mpaid[d.slice(0, 7)] ? 1 : 0;
    else q.push(d);
  });
  // each payment covers the next N lessons starting from the payment day (lessons before the first payment: unknown, no mark)
  var back = function (d) { return d; };
  var cov = {}, extra = 0, first = np.length ? back(np[0].date) : null;
  np.forEach(function (p) {
    var n = +p.cover || 0, b = back(p.date);
    for (var i = 0; i < q.length && n > 0; i++) if (q[i] >= b && !cov[q[i]]) { cov[q[i]] = 1; n--; }
    extra += n;
  });
  var owe = 0, left = extra;
  q.forEach(function (d) {
    if (cov[d]) { tag[d] = 1; if (l[d][0] == 'p' && d >= t) left++; }
    else if (first && d < first) { /* before the first recorded payment */ }
    else { tag[d] = 0; if (d <= t) owe++; }
  });
  return { tag: tag, left: left, owe: owe, mpaid: mpaid, last: ps[ps.length - 1] };
}
function status(s) {
  var pi = payInfo(s.id), m = ym(new Date());
  if (s.pkg == 'm') {
    var has = Object.keys(DB.lessons[s.id] || {}).some(function (d) { return d.slice(0, 7) == m && DB.lessons[s.id][d] != 'x'; });
    if (pi.mpaid[m]) return { cls: 'g', txt: MON[+m.slice(5) - 1] + ' ödənilib', bad: false, pi: pi };
    return { cls: 'r', txt: MON[+m.slice(5) - 1] + ' ödənməyib', bad: has || DB.schedule.some(function (c) { return c.sids.indexOf(s.id) >= 0; }), pi: pi };
  }
  var np = DB.payments.filter(function (p) { return p.sid == s.id && p.cover != 'm'; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var l = DB.lessons[s.id] || {}, from = (DB.settings && DB.settings.payFrom) || '2000-01-01';
  if (!np.length) {
    var dn = Object.keys(l).filter(function (d) { return d >= from && l[d][0] == 'd'; }).length;
    return { cls: dn ? 'r' : '', txt: 'Ödəniş yazılmayıb', bad: dn > 0, pi: pi };
  }
  // the last package starts on the last (full) payment day; small part-payments after it add to it
  var i0 = np.length - 1; while (i0 > 0 && s.n && +np[i0].cover < s.n * 0.6) i0--;
  var start = np[i0].date, total = 0; for (var i = i0; i < np.length; i++) total += +np[i].cover || 0;
  var done = Object.keys(l).filter(function (d) { return d >= start && l[d][0] == 'd'; }).length, left = total - done;
  var base = 'keçib ' + done + '/' + total;
  if (left < 0) return { cls: 'r', txt: base + ' · ' + (-left) + ' ödənməyib', bad: true, pi: pi };
  if (left == 0) return { cls: 'o', txt: base + ' · ödəniş vaxtı', bad: true, pi: pi };
  return { cls: left == 1 ? 'o' : 'g', txt: base + ' · qalıb ' + left, bad: false, warn: left == 1, pi: pi };
}
function wa(phone, text) {
  var d = String(phone || '').replace(/\D/g, ''); if (!d) return '';
  if (d.length == 9) d = '994' + d; if (d.length == 10 && d[0] == '0') d = '994' + d.slice(1);
  return 'https://wa.me/' + d + '?text=' + encodeURIComponent(text || '');
}

// ---------- shell ----------
function shell() {
  $('app').innerHTML = '<header><img src="logo.png" alt=""><b>Manager</b><span class="sync" id="sync"></span><button onclick="settings()">⚙</button></header>' +
    '<nav>' + TABS.map(function (t) { return '<button id="t_' + t[0] + '" onclick="go(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</nav><main id="main"></main>';
}
function go(t) {
  if (t != 'les' && UI.selMode) { UI.selMode = false; UI.sel = {}; selBar(); }
  TAB = t; try { localStorage.setItem('dm_mtab', t); } catch (e) {}
  TABS.forEach(function (x) { $('t_' + x[0]).className = x[0] == t ? 'on' : ''; });
  LASTV = ''; render(); window.scrollTo(0, 0);
}
var LASTV = '';
// ---------- BIRTHDAYS ----------
function bdays(maxDays) {
  var t = pd(today()), out = [];
  DB.students.forEach(function (s) {
    if (!s.active || !/^\d{4}-\d\d-\d\d$/.test(s.dob || '')) return;
    var b = s.dob.split('-'), nx = new Date(t.getFullYear(), +b[1] - 1, +b[2]);
    if (nx < t) nx = new Date(t.getFullYear() + 1, +b[1] - 1, +b[2]);
    var dd = Math.round((nx - t) / 864e5);
    if (dd <= maxDays) out.push({ s: s, d: dd, date: iso(nx), age: nx.getFullYear() - +b[0] });
  });
  return out.sort(function (a, b) { return a.d - b.d; });
}
function bdMsgS(s) { return 'Ad günün mübarək, ' + s.first + '! 🎉🎂\nSənə möhkəm cansağlığı, uğurlar və bütün imtahanlarda yüksək nəticələr arzulayırıq!\nDIGIMATH ailəsi 💙'; }
function bdMsgP(s) { return 'Salam' + (s.parent ? ', ' + s.parent : '') + '! ' + s.first + '-ın ad günü mübarək olsun! 🎉 Ona uğurlar və yüksək nəticələr arzulayırıq. DIGIMATH'; }
function bdBanner() {
  return bdays(1).map(function (x) {
    var s = x.s, td = x.d == 0, w1 = wa(s.phone, bdMsgS(s)), w2 = wa(s.pphone, bdMsgP(s)), d = pd(x.date);
    return '<div class="bdc' + (td ? ' td' : '') + '"><div class="t">' + (td ? '🎉 BU GÜN AD GÜNÜDÜR' : '🎂 SABAH AD GÜNÜDÜR') + ' · ' + d.getDate() + ' ' + MON[d.getMonth()].toUpperCase() + '</div>' +
      '<div class="n">' + esc(nm(s)) + '</div><div class="s">' + x.age + ' yaşı tamam ' + (td ? 'oldu' : 'olur') + '</div><div class="row" style="margin-top:8px">' +
      (w1 ? '<a class="btn" style="background:#25D366;color:#fff;flex:1;text-align:center" target="_blank" href="' + w1 + '">💬 Şagirdi təbrik et</a>' : '') +
      (w2 ? '<a class="btn" style="background:#fff;border:1px solid #d5d9e4;flex:1;text-align:center" target="_blank" href="' + w2 + '">💬 Valideynə yaz</a>' : '') + '</div></div>';
  }).join('');
}
// re-drawing keeps the place you were working on (page and table scroll); only a new tab/month jumps to today
function render() {
  var f = { home: vHome, les: vLes, pay: vPay, stu: vStu, sch: vSch, money: vMoney, rec: vRec }[TAB];
  var key = TAB + '|' + UI.ym + '|' + (UI.sids || []).join(','), same = key == LASTV, g0 = document.querySelector('.gw');
  var wy = window.scrollY, gt = g0 ? g0.scrollTop : 0, gl = g0 ? g0.scrollLeft : 0;
  $('main').innerHTML = bdBanner() + f();
  if (TAB == 'rec') Array.prototype.forEach.call(document.querySelectorAll('.rcn'), function (t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; });
  var g = document.querySelector('.gw');
  if (same) { window.scrollTo(0, wy); if (g) { g.scrollTop = gt; g.scrollLeft = gl; } }
  else if (TAB == 'les' && g) { var th = g.querySelector('th.td'); if (th) g.scrollLeft = Math.max(0, th.offsetLeft - 200); }
  LASTV = key;
}
function sheet(h) { $('sheet').innerHTML = h; $('sheet').style.display = 'block'; $('bg').style.display = 'block'; }
function closeSheet() { $('sheet').style.display = 'none'; $('bg').style.display = 'none'; }
document.addEventListener('click', function (e) { if (e.target.id == 'bg') closeSheet(); });
function monthNav(fn) {
  return '<div class="row" style="margin-bottom:10px"><button class="btn" onclick="UI.ym=addM(UI.ym,-1);' + fn + '()">‹</button><h2 style="margin:0;min-width:170px;text-align:center">' + ymName(UI.ym) + '</h2><button class="btn" onclick="UI.ym=addM(UI.ym,1);' + fn + '()">›</button>' +
    (UI.ym != ym(new Date()) ? '<button class="btn sm" onclick="UI.ym=ym(new Date());' + fn + '()">Bu ay</button>' : '') + '</div>';
}

// ---------- HOME ----------
function slotOf(sid, d) { var w = dow(d); return DB.schedule.filter(function (c) { return c.day == w && c.sids.indexOf(sid) >= 0; })[0]; }
function vHome() {
  var t = today(), m = ym(new Date());
  autoFill(m);
  var groups = {};
  act().forEach(function (s) {
    var v = (DB.lessons[s.id] || {})[t]; if (!v || v == 'x') return;
    var c = slotOf(s.id, t), k = c ? c.t + '|' + c.id : '99|' + s.id;
    (groups[k] = groups[k] || { t: c ? c.t : '—', title: c ? c.title : '', list: [] }).list.push({ s: s, v: v });
  });
  var gk = Object.keys(groups).sort();
  var inc = monthIncome(m), exp = monthExp(m);
  var bad = act().filter(function (s) { return payState(s, m).k == 'wait'; }).map(function (s) { return { s: s }; });
  var h = '<div class="kpi"><div><b>' + gk.reduce(function (a, k) { return a + groups[k].list.length; }, 0) + '</b><span>bu gün dərs (şagird)</span></div>' +
    '<div><b>' + money(inc) + '</b><span>' + MON[new Date().getMonth()] + ' gəliri</span></div>' +
    '<div><b>' + money(inc - exp) + '</b><span>gəlir − xərc</span></div>' +
    '<div><b>' + act('s').length + '</b><span>aktiv şagird</span></div></div>';
  h += '<div class="card"><h3>Bu gün · ' + dName(t) + ', ' + WD[dow(t)] + '</h3>' + (gk.length ? gk.map(function (k) {
    var g = groups[k];
    return '<div class="li"><span class="tm">' + esc(g.t) + '</span><div class="sp">' + g.list.map(function (x) {
      return '<button class="btn sm ' + (x.v[0] == 'd' ? 'g' : x.v[0] == 'c' ? '' : 'o') + '" style="margin:2px" onclick="lesAct(\'' + x.s.id + '\',\'' + t + '\')">' + (x.v[0] == 'd' ? '✓ ' : x.v[0] == 'c' ? '✕ ' : '') + esc(nm(x.s)) + '</button>';
    }).join('') + (g.title ? ' <span class="pill">' + esc(g.title) + '</span>' : '') + '</div></div>';
  }).join('') : '<div class="muted">Bu gün dərs yoxdur.</div>') + '<div class="muted" style="margin-top:6px">Dərs bitəndə ada toxunun → "Keçildi".</div></div>';
  h += '<div class="card"><h3>' + MON[+m.slice(5) - 1] + ' üçün ödəniş gözlənilir</h3>' + (bad.length ? bad.map(function (x) {
    var s = x.s;
    return '<div class="li"><div class="sp"><b>' + esc(nm(s)) + '</b><br><span class="pill o">' + (function (x) { return x.last ? paidTill(s, x.last) : 'ödəniş qeydi yoxdur'; })(payState(s, m)) + '</span> <span class="muted">' + money(s.fee) + (s.pkg == 'n' && s.n ? ' · ' + s.n + ' dərs' : ' · aylıq') + '</span></div>' +
      payMsgBtn(s, m, 1) + '<button class="btn sm p" onclick="payDlg(\'' + s.id + '\')">Ödənişi qeyd et</button></div>';
  }).join('') : '<div class="muted">Hamı ödəyib 👍</div>') + '</div>';
  var up = bdays(45);
  h += '<div class="card"><h3>🎂 Yaxın ad günləri</h3>' + (up.length ? up.map(function (x) { var d = pd(x.date); return '<div class="li"><span class="sp">' + esc(nm(x.s)) + ' <span class="muted">· ' + x.age + ' yaş</span></span><b>' + d.getDate() + ' ' + MONS[d.getMonth()] + (x.d == 0 ? ' · bu gün' : x.d == 1 ? ' · sabah' : ' · ' + x.d + ' gün sonra') + '</b></div>'; }).join('') : '<div class="muted">Yaxın 45 gündə ad günü yoxdur.</div>') + '</div>';
  var noData = !DB.students.length ? '<div class="card"><h3>Məlumat yoxdur</h3><p class="muted">Köhnə cədvəldən hazırlanmış faylı yükləyin (⚙ → Məlumat yüklə).</p><button class="btn p" onclick="settings()">⚙ Ayarlar</button></div>' : '';
  return noData + h;
}

// ---------- LESSONS ----------
var RW = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
function vLes() {
  autoFill(UI.ym);
  var m = UI.ym, t = today(), dn = daysIn(m);
  var list = DB.students.filter(function (s) { return (s.active && (slotsOf(s.id).length || hasMonth(s.id, m))) || (!s.active && hasMonth(s.id, m)); })
    .sort(ordFn());
  var F = UI.sids || []; if (F.length) list = list.filter(function (s) { return F.indexOf(s.id) >= 0; });
  var h = monthNav('render') + '<div class="card"><div class="row"><button class="btn' + (F.length ? ' o' : '') + '" onclick="filtDlg()">👥 ' + (F.length ? F.length + ' şagird seçilib' : 'Bütün şagirdlər') + ' ▾</button>' + (F.length ? '<button class="btn sm" onclick="UI.sids=[];saveF();render()">✕ Hamısını göstər</button>' : '') + '<span class="sp"></span>' +
    '<button class="btn sm' + (UI.selMode ? ' o' : '') + '" onclick="selMode()">' + (UI.selMode ? '✓ Seçim rejimi açıqdır' : '☑ Bir neçə gün seç') + '</button><button class="btn sm" onclick="refill()">↻ Cədvəldən doldur</button></div>' +
    '<div class="leg"><span><i style="background:var(--y)"></i>planlı</span><span><i style="background:var(--g)"></i>keçildi</span><span><i style="background:#cfd3dc"></i>ləğv</span>' +
    '<span><i style="background:#fff;border-bottom:3px solid #16803c"></i>ödənilib</span><span><i style="background:#fff;border-bottom:3px solid var(--r)"></i>ödənməyib</span></div></div>';
  if (!list.length) return h + '<div class="card muted">Bu ay üçün dərs yoxdur.</div>';
  h += '<div class="card" style="padding:0"><div class="gw"><table class="gt"><tr><th class="gn">Ad</th>';
  for (var i = 1; i <= dn; i++) { var d = m + '-' + p2(i), w = dow(d); h += '<th class="' + (w > 5 ? 'we ' : '') + (d == t ? 'td' : '') + '"><span>' + RW[w] + '</span>' + i + '</th>'; }
  h += '</tr>';
  var GR = groups();
  list.forEach(function (s) {
    var l = DB.lessons[s.id] || {}, pi = payInfo(s.id), st = s.active ? status(s) : null, pays = {}, gc = GR[s.id] != null ? GCOL[GR[s.id] % GCOL.length] : '';
    DB.payments.forEach(function (p) { if (p.sid == s.id && p.date.slice(0, 7) == m) pays[p.date] = (pays[p.date] || 0) + (+p.amt || 0); });
    h += '<tr data-sid="' + s.id + '"><td class="gn"' + (gc ? ' style="background:' + gc + '"' : '') + ' onclick="stuDlg(\'' + s.id + '\')"><span class="hd" title="Sürüşdür" onpointerdown="dragStart(event,\'' + s.id + '\')" onclick="event.stopPropagation()">⠿</span><b>' + esc(nm(s)) + '</b><small>' + esc(s.exam || '') + '</small></td>';
    for (var i = 1; i <= dn; i++) {
      var d = m + '-' + p2(i), v = l[d] == 'x' ? '' : l[d], w = dow(d), c = v ? (v[0] == 'd' ? 'cd' : v[0] == 'c' ? 'cc' : 'cp') : '';
      var tg = v && v[0] != 'c' && pi.tag[d] !== undefined ? (pi.tag[d] ? ' pd' : ' np') : '';
      h += '<td class="gc ' + c + tg + (UI.sel && UI.sel[s.id + '|' + d] ? ' sel' : '') + (w > 5 ? ' we' : '') + (d == t ? ' td' : '') + '" onclick="cellAct(\'' + s.id + '\',\'' + d + '\',this)"' + '>' + (v ? i : '') + '</td>';
    }
    h += '</tr>';
  });
  return h + '</table></div></div>';
}
// drag the ⠿ handle up/down to change the order of students (works with mouse and finger)
var DRG = null;
function dragStart(e, sid) {
  e.preventDefault(); e.stopPropagation();
  var tr = e.target.closest('tr'), gw = document.querySelector('.gw');
  DRG = { sid: sid, tr: tr, gw: gw, over: null, after: false, x: e.clientX };
  tr.classList.add('drg');
  document.addEventListener('pointermove', dragMove, { passive: false });
  document.addEventListener('pointerup', dragEnd); document.addEventListener('pointercancel', dragEnd);
}
function dragMove(e) {
  if (!DRG) return; e.preventDefault();
  var r = DRG.gw.getBoundingClientRect();
  if (e.clientY < r.top + 40) DRG.gw.scrollTop -= 12; else if (e.clientY > r.bottom - 40) DRG.gw.scrollTop += 12;
  var el = document.elementFromPoint(r.left + 40, e.clientY), tr = el && el.closest && el.closest('tr[data-sid]');
  if (DRG.over) DRG.over.classList.remove('dbefore', 'dafter');
  if (!tr || tr == DRG.tr) { DRG.over = null; return; }
  var b = tr.getBoundingClientRect(); DRG.after = e.clientY > b.top + b.height / 2;
  tr.classList.add(DRG.after ? 'dafter' : 'dbefore'); DRG.over = tr;
}
function dragEnd() {
  document.removeEventListener('pointermove', dragMove); document.removeEventListener('pointerup', dragEnd); document.removeEventListener('pointercancel', dragEnd);
  var d = DRG; DRG = null; if (!d) return;
  d.tr.classList.remove('drg'); if (!d.over) return;
  d.over.classList.remove('dbefore', 'dafter');
  var target = d.over.getAttribute('data-sid');
  if (S(target).kind != S(d.sid).kind) { toast('Müəllim kursu və şagirdlər ayrıca qalır'); return; }
  var all = DB.students.slice().sort(ordFn()), mv = all.filter(function (s) { return s.id == d.sid; })[0];
  all = all.filter(function (s) { return s.id != d.sid; });
  var i = all.findIndex(function (s) { return s.id == target; }); all.splice(i + (d.after ? 1 : 0), 0, mv);
  DB.students = all; DB.settings.manual = 1; mark('students'); mark('settings'); render();
}
function cellAct(sid, d, el) { if (UI.selMode) { selToggle(sid, d, el); return; } var cv = (DB.lessons[sid] || {})[d]; if (cv && cv != 'x') lesAct(sid, d); else sheet('<h3>' + dName(d) + ', ' + WD[dow(d)] + ' · ' + esc(nm(S(sid))) + '</h3><div class="muted">Bu gün dərs yoxdur.</div>' +
  '<button class="btn o act" onclick="setL(\'' + sid + '\',\'' + d + '\',\'p\')">+ Dərs əlavə et (planlı)</button><button class="btn g act" onclick="setL(\'' + sid + '\',\'' + d + '\',\'d\')">✓ Dərs keçildi</button>' +
  '<button class="btn act" onclick="closeSheet()">Bağla</button>'); }
// several days at once: tap cells to select, then one action for all of them
function selMode() { UI.selMode = !UI.selMode; UI.sel = {}; selBar(); render(); }
function selToggle(sid, d, el) {
  var k = sid + '|' + d; if (UI.sel[k]) { delete UI.sel[k]; el.classList.remove('sel'); } else { UI.sel[k] = 1; el.classList.add('sel'); }
  selBar();
}
function selBar() {
  var b = $('selbar'), n = UI.selMode ? Object.keys(UI.sel || {}).length : 0;
  if (!UI.selMode) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'selbar'; document.body.appendChild(b); }
  b.innerHTML = '<div class="sbt">' + (n ? n + ' gün seçilib' : 'Günlərə toxunub seçin') + '</div><div class="sbb">' +
    '<button class="btn g" onclick="selDo(\'d\')">✓ Keçildi</button><button class="btn o" onclick="selDo(\'p\')">○ Planlı</button><button class="btn" onclick="selDo(\'c\')">✕ Ləğv</button>' +
    '<button class="btn" style="color:#16803c" onclick="selDo(\'1\')">Ödənilib</button><button class="btn r" onclick="selDo(\'0\')">Ödənməyib</button><button class="btn r" onclick="selDo(\'x\')">Sil</button><button class="btn" onclick="selMode()">Bağla</button></div>';
}
function selDo(a) {
  var ks = Object.keys(UI.sel || {}); if (!ks.length) { toast('Əvvəlcə günləri seçin'); return; }
  if (a == 'x' && !confirm(ks.length + ' gün silinsin?')) return;
  // (a deleted day is kept as 'x' so the schedule never puts it back)
  ks.forEach(function (k) {
    var p = k.split('|'), l = L(p[0]), v = l[p[1]] == 'x' ? '' : (l[p[1]] || '');
    if (a == 'x') l[p[1]] = 'x';
    else if (a == '1' || a == '0') { if (v) l[p[1]] = v[0] + a; }
    else l[p[1]] = a + (v[1] || '');
  });
  mark('lessons'); UI.sel = {}; selBar(); toast(ks.length + ' gün yeniləndi'); render();
}
// filter: tick several students (or a whole group) to see only them
function saveF() { try { localStorage.setItem('dm_mfilt', JSON.stringify(UI.sids || [])); } catch (e) {} }
function filtDlg() {
  var sel = UI.sids || [], gr = {}; DB.students.forEach(function (s) { if (s.active && s.grp) (gr[s.grp] = gr[s.grp] || []).push(s); });
  sheet('<h3>👥 Kimləri göstərim?</h3>' +
    (Object.keys(gr).length ? '<div class="muted">Qruplar:</div><div class="chips" style="margin:6px 0 10px">' + Object.keys(gr).map(function (k) { return '<button style="background:' + gcol(gr[k][0]) + '" onclick="filtGrp(\'' + k + '\')">' + esc(gr[k].map(function (s) { return s.first; }).join(', ')) + '</button>'; }).join('') + '</div>' : '') +
    '<div class="row" style="margin-bottom:6px"><button class="btn sm" onclick="filtAll(1)">Hamısını seç</button><button class="btn sm" onclick="filtAll(0)">Heç birini</button></div>' +
    '<div id="fl" style="max-height:50vh;overflow:auto;border:1px solid #eef0f5;border-radius:10px;padding:6px">' + act().map(function (s) {
      return '<label style="display:flex;gap:10px;align-items:center;margin:2px 0;padding:6px;border-radius:8px;font-size:15px;color:var(--t);background:' + (s.grp ? gcol(s) : 'transparent') + '"><input type="checkbox" class="cb" style="width:20px;height:20px" value="' + s.id + '"' + (sel.indexOf(s.id) >= 0 ? ' checked' : '') + '> ' + esc(nm(s)) + '</label>';
    }).join('') + '</div>' +
    '<button class="btn p act" onclick="filtApply()">Göstər</button><button class="btn act" onclick="closeSheet()">Bağla</button>');
}
function filtBoxes() { return Array.prototype.slice.call(document.querySelectorAll('#fl input[type=checkbox]')); }
function filtAll(v) { filtBoxes().forEach(function (b) { b.checked = !!v; }); }
function filtGrp(k) { var ids = DB.students.filter(function (s) { return s.grp == k; }).map(function (s) { return s.id; }); filtBoxes().forEach(function (b) { b.checked = ids.indexOf(b.value) >= 0; }); }
function filtApply() { var v = filtBoxes().filter(function (b) { return b.checked; }).map(function (b) { return b.value; }); UI.sids = v.length == act().length ? [] : v; saveF(); closeSheet(); render(); }
function refill() {
  var n = 0, m = UI.ym, from = m == ym(new Date()) ? today() : m + '-01';
  if (m < ym(new Date())) { toast('Keçmiş ay doldurulmur'); return; }
  act().forEach(function (s) { if (!(UI.sids || []).length || UI.sids.indexOf(s.id) >= 0) n += fillFrom(s.id, m, from); });
  if (n) mark('lessons'); toast(n ? n + ' dərs əlavə olundu' : 'Yeni dərs yoxdur — hamısı artıq var'); render();
}
function lesAct(sid, d) {
  var s = S(sid), v = (DB.lessons[sid] || {})[d] || '', pi = payInfo(sid); if (v == 'x') v = '';
  sheet('<h3>' + dName(d) + ', ' + WD[dow(d)] + ' · ' + esc(nm(s)) + '</h3>' +
    '<div class="muted">' + (v ? (v[0] == 'd' ? 'Keçilib' : v[0] == 'c' ? 'Ləğv olunub' : 'Planlı') + (v[0] != 'c' && pi.tag[d] !== undefined ? ' · ' + (pi.tag[d] ? 'ödənilib' : 'ödənməyib') : '') : 'Dərs yoxdur') + '</div>' +
    '<button class="btn g act" onclick="setL(\'' + sid + '\',\'' + d + '\',\'d\')">✓ Dərs keçildi</button>' +
    '<button class="btn o act" onclick="setL(\'' + sid + '\',\'' + d + '\',\'p\')">○ Planlı</button>' +
    '<button class="btn act" onclick="setL(\'' + sid + '\',\'' + d + '\',\'c\')">✕ Ləğv olundu</button>' +
    '<div class="row" style="margin-top:8px"><button class="btn" style="flex:1;color:#16803c" onclick="ovL(\'' + sid + '\',\'' + d + '\',\'1\')">Ödənilib</button><button class="btn r" style="flex:1" onclick="ovL(\'' + sid + '\',\'' + d + '\',\'0\')">Ödənməyib</button></div>' +
    '<button class="btn r act" onclick="delL(\'' + sid + '\',\'' + d + '\')">Bu günü sil</button>' +
    '<button class="btn act" onclick="closeSheet()">Bağla</button>');
}
function setL(sid, d, st) { var l = L(sid); l[d] = st + ((l[d] || '')[1] || ''); mark('lessons'); closeSheet(); render(); }
function ovL(sid, d, o) { var l = L(sid); l[d] = (l[d] && l[d] != 'x' ? l[d][0] : 'p') + o; mark('lessons'); closeSheet(); render(); }
function delL(sid, d) { if (!confirm(dName(d) + ' silinsin?')) return; L(sid)[d] = 'x'; mark('lessons'); closeSheet(); render(); }
function moveL(sid, d) {
  var n = $('mvd').value; if (!n || n == d) return; var l = L(sid);
  if (l[n] && l[n][0] != 'c' && !confirm(dName(n) + ' günü artıq dərs var. Yenə də köçürülsün?')) return;
  l[n] = 'p' + ((l[d] || '')[1] || ''); l[d] = 'c'; mark('lessons'); closeSheet(); toast(dName(d) + ' → ' + dName(n)); render();
}
function addLes(sid) {
  var d = UI.ym == ym(new Date()) ? today() : UI.ym + '-01';
  sheet('<h3>Əlavə dərs · ' + esc(nm(S(sid))) + '</h3><label>Tarix</label><input type="date" id="adl" value="' + d + '">' +
    '<button class="btn p act" onclick="var d=$(\'adl\').value;if(d){L(\'' + sid + '\')[d]=\'p\';mark(\'lessons\');closeSheet();render()}">Əlavə et</button><button class="btn act" onclick="closeSheet()">Bağla</button>');
}

// ---------- PAYMENTS ----------
function payDlg(sid, d, pid) {
  var p = pid ? DB.payments.filter(function (x) { return x.id == pid; })[0] : null, s = S(p ? p.sid : sid);
  d = p ? p.date : (d || today());
  var amt = p ? p.amt : (s.fee || ''), cov = p ? p.cover : (s.pkg == 'm' ? 'm' : (s.n || 8)), mo = p ? (p.month || p.date.slice(0, 7)) : d.slice(0, 7);
  sheet('<h3>₼ ' + (p ? 'Ödənişi düzəlt' : 'Ödəniş aldım') + ' · ' + esc(nm(s)) + '</h3>' +
    '<div class="grid2"><div><label>Tarix</label><input type="date" id="pyd" value="' + d + '"></div><div><label>Məbləğ (₼)</label><input id="pya" inputmode="decimal" value="' + amt + '" oninput="pyAuto()"></div></div>' +
    '<label>Neçə dərsi əhatə edir?</label><div class="chips" id="pyc">' + [4, 6, 8, 12].map(function (n) { return '<button data-v="' + n + '" onclick="pyPick(this)">' + n + ' dərs</button>'; }).join('') +
    '<button data-v="m" onclick="pyPick(this)">Bütün ay</button></div>' +
    '<div class="grid2"><div><label>Başqa say</label><input id="pyn" inputmode="numeric" placeholder="dərs sayı" oninput="pyN()"></div><div id="pymw"><label>Hansı ay üçün</label><input type="month" id="pym" value="' + mo + '"></div></div>' +
    '<label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:14px;color:var(--t)"><input type="checkbox" class="cb" id="pyr"' + (p && p.rc ? ' checked' : '') + '> Qəbz göndərilib</label>' +
    '<label>Qeyd</label><input id="pyx" value="' + esc(p ? p.note : '') + '">' +
    '<div class="muted" id="pyh" style="margin-top:8px"></div>' +
    '<button class="btn p act" onclick="paySave(\'' + s.id + '\',\'' + (pid || '') + '\')">Yadda saxla</button>' +
    (p ? '<button class="btn r act" onclick="payDel(\'' + pid + '\')">🗑 Ödənişi sil</button>' : '') + '<button class="btn act" onclick="closeSheet()">Bağla</button>');
  $('sheet').setAttribute('data-sid', s.id);
  pySet(String(cov));
}
var PYC = '8';
function pySet(v) {
  PYC = v; var f = 0;
  Array.prototype.forEach.call($('pyc').querySelectorAll('button'), function (b) { var on = b.getAttribute('data-v') == v; b.className = on ? 'on' : ''; if (on) f = 1; });
  $('pyn').value = f || v == 'm' ? '' : v; $('pymw').style.visibility = v == 'm' ? 'visible' : 'hidden';
  var s = S($('sheet').getAttribute('data-sid'));
  $('pyh').textContent = 'Ödənilən dərsləri Dərslər bölməsində "Ödənilib" ilə qeyd edin.';
}
function pyPick(b) { pySet(b.getAttribute('data-v')); }
function pyN() { var n = parseInt($('pyn').value, 10); if (n > 0) { PYC = String(n); Array.prototype.forEach.call($('pyc').querySelectorAll('button'), function (b) { b.className = b.getAttribute('data-v') == String(n) ? 'on' : ''; }); $('pymw').style.visibility = 'hidden'; $('pyh').textContent = 'Növbəti ' + n + ' dərs avtomatik PAID olacaq.'; } }
function pyAuto() { var s = S($('sheet').getAttribute('data-sid')), a = num($('pya').value); if (s.pkg == 'n' && s.fee && s.n && a > 0 && PYC != 'm') pySet(String(coverOf(s, a))); }
function paySave(sid, pid) {
  var a = num($('pya').value), d = $('pyd').value; if (!a || !d) { toast('Tarix və məbləğ yazın'); return; }
  var o = { id: pid || uid('p'), sid: sid, date: d, amt: a, cover: PYC == 'm' ? 'm' : +PYC, month: PYC == 'm' ? ($('pym').value || d.slice(0, 7)) : d.slice(0, 7), rc: $('pyr').checked, note: $('pyx').value };
  if (pid) DB.payments = DB.payments.map(function (x) { return x.id == pid ? o : x; }); else DB.payments.push(o);
  mark('payments'); closeSheet(); toast('Ödəniş yazıldı: ' + money(a)); render();
}
function payDel(pid) { if (!confirm('Ödəniş silinsin?')) return; DB.payments = DB.payments.filter(function (x) { return x.id != pid; }); mark('payments'); closeSheet(); render(); }
function payList(sid) {
  var ps = DB.payments.filter(function (p) { return p.sid == sid; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  sheet('<h3>Ödənişlər · ' + esc(nm(S(sid))) + '</h3>' + (ps.length ? ps.map(function (p) {
    return '<div class="li" style="cursor:pointer" onclick="payDlg(null,null,\'' + p.id + '\')"><span class="tm" style="min-width:70px">' + dShort(p.date) + '</span><b class="sp">' + money(p.amt) + '</b><span class="muted">' + (p.cover == 'm' ? ymName(p.month) : p.cover + ' dərs') + '</span>' + (p.rc ? ' <span class="pill g">qəbz ✓</span>' : '') + '</div>';
  }).join('') : '<div class="muted">Ödəniş yoxdur.</div>') + '<button class="btn p act" onclick="payDlg(\'' + sid + '\')">+ Yeni ödəniş</button><button class="btn act" onclick="closeSheet()">Bağla</button>');
}
// WhatsApp reminder to the parent: "<Month> ayı üçün ödəniş vaxtıdır, məbləğ: X ₼"
function payMsg(s, m) {
  var mon = MON[+m.slice(5) - 1];
  if (s.kind == 't') return 'Salam, ' + s.first + ' xanım! ' + mon + ' ayı üçün kurs ödənişinin vaxtı çatıb. Ödəniş məbləği: ' + money(s.fee) + '. Təşəkkür edirik! DIGIMATH';
  return 'Salam' + (s.parent ? ', ' + s.parent : '') + '! ' + s.first + ' üçün ' + mon + ' ayının ödəniş vaxtı çatıb. Ödəniş məbləği: ' + money(s.fee) + (s.pkg == 'n' && s.n ? ' (' + s.n + ' dərs)' : '') + '. Təşəkkür edirik! DIGIMATH';
}
// no phone saved → WhatsApp opens with the text and you pick the contact yourself
function payMsgBtn(s, m, ic) {
  if (!s.fee) return '';
  var u = wa(s.kind == 't' ? (s.phone || s.pphone) : (s.pphone || s.phone), payMsg(s, m)) || 'https://wa.me/?text=' + encodeURIComponent(payMsg(s, m));
  return '<a class="btn sm" style="background:#25D366;color:#fff" target="_blank" href="' + u + '" title="WhatsApp ödəniş xatırlatması">' + (ic ? '💬 Xatırlat' : '💬 Mesaj göndər') + '</a>';
}
function toggleRc(pid) { DB.payments.forEach(function (p) { if (p.id == pid) p.rc = !p.rc; }); mark('payments'); render(); }
function initials(s) { return ((s.first || '?')[0] + ((s.last || '')[0] || '')).toUpperCase(); }
function gcol(s) { var g = groups()[s.id]; return g != null ? GCOL[g % GCOL.length] : '#EEF1FB'; }
function vPay() {
  var m = UI.ym, f = UI.pf || 'all';
  var list = DB.students.filter(function (s) { return s.active || DB.payments.some(function (p) { return p.sid == s.id && pM(p) == m; }); }).sort(ordFn());
  var rows = list.map(function (s) { var ps = DB.payments.filter(function (p) { return p.sid == s.id && pM(p) == m; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); return { s: s, ps: ps }; });
  var got = rows.reduce(function (a, r) { return a + r.ps.reduce(function (x, p) { return x + (+p.amt || 0); }, 0); }, 0);
  rows.forEach(function (r) { r.st = payState(r.s, m); });
  var due = rows.reduce(function (a, r) { return a + (r.st.k == 'wait' ? (+r.s.fee || 0) : 0); }, 0), exp = got + due;
  var nPaid = rows.filter(function (r) { return r.st.k == 'ok'; }).length, nWait = rows.filter(function (r) { return r.st.k == 'wait'; }).length, nNo = rows.filter(function (r) { return r.st.k == 'no'; }).length;
  var pct = exp ? Math.min(100, Math.round(got / exp * 100)) : 0;
  var h = monthNav('render') + '<div class="psum"><div class="sm">' + ymName(m) + ' · yığılıb</div><div class="big">' + money(got) + '</div><div class="pbar"><i style="width:' + pct + '%"></i></div>' +
    '<div class="row" style="justify-content:space-between;font-size:13px"><span>Gözlənilən: ' + money(exp) + '</span><span>Qalıb: ' + money(Math.max(0, exp - got)) + '</span></div></div>' +
    '<div class="chips" style="margin:0 0 10px">' + [['all', 'Hamısı ' + rows.length], ['ok', 'Ödəyib ' + nPaid], ['wait', 'Gözlənilir ' + nWait], ['no', 'Gözlənilmir ' + nNo]].map(function (c) { return '<button class="' + (f == c[0] ? 'on' : '') + '" onclick="UI.pf=\'' + c[0] + '\';render()">' + c[1] + '</button>'; }).join('') + '</div>';
  [['s', 'Şagirdlər'], ['t', 'Müəllimlər kursu']].forEach(function (k) {
    var rs = rows.filter(function (r) { return r.s.kind == k[0] && (f == 'all' || r.st.k == f); });
    if (!rs.length) return;
    h += '<h3 style="margin:14px 2px 6px">' + k[1] + '</h3>' + rs.map(function (r) {
      var s = r.s, ps = r.ps, paid = ps.length, sum = ps.reduce(function (x, p) { return x + (+p.amt || 0); }, 0), rc = paid && ps.every(function (p) { return p.rc; });
      var days = ps.map(function (p) { return +p.date.slice(8); }).join(', ') + ' ' + MONS[+ps.length && +ps[0].date.slice(5, 7) - 1 || 0];
      var stt = paid ? '<span class="pill g">✓ Ödəyib · ' + days + ' · ' + money(sum) + '</span>' : r.st.k == 'wait' ? '<span class="pill o">Gözlənilir · ' + (r.st.last ? paidTill(s, r.st.last) : 'ödəniş qeydi yoxdur') + '</span>' : r.st.k == 'no' ? '<span class="pill">Gözlənilmir · ' + paidTill(s, r.st.last) + '</span>' : '<span class="pill">—</span>';
      var right = paid ? '<button class="pic rcb' + (rc ? ' rcok' : '') + '" title="Qəbz göndərilib?" onclick="rcAll(\'' + s.id + '\')">' + (rc ? '✓ Qəbz' : '🧾 Qəbz') + '</button><button class="pic pl" title="Daha bir ödəniş" onclick="payDlg(\'' + s.id + '\',\'' + (m == ym(new Date()) ? today() : m + '-01') + '\')">＋</button>'
        : r.st.k == 'no' ? '' : (payMsgBtn(s, m, 1) + (s.active ? '<button class="btn sm p" onclick="payDlg(\'' + s.id + '\',\'' + (m == ym(new Date()) ? today() : m + '-01') + '\')">Ödənişi qeyd et</button>' : ''));
      return '<div class="pcard' + (r.st.k == 'wait' ? ' wt' : '') + '"><div class="av" style="background:' + gcol(s) + '">' + esc(initials(s)) + '</div><div class="sp" style="cursor:pointer" onclick="payList(\'' + s.id + '\')"><b>' + esc(nm(s)) + '</b><small>' + (s.fee ? money(s.fee) + (s.pkg == 'n' && s.n ? ' · ' + s.n + ' dərs' : ' · aylıq') : '') + '</small>' + stt + '</div><div class="pact">' + right + '</div></div>';
    }).join('');
  });
  return h;
}
// is a payment expected from this student in month m?  ok = paid for m · no = last paid lesson is in a later month · wait = due
var MOND = ['Yanvara', 'Fevrala', 'Marta', 'Aprelə', 'Maya', 'İyuna', 'İyula', 'Avqusta', 'Sentyabra', 'Oktyabra', 'Noyabra', 'Dekabra'];
function paidTill(s, last) {
  if (s.pkg == 'm' || !(DB.lessons[s.id] || {})[last]) return MON[+last.slice(5, 7) - 1] + ' ayı ödənilib';
  return pd(last).getDate() + ' ' + MOND[+last.slice(5, 7) - 1] + ' qədər ödənilib';
}
function payState(s, m) {
  if (DB.payments.some(function (p) { return p.sid == s.id && pM(p) == m; })) return { k: 'ok' };
  if (!s.active || !s.fee) return { k: 'none' };
  var pi = payInfo(s.id), last = '';
  Object.keys(pi.tag).forEach(function (d) { if (pi.tag[d] && d > last) last = d; });
  Object.keys(pi.mpaid).forEach(function (mm) { if (mm + '-31' > last) last = mm + '-31'; });
  if (last && last.slice(0, 7) > m) return { k: 'no', last: last };
  return { k: 'wait', last: last };
}
function rcAll(sid) { var m = UI.ym, ps = DB.payments.filter(function (p) { return p.sid == sid && pM(p) == m; }), v = !ps.every(function (p) { return p.rc; }); ps.forEach(function (p) { p.rc = v; }); mark('payments'); toast(v ? 'Qəbz göndərilib ✓' : 'Qəbz: göndərilməyib'); render(); }
// ---------- STUDENTS ----------
function vStu() {
  var q = UI.q.toLowerCase();
  var list = DB.students.filter(function (s) { return (UI.sk == 'x' ? !s.active : s.active && s.kind == UI.sk) && (!q || (nm(s) + ' ' + s.parent + ' ' + s.exam + ' ' + s.school + ' ' + s.phone + ' ' + s.pphone).toLowerCase().indexOf(q) >= 0); }).sort(ordFn());
  var h = '<div class="card"><div class="row"><div class="chips">' + [['s', 'Şagirdlər'], ['t', 'Müəllimlər kursu'], ['x', 'Kursu bitənlər']].map(function (k) {
    return '<button class="' + (UI.sk == k[0] ? 'on' : '') + '" onclick="UI.sk=\'' + k[0] + '\';render()">' + k[1] + ' (' + DB.students.filter(function (s) { return k[0] == 'x' ? !s.active : s.active && s.kind == k[0]; }).length + ')</button>';
  }).join('') + '</div><span class="sp"></span><button class="btn p" onclick="stuDlg()">+ Yeni</button></div>' +
    '<input placeholder="Axtar: ad, valideyn, telefon, imtahan, məktəb…" value="' + esc(UI.q) + '" oninput="UI.q=this.value;var p=this.selectionStart;render();var i=document.querySelector(\'#main input\');i.focus();i.setSelectionRange(p,p)" style="margin-top:10px"></div>';
  if (!list.length) return h + '<div class="card muted">Siyahı boşdur.</div>';
  var tel = function (v) { return v ? '<a href="tel:' + esc(String(v).replace(/[^\d+]/g, '')) + '" onclick="event.stopPropagation()">' + esc(v) + '</a>' : ''; };
  h += '<div class="card" style="padding:0"><div class="gw"><table class="st2"><tr><th>#</th><th class="gn">Ad, soyad</th><th>Doğum</th><th>Telefon</th><th>Valideyn</th><th>Valideynin tel.</th><th>Sinif</th><th>Məktəb</th><th>İmtahan</th><th>Hədəf</th><th>Dərs günləri</th><th class="num">Məbləğ</th></tr>';
  list.forEach(function (s, i) {
    var sl = slotsOf(s.id), dob = s.dob ? s.dob.split('-').reverse().join('.') : '';
    h += '<tr onclick="stuDlg(\'' + s.id + '\')"><td class="muted">' + (i + 1) + '</td><td class="gn" style="background:' + (groups()[s.id] != null ? gcol(s) : '#fff') + '"><b>' + esc(nm(s)) + '</b></td><td>' + dob + '</td><td>' + tel(s.phone) + '</td><td>' + esc(s.parent) + '</td><td>' + tel(s.pphone) + '</td><td>' + esc(s.grade) + '</td><td>' + esc(s.school) + '</td><td>' + esc(s.exam) + '</td><td>' + esc(s.target) + '</td><td>' +
      sl.map(function (c) { return WDS[c.day] + ' ' + c.t; }).join(', ') + '</td><td class="num">' + (s.fee ? money(s.fee) + (s.pkg == 'm' ? '/ay' : '/' + s.n) : '') + '</td></tr>';
  });
  return h + '</table></div></div>';
}
function stuDlg(id) {
  var s = id ? S(id) : { id: '', first: '', last: '', dob: '', phone: '', parent: '', pphone: '', grade: '', school: '', exam: '', target: '', kind: UI.sk == 't' ? 't' : 's', active: true, fee: '', n: 8, pkg: 'n', note: '' };
  var f = function (k, lb, t) { return '<div><label>' + lb + '</label><input id="f_' + k + '" ' + (t ? 'type="' + t + '" ' : '') + 'value="' + esc(s[k]) + '"></div>'; };
  var sl = id ? slotsOf(id) : [];
  var w1 = s.phone ? wa(s.phone, '') : '', w2 = s.pphone ? wa(s.pphone, '') : '';
  sheet('<h3>' + (id ? esc(nm(s)) : 'Yeni şagird') + '</h3>' +
    (id ? '<div class="row">' + (w2 ? '<a class="btn sm" target="_blank" href="' + w2 + '">WhatsApp valideyn</a>' : '') + (w1 ? '<a class="btn sm" target="_blank" href="' + w1 + '">WhatsApp şagird</a>' : '') + '<button class="btn sm" onclick="payList(\'' + id + '\')">₼ Ödənişlər</button></div>' : '') +
    '<div class="grid2">' + f('first', 'Ad') + f('last', 'Soyad') + f('phone', 'Telefon') + f('dob', 'Doğum tarixi', 'date') + f('parent', 'Valideyn') + f('pphone', 'Valideynin telefonu') + f('grade', 'Sinif') + f('school', 'Məktəb') + f('exam', 'İmtahan / proqram') + f('target', 'Hədəf (universitet)') + '</div>' +
    '<div class="grid2"><div><label>Növ</label><select id="f_kind"><option value="s"' + (s.kind == 's' ? ' selected' : '') + '>Şagird</option><option value="t"' + (s.kind == 't' ? ' selected' : '') + '>Müəllimlər kursu</option></select></div>' +
    '<div><label>Ödəniş qaydası</label><select id="f_pkg"><option value="n"' + (s.pkg == 'n' ? ' selected' : '') + '>Dərs paketi</option><option value="m"' + (s.pkg == 'm' ? ' selected' : '') + '>Aylıq</option></select></div>' +
    f('fee', 'Məbləğ (₼)') + f('n', 'Paketdə dərs sayı') + '</div>' +
    '<label>Qrup (eyni rəng, alt-alta)</label><select id="f_grp">' + grpOpts(s) + '</select>' +
    '<label>Qeyd</label><textarea id="f_note" rows="2">' + esc(s.note) + '</textarea>' +
    (id ? '<label>Cədvəl</label><div class="muted">' + (sl.length ? sl.map(function (c) { return WD[c.day] + ' ' + c.t + (c.title ? ' (' + esc(c.title) + ')' : ''); }).join('<br>') : 'Cədvəldə yoxdur') + '</div>' : '') +
    '<button class="btn p act" onclick="stuSave(\'' + id + '\')">Yadda saxla</button>' +
    (id ? '<button class="btn act" onclick="slotDlg(null,\'' + id + '\')">+ Cədvələ dərs saatı əlavə et</button>' +
      '<button class="btn act" onclick="stuActive(\'' + id + '\')">' + (s.active ? '⏹ Kursu bitirdi (arxivə)' : '▶ Yenidən aktiv et') + '</button>' +
      '<button class="btn r act" onclick="stuDel(\'' + id + '\')">🗑 Tam sil</button>' : '') +
    '<button class="btn act" onclick="closeSheet()">Bağla</button>');
}
function grpOpts(s) {
  var m = {}; DB.students.forEach(function (x) { if (x.grp && x.active) (m[x.grp] = m[x.grp] || []).push(x.first); });
  return '<option value="">— qrup yoxdur —</option>' + Object.keys(m).map(function (k) { return '<option value="' + k + '"' + (s.grp == k ? ' selected' : '') + '>' + esc(m[k].join(', ')) + '</option>'; }).join('') + '<option value="new">+ Yeni qrup</option>';
}
function stuSave(id) {
  var g = function (k) { return $('f_' + k).value.trim(); };
  if (!g('first')) { toast('Ad yazın'); return; }
  var s = id ? S(id) : { id: uid('s'), active: true };
  ['first', 'last', 'phone', 'dob', 'parent', 'pphone', 'grade', 'school', 'exam', 'target', 'kind', 'pkg', 'note'].forEach(function (k) { s[k] = g(k); });
  s.fee = num(g('fee')); s.n = parseInt(g('n'), 10) || 0; if (s.pkg == 'n' && !s.n) s.n = 8;
  if (!id) DB.students.push(s);
  var gv = $('f_grp').value; if (gv == 'new') gv = uid('g'); if (gv != (s.grp || '')) joinGrp(s, gv);
  mark('students'); closeSheet(); toast('Saxlanıldı'); render();
}
function stuActive(id) {
  var s = S(id); s.active = !s.active;
  if (!s.active) { var t = today(), l = DB.lessons[id] || {}; for (var d in l) if (d > t && l[d][0] == 'p') delete l[d]; DB.schedule.forEach(function (c) { c.sids = c.sids.filter(function (x) { return x != id; }); }); DB.schedule = DB.schedule.filter(function (c) { return c.sids.length || c.title; }); mark('lessons'); mark('schedule'); }
  mark('students'); closeSheet(); toast(s.active ? 'Aktiv edildi' : 'Arxivə köçürüldü, gələcək dərsləri silindi'); render();
}
function stuDel(id) {
  if (!confirm('Bu şagird, onun dərsləri və ödənişləri TAM silinsin?')) return;
  DB.students = DB.students.filter(function (s) { return s.id != id; }); delete DB.lessons[id];
  DB.payments = DB.payments.filter(function (p) { return p.sid != id; });
  DB.schedule.forEach(function (c) { c.sids = c.sids.filter(function (x) { return x != id; }); });
  ['students', 'lessons', 'payments', 'schedule'].forEach(mark); closeSheet(); render();
}

// ---------- SCHEDULE ----------
function vSch() {
  var h = '<div class="card"><div class="row"><h2 style="margin:0">Həftəlik cədvəl</h2><span class="sp"></span><button class="btn p" onclick="slotDlg()">+ Dərs saatı</button></div><div class="muted" style="margin-top:4px">Dərs saatını dəyişəndə gələcək planlı dərslər avtomatik yenilənir.</div></div><div class="card"><div class="wk">';
  for (var d = 1; d <= 7; d++) {
    var sl = DB.schedule.filter(function (c) { return c.day == d; }).sort(function (a, b) { return a.t < b.t ? -1 : 1; });
    h += '<div class="wd"><h4>' + WD[d] + '</h4>' + sl.map(function (c) {
      var names = c.sids.map(function (x) { var s = S(x); return s ? s.first : '?'; });
      return '<div class="slot' + (c.sids.length ? '' : ' x') + '" onclick="slotDlg(\'' + c.id + '\')"><b>' + c.t + '</b> <span class="muted">' + endT(c) + '</span><br>' + esc(names.length > 4 ? names.length + ' nəfər' : names.join(', ')) + (c.title ? ' <span class="pill">' + esc(c.title) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }
  return h + '</div></div>';
}
function endT(c) { var a = c.t.split(':'), m = +a[0] * 60 + +a[1] + (+c.dur || 60); return '– ' + p2(Math.floor(m / 60) % 24) + ':' + p2(m % 60); }
function slotDlg(id, sid) {
  var c = id ? DB.schedule.filter(function (x) { return x.id == id; })[0] : { id: '', day: 1, t: '19:00', dur: 60, sids: sid ? [sid] : [], title: sid ? (S(sid).exam || '') : '' };
  var all = DB.students.filter(function (s) { return s.active; }).sort(ordFn());
  sheet('<h3>' + (id ? 'Dərs saatı' : 'Yeni dərs saatı') + '</h3><div class="grid2"><div><label>Gün</label><select id="c_day">' + [1, 2, 3, 4, 5, 6, 7].map(function (d) { return '<option value="' + d + '"' + (c.day == d ? ' selected' : '') + '>' + WD[d] + '</option>'; }).join('') + '</select></div>' +
    '<div><label>Başlama saatı</label><input type="time" id="c_t" value="' + c.t + '"></div><div><label>Müddət (dəqiqə)</label><input id="c_dur" inputmode="numeric" value="' + c.dur + '"></div><div><label>Fənn / qeyd</label><input id="c_title" value="' + esc(c.title) + '" placeholder="SAT, DİM, IB…"></div></div>' +
    '<label>Şagirdlər (qrup üçün bir neçəsini seçin)</label><div style="max-height:260px;overflow:auto;border:1px solid #eef0f5;border-radius:10px;padding:6px">' + all.map(function (s) {
      return '<label style="display:flex;gap:8px;align-items:center;margin:4px 0;font-size:14px;color:var(--t)"><input type="checkbox" class="cb" value="' + s.id + '"' + (c.sids.indexOf(s.id) >= 0 ? ' checked' : '') + '> ' + esc(nm(s)) + (s.kind == 't' ? ' <span class="pill">müəllim</span>' : '') + '</label>';
    }).join('') + '</div>' +
    '<button class="btn p act" onclick="slotSave(\'' + (id || '') + '\')">Yadda saxla</button>' + (id ? '<button class="btn r act" onclick="slotDel(\'' + id + '\')">🗑 Sil</button>' : '') + '<button class="btn act" onclick="closeSheet()">Bağla</button>');
}
function slotSave(id) {
  var sids = Array.prototype.map.call(document.querySelectorAll('#sheet input[type=checkbox]:checked'), function (i) { return i.value; });
  var old = id ? DB.schedule.filter(function (x) { return x.id == id; })[0] : null;
  var c = { id: id || uid('c'), day: +$('c_day').value, t: $('c_t').value || '19:00', dur: parseInt($('c_dur').value, 10) || 60, sids: sids, title: $('c_title').value.trim() };
  if (!c.sids.length && !c.title) { toast('Şagird seçin və ya qeyd yazın'); return; }
  var aff = sids.concat(old ? old.sids : []);
  if (old) DB.schedule = DB.schedule.map(function (x) { return x.id == id ? c : x; }); else DB.schedule.push(c);
  mark('schedule'); rebuild(aff.filter(function (v, i) { return aff.indexOf(v) == i; })); closeSheet(); toast('Cədvəl yeniləndi'); render();
}
function slotDel(id) {
  if (!confirm('Bu dərs saatı silinsin? (gələcək planlı dərslər də silinəcək)')) return;
  var old = DB.schedule.filter(function (x) { return x.id == id; })[0];
  DB.schedule = DB.schedule.filter(function (x) { return x.id != id; }); mark('schedule'); rebuild(old ? old.sids : []); closeSheet(); render();
}

// ---------- MONEY ----------
function MO(m) { DB.money = DB.money || {}; return DB.money[m] || (DB.money[m] = { exp: [], inc: [] }); }
function pM(p) { return p.month || p.date.slice(0, 7); }
function monthPays(m) { return DB.payments.filter(function (p) { return pM(p) == m; }).reduce(function (a, p) { return a + (+p.amt || 0); }, 0); }
function monthIncome(m) { var o = (DB.money || {})[m]; return monthPays(m) + (o ? o.inc.reduce(function (a, x) { return a + (+x.a || 0); }, 0) : 0); }
function monthExp(m) { var o = (DB.money || {})[m]; return o ? o.exp.reduce(function (a, x) { return a + (+x.a || 0); }, 0) : 0; }
function vMoney() {
  var m = UI.ym, o = MO(m), pays = monthPays(m), inc = monthIncome(m), exp = monthExp(m);
  var line = function (k, i, x) {
    return '<div class="row" style="margin:4px 0"><input value="' + esc(x.n) + '" placeholder="Ad" style="flex:2" onchange="MO(\'' + m + '\').' + k + '[' + i + '].n=this.value;mark(\'money\')"><input value="' + (x.a || '') + '" inputmode="decimal" placeholder="₼" style="flex:1;text-align:right" onchange="MO(\'' + m + '\').' + k + '[' + i + '].a=num(this.value);mark(\'money\');render()"><button class="btn sm r" onclick="MO(\'' + m + '\').' + k + '.splice(' + i + ',1);mark(\'money\');render()">✕</button></div>';
  };
  var h = monthNav('render') + '<div class="kpi"><div><b>' + money(inc) + '</b><span>Gəlir</span></div><div><b>' + money(exp) + '</b><span>Xərc</span></div><div><b style="color:' + (inc - exp < 0 ? 'var(--r)' : 'var(--g)') + '">' + money(inc - exp) + '</b><span>Qalıq</span></div></div>';
  h += '<div class="card"><h3>Gəlir</h3><div class="li"><span class="sp">Şagird ödənişləri (avtomatik)</span><b>' + money(pays) + '</b></div>' + o.inc.map(function (x, i) { return line('inc', i, x); }).join('') +
    '<button class="btn sm" onclick="MO(\'' + m + '\').inc.push({n:\'\',a:0});mark(\'money\');render()">+ Əlavə gəlir</button></div>';
  h += '<div class="card"><div class="row"><h3 style="margin:0">Xərclər</h3><span class="sp"></span>' + (!o.exp.length ? '<button class="btn sm" onclick="copyExp()">Keçən aydan köçür</button>' : '') + '</div>' + o.exp.map(function (x, i) { return line('exp', i, x); }).join('') +
    '<button class="btn sm" onclick="MO(\'' + m + '\').exp.push({n:\'\',a:0});mark(\'money\');render()">+ Xərc</button></div>';
  var y = m.slice(0, 4), rows = '';
  for (var i = 1; i <= 12; i++) { var k = y + '-' + p2(i), a = monthIncome(k), b = monthExp(k); if (a || b) rows += '<tr><td>' + MON[i - 1] + '</td><td class="num">' + money(a) + '</td><td class="num">' + money(b) + '</td><td class="num"><b>' + money(a - b) + '</b></td></tr>'; }
  h += '<div class="card"><h3>' + y + ' ili</h3><table><tr><th>Ay</th><th class="num">Gəlir</th><th class="num">Xərc</th><th class="num">Qalıq</th></tr>' + (rows || '<tr><td colspan="4" class="muted">Məlumat yoxdur</td></tr>') + '</table></div>';
  return h;
}
function copyExp() { var p = (DB.money || {})[addM(UI.ym, -1)]; if (!p || !p.exp.length) { toast('Keçən ayda xərc yoxdur'); return; } MO(UI.ym).exp = p.exp.map(function (x) { return { n: x.n, a: x.a }; }); mark('money'); render(); }

// ---------- RECEIPTS (VÖEN) ----------
function vRec() {
  var r = DB.receipts = DB.receipts || { owner: '', voen: '', series: '', rows: [] };
  var h = '<div class="card"><h3>VÖEN məlumatları</h3><div class="grid2"><div><label>Ad, soyad</label><input value="' + esc(r.owner) + '" onchange="DB.receipts.owner=this.value;mark(\'receipts\')"></div><div><label>VÖEN №</label><input value="' + esc(r.voen) + '" onchange="DB.receipts.voen=this.value;mark(\'receipts\')"></div><div><label>Mədaxil qəbzi seriyası</label><input value="' + esc(r.series) + '" onchange="DB.receipts.series=this.value;mark(\'receipts\')"></div></div></div>';
  var lim = addM(ym(new Date()), 1), rows = r.rows.map(function (x, i) { return { x: x, i: i }; }).filter(function (o) { return o.x.m <= lim || o.x.nums || (o.x.files || []).length; }).sort(function (a, b) { return a.x.m < b.x.m ? 1 : -1; });
  h += '<div class="card"><div class="row"><h3 style="margin:0">Qəbz nömrələri</h3><span class="sp"></span><button class="btn sm p" onclick="recAdd()">+ Ay</button></div>' + rows.map(function (o) {
    var x = o.x, i = o.i, fs = x.files || [];
    return '<div class="rc"><b>' + ymName(x.m) + '</b><textarea rows="1" class="rcn" placeholder="Qəbz nömrələri, məs. 918967 - 918974" oninput="this.style.height=\'auto\';this.style.height=this.scrollHeight+\'px\'" onchange="DB.receipts.rows[' + i + '].nums=this.value;mark(\'receipts\')">' + esc(x.nums) + '</textarea>' +
      '<div class="row" style="margin-top:6px">' + fs.map(function (f, k) { return '<button class="btn sm" onclick="recView(' + i + ',' + k + ')">' + (/pdf/.test(f.t || '') ? '📄' : '🖼') + ' Qəbz ' + (k + 1) + '</button>'; }).join('') +
      '<label class="btn sm o" style="cursor:pointer;margin:0">📷 Şəkil əlavə et<input type="file" accept="image/*,application/pdf" multiple style="display:none" onchange="recUp(' + i + ',this.files)"></label></div></div>';
  }).join('') + '</div>';
  return h;
}
// receipt photos: shrunk on the phone, kept in the private Drive folder "DIGIMATH Manager Files"
function shrink(f) {
  return new Promise(function (ok, no) {
    var rd = new FileReader(); rd.onerror = no;
    rd.onload = function () {
      if (!/^image\//.test(f.type)) { ok(rd.result); return; }
      var im = new Image(); im.onerror = function () { ok(rd.result); };
      im.onload = function () { var k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.82)); };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  });
}
function recUp(i, files) {
  var row = DB.receipts.rows[i], list = Array.prototype.slice.call(files || []); if (!list.length) return;
  toast('Yüklənir… (' + list.length + ')');
  list.reduce(function (pr, f, k) {
    return pr.then(function () { return shrink(f); }).then(function (d) { return api('mupload', [PW, 'Qəbz ' + row.m + ' ' + (k + 1) + (/pdf/.test(f.type) ? '.pdf' : '.jpg'), d]); })
      .then(function (id) { (row.files = row.files || []).push({ id: id, t: /pdf/.test(f.type) ? 'pdf' : 'img' }); mark('receipts'); render(); });
  }, Promise.resolve()).then(function () { toast('Yükləndi ✓'); }).catch(function (e) { toast('Yüklənmədi: ' + e.message); });
}
function recView(i, k) {
  var f = DB.receipts.rows[i].files[k];
  sheet('<h3>' + ymName(DB.receipts.rows[i].m) + ' · Qəbz ' + (k + 1) + '</h3><div id="rcv" class="muted">Yüklənir…</div><button class="btn r act" onclick="recDel(' + i + ',' + k + ')">🗑 Sil</button><button class="btn act" onclick="closeSheet()">Bağla</button>');
  api('mfile', [PW, f.id]).then(function (d) {
    var e = $('rcv'); if (!e) return;
    if (/^data:application\/pdf/.test(d)) { var b = atob(d.split(',')[1]), u = new Uint8Array(b.length); for (var j = 0; j < b.length; j++) u[j] = b.charCodeAt(j); var url = URL.createObjectURL(new Blob([u], { type: 'application/pdf' })); e.innerHTML = '<a class="btn p" target="_blank" href="' + url + '">PDF-i aç</a>'; }
    else e.innerHTML = '<img src="' + d + '" style="width:100%;border-radius:10px">';
  }).catch(function (x) { var e = $('rcv'); if (e) e.textContent = 'Açılmadı: ' + x.message; });
}
function recDel(i, k) {
  if (!confirm('Bu qəbz şəkli silinsin?')) return;
  var f = DB.receipts.rows[i].files.splice(k, 1)[0]; mark('receipts'); closeSheet(); render();
  api('mdelfile', [PW, f.id]).catch(function () {});
}
function recAdd() {
  var r = DB.receipts, ms = r.rows.map(function (x) { return x.m; }).sort(), m = ms.length ? addM(ms[ms.length - 1], 1) : ym(new Date());
  r.rows.push({ m: m, nums: '', files: [] }); mark('receipts'); render();
}

// ---------- SETTINGS ----------
function settings() {
  var st = DB.settings = DB.settings || {};
  sheet('<h3>⚙ Ayarlar</h3>' +
    '<label>Ödənişlər bu tarixdən hesablanır (əvvəlki dərslər hesablanmır)</label><input type="date" value="' + (st.payFrom || '') + '" onchange="DB.settings.payFrom=this.value;mark(\'settings\');render()">' +
    '<h3 style="margin-top:16px">Məlumat</h3><button class="btn act" onclick="exportJson()">⬇ Ehtiyat nüsxə yüklə (.json)</button>' +
    '<label class="btn act" style="cursor:pointer;margin:8px 0 0">⬆ Məlumat yüklə (.json faylı)<input type="file" accept=".json,application/json" style="display:none" onchange="importJson(this.files[0])"></label>' +
    '<div class="muted">Yükləmə bütün məlumatı fayldakı ilə əvəz edir.</div>' +
    '<h3 style="margin-top:16px">Parol</h3><input type="password" id="np1" placeholder="Yeni parol (ən az 6 simvol)"><input type="password" id="np0" placeholder="Köhnə parol" style="margin-top:6px"><button class="btn act" onclick="chPass()">Parolu dəyiş</button>' +
    '<button class="btn r act" onclick="logout()">Çıxış</button><button class="btn act" onclick="closeSheet()">Bağla</button>');
}
function exportJson() {
  var o = {}; KEYS.forEach(function (k) { o[k] = DB[k]; }); o.v = 1;
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' }));
  a.download = 'DIGIMATH_Manager_' + today() + '.json'; a.click();
}
function importJson(f) {
  if (!f) return; var r = new FileReader();
  r.onload = function () {
    var o; try { o = JSON.parse(r.result); } catch (e) { toast('Fayl oxunmadı'); return; }
    if (o.patch) {
      var k = 0; Object.keys(o.patch.money || {}).forEach(function (m) {
        var mo = MO(m); (o.patch.money[m].exp || []).forEach(function (x) { if (!mo.exp.some(function (y) { return y.n == x.n; })) { mo.exp.push({ n: x.n, a: x.a }); k++; } });
      });
      mark('money'); closeSheet(); toast(k + ' xərc sətri əlavə olundu'); render(); return;
    }
    if (!o.students) { toast('Bu fayl uyğun deyil'); return; }
    if (DB.students.length && !confirm('İndiki məlumat fayldakı ilə əvəz olunsun?')) return;
    KEYS.forEach(function (k) { if (o[k] !== undefined) { DB[k] = o[k]; DIRTY[k] = 1; } }); norm(); migrate(); FULLSAVE = true; save(); snap();
    closeSheet(); toast(DB.students.length + ' şagird yükləndi'); render();
  };
  r.readAsText(f);
}
function chPass() {
  var a = $('np1').value, b = $('np0').value; if (a.length < 6) { toast('Parol ən az 6 simvol olsun'); return; }
  api('mpass', [a, b]).then(function () { PW = a; try { if (localStorage.getItem('dm_mpw')) localStorage.setItem('dm_mpw', a); } catch (e) {} toast('Parol dəyişdi'); closeSheet(); }).catch(function (e) { toast(e.message == 'Wrong password' ? 'Köhnə parol səhvdir' : e.message); });
}
function logout() { try { localStorage.removeItem('dm_mpw'); } catch (e) {} location.reload(); }

// ---------- LOGIN ----------
function norm() {
  DB.students = DB.students || []; DB.schedule = DB.schedule || []; DB.lessons = DB.lessons || {}; DB.payments = DB.payments || [];
  DB.money = DB.money || {}; DB.receipts = DB.receipts || { owner: '', voen: '', series: '', rows: [] }; DB.settings = DB.settings || { payFrom: '2026-11-01' };
}
function loginView(has, err) {
  $('app').innerHTML = '<div id="login" class="card"><img src="logo.png" alt=""><h2>Manager</h2>' +
    (has ? '<input type="password" id="pw" placeholder="Parol" onkeydown="if(event.key==\'Enter\')doLogin()">' :
      '<p class="muted">İlk dəfə: özünüz üçün parol yaradın (ən az 6 simvol). Bu parolu heç kimə verməyin.</p><input type="password" id="pw" placeholder="Yeni parol"><input type="password" id="pw2" placeholder="Parolu təkrar yazın" style="margin-top:8px">') +
    '<label style="display:flex;gap:8px;align-items:center;justify-content:center;margin-top:10px;font-size:14px"><input type="checkbox" class="cb" id="rem" checked> Bu cihazda yadda saxla</label>' +
    '<button class="btn p act" style="text-align:center" onclick="' + (has ? 'doLogin()' : 'doCreate()') + '">' + (has ? 'Daxil ol' : 'Parolu yarat') + '</button>' +
    '<div id="lerr" style="color:var(--r);margin-top:8px">' + (err || '') + '</div></div>';
}
function doCreate() {
  var a = $('pw').value, b = $('pw2').value;
  if (a.length < 6) { $('lerr').textContent = 'Parol ən az 6 simvol olsun'; return; }
  if (a != b) { $('lerr').textContent = 'Parollar eyni deyil'; return; }
  api('mpass', [a, '']).then(function () { $('pw2').value = ''; doLogin(); }).catch(function (e) { $('lerr').textContent = e.message; });
}
function coverOf(s, amt) { var k = (+amt || 0) / s.fee; return k >= 0.6 ? Math.max(1, Math.round(k)) * s.n : Math.max(1, Math.round(s.n * k)); }
function manualSwitch() {
  if (DB.settings.manualPaid) return;
  var cut = '2027-02-01';
  DB.students.forEach(function (st) {
    var l = DB.lessons[st.id]; if (!l) return;
    var pi = payInfo(st.id);
    Object.keys(l).forEach(function (d) {
      if (d >= cut) { if (l[d] == 'p' || l[d] == 'x' || l[d][0] == 'p') delete l[d]; return; }
      if (l[d] != 'x' && l[d][0] != 'c' && !l[d][1] && d >= (DB.settings.payFrom || '')) l[d] = l[d][0] + (pi.tag[d] === 0 ? '0' : '1'); // (lessons before the first recorded payment were already paid)
    });
  });
  DB.settings.manualPaid = 1; mark('lessons'); mark('settings');
}
function migrate() {
  if (DB.settings.cov3) return;
  // ~full package payment (60%+ of the fee, discounts/leftovers happen) = whole packages; small part-payments = their share of lessons
  DB.payments.forEach(function (p) { var s = S(p.sid); if (!s || s.pkg != 'n' || p.cover == 'm' || !s.n || !s.fee) return; p.cover = coverOf(s, p.amt); });
  DB.settings.cov3 = 1; if (DB.payments.length) { mark('payments'); mark('settings'); }
}
function doLogin(pw) {
  PW = pw || $('pw').value; var rem = !pw && $('rem') && $('rem').checked;
  if ($('lerr')) $('lerr').textContent = 'Yüklənir…';
  api('mget', [PW]).then(function (d) {
    try { if (rem) localStorage.setItem('dm_mpw', PW); } catch (e) {}
    DB = d || {}; norm(); snap(); migrate(); grpInit(); manualSwitch(); shell();
    var t = 'home'; try { t = localStorage.getItem('dm_mtab') || 'home'; } catch (e) {}
    go(TABS.some(function (x) { return x[0] == t; }) ? t : 'home'); syncLbl('✓');
  }).catch(function (e) {
    try { localStorage.removeItem('dm_mpw'); } catch (x) {}
    loginView(true, e.message == 'Wrong password' ? 'Parol səhvdir' : e.message == 'Locked' ? 'Çox səhv cəhd. 30 dəqiqə sonra yenidən yoxlayın.' : 'Xəta: ' + e.message);
  });
}
function start() {
  var saved = ''; try { saved = localStorage.getItem('dm_mpw') || ''; } catch (e) {}
  if (saved) { $('app').innerHTML = '<div id="login" class="card"><img src="logo.png" alt=""><p>Yüklənir…</p></div>'; doLogin(saved); return; }
  $('app').innerHTML = '<div id="login" class="card"><img src="logo.png" alt=""><p>Yüklənir…</p></div>';
  api('mstatus').then(function (s) { loginView(s.has); }).catch(function (e) { loginView(true, 'Serverə qoşulmadı: ' + e.message); });
}
start();
