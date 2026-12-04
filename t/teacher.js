var API = 'https://script.google.com/macros/s/AKfycbxfvQyCjaIIEAXpivAZnE019Kzxjywi59ZlFEDXOQnfKQtic1r9AUwsoFYWYZ-FPaf_DQ/exec';
var KEY = '', ROWS = null, RES = null, path = [], tab = 1, seen = 0, seenAt = 0, stu = null, tv = null, L = 'az';
var TX = {
  az: { tests: 'Testlər və parollar', res: 'Nəticələr', key: 'Müəllim açarını daxil edin', enter: 'Daxil ol', wrong: 'Açar səhvdir.', err: 'Xəta: ', load: 'Yüklənir…', rload: 'Nəticələr yüklənir…',
    search: 'Axtar: mövzu, test, ID…', all: 'Hamısı', none: 'Tapılmadı', copy: 'Kopyala', open: 'Aç', copied: 'Kopyalandı', copyMan: 'Kopyalayın:', test: 'test',
    filter: 'Filtr: şagirdin adı və ya test…', fstu: 'Şagird axtar…', res1: 'nəticə', last: 'son', avg: 'orta', noRes: 'Nəticə yoxdur', mist: 'Səhvlər: ', del: 'Sil', delQ: 'Dəqiq silinsin?', delS: 'Sheet-dən də silinəcək. Geri qaytarmaq olmur.', yes: 'Bəli, sil', no: 'Xeyr', deleted: 'Silindi', byt: 'By Topics', hi: 'Salam, müəllim! 👋', today: 'bu gün', tTests: 'test bazada', newR: 'baxılmamış nəticə', resW: 'nəticə', sub: 'Bu gün nə göndəririk?', stats: 'Nəticələr', tvStu: 'Şagirdlər', tvMiss: 'Ən çox səhv edilən suallar', q: 'Sual', of: 'şagird', att: 'cəhd', noMiss: 'Səhv yoxdur', merge: 'Birləşdir / adı düzəlt', mergeT: 'Hansı qovluqla birləşsin?', mergeH: 'Düzgün adı yazın və ya aşağıdan qovluq seçin', newName: 'Yeni ad', mergeQ: 'Birləşdirilsin?', mergeS: 'Sheet-də də ad dəyişəcək.', mergeY: 'Bəli, birləşdir', merged: 'Birləşdirildi', cancel: 'Ləğv et', photo: 'şəkil', isnew: 'yeni', back: 'Geri',
    mLink: 'Link', mPw: 'Parol', mDl: 'Deadline', sec: { '9th Grade DIM': 'DİM 9-cu sinif', '11th Grade DIM': 'DİM 11-ci sinif', 'SAT': 'SAT' } },
  en: { tests: 'Tests & passwords', res: 'Results', key: 'Enter the teacher key', enter: 'Sign in', wrong: 'Wrong key.', err: 'Error: ', load: 'Loading…', rload: 'Loading results…',
    search: 'Search: topic, test, ID…', all: 'All', none: 'Nothing found', copy: 'Copy', open: 'Open', copied: 'Copied', copyMan: 'Copy this:', test: 'tests',
    filter: 'Filter: student name or test…', fstu: 'Search student…', res1: 'results', last: 'last', avg: 'avg', noRes: 'No results', mist: 'Mistakes: ', del: 'Delete', delQ: 'Delete for sure?', delS: 'It will also be removed from the Sheet. This cannot be undone.', yes: 'Yes, delete', no: 'No', deleted: 'Deleted', byt: 'By Topics', hi: 'Hello, teacher! 👋', today: 'today', tTests: 'tests in total', newR: 'unseen results', resW: 'results', sub: 'What are we sending today?', stats: 'Results', tvStu: 'Students', tvMiss: 'Most missed questions', q: 'Question', of: 'students', att: 'attempts', noMiss: 'No mistakes', merge: 'Merge / fix name', mergeT: 'Merge with which folder?', mergeH: 'Type the correct name or pick a folder below', newName: 'New name', mergeQ: 'Merge?', mergeS: 'The name will also change in the Sheet.', mergeY: 'Yes, merge', merged: 'Merged', cancel: 'Cancel', photo: 'photo', isnew: 'new', back: 'Back',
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
  var canBack = (tab == 1 && ROWS && (tv || path.length || (window._q || '').length >= 2)) || (tab == 2 && stu);
  $('back').style.visibility = canBack ? 'visible' : 'hidden'; $('back').title = t().back;
}
$('back').onclick = function () { if (tab == 1 && tv) { tv = null; tests(); window.scrollTo(0, 0); return; } if (tab == 2) { stu = null; window._rf = ''; results(); window.scrollTo(0, 0); return; } if ((window._q || '').length >= 2) window._q = ''; else path.pop(); tests(); window.scrollTo(0, 0); };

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
    '<a class="b b3" target="_blank" rel="noopener" href="' + esc(r[6]) + '">' + t().open + '</a>' +
    '<button class="b b4" data-tv="' + esc(r[1]) + '">📊 ' + t().stats + '</button></div>';
}
// browse levels: section → group (By Topics joins Algebra + Geometry) → [Algebra/Geometry] → topic → tests
var BYT = { ALGEBRA: 1, GEOMETRY: 1, ALG11: 1, GEO11: 1 };
var SECO = ['9th Grade DIM', '11th Grade DIM', 'SAT'], SECC = { '9th Grade DIM': 'c1', '11th Grade DIM': 'c2', 'SAT': 'c3' }, SECI = { '9th Grade DIM': 'dim9', '11th Grade DIM': 'hero', 'SAT': 'sat' };
var ICO = { BYT: '📚', ALGEBRA: '➗', GEOMETRY: '📐', ALG11: '➗', GEO11: '📐', PP: '📝', PP11: '📝', PPT: '🧩', PPT11: '🧩', OTK: '🎯', OTK11: '🎯', OTKT: '🗂️', OTKT11: '🗂️',
  'SAT-ALG': '➗', 'SAT-ADV': '📈', 'SAT-PSD': '📊', 'SAT-GEO': '📐', 'SAT-PP': '📝' };
var STK = { BYT: 'books', ALGEBRA: 'calc', ALG11: 'calc', GEOMETRY: 'dim9', GEO11: 'dim9', PP: 'hero', PP11: 'hero', PPT: 'dim11', PPT11: 'dim11', OTK: 'contact', OTK11: 'contact', OTKT: 'sat', OTKT11: 'sat',
  'SAT-ALG': 'calc', 'SAT-ADV': 'dim11', 'SAT-PSD': 'books', 'SAT-GEO': 'dim9', 'SAT-PP': 'hero' };
function vg(g) { return BYT[g] ? 'BYT' : g; }
function gord(g) { return g == 'BYT' ? '1' : (GRP[g] || g); }
function keyFns() { var k = [function (r) { return r[0]; }, function (r) { return vg(r[2]); }]; if (path[1] == 'BYT') k.push(function (r) { return r[2]; }); k.push(function (r) { return r[3]; }); return k; }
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
      var cnt = {}, order = [], first = {};
      rows.forEach(function (r) { var k = kf[lv](r); if (!(k in cnt)) { cnt[k] = 0; order.push(k); } cnt[k]++; if (!(k in first) || cmpId(r, first[k]) < 0) first[k] = r; });
      if (lv == 0) order.sort(function (a, b) { return SECO.indexOf(a) - SECO.indexOf(b); });
      else if (lv == 1 || (lv == 2 && path[1] == 'BYT')) order.sort(function (a, b) { return gord(a) < gord(b) ? -1 : 1; });
      else order.sort(function (a, b) { return cmpId(first[a], first[b]); });
      h += '<div class="' + (lv == 0 ? 'secs' : lv == 1 || (lv == 2 && path[1] == 'BYT') ? 'grps' : 'tops') + '">' + order.map(function (k, i) {
        var c = lv == 0 ? (SECC[k] || 'c1') : ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'][i % 6];
        if (lv == 0) return '<div class="it sec ' + c + '" data-k="' + esc(k) + '" style="animation-delay:' + i * 70 + 'ms"><div><b>' + esc(secName(k)) + '</b><small>' + cnt[k] + ' ' + t().test + '</small></div><img src="st/' + (SECI[k] || 'hero') + '.png" alt=""></div>';
        if (lv == 1 || (lv == 2 && path[1] == 'BYT')) return '<div class="it grp ' + c + '" data-k="' + esc(k) + '" style="animation-delay:' + i * 50 + 'ms"><img src="st/' + (STK[k] || 'hero') + '.png" alt=""><b>' + esc(lab(lv, k)) + '</b><small>' + cnt[k] + ' ' + t().test + '</small></div>';
        return '<div class="it tp" data-k="' + esc(k) + '" style="animation-delay:' + Math.min(i, 12) * 30 + 'ms"><span class="dot ' + c + '"></span>' + esc(k) + ' <small>' + cnt[k] + '</small></div>';
      }).join('') + '</div>';
    }
  }
  $('m').innerHTML = h; header();
  var qi = $('q'); qi.oninput = function () { window._q = qi.value; var p = qi.selectionStart; tests(); var n = $('q'); n.focus(); n.setSelectionRange(p, p); };
  Array.prototype.forEach.call(document.querySelectorAll('.it'), function (e) { e.onclick = function () { path.push(e.getAttribute('data-k')); tests(); window.scrollTo(0, 0); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.crumb a'), function (e) { e.onclick = function (ev) { ev.preventDefault(); path = path.slice(0, +e.getAttribute('data-p')); tests(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cp]'), function (e) { e.onclick = function () { var m = message(SHOWN[+e.getAttribute('data-cp')]); (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { toast(t().copied); }).catch(function () { prompt(t().copyMan, m); }); }; });
  tvLinks();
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
  h += '<button class="b b3 mg" id="mg">🔗 ' + t().merge + '</button>';
  h += list.map(function (r, j) {
    var pc = r[6] ? Math.round(r[5] / r[6] * 100) : 0, cl = pc >= 80 ? 'g' : pc >= 50 ? 'y' : 'bad';
    var ph = String(r[9] || '').match(/https?:\/\/\S+/g) || [];
    return '<div class="r ' + cl + '"><span class="sc">' + esc(r[5]) + ' / ' + esc(r[6]) + '</span><div class="n">' + esc(r[4]) + (r[0] > seenAt ? '<span class="new">' + t().isnew + '</span>' : '') + '</div>' +
      '<div class="d">' + esc(secName(r[1])) + ' · <a href="#" data-tv="' + esc(r[2]) + '">' + esc(top[r[2]] || '') + ' · ' + esc(r[3]) + ' 📊</a></div>' +
      '<div class="d">' + fmtT(r[0]) + ' · ' + pc + '%' + (r[8] ? ' · ' + t().mist + esc(r[8]) : '') + '</div>' +
      (ph.length ? '<div class="d">📷 ' + ph.map(function (u, i) { return '<a target="_blank" rel="noopener" href="' + esc(u) + '">' + t().photo + ' ' + (i + 1) + '</a>'; }).join(' · ') + '</div>' : '') +
      '<button class="del" data-del="' + j + '">🗑 ' + t().del + '</button></div>';
  }).join('') || '<p class="msg">' + t().noRes + '</p>';
  $('m').innerHTML = h; $('allst').onclick = function (ev) { ev.preventDefault(); stu = null; window._rf = ''; results(); };
  $('mg').onclick = mergeDlg; tvLinks();
  var ri = $('rf'); ri.oninput = function () { window._rf = ri.value; var p = ri.selectionStart; results(); var n = $('rf'); n.focus(); n.setSelectionRange(p, p); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-del]'), function (e) { e.onclick = function () {
    var r = list[+e.getAttribute('data-del')];
    ask(r[4] + ' · ' + r[3] + ' · ' + r[5] + ' / ' + r[6], function () {
    e.disabled = true; e.textContent = '…';
    api('tdel', [KEY, r[1], r[0], r[2], r[4]]).then(function () { RES = RES.filter(function (x) { return x !== r; }); toast(t().deleted); results(); })
      .catch(function (er) { e.disabled = false; e.textContent = '🗑 ' + t().del; alert(t().err + er.message); });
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
    '<div class="t"><div class="l">' + esc(row ? row[3] + ' · ' + row[4] : id) + '</div><div class="m">' + esc(row ? secName(row[0]) + ' · ' + gname(row[2]) + ' · ' : '') + esc(id) + '</div></div>';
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
      return '<div class="bar"><span class="bq">' + t().q + ' ' + q + '</span><span class="bb"><i style="width:' + p + '%"></i></span><span class="bn">' + miss[q] + ' / ' + n + '</span></div>'; }).join('') : '<p class="msg">' + t().noMiss + '</p>');
    h += '<h3>' + t().tvStu + '</h3>' + list.slice().sort(function (a, b) { return (b[6] ? b[5] / b[6] : 0) - (a[6] ? a[5] / a[6] : 0) || b[0] - a[0]; }).map(function (r) {
      var pc = r[6] ? Math.round(r[5] / r[6] * 100) : 0, cl = pc >= 80 ? 'g' : pc >= 50 ? 'y' : 'bad';
      return '<div class="r ' + cl + '" data-st="' + esc(nk(r[4])) + '"><span class="sc">' + esc(r[5]) + ' / ' + esc(r[6]) + '</span><div class="n">' + esc(r[4]) + '</div>' +
        '<div class="d">' + fmtT(r[0]) + ' · ' + pc + '%' + (r[8] ? ' · ' + t().mist + esc(r[8]) : '') + '</div></div>'; }).join('');
  }
  $('m').innerHTML = h;
  $('tvb').onclick = function (ev) { ev.preventDefault(); tv = null; tests(); };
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
    var v = $('mgq').value.trim(), vl = v.toLocaleLowerCase('az'), h = '';
    if (v && nk(v) != stu && !(nk(v) in others)) h += '<button class="mi nw" data-n="' + esc(v) + '">✏️ ' + t().newName + ': <b>' + esc(v) + '</b></button>';
    h += order.filter(function (k) { return !vl || k.indexOf(vl) >= 0 || v == from; }).slice(0, 40).map(function (k) { return '<button class="mi" data-n="' + esc(others[k]) + '">📁 ' + esc(others[k]) + '</button>'; }).join('');
    $('ml').innerHTML = h;
    Array.prototype.forEach.call(d.querySelectorAll('.mi'), function (b) { b.onclick = function () { pick(b.getAttribute('data-n')); }; });
  }
  $('mgq').oninput = draw; draw(); $('mgq').select();
}
function nk(n) { return String(n || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('az'); }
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
  return retry('tres', [KEY, 1000]).then(function (r) { RES = r; if (tab == 2) results(); else if (tv || (!path.length && document.activeElement !== $('q'))) tests(); }).catch(function (e) { $('m').innerHTML = '<p class="msg">' + t().err + esc(e.message) + '</p>'; });
}
$('tb1').onclick = function () { tab = 1; tv = null; show(); };
$('tb2').onclick = function () { tab = 2; stu = null; window._rf = ''; seenAt = seen; show(); if (RES) fetchRes(); };
setInterval(function () { if (KEY && ROWS && !document.hidden) fetchRes(); }, 60000);
try { seen = seenAt = +localStorage.getItem('dm_seen') || 0; KEY = localStorage.getItem('dm_tkey') || ''; L = localStorage.getItem('dm_tlang') || 'az'; if (!TX[L]) L = 'az'; } catch (e) {}
document.documentElement.lang = L;
if (KEY) load(); else login();
