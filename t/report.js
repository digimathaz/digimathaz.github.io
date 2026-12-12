// ===== report.js – draws the monthly parent report on a canvas (A4) and wraps it into a PDF (no libraries) =====
var REP = (function () {
  var NV = '#0E3A6B', OR = '#F9B26B', OD = '#F7941D', GR = '#e7e7e7', ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
  var Q = { 1: '1- Çox zəif', 2: '2- Zəif', 3: '3- Orta', 4: '4- Yaxşı', 5: '5- Əla', x: 'Yazmayıb', n: 'no hw' };
  var QC = { 1: '#f9c9c9', 2: '#fde0c8', 3: '#fff0b3', 4: '#d9f0c9', 5: '#d9f0c9', x: '#f9c9c9', n: '#e8d9f7' };
  var AT = { v: ['Dərsə vaxtında', 'qoşulub', '#d9f0c9'], l5: ['Dərsə 5 dəq', 'gecikib', '#fff0b3'], l10: ['Dərsə 10 dəq', 'gecikib', '#fff0b3'], l15: ['Dərsə 15+ dəq', 'gecikib', '#fde0c8'], a: ['Dərsə', 'gəlməyib', '#f9c9c9'] };
  var IMG = {};
  function img(src) { return IMG[src] || (IMG[src] = new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; })); }
  function pc(a, b) { return (b > 0 && a !== '' && a != null && !isNaN(a)) ? Math.round(a / b * 100) : null; }
  function stats(D) {
    var hp = [], lp = [];
    (D.L || []).forEach(function (l) { hp.push(l.hq === 'n' || l.hg === '' || l.hg == null ? null : pc(l.hc === '' || l.hc == null ? 0 : +l.hc, +l.hg)); lp.push(pc(l.lc, +l.lg)); });
    return { hp: hp, lp: lp };
  }
  // ---- canvas helpers ----
  var X;
  function F(sz, b, it) { X.font = (it ? 'italic ' : '') + (b ? 'bold ' : '') + sz + 'px Arial, Helvetica, sans-serif'; }
  function rect(x, y, w, h, fill, stroke) { if (fill) { X.fillStyle = fill; X.fillRect(x, y, w, h); } if (stroke) { X.strokeStyle = stroke; X.lineWidth = 1.6; X.strokeRect(x, y, w, h); } }
  function rr(x, y, w, h, r, fill) { X.fillStyle = fill; X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); X.fill(); }
  function wrap(t, w) { var out = []; String(t == null ? '' : t).split('\n').forEach(function (p) { var ws = p.split(/\s+/), line = ''; ws.forEach(function (wd) { var tr = line ? line + ' ' + wd : wd; if (X.measureText(tr).width > w && line) { out.push(line); line = wd; } else line = tr; }); out.push(line); }); return out; }
  function txt(t, x, y, w, h, o) { // centered text block in a box
    o = o || {}; F(o.sz || 15, o.b, o.it); X.fillStyle = o.c || '#111';
    var ls = o.nowrap ? [String(t)] : wrap(t, w - 8), lh = (o.sz || 15) * 1.18, max = Math.max(1, Math.floor((h - 4) / lh)); if (ls.length > max) { ls = ls.slice(0, max); ls[max - 1] += '…'; }
    var y0 = y + (h - ls.length * lh) / 2 + lh * 0.8; X.textAlign = o.al || 'center';
    ls.forEach(function (s, i) { X.fillText(s, o.al == 'left' ? x + 6 : x + w / 2, y0 + i * lh); }); X.textAlign = 'left';
  }
  function lines(t, w, sz) { F(sz); return wrap(t, w - 8).length; }
  function pill(t, cx, cy, bg, sz) { F(sz || 13); var w = X.measureText(t).width + 16, h = (sz || 13) + 10; rr(cx - w / 2, cy - h / 2, w, h, 9, bg); X.fillStyle = '#111'; X.textAlign = 'center'; X.fillText(t, cx, cy + (sz || 13) * 0.36); X.textAlign = 'left'; }

  function draw(D, cv) {
    var W = 1240, H = 1754; cv.width = W; cv.height = H; X = cv.getContext('2d'); X.fillStyle = '#fff'; X.fillRect(0, 0, W, H);
    var M = 42, y = 40, S = stats(D);
    return Promise.all([img('rep-logo.jpg'), img('rep-qr.png')]).then(function (im) {
      // header
      if (im[0]) X.drawImage(im[0], M, y + 4, 200, 156);
      var bx = M + 220, bw = W - M - bx; rect(bx, y, bw, 160, NV);
      X.save(); X.beginPath(); X.rect(bx, y, bw, 160); X.clip(); X.fillStyle = OD; X.beginPath(); X.moveTo(W - M - 70, y); X.lineTo(W - M + 10, y); X.lineTo(W - M + 10, y + 70); X.lineTo(W - M - 80, y + 160); X.lineTo(W - M - 150, y + 160); X.closePath(); X.fill(); X.restore();
      F(31, 1); X.fillStyle = '#fff'; X.fillText('Tələbənin Aylıq Performans Və Tədris Hesabatı', bx + 24, y + 52);
      F(16, 1); wrap('Bu hesabat tələbənin aylıq dərs fəaliyyəti, ev tapşırıqları, dərsdə işlənən suallar, test nəticələri, davamiyyət, aktivlik və ümumi inkişaf göstəricilərinin qiymətləndirilməsini əhatə edir.', bw - 200).forEach(function (s, i) { X.fillText(s, bx + 24, y + 86 + i * 22); });
      y += 176;
      // info
      var ix = M + 150, iw1 = 330, iw2 = 470;
      [['Tələbənin adı və soyadı', D.name], ['Riyaziyyat kursunun növü', D.course], ['Hesabat aralığı', D.period]].forEach(function (r) {
        rect(ix, y, iw1, 34, GR, NV); rect(ix + iw1, y, iw2, 34, '#fff', NV); txt(r[0], ix, y, iw1, 34, { sz: 17, al: 'left' }); txt(r[1], ix + iw1, y, iw2, 34, { sz: 17 }); y += 34;
      });
      y += 18;
      // lessons table
      var cw = [166, 128, 64, 74, 92, 76, 76, 84, 80, 70], tw = W - 2 * M, rvw = tw - cw.reduce(function (a, b) { return a + b; }, 0); cw.push(rvw);
      var cx = [M]; cw.forEach(function (w, i) { cx.push(cx[i] + w); });
      var h1 = 34, h2 = 92;
      rect(cx[0], y, cw[0], h1 + h2, '#fff', NV); txt('Dərs nömrəsi və tarix', cx[0], y, cw[0], h1 + h2, { sz: 14 });
      rect(cx[1], y, cw[1], h1 + h2, NV, NV); txt('Davamiyyət', cx[1], y, cw[1], h1 + h2, { sz: 14, b: 1, c: '#fff' });
      rect(cx[2], y, cx[5] - cx[2], h1, OR, NV); txt('Ev tapşırığı', cx[2], y, cx[5] - cx[2], h1, { sz: 15, c: NV });
      rect(cx[5], y, cx[9] - cx[5], h1, NV, NV); txt('Dərsin keyfiyyəti', cx[5], y, cx[9] - cx[5], h1, { sz: 15, b: 1, c: '#fff' });
      rect(cx[9], y, cw[9], h1 + h2, OR, NV); txt('Günlük ümumi qiymət- ləndirmə (10 üzərindən)', cx[9], y, cw[9], h1 + h2, { sz: 12, c: NV });
      rect(cx[10], y, cw[10], h1 + h2, NV, NV); txt('Günün rəyi/mövzu', cx[10], y, cw[10], h1 + h2, { sz: 14, b: 1, c: '#fff' });
      ['Evə verilən sual sayı', 'Düzgün həll edilən sual sayı', 'Ev tapşırığının keyfiyyəti'].forEach(function (s, i) { rect(cx[2 + i], y + h1, cw[2 + i], h2, OR, NV); txt(s, cx[2 + i], y + h1, cw[2 + i], h2, { sz: 13, c: NV }); });
      ['Dərsdə işlənən sual sayı', 'Düzgün həll etdiyi sual sayı', 'Mövzunu anlama səviyyəsi', 'Aktivlik və diqqət'].forEach(function (s, i) { rect(cx[5 + i], y + h1, cw[5 + i], h2, NV, NV); txt(s, cx[5 + i], y + h1, cw[5 + i], h2, { sz: 13, b: 1, c: '#fff' }); });
      y += h1 + h2;
      var nL = (D.L || []).length, rh0 = nL > 14 ? 34 : nL > 12 ? 38 : 42;
      (D.L || []).forEach(function (l, i) {
        var nl = lines(l.rv, cw[10], 12.5), rh = Math.max(rh0, Math.min(4, nl) * 15 + 10), at = AT[l.at] || AT.v, my = y + rh / 2;
        cw.forEach(function (w, j) { rect(cx[j], y, w, rh, j == 0 ? '#f0f0f0' : '#fff', NV); });
        txt(ROM[i + 1] + ' dərs - ' + (l.d || ''), cx[0], y, cw[0], rh, { sz: 14, al: 'left', nowrap: 1 });
        rr(cx[1] + 6, my - 17, cw[1] - 12, 34, 9, at[2]); F(11.5); X.fillStyle = '#111'; X.textAlign = 'center'; X.fillText(at[0], cx[1] + cw[1] / 2, my - 2); X.fillText(at[1], cx[1] + cw[1] / 2, my + 12); X.textAlign = 'left';
        [[2, l.hg], [3, l.hc], [5, l.lg], [6, l.lc]].forEach(function (p) { txt(p[1] == null ? '' : p[1], cx[p[0]], y, cw[p[0]], rh, { sz: 15 }); });
        if (l.hq) pill(Q[l.hq], cx[4] + cw[4] / 2, my, QC[l.hq], 12);
        if (l.un) pill(Q[l.un], cx[7] + cw[7] / 2, my, QC[l.un], 12);
        if (l.ac) pill(Q[l.ac], cx[8] + cw[8] / 2, my, QC[l.ac], 12);
        if (l.sc !== '' && l.sc != null) pill(String(l.sc), cx[9] + cw[9] / 2, my, l.sc >= 7 ? '#d9f0c9' : l.sc >= 5 ? '#fff0b3' : l.sc >= 3 ? '#fde0c8' : '#f9c9c9', 13);
        txt(l.rv || '', cx[10], y, cw[10], rh, { sz: 12.5 });
        y += rh;
      });
      y += 18;
      // bottom: left column (chart, tests, qr) / right column (percent table, yekun)
      var lw = 620, rx = M + lw + 22, rw = W - M - rx, by = y, ly = y;
      // chart
      var chH = 280; rect(M, ly, lw, chH, '#fff', NV);
      txt('Ev tapşırığının və dərsin keyfiyyəti analizi', M, ly + 6, lw, 28, { sz: 19, it: 1, c: '#333' });
      F(13); var l1 = X.measureText('Ev tapşırığının keyfiyyəti').width, l2 = X.measureText('Dərsin keyfiyyəti').width, lgx = M + (lw - (l1 + l2 + 60)) / 2; rect(lgx, ly + 41, 13, 13, OD); X.fillStyle = '#222'; X.fillText('Ev tapşırığının keyfiyyəti', lgx + 18, ly + 52); rect(lgx + l1 + 40, ly + 41, 13, 13, NV); X.fillStyle = '#222'; X.fillText('Dərsin keyfiyyəti', lgx + l1 + 58, ly + 52);
      var gx = M + 52, gy = ly + 70, gw = lw - 66, gh = chH - 110;
      F(11); for (var k = 0; k <= 10; k++) { var yy = gy + gh - gh * k / 10; X.strokeStyle = '#e2e2e2'; X.lineWidth = 1; X.beginPath(); X.moveTo(gx, yy); X.lineTo(gx + gw, yy); X.stroke(); X.fillStyle = '#555'; X.textAlign = 'right'; X.fillText(k * 10 + '%', gx - 5, yy + 4); X.textAlign = 'left'; }
      var n = Math.max(nL, 1), g = gw / n, bw2 = Math.min(22, g * 0.32);
      (D.L || []).forEach(function (l, i) {
        var c = gx + g * i + g / 2;
        [[S.hp[i], OD, -bw2 - 1], [S.lp[i], NV, 1]].forEach(function (b) { if (b[0] == null) return; var bh = gh * Math.min(100, b[0]) / 100; X.fillStyle = b[1]; X.fillRect(c + b[2], gy + gh - bh, bw2, bh); X.save(); X.translate(c + b[2] + bw2 / 2 + 4, gy + gh - bh - 4); X.rotate(-Math.PI / 2); F(10); X.fillText(b[0] + '%', 0, 0); X.restore(); });
        F(10); X.fillStyle = '#555'; X.textAlign = 'center'; X.fillText(ROM[i + 1] + ' dərs', c, gy + gh + 16); X.textAlign = 'left';
      });
      ly += chH + 12;
      // tests done as homework
      var T = D.T || [], thh = 36, trh = 25;
      var avg = T.length ? Math.round(T.reduce(function (a, t) { return a + t[4] / t[5] * 100; }, 0) / T.length) : null;
      rect(M, ly, lw, thh, NV); F(16, 1); X.fillStyle = '#fff'; X.fillText('Ev tapşırığı olaraq işlədiyi testlər', M + 10, ly + 24);
      var bt = T.length ? T.length + ' test · orta ' + avg + '%' : 'bu dövrdə test yoxdur'; F(13, 1); var btw = X.measureText(bt).width + 18; rr(M + lw - btw - 8, ly + 7, btw, 22, 8, OD); X.fillStyle = '#fff'; X.fillText(bt, M + lw - btw + 1, ly + 23);
      var maxT = 9, TT = T.slice(-maxT), th = thh + Math.max(1, TT.length) * trh + 6; rect(M, ly, lw, th, null, NV);
      var mo = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'];
      TT.forEach(function (t, i) {
        var ry = ly + thh + i * trh, p = Math.round(t[4] / t[5] * 100), d = new Date(t[0]);
        if (i) { X.strokeStyle = '#d5dbe8'; X.beginPath(); X.moveTo(M, ry); X.lineTo(M + lw, ry); X.stroke(); }
        F(13); X.fillStyle = '#111'; X.fillText(d.getDate() + ' ' + mo[d.getMonth()], M + 10, ry + 18);
        var nm = (t[2] ? t[2] + ' · ' : '') + t[3]; while (X.measureText(nm).width > 360 && nm.length > 4) nm = nm.slice(0, -2); X.fillText(nm, M + 82, ry + 18);
        X.textAlign = 'center'; X.fillText(t[4] + ' / ' + t[5], M + 488, ry + 18); X.textAlign = 'left';
        pill(p + '%', M + 572, ry + 13, p >= 80 ? '#d9f0c9' : p >= 50 ? '#fff0b3' : '#f9c9c9', 12);
      });
      if (!TT.length) { F(13, 0, 1); X.fillStyle = '#777'; X.fillText('—', M + 10, ly + thh + 18); }
      ly += th + 12;
      // QR
      var qh = 140; rect(M, ly, lw, qh, '#fff', NV); if (im[1]) X.drawImage(im[1], M + 14, ly + 12, 126, 126);
      F(21, 1); X.fillStyle = NV; X.fillText('Riyaziyyatı DigiMath ilə kəşf edin!', M + 158, ly + 40);
      F(15); X.fillStyle = '#222'; wrap('DigiMath-in bütün sosial şəbəkələri, yeni veb saytı, kitabları və pulsuz tədris materialları bir QR-da.', lw - 175).forEach(function (s, i) { X.fillText(s, M + 158, ly + 70 + i * 20); });
      F(14, 1); X.fillStyle = OD; X.fillText('Telefonunuzun kamerası ilə skan edin!', M + 158, ly + 130);
      ly += qh;
      // right column: percent table
      var py = by, prh = nL > 12 ? 22 : 25, c1 = 110, c2 = (rw - c1) / 2;
      rect(rx + c1, py, c2, 30, OR, NV); txt('Ev tapşırığının keyfiyyəti', rx + c1, py, c2, 30, { sz: 12, c: NV }); rect(rx + c1 + c2, py, c2, 30, NV, NV); txt('Dərsin keyfiyyəti', rx + c1 + c2, py, c2, 30, { sz: 13.5, b: 1, c: '#fff' }); py += 30;
      (D.L || []).forEach(function (l, i) {
        rect(rx, py, c1, prh, '#fff', NV); rect(rx + c1, py, c2, prh, '#fff', NV); rect(rx + c1 + c2, py, c2, prh, '#fff', NV);
        txt(ROM[i + 1] + ' dərs', rx, py, c1, prh, { sz: 13.5 }); txt(S.hp[i] == null ? '—' : S.hp[i] + '%', rx + c1, py, c2, prh, { sz: 13.5 }); txt(S.lp[i] == null ? '—' : S.lp[i] + '%', rx + c1 + c2, py, c2, prh, { sz: 13.5 }); py += prh;
      });
      // yekun (bottom-aligned with the QR box)
      F(14.5); var cl = wrap(D.comment || '', rw - 16), ch = Math.max(90, cl.length * 19 + 16), ykh = 32 * 3 + ch + 34, yy0 = Math.max(py + 18, ly - ykh);
      rect(rx, yy0, rw, 32, '#eef1f6', NV); txt('Yekun nəticə', rx, yy0, rw, 32, { sz: 16 });
      rect(rx, yy0 + 32, 190, 32, '#fff', NV); txt('İnkişaf var?', rx, yy0 + 32, 190, 32, { sz: 15, al: 'left' }); rect(rx + 190, yy0 + 32, rw - 190, 32, '#fff', NV);
      if (D.dev) rr(rx + 198, yy0 + 37, rw - 214, 22, 9, D.dev == 'Xeyr' ? '#f9c9c9' : D.dev == 'Qismən' ? '#fff0b3' : '#d9f0c9'), txt(D.dev, rx + 200, yy0 + 32, 120, 32, { sz: 15, al: 'left' });
      rect(rx, yy0 + 64, rw, 32, '#eef1f6', NV); txt('Müəllim rəyi', rx, yy0 + 64, rw, 32, { sz: 16 });
      rect(rx, yy0 + 96, rw, ch, '#fff', NV); F(14.5); X.fillStyle = '#111'; cl.forEach(function (s, i) { X.fillText(s, rx + 8, yy0 + 96 + 24 + i * 19); });
      var my2 = yy0 + 96 + ch; rect(rx, my2, 190, 34, GR, NV); rect(rx + 190, my2, rw - 190, 34, GR, NV); txt('Müəllim:', rx, my2, 190, 34, { sz: 15, al: 'left' }); txt(D.teacher || 'Telli Bayramova', rx + 190, my2, rw - 190, 34, { sz: 15, al: 'left' });
      return cv;
    });
  }
  // minimal PDF with one JPEG page (A4)
  function pdf(cv) {
    var jpg = atob(cv.toDataURL('image/jpeg', 0.9).split(',')[1]), w = cv.width, h = cv.height, PW = 595.28, PH = 841.89;
    var objs = [], parts = ['%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'], off = [], pos = 0;
    var cont = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q';
    objs.push('<< /Type /Catalog /Pages 2 0 R >>');
    objs.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    objs.push('<< /Type /XObject /Subtype /Image /Width ' + w + ' /Height ' + h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n' + jpg + '\nendstream');
    objs.push('<< /Length ' + cont.length + ' >>\nstream\n' + cont + '\nendstream');
    pos = parts[0].length;
    objs.forEach(function (o, i) { off.push(pos); var s = (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; parts.push(s); pos += s.length; });
    var xref = 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + off.map(function (o) { return ('000000000' + o).slice(-10) + ' 00000 n \n'; }).join('');
    parts.push(xref + 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + pos + '\n%%EOF');
    var s = parts.join(''), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255;
    return new Blob([u], { type: 'application/pdf' });
  }
  return { draw: draw, pdf: pdf, stats: stats, Q: Q, QC: QC, AT: AT, ROM: ROM };
})();
