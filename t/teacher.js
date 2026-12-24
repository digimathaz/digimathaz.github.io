var API = 'https://script.google.com/macros/s/AKfycbxfvQyCjaIIEAXpivAZnE019Kzxjywi59ZlFEDXOQnfKQtic1r9AUwsoFYWYZ-FPaf_DQ/exec';
var KEY = '', ROWS = null, RES = null, path = [], tab = 1, seen = 0, seenAt = 0, stu = null, tv = null, L = 'az';
var TX = {
  az: { tests: 'Testlər və parollar', res: 'Nəticələr', key: 'Müəllim açarını daxil edin', enter: 'Daxil ol', wrong: 'Açar səhvdir.', err: 'Xəta: ', load: 'Yüklənir…', rload: 'Nəticələr yüklənir…',
    search: 'Axtar: mövzu, test, ID…', all: 'Hamısı', none: 'Tapılmadı', copy: 'Kopyala', open: 'Aç', copied: 'Kopyalandı', copyMan: 'Kopyalayın:', test: 'test',
    filter: 'Filtr: şagirdin adı və ya test…', fstu: 'Şagird axtar…', res1: 'nəticə', last: 'son', avg: 'orta', noRes: 'Nəticə yoxdur', mist: 'Səhvlər: ', del: 'Sil', delQ: 'Dəqiq silinsin?', delS: 'Sheet-dən də silinəcək. Geri qaytarmaq olmur.', yes: 'Bəli, sil', no: 'Xeyr', deleted: 'Silindi', byt: 'By Topics', rep: 'Valideynə hesabat', prog: 'İnkişaf', up: 'yaxşılaşır', down: 'pisləşir', flat: 'sabitdir', weak: 'Zəif mövzular', strong: 'Güclü mövzular', noTopic: 'Mövzu üzrə məlumat hələ azdır', noWeak: 'Zəif mövzu yoxdur — bütün mövzularda 70%-dən yuxarı', few: 'Qrafik üçün ən azı 2 nəticə lazımdır', rTitle: 'DIGIMATH — şagird hesabatı', rStu: 'Şagird', rDate: 'Tarix', rLast: 'Son nəticələr', rAvg: 'Orta nəticə', rTr: 'İnkişaf', rWeak: 'Diqqət tələb edən mövzular', rStrong: 'Güclü mövzular', rTests: 'test', hi: 'Salam, müəllim! 👋', today: 'bu gün', tTests: 'test bazada', newR: 'baxılmamış nəticə', resW: 'nəticə', sub: 'Bu gün nə göndəririk?', qAns: 'Düzgün cavab', qSol: 'Həll', qDz: 'Desmos həlli', qLoad: 'Sual yüklənir…', qClose: 'Bağla', qNo: 'Sual tapılmadı', rk: 'Reytinq', rkT: 'Həftənin reytinqi', wk0: 'Bu həftə', wk1: 'Keçən həftə', rkNone: 'Bu həftədə nəticə yoxdur.', rkPts: 'xal', rkInfo: 'Xal = həftə ərzində düzgün cavabların sayı. Bütün həftələr saxlanılır – oxlarla keçin.', stus: 'Şagirdlər', sName: 'Ad və soyad', sGroup: 'Qrup (istəyə görə)', sAdd: 'Əlavə et', sSug: 'Nəticələrdə adı olan, amma kodu olmayan şagirdlər — basın, kod yaradılsın:', sNone: 'Hələ şagird yoxdur. Yuxarıdan əlavə edin.', sDelQ: 'Şagird kodu silinsin? Nəticələri qalır.', sAdded: 'Kod yaradıldı', sMsg: 'Salam, {n}! 👋\nDIGIMATH proqramı: https://digimathaz.github.io/\nŞəxsi kodun: *{c}*\nProqramı aç → "Daxil ol" → kodu yaz. Bundan sonra testlərdə adını yazmağa ehtiyac yoxdur.', pdf: 'PDF yüklə', showKey: 'Cavabları göstər', pdfQ: 'PDF-də cavab açarı olsun?', pdfNo: 'Cavabsız', pdfKey: 'Cavab açarı ilə', pdfMaking: 'PDF hazırlanır…', pdfName: 'Ad, soyad', pdfDate: 'Tarix', pdfAk: 'Cavab açarı', qWr: 'Yazılı tapşırıq', expl: 'İzah edildi', your: '✘ Şagirdin cavabı', noAns: '✘ Şagird bu suala cavab verməyib', openT: 'Testi aç', stats: 'Nəticələr', tvStu: 'Şagirdlər', tvMiss: 'Ən çox səhv edilən suallar', q: 'Sual', of: 'şagird', att: 'cəhd', noMiss: 'Səhv yoxdur', merge: 'Birləşdir / adı düzəlt', mergeT: 'Hansı qovluqla birləşsin?', mergeH: 'Düzgün adı yazın və ya aşağıdan qovluq seçin', newName: 'Yeni ad', mergeQ: 'Birləşdirilsin?', mergeS: 'Sheet-də də ad dəyişəcək.', mergeY: 'Bəli, birləşdir', merged: 'Birləşdirildi', cancel: 'Ləğv et', photo: 'şəkil', isnew: 'yeni', back: 'Geri',
    mLink: 'Link', mPw: 'Parol', mDl: 'Deadline', sec: { '9th Grade DIM': 'DİM 9-cu sinif', '11th Grade DIM': 'DİM 11-ci sinif', 'SAT': 'SAT' } },
  en: { tests: 'Tests & passwords', res: 'Results', key: 'Enter the teacher key', enter: 'Sign in', wrong: 'Wrong key.', err: 'Error: ', load: 'Loading…', rload: 'Loading results…',
    search: 'Search: topic, test, ID…', all: 'All', none: 'Nothing found', copy: 'Copy', open: 'Open', copied: 'Copied', copyMan: 'Copy this:', test: 'tests',
    filter: 'Filter: student name or test…', fstu: 'Search student…', res1: 'results', last: 'last', avg: 'avg', noRes: 'No results', mist: 'Mistakes: ', del: 'Delete', delQ: 'Delete for sure?', delS: 'It will also be removed from the Sheet. This cannot be undone.', yes: 'Yes, delete', no: 'No', deleted: 'Deleted', byt: 'By Topics', rep: 'Report for parents', prog: 'Progress', up: 'improving', down: 'declining', flat: 'steady', weak: 'Weak topics', strong: 'Strong topics', noTopic: 'Not enough topic data yet', noWeak: 'No weak topics — all topics above 70%', few: 'At least 2 results are needed for the chart', rTitle: 'DIGIMATH — student report', rStu: 'Student', rDate: 'Date', rLast: 'Latest results', rAvg: 'Average', rTr: 'Progress', rWeak: 'Topics that need attention', rStrong: 'Strong topics', rTests: 'tests', hi: 'Hello, teacher! 👋', today: 'today', tTests: 'tests in total', newR: 'unseen results', resW: 'results', sub: 'What are we sending today?', qAns: 'Correct answer', qSol: 'Solution', qDz: 'Desmos solution', qLoad: 'Loading question…', qClose: 'Close', qNo: 'Question not found', rk: 'Ranking', rkT: 'Weekly leaderboard', wk0: 'This week', wk1: 'Last week', rkNone: 'No results in this week.', rkPts: 'pts', rkInfo: 'Points = correct answers during the week. Every week is kept – use the arrows.', stus: 'Students', sName: 'Name and surname', sGroup: 'Group (optional)', sAdd: 'Add', sSug: 'Students who have results but no code yet — tap to create a code:', sNone: 'No students yet. Add one above.', sDelQ: 'Delete this student code? Results stay.', sAdded: 'Code created', sMsg: 'Hi {n}! 👋\nDIGIMATH app: https://digimathaz.github.io/\nYour personal code: *{c}*\nOpen the app → "Sign in" → enter the code. After that you do not need to type your name in tests.', pdf: 'Download PDF', showKey: 'Show answers', pdfQ: 'Include the answer key in the PDF?', pdfNo: 'Without answers', pdfKey: 'With answer key', pdfMaking: 'Making the PDF…', pdfName: 'Name, surname', pdfDate: 'Date', pdfAk: 'Answer key', qWr: 'Written task', expl: 'Explained', your: '✘ Student\'s answer', noAns: '✘ The student left this question blank', openT: 'Open test', stats: 'Results', tvStu: 'Students', tvMiss: 'Most missed questions', q: 'Question', of: 'students', att: 'attempts', noMiss: 'No mistakes', merge: 'Merge / fix name', mergeT: 'Merge with which folder?', mergeH: 'Type the correct name or pick a folder below', newName: 'New name', mergeQ: 'Merge?', mergeS: 'The name will also change in the Sheet.', mergeY: 'Yes, merge', merged: 'Merged', cancel: 'Cancel', photo: 'photo', isnew: 'new', back: 'Back',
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
  $('tb1').textContent = t().tests; $('tb2').textContent = t().res; $('tb3').textContent = t().stus; $('tb4').textContent = t().rk; $('tb5').textContent = L == 'en' ? 'Reports' : 'Hesabatlar';
  var canBack = (tab == 1 && ROWS && (tv || path.length || (window._q || '').length >= 2)) || (tab == 2 && stu) || (tab == 5 && (RSTU || CUR));
  $('back').style.visibility = canBack ? 'visible' : 'hidden'; $('back').title = t().back;
}
$('back').onclick = function () { if (tab == 5) { if (CUR) { rsave(true); CUR = null; REPS = null; } else RSTU = null; reports(); window.scrollTo(0, 0); return; } if (tab == 1 && tv) { tv = null; tests(); window.scrollTo(0, 0); return; } if (tab == 2) { stu = null; window._rf = ''; results(); window.scrollTo(0, 0); return; } if ((window._q || '').length >= 2) window._q = ''; else path.pop(); tests(); window.scrollTo(0, 0); };

function login(err) {
  $('tabs').style.display = 'none'; header();
  $('m').innerHTML = '<div class="login"><img src="st/dim11.png" alt=""><p>' + t().key + '</p><input id="k" autocomplete="off" autocapitalize="characters"><p style="color:#c62828">' + esc(err || '') + '</p><button id="go">' + t().enter + '</button></div>';
  $('go').onclick = function () { KEY = $('k').value.trim().toUpperCase(); load(); };
}
function load() {
  $('m').innerHTML = '<p class="msg">' + t().load + '</p>';
  retry('tlist', [KEY]).then(function (r) {
    ROWS = r; try { localStorage.setItem('dm_tkey', KEY); } catch (e) {}
    $('tabs').style.display = 'flex'; show(); fetchRes();
  }).catch(function (e) { try { localStorage.removeItem('dm_tkey'); } catch (x) {} login(/Wrong key/.test(e.message) ? t().wrong : t().err + e.message); });
}
function show() { $('tb1').className = tab == 1 ? 'on' : ''; $('tb2').className = tab == 2 ? 'on' : ''; $('tb3').className = tab == 3 ? 'on' : ''; $('tb4').className = tab == 4 ? 'on' : ''; $('tb5').className = tab == 5 ? 'on' : ''; if (tab == 1) tests(); else if (tab == 2) results(); else if (tab == 3) students(); else if (tab == 5) reports(); else rboard(); }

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
    '<button class="b b3" data-ot="' + esc(r[1]) + '">' + t().open + '</button>' + '<button class="b b3" data-pdf="' + esc(r[1]) + '">⬇️ PDF</button>' +
    '<button class="b b4" data-tv="' + esc(r[1]) + '">📊 ' + t().stats + '</button></div>';
}
// browse levels: section → group (By Topics joins Algebra + Geometry) → [Algebra/Geometry] → topic → tests
var BYT = { ALGEBRA: 1, GEOMETRY: 1, ALG11: 1, GEO11: 1 };
var SECO = ['9th Grade DIM', '11th Grade DIM', 'SAT'], SECC = { '9th Grade DIM': 'c1', '11th Grade DIM': 'c2', 'SAT': 'c3' }, SECI = { '9th Grade DIM': 'dim9', '11th Grade DIM': 'hero', 'SAT': 'sat' };
var ICO = { BYT: '📚', ALGEBRA: '➗', GEOMETRY: '📐', ALG11: '➗', GEO11: '📐', PP: '📝', PP11: '📝', PPT: '🧩', PPT11: '🧩', OTK: '🎯', OTK11: '🎯', OTKT: '🗂️', OTKT11: '🗂️',
  'SAT-ALG': '➗', 'SAT-ADV': '📈', 'SAT-PSD': '📊', 'SAT-GEO': '📐', 'SAT-PP': '📝' };
var ICK = { '9th Grade DIM': 'dim9', '11th Grade DIM': 'dim11', 'SAT': 'sat', BYT: 'byt', ALGEBRA: 'alg', ALG11: 'alg', GEOMETRY: 'geo', GEO11: 'geo', PP: 'pp', PP11: 'pp', PPT: 'ppt', PPT11: 'ppt', OTK: 'otk', OTK11: 'otk', OTKT: 'otkt', OTKT11: 'otkt',
  'SAT-ALG': 'alg', 'SAT-ADV': 'alg', 'SAT-PSD': 'calc', 'SAT-GEO': 'geo', 'SAT-PP': 'pp' };
var STK = { BYT: 'books', ALGEBRA: 'calc', ALG11: 'calc', GEOMETRY: 'dim9', GEO11: 'dim9', PP: 'hero', PP11: 'hero', PPT: 'dim11', PPT11: 'dim11', OTK: 'contact', OTK11: 'contact', OTKT: 'sat', OTKT11: 'sat',
  'SAT-ALG': 'calc', 'SAT-ADV': 'dim11', 'SAT-PSD': 'books', 'SAT-GEO': 'dim9', 'SAT-PP': 'hero' };
// Algebra / Geometry heading for a topic (by its first test ID), as on the website
function tsec(r) {
  var g = r[2], n = +String(r[1]).replace(/^[A-Z]+/, '').split('-')[0];
  if (g == 'ALGEBRA' || g == 'ALG11') return 'Algebra'; if (g == 'GEOMETRY' || g == 'GEO11') return 'Geometry';
  if (g == 'OTKT') return r[1].charAt(1) == 'A' ? 'Algebra' : 'Geometry';
  if (g == 'PPT') return n <= 14 ? 'Algebra' : 'Geometry'; if (g == 'PPT11' || g == 'OTKT11') return n <= 15 ? 'Algebra' : 'Geometry';
  return '';
}
function vg(g) { return BYT[g] ? 'BYT' : g; }
function gord(g) { return g == 'BYT' ? '1' : (GRP[g] || g); }
function keyFns() { var k = [function (r) { return r[0]; }, function (r) { return vg(r[2]); }]; k.push(function (r) { return r[3]; }); return k; }
function lab(i, k) { if (i == 0) return secName(k); if (k == 'BYT') return t().byt; if (i <= 2 && GRP[k]) return gname(k).replace(/^By Topics · /, ''); return k; }
function hero() {
  var td = new Date(); td.setHours(0, 0, 0, 0);
  var nT = RES ? RES.filter(function (r) { return r[0] >= +td; }).length : '…', nN = RES ? RES.filter(function (r) { return r[0] > seen; }).length : '…';
  return '<div class="hero"><div class="ht"><div class="h1">' + t().hi + '</div><div class="h2">' + t().sub + '</div>' +
    '<div class="chips"><span>📚 ' + ROWS.length + ' ' + t().tTests + '</span><span>✅ ' + t().today + ' ' + nT + ' ' + t().resW + '</span><span class="nw">🔔 ' + nN + ' ' + t().newR + '</span></div></div>' +
    '<img src="st/dim11.png" alt=""></div>';
}
function cmpId(a, b) { var x = a[1].split('-'), y = b[1].split('-'); for (var i = 0; i < Math.max(x.length, y.length); i++) { var u = x[i] || '', v = y[i] || ''; if (u == v) continue; if (u !== '' && v !== '' && !isNaN(+u) && !isNaN(+v)) return +u - +v; return u < v ? -1 : 1; } return 0; }
var SHOWN = [];
function tests() {
  if (tv) return testView(tv);
  var q = (window._q || ''), h = '<input class="s" id="q" placeholder="' + t().search + '" value="' + esc(q) + '">';
  SHOWN = [];
  if (q.length >= 2) {
    var ql = q.toLowerCase();
    SHOWN = ROWS.filter(function (r) { return (r[1] + ' ' + r[3] + ' ' + r[4] + ' ' + gname(r[2])).toLowerCase().indexOf(ql) >= 0; }).slice(0, 80);
    h += SHOWN.map(card).join('') || '<p class="msg">' + t().none + '</p>';
  } else {
    var lv = path.length, kf = keyFns(), rows = ROWS.filter(function (r) { for (var i = 0; i < lv; i++) if (kf[i](r) != path[i]) return false; return true; });
    if (lv == 0) h = hero() + h;
    if (lv) h += '<div class="crumb"><a href="#" data-p="0">' + t().all + '</a>' + path.map(function (p, i) { return ' › <a href="#" data-p="' + (i + 1) + '">' + esc(lab(i, p)) + '</a>'; }).join('') + '</div>';
    if (lv == kf.length) { SHOWN = rows.sort(cmpId); h += SHOWN.map(card).join(''); }
    else {
      var cnt = {}, order = [], first = {}, lastSec = '';
      rows.forEach(function (r) { var k = kf[lv](r); if (!(k in cnt)) { cnt[k] = 0; order.push(k); } cnt[k]++; if (!(k in first) || cmpId(r, first[k]) < 0) first[k] = r; });
      if (lv == 0) order.sort(function (a, b) { return SECO.indexOf(a) - SECO.indexOf(b); });
      else if (lv == 1 || false) order.sort(function (a, b) { return gord(a) < gord(b) ? -1 : 1; });
      else order.sort(function (a, b) { return cmpId(first[a], first[b]); });
      h += '<div class="' + (lv == 0 ? 'secs' : lv == 1 || false ? 'grps' : 'tops') + '">' + order.map(function (k, i) {
        var c = lv == 0 ? (SECC[k] || 'c1') : ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'][i % 6];
        if (lv == 0) return '<div class="it sec ' + c + '" data-k="' + esc(k) + '" style="animation-delay:' + i * 70 + 'ms"><div><b>' + esc(secName(k)) + '</b><small>' + cnt[k] + ' ' + t().test + '</small></div><span class="sic">' + (window.dmIcon ? dmIcon(ICK[k] || 'dim9', 64) : '') + '</span></div>';
        if (lv == 1 || false) return '<div class="it grp ' + c + '" data-k="' + esc(k) + '" style="animation-delay:' + i * 50 + 'ms"><span class="gic">' + (window.dmIcon ? dmIcon(ICK[k] || 'byt', 58) : '') + '</span><b>' + esc(lab(lv, k)) + '</b><small>' + cnt[k] + ' ' + t().test + '</small></div>';
        var sh = tsec(first[k]), hd = ''; if (sh && sh != lastSec) { lastSec = sh; hd = '<div class="sh">' + sh + '</div>'; }
        return hd + '<div class="it tp" data-k="' + esc(k) + '" style="animation-delay:' + Math.min(i, 12) * 30 + 'ms"><span class="dot ' + c + '"></span>' + esc(k) + ' <small>' + cnt[k] + '</small></div>';
      }).join('') + '</div>';
    }
  }
  $('m').innerHTML = h; header();
  var qi = $('q'); qi.oninput = function () { window._q = qi.value; var p = qi.selectionStart; tests(); var n = $('q'); n.focus(); n.setSelectionRange(p, p); };
  Array.prototype.forEach.call(document.querySelectorAll('.it'), function (e) { e.onclick = function () { path.push(e.getAttribute('data-k')); tests(); window.scrollTo(0, 0); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.crumb a'), function (e) { e.onclick = function (ev) { ev.preventDefault(); path = path.slice(0, +e.getAttribute('data-p')); tests(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cp]'), function (e) { e.onclick = function () { var m = message(SHOWN[+e.getAttribute('data-cp')]); (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { toast(t().copied); }).catch(function () { prompt(t().copyMan, m); }); }; });
  tvLinks(); otLinks();
  Array.prototype.forEach.call(document.querySelectorAll('[data-wa]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); window.open('https://wa.me/?text=' + encodeURIComponent(message(SHOWN[+e.getAttribute('data-wa')])), '_blank'); }; });
}

// ---------- results ----------
function results() {
  header();
  if (!RES) { $('m').innerHTML = '<p class="msg">' + t().rload + '</p>'; return fetchRes(); }
  var f = (window._rf || ''), fl = f.toLowerCase();
  var h = '<input class="s" id="rf" placeholder="' + (stu ? t().filter : t().fstu) + '" value="' + esc(f) + '">';
  if (!stu) { folders(h, fl); return; }
  h += '<div class="crumb"><a href="#" id="allst">' + t().res + '</a> › ' + esc(stuName(stu)) + '</div>';
  var list = RES.filter(function (r) { return nk(r[4]) == stu && (!fl || (r[3] + ' ' + r[2] + ' ' + (top0()[r[2]] || '')).toLowerCase().indexOf(fl) >= 0); });
  var top = top0();
  h += '<div class="acts"><button class="b b2" id="rep">📤 ' + t().rep + '</button><button class="b b3" id="mg">🔗 ' + t().merge + '</button></div>' + insight(stuAll());
  h += list.map(function (r, j) {
    var pc = r[6] ? Math.round(r[5] / r[6] * 100) : 0, cl = pc >= 80 ? 'g' : pc >= 50 ? 'y' : 'bad';
    var ph = String(r[9] || '').match(/https?:\/\/\S+/g) || [];
    return '<div class="r ' + cl + (r[11] ? ' done' : '') + '"><span class="sc">' + esc(r[5]) + ' / ' + esc(r[6]) + '</span><div class="n">' + esc(r[4]) + (r[0] > seenAt ? '<span class="new">' + t().isnew + '</span>' : '') + '</div>' +
      '<div class="d">' + esc(secName(r[1])) + ' · <a href="#" data-tv="' + esc(r[2]) + '">' + esc(top[r[2]] || '') + ' · ' + esc(r[3]) + ' 📊</a></div>' +
      '<div class="d">' + fmtT(r[0]) + ' · ' + pc + '%' + satB(r) + (r[8] ? ' · ' + t().mist + qchips(r[2], r[8], r) : '') + '</div>' +
      (ph.length ? '<div class="d">📷 ' + ph.map(function (u, i) { return '<a target="_blank" rel="noopener" href="' + esc(u) + '">' + t().photo + ' ' + (i + 1) + '</a>'; }).join(' · ') + '</div>' : '') +
      '<div class="ra"><label class="ex"><input type="checkbox" data-ex="' + j + '"' + (r[11] ? ' checked' : '') + '> ' + t().expl + '</label><button class="del" data-del="' + j + '">' + t().del + '</button></div></div>';
  }).join('') || '<p class="msg">' + t().noRes + '</p>';
  $('m').innerHTML = h; qLinks(); $('allst').onclick = function (ev) { ev.preventDefault(); stu = null; window._rf = ''; results(); };
  $('mg').onclick = mergeDlg; $('rep').onclick = report; tvLinks();
  var ri = $('rf'); ri.oninput = function () { window._rf = ri.value; var p = ri.selectionStart; results(); var n = $('rf'); n.focus(); n.setSelectionRange(p, p); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-ex]'), function (e) { e.onchange = function () {
    var r = list[+e.getAttribute('data-ex')], v = e.checked ? 1 : 0, card = e.closest('.r');
    r[11] = v; card.classList.toggle('done', !!v); e.disabled = true;
    api('tmark', [KEY, r[1], r[0], r[2], r[4], v]).then(function () { e.disabled = false; })
      .catch(function (er) { r[11] = v ? 0 : 1; e.checked = !v; card.classList.toggle('done', !v); e.disabled = false; alert(t().err + er.message); });
  }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-del]'), function (e) { e.onclick = function () {
    var r = list[+e.getAttribute('data-del')];
    ask(r[4] + ' · ' + r[3] + ' · ' + r[5] + ' / ' + r[6], function () {
    e.disabled = true; e.textContent = '…';
    api('tdel', [KEY, r[1], r[0], r[2], r[4]]).then(function () { RES = RES.filter(function (x) { return x !== r; }); toast(t().deleted); results(); })
      .catch(function (er) { e.disabled = false; e.textContent = t().del; alert(t().err + er.message); });
    });
  }; });
  if (RES.length) { seen = Math.max(seen, RES[0][0]); try { localStorage.setItem('dm_seen', seen); } catch (e) {} }
}
// one "folder" per student (same name = same folder; spaces and capital letters are ignored)
// in-app confirmation window (two clear buttons, so a stray tap does not delete)
function modal(html) {
  var d = document.createElement('div'); d.className = 'ov'; d.innerHTML = '<div class="dlg">' + html + '</div>';
  document.body.appendChild(d); d.onclick = function (ev) { if (ev.target === d) d.remove(); };
  var no = d.querySelector('.no'); if (no) no.onclick = function () { d.remove(); };
  return d;
}
function ask(info, ok, Q, S, Y, cls) {
  var d = modal('<div class="q' + (cls || '') + '">' + (Q || t().delQ) + '</div><div class="i">' + esc(info) + '</div><div class="w">' + (S || t().delS) + '</div>' +
    '<div class="bt"><button class="no">' + t().no + '</button><button class="yes' + (cls || '') + '">' + (Y || t().yes) + '</button></div>');
  d.querySelector('.bt button:last-child').onclick = function () { d.remove(); ok(); };
}
// ---------- one test: all students' scores + most missed questions ----------
function tvLinks() {
  Array.prototype.forEach.call(document.querySelectorAll('[data-tv]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); tv = e.getAttribute('data-tv'); tab = 1; show(); window.scrollTo(0, 0); }; });
}
function testView(id) {
  header();
  var row = (ROWS || []).filter(function (r) { return r[1] == id; })[0];
  var h = '<div class="crumb"><a href="#" id="tvb">' + t().tests + '</a> › ' + esc(id) + '</div>' +
    '<div class="t"><div class="l">' + esc(row ? row[3] + ' · ' + row[4] : id) + '</div><div class="m">' + esc(row ? secName(row[0]) + ' · ' + gname(row[2]) + ' · ' : '') + esc(id) + '</div>' +
    '<button class="b b1" data-ot="' + esc(id) + '">📄 ' + t().openT + '</button><button class="b b3" data-pdf="' + esc(id) + '">⬇️ ' + t().pdf + '</button></div>';
  if (!RES) { $('m').innerHTML = h + '<p class="msg">' + t().rload + '</p>'; $('tvb').onclick = function (ev) { ev.preventDefault(); tv = null; tests(); }; fetchRes(); return; }
  var list = RES.filter(function (r) { return r[2] == id; });
  if (!list.length) h += '<p class="msg">' + t().noRes + '</p>';
  else {
    var sum = 0, miss = {}, who = {};
    list.forEach(function (r) { sum += r[6] ? r[5] / r[6] * 100 : 0; who[nk(r[4])] = 1;
      (String(r[8] || '').match(/\d+/g) || []).forEach(function (q) { q = +q; miss[q] = (miss[q] || 0) + 1; }); });
    var n = list.length, ns = Object.keys(who).length;
    h += '<div class="sum"><b>' + ns + '</b> ' + t().of + ' · <b>' + n + '</b> ' + t().att + ' · ' + t().avg + ' <b>' + Math.round(sum / n) + '%</b></div>';
    var qs = Object.keys(miss).map(Number).sort(function (a, b) { return miss[b] - miss[a] || a - b; });
    h += '<h3>' + t().tvMiss + '</h3>' + (qs.length ? qs.map(function (q) { var p = Math.round(miss[q] / n * 100);
      return '<div class="bar qbar" data-qid="' + esc(id) + '" data-qn="' + q + '"><span class="bq">' + t().q + ' ' + q + ' 🔍</span><span class="bb"><i style="width:' + p + '%"></i></span><span class="bn">' + miss[q] + ' / ' + n + '</span></div>'; }).join('') : '<p class="msg">' + t().noMiss + '</p>');
    h += '<h3>' + t().tvStu + '</h3>' + list.slice().sort(function (a, b) { return (b[6] ? b[5] / b[6] : 0) - (a[6] ? a[5] / a[6] : 0) || b[0] - a[0]; }).map(function (r) {
      var pc = r[6] ? Math.round(r[5] / r[6] * 100) : 0, cl = pc >= 80 ? 'g' : pc >= 50 ? 'y' : 'bad';
      return '<div class="r ' + cl + (r[11] ? ' done' : '') + '" data-st="' + esc(nk(r[4])) + '"><span class="sc">' + esc(r[5]) + ' / ' + esc(r[6]) + '</span><div class="n">' + esc(r[4]) + '</div>' +
        '<div class="d">' + fmtT(r[0]) + ' · ' + pc + '%' + satB(r) + (r[8] ? ' · ' + t().mist + qchips(r[2], r[8], r) : '') + '</div></div>'; }).join('');
  }
  $('m').innerHTML = h;
  $('tvb').onclick = function (ev) { ev.preventDefault(); tv = null; tests(); };
  qLinks();
  Array.prototype.forEach.call(document.querySelectorAll('[data-st]'), function (e) { e.onclick = function () { tab = 2; stu = e.getAttribute('data-st'); window._rf = ''; show(); window.scrollTo(0, 0); }; });
}
// ---------- merge / rename a student folder (changes the Name column in the Sheet) ----------
function mergeDlg() {
  var from = stuName(stu), raw = {}; RES.forEach(function (r) { if (nk(r[4]) == stu) raw[r[4]] = 1; });
  var others = {}, order = []; RES.forEach(function (r) { var k = nk(r[4]); if (k && k != stu && !(k in others)) { others[k] = stuName(k); order.push(k); } });
  order.sort(function (a, b) { return others[a].localeCompare(others[b], 'az'); });
  var d = modal('<div class="q2">' + t().mergeT + '</div><div class="i">📁 ' + esc(from) + '</div><div class="w">' + t().mergeH + '</div>' +
    '<input class="s" id="mgq" value="' + esc(from) + '"><div class="ml" id="ml"></div><div class="bt"><button class="no">' + t().cancel + '</button></div>');
  function pick(name) {
    name = String(name).trim().replace(/\s+/g, ' '); if (!name) return; d.remove();
    ask(from + '  →  ' + name, function () {
      toast('…');
      api('tren', [KEY, Object.keys(raw), name]).then(function () {
        RES.forEach(function (r) { if (raw[r[4]]) r[4] = name; }); stu = nk(name); toast(t().merged); results();
      }).catch(function (er) { alert(t().err + er.message); });
    }, t().mergeQ, t().mergeS, t().mergeY, '2');
  }
  function draw() {
    var v = $('mgq').value.trim(), vl = nk(v), h = '';
    if (v && nk(v) != stu && !(nk(v) in others)) h += '<button class="mi nw" data-n="' + esc(v) + '">✏️ ' + t().newName + ': <b>' + esc(v) + '</b></button>';
    h += order.filter(function (k) { return !vl || k.indexOf(vl) >= 0 || v == from; }).slice(0, 40).map(function (k) { return '<button class="mi" data-n="' + esc(others[k]) + '">📁 ' + esc(others[k]) + '</button>'; }).join('');
    $('ml').innerHTML = h;
    Array.prototype.forEach.call(d.querySelectorAll('.mi'), function (b) { b.onclick = function () { pick(b.getAttribute('data-n')); }; });
  }
  $('mgq').oninput = draw; draw(); $('mgq').select();
}
// ---------- student insight: progress chart, weak topics, parent report ----------
var TOPG = { ALGEBRA: 1, GEOMETRY: 1, ALG11: 1, GEO11: 1, PPT: 1, PPT11: 1, OTKT: 1, OTKT11: 1, 'SAT-ALG': 1, 'SAT-ADV': 1, 'SAT-PSD': 1, 'SAT-GEO': 1 };
function stuAll() { return RES.filter(function (r) { return nk(r[4]) == stu; }); }
function pct(r) { return r[6] ? Math.round(r[5] / r[6] * 100) : 0; }
function trend(l) { // l: newest first
  if (l.length < 2) return 0; var k = Math.min(3, Math.floor(l.length / 2)), a = 0, b = 0;
  for (var i = 0; i < k; i++) { a += pct(l[i]); b += pct(l[l.length - 1 - i]); }
  var d = (a - b) / k; return d >= 5 ? 1 : d <= -5 ? -1 : 0;
}
function topics(l) {
  var g = {}, info = {}; (ROWS || []).forEach(function (x) { info[x[1]] = x; });
  l.forEach(function (r) { var x = info[r[2]]; if (!x || !TOPG[x[2]]) return; var k = x[3]; if (!g[k]) g[k] = { n: 0, s: 0 }; g[k].n++; g[k].s += pct(r); });
  return Object.keys(g).map(function (k) { return { t: k, p: Math.round(g[k].s / g[k].n), n: g[k].n }; });
}
function chart(l) {
  var a = l.slice(0, 20).reverse(); if (a.length < 2) return '<p class="msg small">' + t().few + '</p>';
  var W = 320, H = 120, L = 26, R = 8, T = 10, B = 18, x = function (i) { return L + i * (W - L - R) / (a.length - 1); }, y = function (p) { return T + (100 - p) * (H - T - B) / 100; };
  var pts = a.map(function (r, i) { return x(i).toFixed(1) + ',' + y(pct(r)).toFixed(1); }).join(' ');
  var g = [100, 80, 50, 0].map(function (p) { return '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(p) + '" y2="' + y(p) + '" class="gl"/><text x="' + (L - 4) + '" y="' + (y(p) + 3) + '" class="gt">' + p + '</text>'; }).join('');
  var area = '<polygon class="ar" points="' + x(0) + ',' + y(0) + ' ' + pts + ' ' + x(a.length - 1) + ',' + y(0) + '"/>';
  var dots = a.map(function (r, i) { var p = pct(r); return '<circle cx="' + x(i) + '" cy="' + y(p) + '" r="4" class="' + (p >= 80 ? 'dg' : p >= 50 ? 'dy' : 'dr') + '"><title>' + fmtT(r[0]) + ' · ' + p + '%</title></circle>'; }).join('');
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="ch">' + g + area + '<polyline points="' + pts + '" class="ln"/>' + dots +
    '<text x="' + L + '" y="' + (H - 3) + '" class="gt" text-anchor="start">' + fmtT(a[0][0]).slice(0, 5) + '</text><text x="' + (W - R) + '" y="' + (H - 3) + '" class="gt" text-anchor="end">' + fmtT(a[a.length - 1][0]).slice(0, 5) + '</text></svg>';
}
function insight(l) {
  if (!l.length) return '';
  var tr = trend(l), avg = Math.round(l.reduce(function (s, r) { return s + pct(r); }, 0) / l.length);
  var h = '<div class="ins"><div class="ih"><b>📈 ' + t().prog + '</b><span class="tr ' + (tr > 0 ? 'up' : tr < 0 ? 'dn' : 'fl') + '">' + (tr > 0 ? '▲ ' + t().up : tr < 0 ? '▼ ' + t().down : '● ' + t().flat) + '</span></div>' +
    '<div class="ia">' + t().avg + ' <b>' + avg + '%</b> · ' + l.length + ' ' + t().res1 + '</div>' + chart(l) + '</div>';
  var tp = topics(l).sort(function (a, b) { return a.p - b.p; }), wk = tp.filter(function (x) { return x.p < 70; }).slice(0, 5);
  h += '<div class="ins"><div class="ih"><b>🎯 ' + t().weak + '</b></div>' + (wk.length ? wk.map(function (x) {
    return '<div class="bar"><span class="bq bt">' + esc(x.t) + '</span><span class="bb"><i style="width:' + Math.max(x.p, 3) + '%;background:' + (x.p >= 50 ? '#FF9900' : '#c62828') + '"></i></span><span class="bn">' + x.p + '%</span></div>'; }).join('') :
    '<p class="msg small">' + (tp.length ? '✅ ' + t().noWeak : t().noTopic) + '</p>') + '</div>';
  return h;
}
function report() {
  var l = stuAll(), d = new Date(), tr = trend(l), avg = l.length ? Math.round(l.reduce(function (s, r) { return s + pct(r); }, 0) / l.length) : 0;
  var top = top0(), tp = topics(l), wk = tp.filter(function (x) { return x.p < 70; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 4), st = tp.filter(function (x) { return x.p >= 85; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 3);
  var m = '*' + t().rTitle + '*\n' + t().rStu + ': *' + stuName(stu) + '*\n' + t().rDate + ': ' + fmtT(+d).slice(0, 10) + '\n\n*' + t().rLast + ':*\n' +
    l.slice(0, 5).map(function (r) { return '• ' + fmtT(r[0]).slice(0, 5) + ' · ' + (top[r[2]] ? top[r[2]] + ' · ' : '') + r[3] + ' — ' + r[5] + '/' + r[6] + ' (' + pct(r) + '%)'; }).join('\n') +
    '\n\n*' + t().rAvg + ':* ' + avg + '% (' + l.length + ' ' + t().rTests + ')\n*' + t().rTr + ':* ' + (tr > 0 ? '📈 ' + t().up : tr < 0 ? '📉 ' + t().down : '➖ ' + t().flat);
  if (wk.length) m += '\n\n*' + t().rWeak + ':*\n' + wk.map(function (x) { return '• ' + x.t + ' (' + x.p + '%)'; }).join('\n');
  if (st.length) m += '\n\n*' + t().rStrong + ':*\n' + st.map(function (x) { return '• ' + x.t + ' (' + x.p + '%)'; }).join('\n');
  var dl = modal('<div class="q2">📤 ' + t().rep + '</div><pre class="rp">' + esc(m) + '</pre><div class="bt"><button class="no">' + t().cancel + '</button><button class="cp">' + t().copy + '</button><button class="wa">WhatsApp</button></div>');
  dl.querySelector('.cp').onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { toast(t().copied); }).catch(function () { prompt(t().copyMan, m); }); };
  dl.querySelector('.wa').onclick = function () { window.open('https://wa.me/?text=' + encodeURIComponent(m), '_blank'); };
}
// folder key: same student even if typed with/without Azerbaijani letters (ə/e/a, ı/i, ü/u, ö/o, ş/s, ç/c, ğ/g), capitals, dots or extra spaces
// ---------- open a question from its number (mistakes / most-missed) ----------
// SAT past paper: the same estimated SAT Math score the student sees after the test (200–800)
function satB(r) { if (!/^SP-/.test(String(r[2])) || !(+r[6] > 0)) return ''; return ' · <b class="satb">SAT ' + Math.round((200 + 600 * r[5] / r[6]) / 10) * 10 + '</b>'; }
function qchips(id, w, r) {
  var ri = r && RES ? RES.indexOf(r) : -1;
  return (String(w).match(/\d+/g) || []).map(function (n) { return '<a href="#" class="qc" data-qid="' + esc(id) + '" data-qn="' + n + '"' + (ri >= 0 ? ' data-ri="' + ri + '"' : '') + '>' + n + '</a>'; }).join(' ');
}
function otLinks() {
  Array.prototype.forEach.call(document.querySelectorAll('[data-ot]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); openTest(e.getAttribute('data-ot')); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-pdf]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); pdfDlg(e.getAttribute('data-pdf')); }; });
}
function qLinks() {
  otLinks();
  Array.prototype.forEach.call(document.querySelectorAll('[data-qn]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); ev.stopPropagation(); showQ(e.getAttribute('data-qid'), +e.getAttribute('data-qn'), e.getAttribute('data-ri')); }; });
}
var QC = {};
function tbh(x) { if (!x || !x.h) return ''; return '<div class="tbw">' + (x.c ? '<div class="tbc">' + esc(x.c) + '</div>' : '') + '<table class="tbx"><tr>' + x.h.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' + (x.r || []).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
function qhtml(q) {
  var h = '<div class="qv">' + (q.pre || []).filter(Boolean).map(function (s) { return '<img src="' + s + '">'; }).join('') +
    '<div class="qtx">' + esc(q.t) + '</div>' + (q.d ? '<div class="qds">' + esc(q.d) + '</div>' : '') + tbh(q.tb) + tbh(q.tb2) + (q.fig ? '<img src="' + q.fig + '">' : '') + (q.img ? '<img src="' + q.img + '">' : '');
  if (q.o && q.o.length) h += '<div class="qo">' + q.o.map(function (o) { var ok = (q.a || []).indexOf(o.v) >= 0;
    return '<div class="qop' + (ok ? ' ok' : '') + '">' + (ok ? '✔ ' : '') + (o.tb || o.fig ? esc(o.dv || '') + tbh(o.tb) + (o.fig ? '<img src="' + o.fig + '">' : '') : esc(o.v)) + (o.img ? '<img src="' + o.img + '">' : '') + '</div>'; }).join('') + '</div>';
  if (q.a && q.a.length) h += '<div class="qa">' + t().qAns + ': <b>' + esc(q.a.join(' / ')) + '</b></div>';
  if (q.s) h += '<div class="qs"><b>' + t().qSol + ':</b> ' + esc(q.s) + '</div>';
  if (q.dz) h += '<a class="b b3" target="_blank" rel="noopener" href="' + esc(q.dz) + '">📈 ' + t().qDz + '</a>';
  return h + '</div>';
}
// the student's own answer to question n of result row RES[ri] ({has:false} for results saved before this feature)
function yourAns(ri, n) {
  var r = ri != null && RES ? RES[+ri] : null, j = null;
  if (!r || !r[10]) return { has: false };
  try { j = JSON.parse(r[10]); } catch (e) { return { has: false }; }
  return { has: true, v: Object.prototype.hasOwnProperty.call(j, n) ? j[n] : null };
}
function showQ(id, n, ri) {
  var yo = yourAns(ri, n);
  var row = (ROWS || []).filter(function (r) { return r[1] == id; })[0];
  var d = modal('<div class="q2">' + t().q + ' ' + n + '</div><div class="ia">' + esc(row ? row[3] + ' · ' + row[4] : id) + '</div><div id="qbody" class="qbody"><p class="msg small">' + t().qLoad + '</p></div><div class="bt"><button class="no">' + t().qClose + '</button></div>');
  d.querySelector('.dlg').classList.add('wide');
  var k = id + '#' + n, put = function (q) { var b = d.querySelector('#qbody'); if (b) b.innerHTML = q ? qhtml2(q, 0, yo) : '<p class="msg small">' + t().qNo + '</p>'; };
  if (QC[k]) return put(QC[k]);
  api('tq', [KEY, id, [n]]).then(function (r) { var q = (r.q || [])[0]; if (q) QC[k] = q; put(q); }).catch(function (e) { var b = d.querySelector('#qbody'); if (b) b.innerHTML = '<p class="msg small">' + t().err + esc(e.message) + '</p>'; });
}
// ---------- Students: personal codes for the student app ----------
var STU = null;
function stuMsg(s) { return t().sMsg.replace('{n}', s[1].split(' ')[0]).replace('{c}', s[0]); }
function students() {
  header();
  if (!STU) { $('m').innerHTML = '<p class="msg">' + t().load + '</p>'; retry('tstu', [KEY]).then(function (r) { STU = r; if (tab == 3) students(); }).catch(function (e) { $('m').innerHTML = '<p class="msg">' + t().err + esc(e.message) + '</p>'; }); if (!RES) fetchRes(); return; }
  var have = {}; STU.forEach(function (s) { have[nk(s[1])] = 1; });
  var sug = [], seenK = {}; (RES || []).forEach(function (r) { var k = nk(r[4]); if (k && !have[k] && !seenK[k] && String(r[4]).trim().split(/\s+/).length > 1) { seenK[k] = 1; sug.push(stuName0(r[4])); } });
  var h = '<div class="sadd"><input class="s" id="snm" placeholder="' + t().sName + '"><div class="row2"><input class="s" id="sgr" placeholder="' + t().sGroup + '"><button id="sadd">' + t().sAdd + '</button></div></div>';
  if (sug.length) h += '<div class="sug"><small>' + t().sSug + '</small>' + sug.slice(0, 60).map(function (n) { return '<a href="#" data-sn="' + esc(n) + '">+ ' + esc(n) + '</a>'; }).join('') + '</div>';
  h += STU.slice().sort(function (a, b) { return a[1].localeCompare(b[1], 'az'); }).map(function (s) {
    return '<div class="sc2"><div class="n">' + esc(s[1]) + '</div>' + (s[2] ? '<div class="g">' + esc(s[2]) + '</div>' : '') + '<span class="code">' + esc(s[0]) + '</span><br>' +
      '<button class="b b1" data-sc="' + esc(s[0]) + '">' + t().copy + '</button><a class="b b2" href="#" data-sw="' + esc(s[0]) + '">WhatsApp</a><button class="del" style="display:inline-block;margin:2px 0 0" data-sd="' + esc(s[0]) + '">' + t().del + '</button></div>';
  }).join('') || '<p class="msg">' + t().sNone + '</p>';
  $('m').innerHTML = h;
  var add = function (name) {
    name = String(name || '').trim(); if (name.split(/\s+/).length < 2) { toast(t().sName); return; }
    api('tstuadd', [KEY, name, ($('sgr') || {}).value || '']).then(function (r) { STU.push(r); toast(t().sAdded + ': ' + r[0]); students(); }).catch(function (e) { alert(t().err + e.message); });
  };
  $('sadd').onclick = function () { add($('snm').value); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-sn]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); add(e.getAttribute('data-sn')); }; });
  var find = function (c) { return STU.filter(function (s) { return s[0] == c; })[0]; };
  Array.prototype.forEach.call(document.querySelectorAll('[data-sc]'), function (e) { e.onclick = function () { var m = stuMsg(find(e.getAttribute('data-sc'))); (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { toast(t().copied); }).catch(function () { prompt(t().copyMan, m); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-sw]'), function (e) { e.onclick = function (ev) { ev.preventDefault(); window.open('https://wa.me/?text=' + encodeURIComponent(stuMsg(find(e.getAttribute('data-sw')))), '_blank'); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-sd]'), function (e) { e.onclick = function () { var c = e.getAttribute('data-sd'), s = find(c);
    ask(s[1] + ' · ' + c, function () { api('tstudel', [KEY, c]).then(function () { STU = STU.filter(function (x) { return x[0] != c; }); toast(t().deleted); students(); }).catch(function (er) { alert(t().err + er.message); }); }, t().sDelQ); }; });
}
function stuName0(n) { return String(n).trim().replace(/\s+/g, ' '); }
// ---------- full test inside the teacher app (no name / password) + PDF download ----------
var TT = {}, LET = 'ABCDEFGH';
function optText(o) { return o.tb || o.fig ? esc(o.dv || '') + tbh(o.tb) + (o.fig ? '<img src="' + o.fig + '">' : '') : esc(String(o.v).replace(/^\s*[A-H]\)\s*/, '')); }
function ansText(q) {
  if (q.o && q.o.length && (q.y == 'mc' || q.y == 'cb')) {
    var L = []; q.o.forEach(function (o, i) { if ((q.a || []).indexOf(o.v) >= 0) L.push(LET.charAt(i) + ((o.tb || o.fig) ? '' : ') ' + String(o.v).replace(/^\s*[A-H]\)\s*/, ''))); });
    if (L.length) return L.join(', ');
  }
  return (q.a || []).join(' / ');
}
// one question: options are lettered and NOT marked; the answer is shown in a separate line (can be hidden)
function qhtml2(q, num, yo) {
  var mine = function (o) { if (!yo || !yo.has || yo.v == null) return false; return [].concat(yo.v).map(String).indexOf(String(o.v)) >= 0; }, shown = false;
  var h = '<div class="qv">' + (num ? '<div class="qn">' + num + '</div>' : '') + (q.pre || []).filter(Boolean).map(function (s) { return '<img src="' + s + '">'; }).join('') +
    '<div class="qtx">' + esc(num ? String(q.t).replace(/^\s*\d+\s*[.)]\s*/, '') : q.t) + '</div>' + (q.d ? '<div class="qds">' + esc(q.d) + '</div>' : '') + tbh(q.tb) + tbh(q.tb2) + (q.fig ? '<img src="' + q.fig + '">' : '') + (q.img ? '<img src="' + q.img + '">' : '');
  if (q.o && q.o.length) h += '<div class="qo">' + q.o.map(function (o, i) { var m = mine(o); if (m) shown = true; return '<div class="qop' + (m ? ' mine' : '') + '"><b class="ql">' + LET.charAt(i) + ')</b> ' + optText(o) + (o.img ? '<img src="' + o.img + '">' : '') + (m ? '<span class="yl">' + t().your + '</span>' : '') + '</div>'; }).join('') + '</div>';
  if (yo && yo.has && !shown) h += '<div class="yline">' + (yo.v == null || yo.v === '' ? t().noAns : t().your + ': <b>' + esc([].concat(yo.v).join(', ')) + '</b>') + '</div>';
  if (q.y == 'other') h += '<div class="qw">✍ ' + t().qWr + '</div>';
  var k = '';
  if (q.a && q.a.length) k += '<div class="qa">' + t().qAns + ': <b>' + esc(ansText(q)) + '</b></div>';
  if (q.s) k += '<div class="qs"><b>' + t().qSol + ':</b> ' + esc(q.s) + '</div>';
  if (q.dz) k += '<a class="b b3" target="_blank" rel="noopener" href="' + esc(q.dz) + '">📈 ' + t().qDz + '</a>';
  return h + (k ? '<div class="qkey">' + k + '</div>' : '') + '</div>';
}
function loadTest(id) { if (TT[id]) return Promise.resolve(TT[id]); return api('ttest', [KEY, id]).then(function (r) { TT[id] = r; return r; }); }
function testTitle(id) { var row = (ROWS || []).filter(function (r) { return r[1] == id; })[0]; return { t: row ? row[3] + ' · ' + row[4] : id, m: row ? secName(row[0]) + ' · ' + gname(row[2]) + ' · ' + id : id }; }
function openTest(id) {
  var tt = testTitle(id), d = document.createElement('div'); d.className = 'ov full';
  d.innerHTML = '<div class="tsheet"><div class="tsh"><button class="tx" id="tclose">✕</button><div><b>' + esc(tt.t) + '</b><small>' + esc(tt.m) + '</small></div></div>' +
    '<div class="tbar"><button class="b b1" id="tpdf">⬇️ ' + t().pdf + '</button><label class="kt"><input type="checkbox" id="tkey"> 🔑 ' + t().showKey + '</label></div><div id="tbody" class="tbody nokey"><p class="msg small">' + t().qLoad + '</p></div></div>';
  document.body.appendChild(d); document.body.style.overflow = 'hidden';
  var close = function () { d.remove(); document.body.style.overflow = ''; };
  d.querySelector('#tclose').onclick = close;
  d.querySelector('#tkey').onchange = function () { d.querySelector('#tbody').classList.toggle('nokey', !this.checked); };
  d.querySelector('#tpdf').onclick = function () { pdfDlg(id); };
  loadTest(id).then(function (r) { var b = d.querySelector('#tbody'); if (!b) return;
    b.innerHTML = (r.q || []).map(function (q, i) { return '<div class="tq">' + qhtml2(q, q.n || i + 1) + '</div>'; }).join('') || '<p class="msg small">' + t().qNo + '</p>'; })
    .catch(function (e) { var b = d.querySelector('#tbody'); if (b) b.innerHTML = '<p class="msg small">' + t().err + esc(e.message) + '</p>'; });
}
function pdfDlg(id) {
  var d = modal('<div class="q2">⬇️ ' + t().pdf + '</div><div class="w">' + t().pdfQ + '</div><div class="bt bt3"><button class="p0">' + t().pdfNo + '</button><button class="p1">' + t().pdfKey + '</button></div><div class="bt"><button class="no">' + t().cancel + '</button></div>');
  d.querySelector('.p0').onclick = function () { d.remove(); makePdf(id, false); };
  d.querySelector('.p1').onclick = function () { d.remove(); makePdf(id, true); };
}
function makePdf(id, withKey) {
  toast(t().pdfMaking);
  api('tpdf', [KEY, id, !!withKey]).then(function (r) {
    var bin = atob(r.b64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([u8], { type: 'application/pdf' })), a = document.createElement('a');
    a.href = url; a.download = r.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000); toast('✔ ' + r.name);
  }).catch(function (e) { alert(t().err + e.message); });
}
// ---------- weekly leaderboard for the teacher (full names, every week kept) ----------
var RBS = '9th Grade DIM', RBW = 0, RBSEC = [['9th Grade DIM', 'DİM 9'], ['11th Grade DIM', 'DİM 11'], ['SAT', 'SAT']];
function rboard() {
  header();
  $('m').innerHTML = '<h3 class="rkh">🏆 ' + t().rkT + '</h3><p class="rki">' + t().rkInfo + '</p><div id="rb"><p class="msg">' + t().load + '</p></div>';
  api('tboard', [KEY, RBS, RBW]).then(function (b) {
    var el = $('rb'); if (!el || tab != 4) return;
    var f = function (ms) { var d = new Date(ms); return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear(); };
    var md = ['🥇', '🥈', '🥉'], h = '<div class="btab">' + RBSEC.map(function (x) { return '<button data-rs="' + x[0] + '" class="' + (x[0] == b.sec ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="bwk"><button id="rwp">‹</button><span><b>' + (b.w == 0 ? t().wk0 : b.w == 1 ? t().wk1 : '') + '</b> ' + f(b.since) + ' – ' + f(b.until - 1) + '</span><button id="rwn"' + (RBW ? '' : ' disabled') + '>›</button></div>';
    h += b.top.length ? b.top.map(function (x, i) {
      return '<div class="rbr' + (i < 3 ? ' t3' : '') + '"><span class="rbp">' + (md[i] || '#' + (i + 1)) + '</span><span class="rba">' + (window.dmAv ? dmAv(x[4] || 'classic', 36) : '') + '</span><span class="rbn">' + esc(x[0]) + '</span><span class="rbx"><b>' + x[1] + '</b> ' + t().rkPts + '<small>' + x[2] + ' ' + t().test + '</small></span></div>';
    }).join('') : '<p class="msg">' + t().rkNone + '</p>';
    el.innerHTML = h;
    Array.prototype.forEach.call(el.querySelectorAll('[data-rs]'), function (x) { x.onclick = function () { RBS = x.getAttribute('data-rs'); rboard(); }; });
    $('rwp').onclick = function () { RBW++; rboard(); }; $('rwn').onclick = function () { if (RBW) { RBW--; rboard(); } };
  }).catch(function (e) { var el = $('rb'); if (el) el.innerHTML = '<p class="msg">' + t().err + esc(e.message) + '</p>'; });
}
function nk(n) {
  var cy = { 'а': 'a', 'е': 'e', 'ә': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'у': 'y', 'х': 'x', 'к': 'k', 'м': 'm', 'т': 't', 'н': 'h', 'в': 'b', 'і': 'i', 'ј': 'j', 'ү': 'u', 'һ': 'h', 'ө': 'o' };
  return String(n || '').toLowerCase().replace(/[аеәорсухкмтнвіјүһө]/g, function (c) { return cy[c]; }).replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').replace(/[əƏ]/g, 'e').replace(/[ıIİ]/g, 'i')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/e/g, 'a').replace(/[^a-z0-9\u0400-\u04ff]+/g, ' ').trim();
}
function stuName(k) { for (var i = 0; i < RES.length; i++) if (nk(RES[i][4]) == k) return String(RES[i][4]).trim().replace(/\s+/g, ' '); return k; }
function top0() { var m = {}; (ROWS || []).forEach(function (x) { m[x[1]] = x[3]; }); return m; }
function folders(h, fl) {
  var g = {}, order = [];
  RES.forEach(function (r) { var k = nk(r[4]); if (!k) k = '?'; if (!g[k]) { g[k] = { name: String(r[4]).trim().replace(/\s+/g, ' ') || '?', n: 0, last: r[0], sum: 0, cnt: 0, nw: 0 }; order.push(k); }
    var x = g[k]; x.n++; if (r[6]) { x.sum += r[5] / r[6] * 100; x.cnt++; } if (r[0] > seenAt) x.nw++; });
  order = order.filter(function (k) { return !fl || g[k].name.toLowerCase().indexOf(fl) >= 0; });
  h += order.map(function (k) { var x = g[k];
    var ini = x.name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(), ci = 0; for (var z = 0; z < k.length; z++) ci = (ci + k.charCodeAt(z)) % 6;
    return '<div class="it stu" data-s="' + esc(k) + '"><span class="av c' + (ci + 1) + '">' + esc(ini) + '</span><span class="sn">' + esc(x.name) + (x.nw ? '<span class="new">' + x.nw + ' ' + t().isnew + '</span>' : '') +
      '<br><small>' + x.n + ' ' + t().res1 + ' · ' + t().avg + ' ' + (x.cnt ? Math.round(x.sum / x.cnt) : 0) + '% · ' + t().last + ' ' + fmtT(x.last) + '</small></span></div>'; }).join('') || '<div class="empty"><img src="st/books.png" alt=""><p>' + t().noRes + '</p></div>';
  $('m').innerHTML = h;
  var ri = $('rf'); ri.oninput = function () { window._rf = ri.value; var p = ri.selectionStart; results(); var n = $('rf'); n.focus(); n.setSelectionRange(p, p); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-s]'), function (e) { e.onclick = function () { stu = e.getAttribute('data-s'); window._rf = ''; results(); window.scrollTo(0, 0); }; });
  if (RES.length) { seen = Math.max(seen, RES[0][0]); try { localStorage.setItem('dm_seen', seen); } catch (e) {} }
}
function fetchRes() {
  return retry('tres', [KEY, 1000]).then(function (r) { RES = r; if (tab == 2) results(); else if (tab == 3) students(); else if (tab == 1 && (tv || (!path.length && document.activeElement !== $('q')))) tests(); }).catch(function (e) { $('m').innerHTML = '<p class="msg">' + t().err + esc(e.message) + '</p>'; });
}
// ---------- Hesabatlar: monthly parent reports (Tədris hesabatı) ----------
var REPS = null, RSTU = null, CUR = null, RST = null, RTESTS = null;
var AZM = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
var COURSES = ['SAT', 'DİM 9', 'DİM 11', 'DİM', 'IGCSE', 'A-Level', 'IB', 'Məktəb riyaziyyatı'];
var ATL = { v: 'Vaxtında', l5: '5 dəq gecikib', l10: '10 dəq gecikib', l15: '15+ dəq gecikib', a: 'Gəlməyib' };
function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
// dates may come back from the Sheet as text "2026-12-12" or as a full date text – always turn them into yyyy-mm-dd
function nd(x) { if (!x) return ''; var m = String(x).match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return m[0]; var d = new Date(x); return isNaN(d) ? '' : isoD(d); }
function isoD(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function dTxt(iso) { iso = nd(iso); if (!iso) return ''; var p = iso.split('-'); return (+p[2]) + ' ' + AZM[+p[1] - 1]; }
function perTxt(r) { var f = nd(r.from), e = nd(r.to), a = f ? f.split('-') : null, b = e ? e.split('-') : null; if (!a) return ''; return (+a[2]) + ' ' + cap(AZM[+a[1] - 1]) + (a[0] != (b || a)[0] ? ' ' + a[0] : '') + ' - ' + (b ? (+b[2]) + ' ' + cap(AZM[+b[1] - 1]) + ' ' + b[0] : '…'); }
function monTxt(r) { var a = (nd(r.to) || nd(r.from) || '').split('-'); return a.length > 1 ? cap(AZM[+a[1] - 1]) + ' ' + a[0] : ''; }
function rsave(now) {
  if (!CUR) return; clearTimeout(RST); var c0 = CUR, el = $('rsv'); if (el) { el.textContent = '…'; el.className = 'rsv'; }
  RST = setTimeout(function () {
    var c = c0; c.period = perTxt(c);
    api('rsave', [KEY, c]).then(function (id) { c.id = id; REPS = null; var e2 = $('rsv'); if (e2) { e2.textContent = '✔ Yadda saxlanıldı'; e2.className = 'rsv ok'; } })
      .catch(function (e) { var e2 = $('rsv'); if (e2) { e2.textContent = '⚠ ' + e.message; e2.className = 'rsv bad'; } });
  }, now ? 0 : 1200);
}
function reports() {
  header();
  if (!STU) { $('m').innerHTML = '<p class="msg">' + t().load + '</p>'; retry('tstu', [KEY]).then(function (r) { STU = r; if (tab == 5) reports(); }).catch(function (e) { $('m').innerHTML = '<p class="msg">' + t().err + esc(e.message) + '</p>'; }); return; }
  if (CUR) return reditor();
  if (!REPS) { $('m').innerHTML = '<p class="msg">' + t().load + '</p>'; retry('rlist', [KEY]).then(function (r) { REPS = r; if (tab == 5) reports(); }).catch(function (e) { $('m').innerHTML = '<p class="msg">' + t().err + esc(e.message) + '</p>'; }); return; }
  if (RSTU) return rfolder();
  // one folder per student (rows with status "folder" keep empty folders)
  var P = {}; REPS.forEach(function (r) { var k = nk(r[1]); if (!P[k]) P[k] = { n: r[1], g: '', c: 0 }; if (r[6] != 'folder') { P[k].c++; P[k].g = r[2]; } });
  var keys = Object.keys(P).sort(function (x, y) { return P[x].n.localeCompare(P[y].n, 'az'); });
  var h = '<button class="b rpdf" id="rpadd">＋ Şagird əlavə et</button>';
  h += keys.map(function (k) { var x = P[k], ini = x.n.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
    return '<div class="it stu" data-rs="' + esc(x.n) + '"><span class="av c1">' + esc(ini) + '</span><span class="sn">📁 ' + esc(x.n) + '<br><small>' + (x.c ? x.c + ' hesabat' : 'hesabat yoxdur') + (x.g ? ' · ' + esc(x.g) : '') + '</small></span></div>'; }).join('');
  if (!keys.length) h += '<p class="msg">Hələ şagird qovluğu yoxdur. Yuxarıdakı düymə ilə şagird əlavə edin.</p>';
  $('m').innerHTML = h;
  $('rpadd').onclick = function () {
    var d = modal('<div class="q2">Şagird əlavə et</div><div class="rlbl">Ad və soyad</div><input class="s" id="rnm" placeholder="Ad və soyad"><div class="bt"><button class="no">' + t().no + '</button><button class="yes2" id="rnok">Yarat</button></div>');
    var inp = d.querySelector('#rnm'); setTimeout(function () { inp.focus(); }, 50);
    d.querySelector('#rnok').onclick = function () {
      var n = String(inp.value || '').trim().replace(/\s+/g, ' '); if (n.split(' ').length < 2) { toast('Ad və soyad yazın'); inp.focus(); return; }
      if (P[nk(n)]) { d.remove(); RSTU = P[nk(n)].n; reports(); return; }
      var b = d.querySelector('#rnok'); b.disabled = true; b.textContent = '…';
      api('rsave', [KEY, { name: n, status: 'folder', L: [] }]).then(function () { d.remove(); REPS = null; RSTU = n; reports(); window.scrollTo(0, 0); })
        .catch(function (e) { b.disabled = false; b.textContent = 'Yarat'; alert(t().err + e.message); });
    };
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-rs]'), function (e) { e.onclick = function () { RSTU = e.getAttribute('data-rs'); reports(); window.scrollTo(0, 0); }; });
}
function rfolder() {
  var fold = REPS.filter(function (r) { return nk(r[1]) == nk(RSTU) && r[6] == 'folder'; }), list = REPS.filter(function (r) { return nk(r[1]) == nk(RSTU) && r[6] != 'folder'; }).sort(function (a, b) { return nd(b[3]).localeCompare(nd(a[3])); });
  var h = '<div class="crumb"><a href="#" id="rall">Hesabatlar</a> › ' + esc(RSTU) + '</div><button class="b rpdf" id="rnew">＋ Yeni hesabat</button>';
  h += list.map(function (r) {
    return '<div class="r rrep" data-ri="' + esc(r[0]) + '"><span class="sc"><span class="rpill ' + (r[6] == 'sent' ? 'ok' : 'dr') + '">' + (r[6] == 'sent' ? 'Göndərildi ✔' : 'Davam edir') + '</span></span><div class="n">' + esc(monTxt({ from: r[3], to: r[4] })) + ' · ' + esc(r[2]) + '</div><div class="d">' + esc(perTxt({ from: r[3], to: r[4] })) + ' · ' + r[7] + ' dərs</div></div>';
  }).join('') || '<p class="msg">Hələ hesabat yoxdur. Yuxarıdakı düymə ilə yeni hesabat yaradın.</p>' + (fold.length ? '<button class="del" id="rfdel" style="margin:18px auto">Qovluğu sil</button>' : '');
  $('m').innerHTML = h;
  if ($('rfdel')) $('rfdel').onclick = function () { ask(RSTU, function () { Promise.all(fold.map(function (r) { return api('rdel', [KEY, r[0]]); })).then(function () { REPS = null; RSTU = null; toast(t().deleted); reports(); }).catch(function (e) { alert(t().err + e.message); }); }); };
  $('rall').onclick = function (ev) { ev.preventDefault(); RSTU = null; reports(); };
  $('rnew').onclick = rnewDlg;
  Array.prototype.forEach.call(document.querySelectorAll('[data-ri]'), function (e) { e.onclick = function () { $('m').innerHTML = '<p class="msg">' + t().load + '</p>'; api('rget', [KEY, e.getAttribute('data-ri')]).then(function (r) { r.from = nd(r.from); r.to = nd(r.to); r.L = (r.L || []).map(function (l) { l.date = nd(l.date); return l; }); CUR = r; RTESTS = null; reports(); window.scrollTo(0, 0); }).catch(function (er) { alert(t().err + er.message); reports(); }); }; });
}
function rnewDlg() {
  var last = REPS.filter(function (r) { return nk(r[1]) == nk(RSTU) && r[6] != 'folder'; }).sort(function (a, b) { return nd(b[3]).localeCompare(nd(a[3])); })[0], c0 = last ? last[2] : 'SAT';
  var d = modal('<div class="q2">Yeni hesabat</div><div class="ia">' + esc(RSTU) + '</div><div class="rlbl">Riyaziyyat kursunun növü</div><div class="rseg" id="rcs">' + COURSES.map(function (c) { return '<span data-c="' + esc(c) + '" class="' + (c == c0 ? 'rsel' : '') + '">' + esc(c) + '</span>'; }).join('') + '</div>' +
    '<div class="rlbl">Hesabat aralığı: başlanğıc</div><input type="date" class="s" id="rfrom" value="' + isoD() + '"><div class="rlbl">Son (sonra da yazmaq olar)</div><input type="date" class="s" id="rto">' +
    '<div class="bt"><button class="no">' + t().no + '</button><button class="yes2" id="rgo">Yarat</button></div>');
  var cs = c0;
  Array.prototype.forEach.call(d.querySelectorAll('[data-c]'), function (e) { e.onclick = function () { cs = e.getAttribute('data-c'); Array.prototype.forEach.call(d.querySelectorAll('[data-c]'), function (x) { x.className = x === e ? 'rsel' : ''; }); }; });
  d.querySelector('#rgo').onclick = function () {
    CUR = { name: RSTU, course: cs, from: d.querySelector('#rfrom').value, to: d.querySelector('#rto').value, L: [], dev: '', comment: '', status: '' }; RTESTS = null;
    d.remove(); rsave(true); reports(); window.scrollTo(0, 0);
  };
}
function sheet(title, html, cb) {
  var d = document.createElement('div'); d.className = 'ov sh'; d.innerHTML = '<div class="shb"><b>' + esc(title) + '</b>' + html + '</div>';
  document.body.appendChild(d); d.onclick = function (ev) { if (ev.target === d) d.remove(); }; cb(d); return d;
}
function qPick(title, cur, opts, done) {
  sheet(title, '<div class="rseg big">' + opts.map(function (o) { return '<span data-v="' + esc(o[0]) + '" class="' + (String(o[0]) === String(cur) ? 'rsel' : '') + '" style="background:' + (o[2] || '#fff') + '">' + esc(o[1]) + '</span>'; }).join('') + '<span data-v="" style="background:#fff">✕ Boş</span></div>', function (d) {
    Array.prototype.forEach.call(d.querySelectorAll('[data-v]'), function (e) { e.onclick = function () { d.remove(); done(e.getAttribute('data-v')); }; });
  });
}
var QO = function () { return [1, 2, 3, 4, 5].map(function (k) { return [k, REP.Q[k], REP.QC[k]]; }); };
function rpl(v, scr) { if (v === '' || v == null) return '<span class="rph">＋</span>'; if (scr) return '<span class="rpi" style="background:' + (v >= 7 ? '#d9f0c9' : v >= 5 ? '#fff0b3' : v >= 3 ? '#fde0c8' : '#f9c9c9') + '">' + esc(v) + '</span>'; return '<span class="rpi" style="background:' + (REP.QC[v] || '#eee') + '">' + esc(REP.Q[v] || v) + '</span>'; }
function rchart() {
  var S = REP.stats(CUR), n = Math.max(CUR.L.length, 8), W = 340, H = 150, x0 = 30, gw = W - x0 - 4, gh = 110, g = gw / n, bw = Math.min(12, g * 0.32), s = '';
  for (var k = 0; k <= 10; k += 2) { var y = 8 + gh - gh * k / 10; s += '<line x1="' + x0 + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#e5e5e5"/><text x="' + (x0 - 3) + '" y="' + (y + 3) + '" font-size="7" text-anchor="end" fill="#666">' + k * 10 + '%</text>'; }
  for (var i = 0; i < n; i++) {
    var c = x0 + g * i + g / 2;
    if (i < CUR.L.length) [[S.hp[i], '#F7941D', -bw - 1], [S.lp[i], '#0E3A6B', 1]].forEach(function (b) { if (b[0] == null) return; var bh = gh * Math.min(100, b[0]) / 100; s += '<rect x="' + (c + b[2]) + '" y="' + (8 + gh - bh) + '" width="' + bw + '" height="' + bh + '" fill="' + b[1] + '"/>'; });
    else s += '<rect x="' + (c - bw - 1) + '" y="8" width="' + (2 * bw + 2) + '" height="' + gh + '" fill="none" stroke="#ccd" stroke-dasharray="3 3"/>';
    s += '<text x="' + c + '" y="' + (gh + 20) + '" font-size="7" text-anchor="middle" fill="#666">' + REP.ROM[i + 1] + '</text>';
  }
  return '<div class="rbox"><h4>Ev tapşırığının və dərsin keyfiyyəti analizi</h4><div class="rlg"><i style="background:#F7941D"></i>Ev tapşırığının keyfiyyəti <i style="background:#0E3A6B"></i>Dərsin keyfiyyəti</div><svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' + s + '</svg></div>';
}
function rtests() {
  if (!RTESTS) { api('rtests', [KEY, CUR.name, CUR.from, CUR.to]).then(function (r) { RTESTS = r; var e = $('rtst'); if (e) e.outerHTML = rtestsHtml(); }).catch(function () { RTESTS = []; }); return '<div id="rtst" class="rbox"><p class="msg small">' + t().load + '</p></div>'; }
  return rtestsHtml();
}
function rtestsHtml() {
  var T = RTESTS || [], avg = T.length ? Math.round(T.reduce(function (a, x) { return a + x[4] / x[5] * 100; }, 0) / T.length) : 0;
  return '<div id="rtst" class="rbox rts"><div class="rtsh">Ev tapşırığı olaraq işlədiyi testlər <span>' + (T.length ? T.length + ' test · orta ' + avg + '%' : 'bu dövrdə test yoxdur') + '</span></div>' +
    T.map(function (x) { var d = new Date(x[0]), p = Math.round(x[4] / x[5] * 100); return '<div class="rtr"><span>' + d.getDate() + ' ' + AZM[d.getMonth()].slice(0, 3) + '</span><span class="nm">' + esc((x[2] ? x[2] + ' · ' : '') + x[3]) + '</span><span>' + x[4] + ' / ' + x[5] + '</span><span class="rpi" style="background:' + (p >= 80 ? '#d9f0c9' : p >= 50 ? '#fff0b3' : '#f9c9c9') + '">' + p + '%</span></div>'; }).join('') + '</div>';
}
function reditor() {
  var c = CUR, L = c.L, R = REP.ROM;
  var h = '<div class="crumb"><a href="#" id="rbk">' + esc(c.name) + '</a> › ' + esc(monTxt(c) || 'Yeni') + ' <span id="rsv" class="rsv ok">✔</span></div>';
  h += '<div class="rhd">Tələbənin Aylıq Performans Hesabatı</div>';
  h += '<table class="rinf"><tr><td>Tələbənin adı və soyadı</td><td>' + esc(c.name) + '</td></tr><tr><td>Riyaziyyat kursunun növü</td><td><a href="#" id="rcrs">' + esc(c.course) + ' ✎</a></td></tr><tr><td>Hesabat aralığı</td><td><input type="date" id="rf" value="' + esc(c.from) + '"> – <input type="date" id="rt" value="' + esc(c.to) + '"></td></tr></table>';
  h += '<div class="rsc"><table class="rg"><tr><th rowspan="2" class="rdn">Dərs nömrəsi və tarix</th><th rowspan="2" class="nv">Davamiyyət</th><th colspan="3" class="or">Ev tapşırığı</th><th colspan="4" class="nv">Dərsin keyfiyyəti</th><th rowspan="2" class="or">Günlük ümumi qiymət- ləndirmə (10 üzərindən)</th></tr>' +
    '<tr><th class="or">Evə verilən sual sayı</th><th class="or">Düzgün həll edilən sual sayı</th><th class="or">Ev tapşırığının keyfiyyəti</th><th class="nv">Dərsdə işlənən sual sayı</th><th class="nv">Düzgün həll etdiyi sual sayı</th><th class="nv">Mövzunu anlama səviyyəsi</th><th class="nv">Aktivlik və diqqət</th></tr>';
  L.forEach(function (l, i) {
    h += '<tr><td class="rdn" data-ld="' + i + '">' + R[i + 1] + ' dərs - ' + esc(dTxt(l.date)) + ' ✎</td><td data-la="' + i + '"><span class="rpi" style="background:' + REP.AT[l.at || 'v'][2] + '">' + ATL[l.at || 'v'] + '</span></td>' +
      '<td><input inputmode="numeric" data-ln="' + i + ':hg" value="' + esc(l.hg) + '"></td><td><input inputmode="numeric" data-ln="' + i + ':hc" value="' + esc(l.hc) + '"></td>' +
      '<td data-lq="' + i + ':hq">' + rpl(l.hq) + '</td><td><input inputmode="numeric" data-ln="' + i + ':lg" value="' + esc(l.lg) + '"></td><td><input inputmode="numeric" data-ln="' + i + ':lc" value="' + esc(l.lc) + '"></td>' +
      '<td data-lq="' + i + ':un">' + rpl(l.un) + '</td><td data-lq="' + i + ':ac">' + rpl(l.ac) + '</td><td data-ls="' + i + '">' + rpl(l.sc, 1) + '</td></tr>' +
      '<tr><td colspan="10" class="rrv"><textarea rows="1" data-lr="' + i + '" placeholder="💬 Günün rəyi / mövzu">' + esc(l.rv) + '</textarea></td></tr>';
  });
  h += '</table></div><button class="b b1 rnew" id="radd">＋ Yeni dərs</button>';
  h += '<div id="rch">' + rchart() + '</div>' + rtests();
  h += '<table class="ryk"><tr><td colspan="2" class="th">Yekun nəticə</td></tr><tr><td>İnkişaf var?</td><td><div class="rseg">' + ['Bəli', 'Qismən', 'Xeyr'].map(function (x) { return '<span data-dev="' + x + '" class="' + (c.dev == x ? 'rsel' : '') + '">' + x + '</span>'; }).join('') + '</div></td></tr>' +
    '<tr><td colspan="2" class="th">Müəllim rəyi</td></tr><tr><td colspan="2"><textarea id="rcm" rows="6" placeholder="Müəllim rəyi…">' + esc(c.comment) + '</textarea></td></tr><tr><td class="gr">Müəllim:</td><td class="gr">Telli Bayramova</td></tr></table>';
  h += '<button class="b rpdf" id="rpdf">📄 PDF hesabat yarat</button><button class="b rwa" id="rwa">WhatsApp ilə valideynə göndər</button><button class="del" id="rdel" style="margin:14px auto 30px">Hesabatı sil</button>';
  $('m').innerHTML = h;
  // events
  $('rbk').onclick = function (ev) { ev.preventDefault(); rsave(true); CUR = null; REPS = null; reports(); };
  $('rcrs').onclick = function (ev) { ev.preventDefault(); qPick('Riyaziyyat kursunun növü', c.course, COURSES.map(function (x) { return [x, x]; }), function (v) { if (v) { c.course = v; rsave(); reditor(); } }); };
  $('rf').onchange = function () { c.from = this.value; RTESTS = null; rsave(); reditor(); }; $('rt').onchange = function () { c.to = this.value; RTESTS = null; rsave(); reditor(); };
  var redraw = function () { $('rch').innerHTML = rchart(); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-ln]'), function (e) { e.oninput = function () { var p = e.getAttribute('data-ln').split(':'), v = e.value.replace(/[^\d]/g, ''); e.value = v; L[+p[0]][p[1]] = v === '' ? '' : +v; redraw(); rsave(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-lr]'), function (e) { var fit = function () { e.style.height = 'auto'; e.style.height = e.scrollHeight + 'px'; }; fit(); e.oninput = function () { L[+e.getAttribute('data-lr')].rv = e.value; fit(); rsave(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-lq]'), function (e) { e.onclick = function () { var p = e.getAttribute('data-lq').split(':'), l = L[+p[0]], tt = { hq: 'Ev tapşırığının keyfiyyəti', un: 'Mövzunu anlama səviyyəsi', ac: 'Aktivlik və diqqət' }[p[1]];
    var o = QO(); if (p[1] == 'hq') o = o.concat([['x', REP.Q.x, REP.QC.x], ['n', REP.Q.n, REP.QC.n]]);
    qPick(R[+p[0] + 1] + ' dərs · ' + tt, l[p[1]], o, function (v) { l[p[1]] = v === '' ? '' : (isNaN(v) ? v : +v); rsave(); reditor(); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-ls]'), function (e) { e.onclick = function () { var i = +e.getAttribute('data-ls'); qPick(R[i + 1] + ' dərs · Günlük qiymət (10 üzərindən)', L[i].sc, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (k) { return [k, k, k >= 7 ? '#d9f0c9' : k >= 5 ? '#fff0b3' : k >= 3 ? '#fde0c8' : '#f9c9c9']; }), function (v) { L[i].sc = v === '' ? '' : +v; rsave(); reditor(); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-la]'), function (e) { e.onclick = function () { var i = +e.getAttribute('data-la'); qPick(R[i + 1] + ' dərs · Davamiyyət', L[i].at || 'v', Object.keys(ATL).map(function (k) { return [k, ATL[k], REP.AT[k][2]]; }), function (v) { L[i].at = v || 'v'; rsave(); reditor(); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-ld]'), function (e) { e.onclick = function () { var i = +e.getAttribute('data-ld');
    sheet(R[i + 1] + ' dərs', '<div class="rlbl">Tarix</div><input type="date" class="s" id="rld" value="' + esc(L[i].date) + '"><div class="bt"><button class="del" id="rlx">🗑 Dərsi sil</button><button class="yes2" id="rlok">OK</button></div>', function (d) {
      d.querySelector('#rlok').onclick = function () { L[i].date = d.querySelector('#rld').value; d.remove(); rsave(); reditor(); };
      d.querySelector('#rlx').onclick = function () { if (!confirm(R[i + 1] + ' dərs silinsin?')) return; L.splice(i, 1); d.remove(); rsave(); reditor(); };
    }); }; });
  $('radd').onclick = function () { var p = L[L.length - 1] || {}; L.push({ date: isoD(), at: 'v', hg: p.hg != null ? p.hg : '', hc: '', hq: '', lg: '', lc: '', un: '', ac: '', sc: '', rv: '' }); rsave(); reditor(); setTimeout(function () { var r = document.querySelectorAll('.rg tr'); if (r.length) r[r.length - 2].scrollIntoView({ block: 'center' }); }, 50); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-dev]'), function (e) { e.onclick = function () { c.dev = e.getAttribute('data-dev'); rsave(); Array.prototype.forEach.call(document.querySelectorAll('[data-dev]'), function (x) { x.className = x === e ? 'rsel' : ''; }); }; });
  $('rcm').oninput = function () { c.comment = this.value; rsave(); };
  $('rpdf').onclick = function () { rmake(false); }; $('rwa').onclick = function () { rmake(true); };
  $('rdel').onclick = function () { if (!c.id) { CUR = null; reports(); return; } ask(c.name + ' · ' + monTxt(c), function () { api('rdel', [KEY, c.id]).then(function () { CUR = null; REPS = null; toast(t().deleted); reports(); }).catch(function (e) { alert(t().err + e.message); }); }); };
}
function rdata() {
  var c = CUR; return { name: c.name, course: c.course, period: perTxt(c), dev: c.dev, comment: c.comment, teacher: 'Telli Bayramova', T: RTESTS || [],
    L: c.L.map(function (l) { var o = {}; for (var k in l) o[k] = l[k]; o.d = dTxt(l.date); return o; }) };
}
function rmake(wa) {
  var btn = $(wa ? 'rwa' : 'rpdf'), old = btn.textContent; btn.disabled = true; btn.textContent = 'Hazırlanır…';
  var go = function () {
    var cv = document.createElement('canvas');
    REP.draw(rdata(), cv).then(function (cv) {
      var blob = REP.pdf(cv), fn = (CUR.name + '_' + monTxt(CUR)).replace(/\s+/g, '_') + '.pdf', file = null;
      try { file = new File([blob], fn, { type: 'application/pdf' }); } catch (e) {}
      var msg = 'Hörmətli valideyn, ' + CUR.name.split(' ')[0] + ' üzrə ' + (monTxt(CUR).split(' ')[0] || '') + ' ayının tədris hesabatını göndəririk. Suallarınız olsa, yazın. 🙏\nDIGIMATH';
      btn.disabled = false; btn.textContent = old;
      var url = URL.createObjectURL(blob);
      var share = function () {
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], text: msg }).then(function () { CUR.status = 'sent'; rsave(true); }).catch(function () {});
        var a = document.createElement('a'); a.href = url; a.download = fn; document.body.appendChild(a); a.click(); a.remove();
        if (wa) setTimeout(function () { window.open('https://wa.me/?text=' + encodeURIComponent(msg + '\n(PDF faylını əlavə edin)'), '_blank'); }, 600);
        CUR.status = 'sent'; rsave(true);
      };
      if (wa) return share();
      var d = document.createElement('div'); d.className = 'ov full';
      d.innerHTML = '<div class="tsheet"><div class="tsh"><button class="tx" id="pvx">✕</button><div><b>' + esc(fn) + '</b><small>1 səhifə · PDF</small></div></div><div class="tbody" style="background:#e9edf5"><img src="' + cv.toDataURL('image/jpeg', 0.85) + '" style="width:100%;max-width:820px;display:block;margin:0 auto;box-shadow:0 4px 16px rgba(0,0,0,.2)"></div>' +
        '<div class="tbar"><a class="b b1" id="pvd" href="' + url + '" download="' + esc(fn) + '">⬇️ Telefona yüklə</a><button class="b b3" id="pvs">📤 Paylaş</button></div></div>';
      document.body.appendChild(d); document.body.style.overflow = 'hidden';
      d.querySelector('#pvx').onclick = function () { d.remove(); document.body.style.overflow = ''; };
      d.querySelector('#pvs').onclick = share;
    }).catch(function (e) { btn.disabled = false; btn.textContent = old; alert(t().err + e.message); });
  };
  if (!RTESTS) api('rtests', [KEY, CUR.name, CUR.from, CUR.to]).then(function (r) { RTESTS = r; go(); }).catch(function () { RTESTS = []; go(); }); else go();
}

// safety: if an old cached index.html is shown, add the missing tab / script instead of breaking the whole app
if (!$('tb5')) { var _b5 = document.createElement('button'); _b5.id = 'tb5'; _b5.textContent = 'Hesabatlar'; $('tabs').appendChild(_b5); }
if (typeof REP == 'undefined') { var _s5 = document.createElement('script'); _s5.src = 'report.js?v=' + Date.now(); document.head.appendChild(_s5); }
$('tb5').onclick = function () { if (tab == 5 && CUR) return; tab = 5; show(); };
$('tb1').onclick = function () { tab = 1; tv = null; show(); };
$('tb3').onclick = function () { tab = 3; show(); };
$('tb4').onclick = function () { tab = 4; show(); };
$('tb2').onclick = function () { tab = 2; stu = null; window._rf = ''; seenAt = seen; show(); if (RES) fetchRes(); };
setInterval(function () { if (KEY && ROWS && !document.hidden) fetchRes(); }, 60000);
try { seen = seenAt = +localStorage.getItem('dm_seen') || 0; KEY = localStorage.getItem('dm_tkey') || ''; L = localStorage.getItem('dm_tlang') || 'az'; if (!TX[L]) L = 'az'; } catch (e) {}
document.documentElement.lang = L;
if (KEY) load(); else login();
