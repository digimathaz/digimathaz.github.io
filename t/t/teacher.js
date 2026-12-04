var API = 'https://script.google.com/macros/s/AKfycbxfvQyCjaIIEAXpivAZnE019Kzxjywi59ZlFEDXOQnfKQtic1r9AUwsoFYWYZ-FPaf_DQ/exec';
var KEY = '', ROWS = null, RES = null, path = [], tab = 1, seen = 0, L = 'az';
var TX = {
  az: { tests: 'Testlər və parollar', res: 'Nəticələr', key: 'Müəllim açarını daxil edin', enter: 'Daxil ol', wrong: 'Açar səhvdir.', err: 'Xəta: ', load: 'Yüklənir…', rload: 'Nəticələr yüklənir…',
    search: 'Axtar: mövzu, test, ID…', all: 'Hamısı', none: 'Tapılmadı', copy: 'Kopyala', open: 'Aç', copied: 'Kopyalandı', copyMan: 'Kopyalayın:', test: 'test',
    filter: 'Filtr: şagirdin adı və ya test…', noRes: 'Nəticə yoxdur', mist: 'Səhvlər: ', photo: 'şəkil', isnew: 'yeni', back: 'Geri',
    mLink: 'Link', mPw: 'Parol', mDl: 'Deadline', sec: { '9th Grade DIM': 'DİM 9-cu sinif', '11th Grade DIM': 'DİM 11-ci sinif', 'SAT': 'SAT' } },
  en: { tests: 'Tests & passwords', res: 'Results', key: 'Enter the teacher key', enter: 'Sign in', wrong: 'Wrong key.', err: 'Error: ', load: 'Loading…', rload: 'Loading results…',
    search: 'Search: topic, test, ID…', all: 'All', none: 'Nothing found', copy: 'Copy', open: 'Open', copied: 'Copied', copyMan: 'Copy this:', test: 'tests',
    filter: 'Filter: student name or test…', noRes: 'No results', mist: 'Mistakes: ', photo: 'photo', isnew: 'new', back: 'Back',
    mLink: 'Link', mPw: 'Password', mDl: 'Deadline', sec: { '9th Grade DIM': 'DİM 9th Grade', '11th Grade DIM': 'DİM 11th Grade', 'SAT': 'SAT' } }
};
var GRP = { ALGEBRA: '1 · By Topics · Algebra', GEOMETRY: '2 · By Topics · Geometry', PP: '3 · Past Papers', PPT: '4 · Past Papers by Topics', OTK: '5 · OTK Trial Exams', OTKT: '6 · OTK Sorted by Topic',
  ALG11: '1 · By Topics · Algebra', GEO11: '2 · By Topics · Geometry', PP11: '3 · Past Papers', PPT11: '4 · Past Papers by Topics', OTK11: '5 · OTK Trial Exams', OTKT11: '6 · OTK Sorted by Topic',
  'SAT-ALG': '1 · Algebra', 'SAT-ADV': '2 · Advanced Math', 'SAT-PSD': '3 · Problem Solving & Data', 'SAT-GEO': '4 · Geometry & Trig', 'SAT-PP': '5 · Past Papers' };
function t() { return TX[L]; }
function $(i) { return document.getElementById(i); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function gname(g) { return (GRP[g] || g).replace(/^\d+ · /, ''); }
function secName(s) { return t().sec[s] || s; }
function toast(x) { var e = $('toast'); e.textContent = x; e.style.display = 'block'; setTimeout(function () { e.style.display = 'none'; }, 1800); }
function api(fn, args) {
  return fetch(API, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }) })
    .then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error); return j.data; });
}
function retry(fn, args, n) { return api(fn, args).catch(function (e) { if ((n || 0) < 3 && !/Wrong key/.test(e.message)) return new Promise(function (r) { setTimeout(r, 2000); }).then(function () { return retry(fn, args, (n || 0) + 1); }); throw e; }); }
function fmtT(ms) { var d = new Date(ms), p = function (n) { return ('0' + n).slice(-2); }; return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }

// ---------- header: language + back ----------
function header() {
  $('lang').innerHTML = ['az', 'en'].map(function (k) { return '<button data-l="' + k + '" class="' + (k == L ? 'on' : '') + '">' + k.toUpperCase() + '</button>'; }).join('');
  Array.prototype.forEach.call($('lang').querySelectorAll('button'), function (b) { b.onclick = function () { L = b.getAttribute('data-l'); try { localStorage.setItem('dm_tlang', L); } catch (e) {} document.documentElement.lang = L; if (ROWS) show(); else login(); }; });
  $('tb1').textContent = t().tests; $('tb2').textContent = t().res;
  var canBack = tab == 1 && ROWS && (path.length || (window._q || '').length >= 2);
  $('back').style.visibility = canBack ? 'visible' : 'hidden'; $('back').title = t().back;
}
$('back').onclick = function () { if ((window._q || '').length >= 2) window._q = ''; else path.pop(); tests(); window.scrollTo(0, 0); };

function login(err) {
  $('tabs').style.display = 'none'; header();
  $('m').innerHTML = '<div class="login"><p>' + t().key + '</p><input id="k" autocomplete="off" autocapitalize="characters"><p style="color:#c62828">' + esc(err || '') + '</p><button id="go">' + t().enter + '</button></div>';
  $('go').onclick = function () { KEY = $('k').value.trim().toUpperCase(); load(); };
}
function load() {
  $('m').innerHTML = '<p class="msg">' + t().load + '</p>';
  retry('tlist', [KEY]).then(function (r) {
    ROWS = r; try { localStorage.setItem('dm_tkey', KEY); } catch (e) {}
    $('tabs').style.display = 'flex'; show();
  }).catch(function (e) { try { localStorage.removeItem('dm_tkey'); } catch (x) {} login(/Wrong key/.test(e.message) ? t().wrong : t().err + e.message); });
}
function show() { $('tb1').className = tab == 1 ? 'on' : ''; $('tb2').className = tab == 2 ? 'on' : ''; if (tab == 1) tests(); else results(); }

// ---------- tests & passwords ----------
function message(r) {
  var dl = fmtT(Date.now() + 24 * 3600 * 1000);
  return r[3] + ' · ' + r[4] + '\n' + t().mLink + ': ' + r[6] + '\n' + t().mPw + ': ' + r[5] + '\n*' + t().mDl + ': ' + dl + '*';
}
function card(r, i) {
  return '<div class="t"><div class="l">' + esc(r[3]) + ' · ' + esc(r[4]) + '</div><div class="m">' + esc(secName(r[0])) + ' · ' + esc(gname(r[2])) + ' · ' + esc(r[1]) + '</div>' +
    '<span class="pw">' + esc(r[5]) + '</span><br>' +
    '<button class="b b1" data-cp="' + i + '">' + t().copy + '</button>' +
    '<a class="b b2" href="#" data-wa="' + i + '">WhatsApp</a>' +
    '<a class="b b3" target="_blank" rel="noopener" href="' + esc(r[6]) + '">' + t().open + '</a></div>';
}
function cmpId(a, b) { var x = a[1].split('-'), y = b[1].split('-'); for (var i = 0; i < Math.max(x.length, y.length); i++) { var u = x[i] || '', v = y[i] || ''; if (u == v) continue; if (u !== '' && v !== '' && !isNaN(+u) && !isNaN(+v)) return +u - +v; return u < v ? -1 : 1; } return 0; }
var SHOWN = [];
function tests() {
  var q = (window._q || ''), h = '<input class="s" id="q" placeholder="' + t().search + '" value="' + esc(q) + '">';
  SHOWN = [];
  if (q.length >= 2) {
    var ql = q.toLowerCase();
    SHOWN = ROWS.filter(function (r) { return (r[1] + ' ' + r[3] + ' ' + r[4] + ' ' + gname(r[2])).toLowerCase().indexOf(ql) >= 0; }).slice(0, 80);
    h += SHOWN.map(card).join('') || '<p class="msg">' + t().none + '</p>';
  } else {
    var lv = path.length;
    h += '<div class="crumb"><a href="#" data-p="0">' + t().all + '</a>' + path.map(function (p, i) { return ' › <a href="#" data-p="' + (i + 1) + '">' + esc(i == 0 ? secName(p) : i == 1 ? gname(p) : p) + '</a>'; }).join('') + '</div>';
    var rows = ROWS.filter(function (r) { return (lv < 1 || r[0] == path[0]) && (lv < 2 || r[2] == path[1]) && (lv < 3 || r[3] == path[2]); });
    if (lv == 3) { SHOWN = rows.sort(cmpId); h += SHOWN.map(card).join(''); }
    else {
      var col = lv == 0 ? 0 : lv == 1 ? 2 : 3, cnt = {}, order = [];
      rows.forEach(function (r) { var k = r[col]; if (!(k in cnt)) { cnt[k] = 0; order.push(k); } cnt[k]++; });
      if (lv == 1) order.sort(function (a, b) { return (GRP[a] || a) < (GRP[b] || b) ? -1 : 1; });
      if (lv == 2) { var first = {}; rows.forEach(function (r) { if (!(r[3] in first) || cmpId(r, first[r[3]]) < 0) first[r[3]] = r; }); order.sort(function (a, b) { return cmpId(first[a], first[b]); }); }
      h += order.map(function (k) { return '<div class="it" data-k="' + esc(k) + '">' + esc(lv == 0 ? secName(k) : lv == 1 ? gname(k) : k) + ' <small>' + cnt[k] + ' ' + t().test + '</small></div>'; }).join('');
    }
  }
  $('m').innerHTML = h; header();
  var qi = $('q'); qi.oninput = function () { window._q = qi.value; var p = qi.selectionStart; tests(); var n = $('q'); n.focus(); n.setSelectionRange(p, p); };
  Array.prototype.forEach.call(document.querySelectorAll('.it'), function (e) { e.onclick = function () { path.push(e.getAttribute('data-k')); tests(); window.scrollTo(0, 0); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.crumb a'), function (e) { e.onclick = function (ev) { ev.preventDefault(); path = path.slice(0, +e.getAttribute('data-p')); tests(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cp]'), function (e) { e.onclick = function () { var m = message(SHOWN[+e.getAttribute('data-cp')]); (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { toast(t().copied); }).catch(function () { prompt(t().copyMan, m); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-wa]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); window.open('https://wa.me/?text=' + encodeURIComponent(message(SHOWN[+e.getAttribute('data-wa')])), '_blank'); }; });
}

// ---------- results ----------
function results() {
  header();
  if (!RES) { $('m').innerHTML = '<p class="msg">' + t().rload + '</p>'; return fetchRes(); }
  var f = (window._rf || ''), fl = f.toLowerCase();
  var h = '<input class="s" id="rf" placeholder="' + t().filter + '" value="' + esc(f) + '">';
  var list = RES.filter(function (r) { return !fl || (r[4] + ' ' + r[3] + ' ' + r[2]).toLowerCase().indexOf(fl) >= 0; }).slice(0, 300);
  var top = {}; (ROWS || []).forEach(function (x) { top[x[1]] = x[3]; });
  h += list.map(function (r) {
    var pc = r[6] ? Math.round(r[5] / r[6] * 100) : 0, cl = pc >= 80 ? 'g' : pc >= 50 ? 'y' : 'bad';
    var ph = String(r[9] || '').match(/https?:\/\/\S+/g) || [];
    return '<div class="r ' + cl + '"><span class="sc">' + esc(r[5]) + ' / ' + esc(r[6]) + '</span><div class="n">' + esc(r[4]) + (r[0] > seen ? '<span class="new">' + t().isnew + '</span>' : '') + '</div>' +
      '<div class="d">' + esc(secName(r[1])) + ' · ' + esc(top[r[2]] || '') + ' · ' + esc(r[3]) + '</div>' +
      '<div class="d">' + fmtT(r[0]) + ' · ' + pc + '%' + (r[8] ? ' · ' + t().mist + esc(r[8]) : '') + '</div>' +
      (ph.length ? '<div class="d">📷 ' + ph.map(function (u, i) { return '<a target="_blank" rel="noopener" href="' + esc(u) + '">' + t().photo + ' ' + (i + 1) + '</a>'; }).join(' · ') + '</div>' : '') + '</div>';
  }).join('') || '<p class="msg">' + t().noRes + '</p>';
  $('m').innerHTML = h;
  var ri = $('rf'); ri.oninput = function () { window._rf = ri.value; var p = ri.selectionStart; results(); var n = $('rf'); n.focus(); n.setSelectionRange(p, p); };
  if (RES.length) { seen = Math.max(seen, RES[0][0]); try { localStorage.setItem('dm_seen', seen); } catch (e) {} }
}
function fetchRes() {
  return retry('tres', [KEY, 400]).then(function (r) { RES = r; if (tab == 2) results(); }).catch(function (e) { $('m').innerHTML = '<p class="msg">' + t().err + esc(e.message) + '</p>'; });
}
$('tb1').onclick = function () { tab = 1; show(); };
$('tb2').onclick = function () { tab = 2; RES = null; show(); };
setInterval(function () { if (tab == 2 && KEY && !document.hidden) fetchRes(); }, 60000);
try { seen = +localStorage.getItem('dm_seen') || 0; KEY = localStorage.getItem('dm_tkey') || ''; L = localStorage.getItem('dm_tlang') || 'az'; if (!TX[L]) L = 'az'; } catch (e) {}
document.documentElement.lang = L;
if (KEY) load(); else login();
