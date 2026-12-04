var FORM='https://docs.google.com/forms/d/e/1FAIpQLSe4tGLHq6RBabler1M50Ppu2AMBuawMaqRjcaF_1Pophlc5PQ/viewform';
var T={
en:{tag:'Where math meets the digital age',dim9:'DİM 9th Grade',dim11:'DİM 11th Grade',sat:'SAT Math',books:'Books',calc:'Score Calculator',scalc:'SAT Math Score Calculator',contact:'Contact',
 tests:'Tests',soon:'Coming soon.',bt:'This week\'s leaderboard',bs:'Points = correct answers this week. Resets every Monday.',bme:'Your place',bpts:'pts',btests:'tests',bin:'Sign in with your code to see your place.',bnone:'No results this week yet. Be the first!',li:'Sign in with your personal code',lph:'e.g. AYS-4821',lgo:'Sign in',lerr:'Code not found. Check it with your teacher.',lhi:'Hi',lout:'Sign out',lnote:'Your teacher gives you the code.',pick:'Choose a section',pw:'The password for each test is given by your teacher.',
 alg:'Algebra',geo:'Geometry',byt:'By Topics',pp:'Past Papers',ppt:'Past Papers by Topics',otk:'OTK Trial Exams',otkt:'OTK Trial Exams Sorted by Topic',
 sadv:'Advanced Math',spsd:'Problem Solving & Data',sgeo:'Geometry & Trigonometry',spp:'Past Papers (real exam mode)',
 onsale:'On sale',order:'Order now',booksSub:'All our books are on sale. Press "Order now" under a book.',
 inst:'Install the DIGIMATH app',ios:'iPhone: open this page in Safari, press the Share button (square with an arrow) and choose "Add to Home Screen".',
 and:'Android: open the Chrome menu (three dots) and choose "Install app" or "Add to Home screen".',site:'Website'},
az:{tag:'Riyaziyyat rəqəmsal dövrdə',dim9:'DİM 9-cu sinif',dim11:'DİM 11-ci sinif',sat:'SAT Riyaziyyat',books:'Kitablar',calc:'Bal hesablama',scalc:'SAT Math bal hesablama',contact:'Əlaqə',
 tests:'Testlər',soon:'Tezliklə.',bt:'Həftənin reytinqi',bs:'Xal = bu həftə düzgün cavabların sayı. Hər bazar ertəsi sıfırlanır.',bme:'Sənin yerin',bpts:'xal',btests:'test',bin:'Öz yerini görmək üçün kodunla daxil ol.',bnone:'Bu həftə hələ nəticə yoxdur. Birinci sən ol!',li:'Şəxsi kodunla daxil ol',lph:'məs. AYS-4821',lgo:'Daxil ol',lerr:'Kod tapılmadı. Müəllimindən yoxla.',lhi:'Salam',lout:'Çıxış',lnote:'Kodu müəllimin verir.',pick:'Bölməni seçin',pw:'Hər testin parolunu müəlliminiz verir.',
 alg:'Cəbr',geo:'Həndəsə',byt:'Mövzular üzrə',pp:'Buraxılış imtahanları',ppt:'Buraxılış imtahanları – mövzular üzrə',otk:'OTK sınaq imtahanları',otkt:'OTK sınaqları – mövzular üzrə',
 sadv:'Advanced Math',spsd:'Problem Solving & Data',sgeo:'Həndəsə və triqonometriya',spp:'Past Papers (real imtahan rejimi)',
 onsale:'Satışdadır',order:'Sifariş et',booksSub:'Bütün kitablarımız satışdadır. Kitabın altındakı "Sifariş et" düyməsinə basın.',
 inst:'DIGIMATH proqramını telefona yükləyin',ios:'iPhone: bu səhifəni Safari-də açın, Paylaş düyməsinə (oxlu kvadrat) basın və "Ana ekrana əlavə et" (Add to Home Screen) seçin.',
 and:'Android: Chrome menyusunu (üç nöqtə) açın və "Tətbiqi quraşdır" və ya "Ana ekrana əlavə et" seçin.',site:'Sayt'},
ru:{tag:'Математика в цифровую эпоху',dim9:'DİM 9 класс',dim11:'DİM 11 класс',sat:'SAT Математика',books:'Книги',calc:'Калькулятор баллов',scalc:'Калькулятор баллов SAT Math',contact:'Контакты',
 tests:'Тесты',soon:'Скоро.',bt:'Рейтинг недели',bs:'Баллы = правильные ответы за неделю. Обнуляется каждый понедельник.',bme:'Твоё место',bpts:'балл.',btests:'тест.',bin:'Войди с кодом, чтобы увидеть своё место.',bnone:'На этой неделе ещё нет результатов. Будь первым!',li:'Войди с личным кодом',lph:'напр. AYS-4821',lgo:'Войти',lerr:'Код не найден. Уточни у учителя.',lhi:'Привет',lout:'Выйти',lnote:'Код даёт учитель.',pick:'Выберите раздел',pw:'Пароль к каждому тесту даёт ваш преподаватель.',
 alg:'Алгебра',geo:'Геометрия',byt:'По темам',pp:'Выпускные экзамены',ppt:'Выпускные экзамены по темам',otk:'Пробные экзамены OTK',otkt:'Пробные экзамены OTK по темам',
 sadv:'Advanced Math',spsd:'Problem Solving & Data',sgeo:'Геометрия и тригонометрия',spp:'Past Papers (режим реального экзамена)',
 onsale:'В продаже',order:'Заказать',booksSub:'Все наши книги в продаже. Нажмите «Заказать» под книгой.',
 inst:'Установите приложение DIGIMATH',ios:'iPhone: откройте эту страницу в Safari, нажмите «Поделиться» (квадрат со стрелкой) и выберите «На экран Домой».',
 and:'Android: откройте меню Chrome (три точки) и выберите «Установить приложение» или «Добавить на главный экран».',site:'Сайт'}};
var BOOKS=[
 {img:'book-course.jpg',t:{en:'Mathematics – Grade 9 Course Book (2026 Edition)',az:'Riyaziyyat – 9-cu sinif kurs kitabı (2026 nəşri)',ru:'Математика – учебник для 9 класса (издание 2026)'},
  d:{en:'25 topics with explanations, worked examples, exam tips and practice questions with answers.',az:'25 mövzu: izahlar, həll olunmuş nümunələr, imtahan məsləhətləri və cavablı tapşırıqlar.',ru:'25 тем: объяснения, разобранные примеры, советы к экзамену и задания с ответами.'}},
 {img:'book-pp.jpg',t:{en:'Mathematics – Grade 9 DİM Past Papers 2020–2026',az:'Riyaziyyat – 9-cu sinif DİM buraxılış imtahanları 2020–2026',ru:'Математика – выпускные экзамены DİM 9 класс 2020–2026'},
  d:{en:'22 real DİM exams, 553 questions sorted into 22 topics, full answer key.',az:'22 real DİM imtahanı, 22 mövzu üzrə 553 sual, tam cavab açarı.',ru:'22 реальных экзамена DİM, 553 задания по 22 темам, полный ключ ответов.'}},
 {img:'book-otk.jpg',t:{en:'Mathematics – Grade 9 OTK Trial Exams 2019–2026',az:'Riyaziyyat – 9-cu sinif OTK sınaq imtahanları 2019–2026',ru:'Математика – пробные экзамены OTK 9 класс 2019–2026'},
  d:{en:'58 OTK trial exams, 1463 questions sorted by topic, full answer key.',az:'58 OTK sınağı, mövzular üzrə 1463 sual, tam cavab açarı.',ru:'58 пробных экзаменов OTK, 1463 задания по темам, полный ключ ответов.'}},
 {img:'book-sat.jpg',t:{en:'SAT Math – Questions by Topic (2026 Edition)',az:'SAT Math – Mövzular üzrə suallar (2026 nəşri)',ru:'SAT Math – задания по темам (издание 2026)'},
  d:{en:'All real SAT Math questions 2019–2026 – 3,537 questions from 89 past papers in 21 topics, formula sheets, Desmos QR solutions, full answer key.',az:'2019–2026 bütün real SAT Math sualları – 89 imtahandan 3537 sual, 21 mövzu, düstur vərəqləri, Desmos QR həlləri, tam cavab açarı.',ru:'Все реальные задания SAT Math 2019–2026 – 3537 заданий из 89 экзаменов по 21 теме, формулы, решения Desmos по QR, полный ключ ответов.'}},
 {img:'book11-course.jpg',t:{en:'Mathematics – Grade 11 DİM Course Book (2026 Edition)',az:'Riyaziyyat – 11-ci sinif DİM kurs kitabı (2026 nəşri)',ru:'Математика – учебник DİM для 11 класса (издание 2026)'},
  d:{en:'32 topics with clear explanations, worked examples, exam tips & tricks and practice questions with answers.',az:'32 mövzu: aydın izahlar, həll olunmuş nümunələr, imtahan məsləhətləri və cavablı tapşırıqlar.',ru:'32 темы: понятные объяснения, разобранные примеры, советы к экзамену и задания с ответами.'}},
 {img:'book11-pp.jpg',t:{en:'Mathematics – Grade 11 Real DİM Exams 2019–2026',az:'Riyaziyyat – 11-ci sinif real DİM imtahanları 2019–2026',ru:'Математика – реальные экзамены DİM 11 класс 2019–2026'},
  d:{en:'36 real DİM exams, 901 questions sorted into 25 topics, full answer key.',az:'36 real DİM imtahanı, 25 mövzu üzrə 901 sual, tam cavab açarı.',ru:'36 реальных экзаменов DİM, 901 задание по 25 темам, полный ключ ответов.'}},
 {img:'book11-otk.jpg',t:{en:'Mathematics – Grade 11 OTK Trial Exams & 20 Variants 2018–2026',az:'Riyaziyyat – 11-ci sinif OTK sınaq imtahanları və 20 variant 2018–2026',ru:'Математика – пробные экзамены OTK и 20 вариантов, 11 класс 2018–2026'},
  d:{en:'33 OTK trial exams and 20 variant tests, 1320 questions sorted into 25 topics, full answer key.',az:'33 OTK sınağı və 20 variant, 25 mövzu üzrə 1320 sual, tam cavab açarı.',ru:'33 пробных экзамена OTK и 20 вариантов, 1320 заданий по 25 темам, полный ключ ответов.'}}];
var SITE={en:'https://sites.google.com/view/digimath-az/home',az:'https://sites.google.com/view/digimath-az/az-home',ru:'https://sites.google.com/view/digimath-az/ru-home'};
var L='az';try{L=localStorage.getItem('dm_lang')||(navigator.language||'').slice(0,2);if(!T[L])L='az'}catch(e){}
function $(i){return document.getElementById(i)}
function play(g){location.href='play.html?g='+g}
var SV={book:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
calc:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/></svg>',
chat:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'};
function tile(ic,t,s,h,c){return '<a class="tile'+(c?' '+c:'')+'" href="'+h+'"><span class="pic"><img src="st/'+ic+'.png" alt=""></span><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</a>'}
function lst(a){return '<div class="list">'+a.map(function(x){return '<a href="play.html?g='+x[1]+'">'+x[0]+'</a>'}).join('')+'</div>'}
function standalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone}
// ---------- countdown to the next mock exam (edit EXAM to change it; it hides itself after the exam starts) ----------
var EXAM={name:'Mock Exam 3',at:'2026-12-20T10:00:00+04:00'};
var CDT={en:{t:'Mock Exam 3',s:'20 December',d:'days',h:'hours',m:'min',x:'sec'},az:{t:'Sınaq imtahanı 3',s:'20 dekabr',d:'gün',h:'saat',m:'dəq',x:'san'},ru:{t:'Пробный экзамен 3',s:'20 декабря',d:'дней',h:'часов',m:'мин',x:'сек'}};
var cdTimer=null;
function cdHtml(){var ms=new Date(EXAM.at)-Date.now();if(ms<=0)return '';var c=CDT[L]||CDT.en;
  return '<div class="cd"><div class="cdt">⏳ '+c.t+' <span>· '+c.s+'</span></div><div class="cdg">'+['d','h','m','x'].map(function(k){return '<div><b id="cd_'+k+'">0</b><small>'+c[k]+'</small></div>'}).join('')+'</div></div>'}
function cdTick(){var el=document.getElementById('cd_d');if(!el){clearInterval(cdTimer);cdTimer=null;return}
  var ms=Math.max(0,new Date(EXAM.at)-Date.now()),s=Math.floor(ms/1000),p=function(n){return n<10?'0'+n:''+n};
  el.textContent=Math.floor(s/86400);document.getElementById('cd_h').textContent=p(Math.floor(s%86400/3600));document.getElementById('cd_m').textContent=p(Math.floor(s%3600/60));document.getElementById('cd_x').textContent=p(s%60)}
// ---------- student sign-in with a personal code (stored on this phone) ----------
var API='https://script.google.com/macros/s/AKfycbxfvQyCjaIIEAXpivAZnE019Kzxjywi59ZlFEDXOQnfKQtic1r9AUwsoFYWYZ-FPaf_DQ/exec';
function me(){try{var c=localStorage.getItem('dm_scode');return c?{code:c,name:localStorage.getItem('dm_sname')||''}:null}catch(e){return null}}
function meHtml(t){var m=me();
  if(m)return '<div class="me"><span>👤 '+t.lhi+', <b>'+m.name.split(' ')[0]+'</b>!</span><small>'+m.code+'</small><button id="lout">'+t.lout+'</button></div>';
  return '<div class="me in"><b>👤 '+t.li+'</b><div class="lr"><input id="lcode" placeholder="'+t.lph+'" autocapitalize="characters" autocomplete="off"><button id="lgo">'+t.lgo+'</button></div><small id="lerr">'+t.lnote+'</small></div>'}
function meBind(t){
  var o=document.getElementById('lout');if(o)o.onclick=function(){try{localStorage.removeItem('dm_scode');localStorage.removeItem('dm_sname')}catch(e){}render()};
  var g=document.getElementById('lgo');if(!g)return;
  g.onclick=function(){var c=document.getElementById('lcode').value.trim();if(!c)return;g.disabled=true;g.textContent='…';
    fetch(API,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:'slogin',args:[c]})})
    .then(function(r){return r.json()}).then(function(j){if(!j.ok||!j.data||j.data.err)throw 0;
      try{localStorage.setItem('dm_scode',j.data.code);localStorage.setItem('dm_sname',j.data.name)}catch(e){}render()})
    .catch(function(){g.disabled=false;g.textContent=t.lgo;var e=document.getElementById('lerr');e.textContent=t.lerr;e.className='bad'})}}
function loadBoard(t){var m=me();
  fetch(API,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:'board',args:[m?m.name:'']})})
  .then(function(r){return r.json()}).then(function(j){var b=j.data,el=document.getElementById('bd');if(!el)return;
    var md=['🥇','🥈','🥉'],h=(m&&b.me?'<div class="bme">'+t.bme+': <b>#'+b.me.pos+'</b> · '+b.me.x+' '+t.bpts+' · '+b.me.c+' '+t.btests+'</div>':(m?'':'<div class="bme">'+t.bin+'</div>'));
    h+=b.top.length?'<div class="bl">'+b.top.map(function(x,i){return '<div class="br'+(x[3]?' mine':'')+'"><span class="bp">'+(md[i]||'#'+(i+1))+'</span><span class="bn">'+x[0]+'</span><span class="bx"><b>'+x[1]+'</b> '+t.bpts+'<small>'+x[2]+' '+t.btests+'</small></span></div>'}).join('')+'</div>':'<p class="sub">'+t.bnone+'</p>';
    el.innerHTML=h}).catch(function(){var el=document.getElementById('bd');if(el)el.innerHTML='<p class="sub">⚠️</p>'})}
function render(){
  var t=T[L],r=(location.hash||'#home').slice(1),h='';
  document.documentElement.lang=L;
  $('lang').innerHTML=['az','en','ru'].map(function(k){return '<button data-l="'+k+'" class="'+(k==L?'on':'')+'">'+k.toUpperCase()+'</button>'}).join('');
  Array.prototype.forEach.call($('lang').querySelectorAll('button'),function(b){b.onclick=function(){L=b.getAttribute('data-l');try{localStorage.setItem('dm_lang',L)}catch(e){}render()}});
  $('back').style.visibility=r=='home'?'hidden':'visible';
  if(r=='dim9')h='<h1>'+t.dim9+'</h1><p class="sub">'+t.pw+'</p>'+lst([[t.byt,'BYT9'],[t.pp,'PP'],[t.ppt,'PPT'],[t.otk,'OTK'],[t.otkt,'OTKT']]);
  else if(r=='sat')h='<h1>'+t.sat+'</h1><p class="sub">'+t.pw+'</p>'+lst([[t.alg,'SAT-ALG'],[t.sadv,'SAT-ADV'],[t.spsd,'SAT-PSD'],[t.sgeo,'SAT-GEO'],[t.spp,'SAT-PP']]);
  else if(r=='dim11')h='<h1>'+t.dim11+'</h1><p class="sub">'+t.pw+'</p>'+lst([[t.byt,'BYT11'],[t.pp,'PP11'],[t.ppt,'PPT11'],[t.otk,'OTK11'],[t.otkt,'OTKT11']]);
  else if(r=='books')h='<h1>'+t.books+'</h1><p class="sub">'+t.booksSub+'</p><div class="books">'+BOOKS.map(function(b){
    return '<div class="bk"><img src="img/'+b.img+'" alt=""><b>'+b.t[L]+'</b><p>'+b.d[L]+'</p><div class="os">'+t.onsale+'</div><a class="btn o" href="'+FORM+'" target="_blank" rel="noopener">'+t.order+'</a></div>'}).join('')+'</div>';
  else if(r=='satcalc')h='<iframe class="calc" src="satcalc/'+L+'.html" title="SAT calc"></iframe>';
  else if(r=='board'){h='<h1>🏆 '+t.bt+'</h1><p class="sub">'+t.bs+'</p><div id="bd"><p class="sub">…</p></div>';setTimeout(function(){loadBoard(t)},0)}
  else if(r=='calc')h='<h1>'+t.calc+'</h1><div class="list"><a href="#dimcalc">DİM</a><a href="#satcalc">SAT Math</a></div>';
  else if(r=='dimcalc')h='<iframe class="calc" src="calc.html?lang='+L+'" title="calc"></iframe>';
  else if(r=='contact')h='<h1>'+t.contact+'</h1><div class="list">'+
    '<a href="https://wa.me/994508332337" target="_blank" rel="noopener">WhatsApp · +994 50 833 23 37</a>'+
    '<a href="https://t.me/Digi_MATH" target="_blank" rel="noopener">Telegram · DigiMATH</a>'+
    '<a href="https://instagram.com/digimath.az" target="_blank" rel="noopener">Instagram · @digimath.az</a>'+
    '<a href="https://www.youtube.com/@tellyteachesmath" target="_blank" rel="noopener">YouTube · @tellyteachesmath</a>'+
    '<a href="'+SITE[L]+'" target="_blank" rel="noopener">'+t.site+' · digimath-az</a></div>';
  else {
    h='<div class="hero"><img src="st/hero.png" alt=""><div><h1>'+t.pick+'</h1><p>'+t.tag+'</p></div></div>'+meHtml(t)+cdHtml(t)+'<a class="bdb" href="#board">🏆 '+t.bt+' <span>›</span></a><div class="tiles">'+
     tile('dim9',t.dim9,t.tests,'#dim9')+tile('dim11',t.dim11,t.tests,'#dim11')+
     tile('sat',t.sat,t.tests,'#sat','o')+tile('books',t.books,t.onsale,'#books','o')+
     tile('calc',t.calc,'','#calc')+tile('contact',t.contact,'WhatsApp · Telegram','#contact')+'</div>'+
     (standalone()?'':'<details class="inst"><summary>📲 '+t.inst+'</summary><ol><li>'+t.ios+'</li><li>'+t.and+'</li></ol></details>');
  }
  $('m').innerHTML=h;window.scrollTo(0,0);meBind(t);if(document.getElementById('cd_d')){cdTick();if(!cdTimer)cdTimer=setInterval(cdTick,1000)}
}
$('back').onclick=function(){location.hash=/^#(dim|sat)calc$/.test(location.hash)?'#calc':'#home'};$('lg').onclick=function(){location.hash='#home'};
window.addEventListener('hashchange',render);render();
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
