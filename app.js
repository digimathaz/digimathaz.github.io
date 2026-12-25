var FORM='https://docs.google.com/forms/d/e/1FAIpQLSe4tGLHq6RBabler1M50Ppu2AMBuawMaqRjcaF_1Pophlc5PQ/viewform';
var T={
en:{tag:'Where math meets the digital age',dim9:'DİM 9th Grade',dim11:'DİM 11th Grade',sat:'SAT Math',books:'Books',calc:'Score Calculator',scalc:'SAT Math Score Calculator',contact:'Contact',
 tests:'Tests',soon:'Coming soon.',stk:'days in a row',upm:'places up this week!',up1:'place up this week!',cmb:'in a row! 💪',mini:'Mini-test',miniS:'10 questions · 15 minutes, from tests you have already done. Practice only – it does not change your results or the leaderboard.',mix:'Mixed (all topics)',fin:'Finish',mtime:'Time used',again:'New mini-test',mempty:'Do a few tests first – the mini-test uses questions from tests you have done.',bdg:'My badges',avt:'Choose your avatar',avs:'🔒 ones open when you earn badges',avnew:'New avatar unlocked!',bnew:'New badge!',mt:'My mistakes',ms:'Questions you got wrong in tests. Solve them again – this is only for your practice: it does not change your results or the leaderboard.',mq:'questions',mdone:'All fixed! 🎉',mnone:'No mistakes to practise. Great job!',mchk:'Check',mok:'Correct! ✔',mno:'Not yet – try again',msol:'Show solution',mnext:'Next',mans:'Correct answer',mw:'Written task – solve it in your notebook, then compare with the solution.',mof:'of',wk0:'This week',wk1:'Last week',bnone0:'No results in this week.',bt:'This week\'s leaderboard',bs:'Points = correct answers this week. Resets every Monday.',bme:'Your place',bpts:'pts',btests:'tests',bin:'Sign in with your code to see your place.',bnone:'No results this week yet. Be the first!',li:'Sign in with your personal code',lph:'e.g. AYS-4821',lgo:'Sign in',lerr:'Code not found. Check it with your teacher.',lhi:'Hi',lout:'Sign out',lnote:'Your teacher gives you the code.',pick:'Choose a section',pw:'The password for each test is given by your teacher.',
 alg:'Algebra',geo:'Geometry',byt:'By Topics',pp:'Past Papers',ppt:'Past Papers by Topics',otk:'OTK Trial Exams',otkt:'OTK Trial Exams Sorted by Topic',
 sadv:'Advanced Math',spsd:'Problem Solving & Data',sgeo:'Geometry & Trigonometry',spp:'Past Papers (real exam mode)',
 onsale:'On sale',order:'Order now',booksSub:'All our books are on sale. Press "Order now" under a book.',
 inst:'Install the DIGIMATH app',ios:'iPhone: open this page in Safari, press the Share button (square with an arrow) and choose "Add to Home Screen".',
 and:'Android: open the Chrome menu (three dots) and choose "Install app" or "Add to Home screen".',site:'Website'},
az:{tag:'Riyaziyyat rəqəmsal dövrdə',dim9:'DİM 9-cu sinif',dim11:'DİM 11-ci sinif',sat:'SAT Riyaziyyat',books:'Kitablar',calc:'Bal hesablama',scalc:'SAT Math bal hesablama',contact:'Əlaqə',
 tests:'Testlər',soon:'Tezliklə.',stk:'gün ardıcıl',upm:'pillə qalxdın!',up1:'pillə qalxdın!',cmb:'ardıcıl! 💪',mini:'Mini-test',miniS:'10 sual · 15 dəqiqə, artıq işlədiyin testlərdən. Yalnız məşqdir – nəticələrinə və reytinqə təsir etmir.',mix:'Qarışıq (bütün mövzular)',fin:'Bitir',mtime:'Sərf olunan vaxt',again:'Yeni mini-test',mempty:'Əvvəlcə bir neçə test işlə – mini-test işlədiyin testlərin suallarından yığılır.',bdg:'Nişanlarım',avt:'Avatarını seç',avs:'🔒 olanlar nişan qazananda açılır',avnew:'Yeni avatar açıldı!',bnew:'Yeni nişan!',mt:'Səhvlərim',ms:'Testlərdə səhv etdiyin suallar. Onları yenidən həll et – bu yalnız sənin məşqin üçündür: nəticələrinə və reytinqə təsir etmir.',mq:'sual',mdone:'Hamısı düzəldi! 🎉',mnone:'Məşq ediləcək səhv yoxdur. Əla!',mchk:'Yoxla',mok:'Düzdür! ✔',mno:'Hələ yox – yenə cəhd et',msol:'Həlli göstər',mnext:'Növbəti',mans:'Düzgün cavab',mw:'Yazılı tapşırıq – dəftərdə həll et, sonra həll ilə müqayisə et.',mof:'/',wk0:'Bu həftə',wk1:'Keçən həftə',bnone0:'Bu həftədə nəticə yoxdur.',bt:'Həftənin reytinqi',bs:'Xal = bu həftə düzgün cavabların sayı. Hər bazar ertəsi sıfırlanır.',bme:'Sənin yerin',bpts:'xal',btests:'test',bin:'Öz yerini görmək üçün kodunla daxil ol.',bnone:'Bu həftə hələ nəticə yoxdur. Birinci sən ol!',li:'Şəxsi kodunla daxil ol',lph:'məs. AYS-4821',lgo:'Daxil ol',lerr:'Kod tapılmadı. Müəllimindən yoxla.',lhi:'Salam',lout:'Çıxış',lnote:'Kodu müəllimin verir.',pick:'Bölməni seçin',pw:'Hər testin parolunu müəlliminiz verir.',
 alg:'Cəbr',geo:'Həndəsə',byt:'Mövzular üzrə',pp:'Buraxılış imtahanları',ppt:'Buraxılış imtahanları – mövzular üzrə',otk:'OTK sınaq imtahanları',otkt:'OTK sınaqları – mövzular üzrə',
 sadv:'Advanced Math',spsd:'Problem Solving & Data',sgeo:'Həndəsə və triqonometriya',spp:'Past Papers (real imtahan rejimi)',
 onsale:'Satışdadır',order:'Sifariş et',booksSub:'Bütün kitablarımız satışdadır. Kitabın altındakı "Sifariş et" düyməsinə basın.',
 inst:'DIGIMATH proqramını telefona yükləyin',ios:'iPhone: bu səhifəni Safari-də açın, Paylaş düyməsinə (oxlu kvadrat) basın və "Ana ekrana əlavə et" (Add to Home Screen) seçin.',
 and:'Android: Chrome menyusunu (üç nöqtə) açın və "Tətbiqi quraşdır" və ya "Ana ekrana əlavə et" seçin.',site:'Sayt'},
ru:{tag:'Математика в цифровую эпоху',dim9:'DİM 9 класс',dim11:'DİM 11 класс',sat:'SAT Математика',books:'Книги',calc:'Калькулятор баллов',scalc:'Калькулятор баллов SAT Math',contact:'Контакты',
 tests:'Тесты',soon:'Скоро.',stk:'дн. подряд',upm:'мест(а) выше!',up1:'место выше!',cmb:'подряд! 💪',mini:'Мини-тест',miniS:'10 вопросов · 15 минут, из тестов, которые ты уже решал. Только тренировка – на результаты и рейтинг не влияет.',mix:'Смешанный (все темы)',fin:'Завершить',mtime:'Затрачено',again:'Новый мини-тест',mempty:'Сначала реши несколько тестов – мини-тест собирается из них.',bdg:'Мои значки',avt:'Выбери аватар',avs:'🔒 открываются, когда получаешь значки',avnew:'Открыт новый аватар!',bnew:'Новый значок!',mt:'Мои ошибки',ms:'Вопросы, в которых ты ошибся. Реши их снова – это только для твоей тренировки: на результаты и рейтинг не влияет.',mq:'вопр.',mdone:'Всё исправлено! 🎉',mnone:'Нет ошибок для тренировки. Отлично!',mchk:'Проверить',mok:'Верно! ✔',mno:'Пока нет – попробуй ещё',msol:'Показать решение',mnext:'Дальше',mans:'Правильный ответ',mw:'Письменное задание – реши в тетради и сравни с решением.',mof:'/',wk0:'Эта неделя',wk1:'Прошлая неделя',bnone0:'На этой неделе результатов нет.',bt:'Рейтинг недели',bs:'Баллы = правильные ответы за неделю. Обнуляется каждый понедельник.',bme:'Твоё место',bpts:'балл.',btests:'тест.',bin:'Войди с кодом, чтобы увидеть своё место.',bnone:'На этой неделе ещё нет результатов. Будь первым!',li:'Войди с личным кодом',lph:'напр. AYS-4821',lgo:'Войти',lerr:'Код не найден. Уточни у учителя.',lhi:'Привет',lout:'Выйти',lnote:'Код даёт учитель.',pick:'Выберите раздел',pw:'Пароль к каждому тесту даёт ваш преподаватель.',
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
 {img:'book-otk.jpg',t:{en:'Mathematics – Grade 9 OTK Trial Exams & 20 Variants 2019–2026',az:'Riyaziyyat – 9-cu sinif OTK sınaq imtahanları və 20 variant 2019–2026',ru:'Математика – пробные экзамены OTK и 20 вариантов, 9 класс 2019–2026'},
  d:{en:'58 OTK trial exams and 20 variant tests, 1463 questions sorted by topic, full answer key.',az:'58 OTK sınağı və 20 variant, mövzular üzrə 1463 sual, tam cavab açarı.',ru:'58 пробных экзаменов OTK и 20 вариантов, 1463 задания по темам, полный ключ ответов.'}},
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
function tile(ic,t,s,h,c){return '<a class="tile'+(c?' '+c:'')+'" href="'+h+'"><span class="pic">'+(window.dmIcon?dmIcon(ic,70):'<img src="st/'+ic+'.png" alt="">')+'</span><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</a>'}
function lst(a){return '<div class="list">'+a.map(function(x){return '<a href="play.html?g='+x[1]+'">'+x[0]+'</a>'}).join('')+'</div>'}
function standalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone}
// ---------- countdown to the next mock exam (edit EXAM to change it; it hides itself after the exam starts) ----------
var EXAM={name:'Mock Exam 4',at:'2027-01-30T10:00:00+04:00'};
var CDT={en:{t:'Mock Exam 4',s:'30 January, 10:00',d:'days',h:'hours',m:'min',x:'sec'},az:{t:'Sınaq imtahanı 4',s:'30 yanvar, saat 10:00',d:'gün',h:'saat',m:'dəq',x:'san'},ru:{t:'Пробный экзамен 4',s:'30 января, 10:00',d:'дней',h:'часов',m:'мин',x:'сек'}};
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
  if(m)return '<div class="me"><a class="mav" href="#avatar">'+av(wav(myAv(),m.name),46)+'<i>✎</i></a><span>'+t.lhi+', <b>'+m.name.split(' ')[0]+'</b>!<em id="stk"></em></span><small>'+m.code+'</small><button id="lout">'+t.lout+'</button></div>';
  return '<div class="me in"><b>👤 '+t.li+'</b><div class="lr"><input id="lcode" placeholder="'+t.lph+'" autocapitalize="characters" autocomplete="off"><button id="lgo">'+t.lgo+'</button></div><small id="lerr">'+t.lnote+'</small></div>'}
function meBind(t){
  var o=document.getElementById('lout');if(o)o.onclick=function(){try{localStorage.removeItem('dm_scode');localStorage.removeItem('dm_sname');localStorage.removeItem('dm_sav')}catch(e){}render()};
  var g=document.getElementById('lgo');if(!g)return;
  g.onclick=function(){var c=document.getElementById('lcode').value.trim();if(!c)return;g.disabled=true;g.textContent='…';
    fetch(API,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:'slogin',args:[c]})})
    .then(function(r){return r.json()}).then(function(j){if(!j.ok||!j.data||j.data.err)throw 0;
      try{localStorage.setItem('dm_scode',j.data.code);localStorage.setItem('dm_sname',j.data.name);localStorage.setItem('dm_sav',j.data.av||'classic')}catch(e){}if(window.dmSnd)dmSnd('hello');render()})
    .catch(function(){g.disabled=false;g.textContent=t.lgo;var e=document.getElementById('lerr');e.textContent=t.lerr;e.className='bad'})}}
var BSEC=[['9th Grade DIM','DİM 9'],['11th Grade DIM','DİM 11'],['SAT','SAT']];
function wkLabel(t,b){if(!b.w)return t.wk0;if(b.w==1)return t.wk1;var f=function(ms){var d=new Date(ms);return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)};return f(b.since)+' – '+f(b.until-1)}
var BS='',BW=0;
function loadBoard(t,sec,w){var m=me(),el0=document.getElementById('bd');if(sec!==undefined)BS=sec;if(w!==undefined)BW=w;if(el0&&(sec!==undefined||w!==undefined))el0.innerHTML='<p class="sub">…</p>';
  fetch(API,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:'board',args:[m?m.name:'',BS||'',BW]})})
  .then(function(r){return r.json()}).then(function(j){var b=j.data,el=document.getElementById('bd');if(!el)return;BS=b.sec;
    var md=['🥇','🥈','🥉'],tabs='<div class="btab">'+BSEC.map(function(x){return '<button data-bs="'+x[0]+'" class="'+(x[0]==b.sec?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
      '<div class="bwk"><button id="bwp">‹</button><span>'+wkLabel(t,b)+'</span><button id="bwn"'+(BW?'':' disabled')+'>›</button></div>',
      h=(m&&b.me?'<div class="bme">'+t.bme+': <b>#'+b.me.pos+'</b> · '+b.me.x+' '+t.bpts+' · '+b.me.c+' '+t.btests+'</div>':(m?'':'<div class="bme">'+t.bin+'</div>'));
    h+=b.top.length?'<div class="bl">'+b.top.map(function(x,i){return '<div class="br'+(x[3]?' mine':'')+'"><span class="bp">'+(md[i]||'#'+(i+1))+'</span><span class="bav">'+av(wav(x[4],x[0]),36)+'</span><span class="bn">'+x[0]+'</span><span class="bx"><b>'+x[1]+'</b> '+t.bpts+'<small>'+x[2]+' '+t.btests+'</small></span></div>'}).join('')+'</div>':'<p class="sub">'+(BW?t.bnone0:t.bnone)+'</p>';
    var up=0;if(!BW)try{var lp=JSON.parse(localStorage.getItem('dm_lastpos')||'{}');if(m&&b.me){if(lp.s==b.since&&lp.c==m.code&&lp.q==b.sec&&b.me.pos<lp.p)up=lp.p-b.me.pos;localStorage.setItem('dm_lastpos',JSON.stringify({s:b.since,c:m.code,q:b.sec,p:b.me.pos}))}}catch(e){}
    if(up)h='<div class="bup">⬆️ '+up+' '+(up==1?t.up1:t.upm)+'</div>'+h;
    el.innerHTML=tabs+h;[].forEach.call(el.querySelectorAll('[data-bs]'),function(x){x.onclick=function(){loadBoard(t,x.getAttribute('data-bs'),BW)}});
    document.getElementById('bwp').onclick=function(){loadBoard(t,BS,BW+1)};document.getElementById('bwn').onclick=function(){if(BW)loadBoard(t,BS,BW-1)};
    if(window.dmSnd&&b.me&&!BW){if(b.me.pos<=3)dmSnd('win');else if(up)dmSnd('up')}}).catch(function(){var el=document.getElementById('bd');if(el)el.innerHTML='<p class="sub">⚠️</p>'})}
// ---------- My mistakes: practice only (stored on this phone, never sent as a result) ----------
function apiCall(fn,args){return fetch(API,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:fn,args:args})}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw new Error(j.error);return j.data})}
function fixes(){var m=me();try{return (JSON.parse(localStorage.getItem('dm_fix')||'{}'))[m?m.code:'']||{}}catch(e){return {}}}
function setFix(k){var m=me();if(!m)return;try{var a=JSON.parse(localStorage.getItem('dm_fix')||'{}');(a[m.code]=a[m.code]||{})[k]=1;localStorage.setItem('dm_fix',JSON.stringify(a))}catch(e){}}
var MIST=null,COMBO=0;
function loadMist(t){var m=me(),el=document.getElementById('ml');if(!m){el.innerHTML='<p class="sub">'+t.bin+'</p>';return}
  apiCall('smist',[m.code]).then(function(l){MIST=l||[];var f=fixes(),h='';
    MIST.forEach(function(x){var left=x.w.filter(function(n){return !f[x.id+'#'+n]}),pc=x.w.length?Math.round((x.w.length-left.length)/x.w.length*100):100;
      h+='<a class="mi'+(left.length?'':' done')+'" href="#mx/'+encodeURIComponent(x.id)+'"><b>'+(x.topic?x.topic+' · ':'')+x.label+'</b><span class="mp"><i style="width:'+pc+'%"></i></span><small>'+(left.length?left.length+' '+t.mq:t.mdone)+'</small></a>'});
    el.innerHTML=h||'<p class="sub">'+t.mnone+'</p>'}).catch(function(){el.innerHTML='<p class="sub">⚠️</p>'})}
function nrm(s){return String(s==null?'':s).toLowerCase().replace(/\s+/g,'').replace(/,/g,'.').replace(/[−–]/g,'-')}
function esc2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tbh2(x){if(!x||!x.h)return '';return '<div class="tbw"><table class="tbx"><tr>'+x.h.map(function(c){return '<th>'+esc2(c)+'</th>'}).join('')+'</tr>'+(x.r||[]).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc2(c)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
function startMx(t,id){var m=me(),el=document.getElementById('mx');if(!m)return;
  var done=function(){if(window.dmSnd)dmSnd('done');el.innerHTML='<h1>'+t.mdone+'</h1><p class="sub"><a href="#mist">← '+t.mt+'</a></p>'};
  var go=function(){var x=(MIST||[]).filter(function(z){return z.id==id})[0];if(!x){el.innerHTML='<p class="sub">'+t.mnone+'</p>';return}
    var f=fixes(),left=x.w.filter(function(n){return !f[id+'#'+n]});if(!left.length)return done();
    apiCall('sq',[m.code,id,left]).then(function(r){var Q=(r.q||[]).filter(function(q){return left.indexOf(+q.n)>=0}),i=0;
      var show=function(){if(i>=Q.length)return done();
        var q=Q[i],h='<div class="mxh">'+(x.topic?x.topic+' · ':'')+x.label+' · '+(i+1)+' '+t.mof+' '+Q.length+'</div><div class="mxq">'+(q.pre||[]).filter(Boolean).map(function(s){return '<img src="'+s+'">'}).join('')+
          '<div class="qt2">'+esc2(q.t)+'</div>'+(q.d?'<div class="qd2">'+esc2(q.d)+'</div>':'')+tbh2(q.tb)+tbh2(q.tb2)+(q.fig?'<img src="'+q.fig+'">':'')+(q.img?'<img src="'+q.img+'">':'');
        if(q.y=='mc'||q.y=='cb')h+='<div class="mo">'+(q.o||[]).map(function(o,j){return '<label class="mop"><input type="'+(q.y=='mc'?'radio':'checkbox')+'" name="mo" value="'+j+'"><span>'+(o.tb||o.fig?esc2(o.dv||'')+tbh2(o.tb)+(o.fig?'<img src="'+o.fig+'">':''):esc2(o.v))+(o.img?'<img src="'+o.img+'">':'')+'</span></label>'}).join('')+'</div>';
        else if(q.y=='other')h+='<p class="mw">✍ '+t.mw+'</p>';
        else h+='<input class="min" id="min" autocomplete="off">';
        h+='<div class="mfb" id="mfb"></div><div class="mbt">'+(q.y=='other'?'':'<button class="b1" id="mck">'+t.mchk+'</button>')+'<button class="b3" id="msl">'+t.msol+'</button></div><div id="msol"></div></div>';
        el.innerHTML=h;window.scrollTo(0,0);
        var sol=function(){var s='<div class="msol">'+(q.a&&q.a.length?'<div>'+t.mans+': <b>'+esc2(q.a.join(' / '))+'</b></div>':'')+(q.s?'<div class="ms2">'+esc2(q.s)+'</div>':'')+(q.dz?'<a href="'+esc2(q.dz)+'" target="_blank" rel="noopener">📈 Desmos</a>':'')+'</div><button class="b1" id="mnx">'+t.mnext+' →</button>';
          document.getElementById('msol').innerHTML=s;document.getElementById('mnx').onclick=function(){if(q.y=='other')setFix(id+'#'+q.n);i++;show()}};
        document.getElementById('msl').onclick=sol;
        var ck=document.getElementById('mck');if(ck)ck.onclick=function(){var ok=false,a=q.a||[];
          if(q.y=='mc'){var c=document.querySelector('input[name=mo]:checked');ok=!!c&&a.indexOf(q.o[+c.value].v)>=0}
          else if(q.y=='cb'){var v=[].map.call(document.querySelectorAll('input[name=mo]:checked'),function(c){return q.o[+c.value].v}).sort().join('|');ok=v!=''&&v==a.slice().sort().join('|')}
          else{var w=document.getElementById('min').value;ok=w!==''&&a.some(function(c){return nrm(c)==nrm(w)})}
          COMBO=ok?COMBO+1:0;if(window.dmSnd)dmSnd(ok?(COMBO>=3?'combo':'ok'):'no');
          var fb=document.getElementById('mfb');fb.className='mfb '+(ok?'ok':'no');fb.textContent=ok?(COMBO>=3?'🔥 '+COMBO+' '+t.cmb:t.mok):t.mno;
          if(ok){setFix(id+'#'+q.n);ck.style.display='none';sol()}}};
      show()}).catch(function(){el.innerHTML='<p class="sub">⚠️</p>'})};
  if(MIST)go();else apiCall('smist',[m.code]).then(function(l){MIST=l||[];go()}).catch(function(){el.innerHTML='<p class="sub">⚠️</p>'})}
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function onceToday(k){try{if(localStorage.getItem(k)==today())return false;localStorage.setItem(k,today());return true}catch(e){return false}}
function homeFx(t){checkNewBadges(t);
  var ms=new Date(EXAM.at)-Date.now();if(ms>0&&ms<3*86400000&&onceToday('dm_cdw')&&window.dmSnd)dmSnd('warn');
  var m=me();if(!m)return;
  apiCall('sstats',[m.code]).then(function(r){var d={};(r.days||[]).forEach(function(x){d[x]=1});
    var n=0,c=new Date();if(!d[today()])c.setDate(c.getDate()-1);
    while(true){var k=c.getFullYear()+'-'+('0'+(c.getMonth()+1)).slice(-2)+'-'+('0'+c.getDate()).slice(-2);if(!d[k])break;n++;c.setDate(c.getDate()-1)}
    var e=document.getElementById('stk');if(e&&n>=2)e.textContent=' 🔥 '+n+' '+t.stk;
    if(n>=3&&window.dmSnd&&onceToday('dm_stkd'))dmSnd('streak')}).catch(function(){})}
// ---------- Mini-test (10 questions / 15 min, practice only) ----------
var MINI=null;
function miniStat(){var m=me();try{return (JSON.parse(localStorage.getItem('dm_mini')||'{}'))[m?m.code:'']||{c:0,p:0}}catch(e){return {c:0,p:0}}}
function miniSave(ok,tot){var m=me();if(!m)return;try{var a=JSON.parse(localStorage.getItem('dm_mini')||'{}'),x=a[m.code]||{c:0,p:0};x.c++;if(ok==tot&&tot>=10)x.p++;a[m.code]=x;localStorage.setItem('dm_mini',JSON.stringify(a))}catch(e){}}
function loadMini(t){var m=me(),el=document.getElementById('mn');if(!m){el.innerHTML='<p class="sub">'+t.bin+'</p>';return}
  apiCall('smini',[m.code,'#list']).then(function(r){var tp=r.topics||[];
    el.innerHTML='<div class="list mtp"><a href="#" data-tp="">🎲 '+t.mix+'</a>'+tp.map(function(x){return '<a href="#" data-tp="'+esc2(x[0])+'">'+esc2(x[0])+'</a>'}).join('')+'</div>';
    [].forEach.call(el.querySelectorAll('[data-tp]'),function(a){a.onclick=function(ev){ev.preventDefault();runMini(t,a.getAttribute('data-tp'))}})}).catch(function(){el.innerHTML='<p class="sub">⚠️</p>'})}
function runMini(t,topic){var m=me(),el=document.getElementById('mn');el.innerHTML='<p class="sub">…</p>';
  apiCall('smini',[m.code,topic]).then(function(r){var Q=r.q||[];if(!Q.length){el.innerHTML='<p class="sub">'+t.mempty+'</p>';return}
    var end=Date.now()+15*60000,warned=false,fin=false,h='<div class="mtm" id="mtm">15:00</div>';
    Q.forEach(function(q,i){h+='<div class="mxq mq" id="mq'+i+'"><div class="mxh">'+(i+1)+' / '+Q.length+(q.topic?' · '+esc2(q.topic):'')+'</div>'+(q.pre||[]).filter(Boolean).map(function(s){return '<img src="'+s+'">'}).join('')+
      '<div class="qt2">'+esc2(String(q.t).replace(/^\s*\d+\s*[.)]\s*/,''))+'</div>'+(q.d?'<div class="qd2">'+esc2(q.d)+'</div>':'')+tbh2(q.tb)+tbh2(q.tb2)+(q.fig?'<img src="'+q.fig+'">':'')+(q.img?'<img src="'+q.img+'">':'');
      if(q.y=='mc'||q.y=='cb')h+='<div class="mo">'+(q.o||[]).map(function(o,j){return '<label class="mop"><input type="'+(q.y=='mc'?'radio':'checkbox')+'" name="q'+i+'" value="'+j+'"><span>'+(o.tb||o.fig?esc2(o.dv||'')+tbh2(o.tb)+(o.fig?'<img src="'+o.fig+'">':''):esc2(o.v))+(o.img?'<img src="'+o.img+'">':'')+'</span></label>'}).join('')+'</div>';
      else h+='<input class="min" id="qi'+i+'" autocomplete="off">';
      h+='<div class="mfb" id="qf'+i+'"></div></div>'});
    h+='<button class="b1 mfin" id="mfin">'+t.fin+' ✔</button>';el.innerHTML=h;window.scrollTo(0,0);
    var t0=Date.now(),tick=setInterval(function(){var e=document.getElementById('mtm');if(!e||fin){clearInterval(tick);return}var s=Math.max(0,Math.round((end-Date.now())/1000));
      e.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2);e.className='mtm'+(s<=60?' low':'');if(s<=60&&!warned){warned=true;if(window.dmSnd)dmSnd('warn')}if(s<=0)finish()},500);
    function finish(){if(fin)return;fin=true;clearInterval(tick);var ok=0;
      Q.forEach(function(q,i){var a=q.a||[],good=false;
        if(q.y=='mc'){var c=document.querySelector('input[name=q'+i+']:checked');good=!!c&&a.indexOf(q.o[+c.value].v)>=0}
        else if(q.y=='cb'){var v=[].map.call(document.querySelectorAll('input[name=q'+i+']:checked'),function(c){return q.o[+c.value].v}).sort().join('|');good=v!=''&&v==a.slice().sort().join('|')}
        else{var w=(document.getElementById('qi'+i)||{}).value||'';good=w!==''&&a.some(function(c){return nrm(c)==nrm(w)})}
        if(good)ok++;var f=document.getElementById('qf'+i);f.className='mfb '+(good?'ok':'no');f.innerHTML=good?t.mok:'✘ '+t.mans+': <b>'+esc2(a.join(' / '))+'</b>';
        [].forEach.call(document.querySelectorAll('#mq'+i+' input'),function(x){x.disabled=true})});
      var used=Math.round((Date.now()-t0)/1000),b=document.getElementById('mfin');b.outerHTML='<div class="mres"><div class="big">'+ok+' / '+Q.length+'</div><div>'+t.mtime+': '+Math.floor(used/60)+':'+('0'+used%60).slice(-2)+'</div><a href="#mini" class="b1 mag" onclick="location.reload()">🔄 '+t.again+'</a></div>';
      miniSave(ok,Q.length);var e=document.getElementById('mtm');if(e)e.textContent='✔';
      if(window.dmSnd){if(ok==Q.length){dmSnd('win');if(window.dmConfetti)dmConfetti()}else if(ok>=Q.length*.8)dmSnd('tada');else if(ok>=Q.length*.5)dmSnd('ok')}
      setTimeout(function(){var r=document.querySelector('.mres');if(r)r.scrollIntoView({behavior:'smooth',block:'center'})},200)}
    document.getElementById('mfin').onclick=finish}).catch(function(){el.innerHTML='<p class="sub">⚠️</p>'})}
// ---------- Badges ----------
var BADGES=[
 ['t1','🎯',{az:'İlk test',en:'First test',ru:'Первый тест'},function(s){return [s.n,1]}],
 ['t10','📚',{az:'10 test',en:'10 tests',ru:'10 тестов'},function(s){return [s.n,10]}],
 ['t50','🏅',{az:'50 test',en:'50 tests',ru:'50 тестов'},function(s){return [s.n,50]}],
 ['t100','🏆',{az:'100 test',en:'100 tests',ru:'100 тестов'},function(s){return [s.n,100]}],
 ['p1','⭐',{az:'İlk 100%',en:'First 100%',ru:'Первые 100%'},function(s){return [s.perfect,1]}],
 ['p5','🌟',{az:'5 dəfə 100%',en:'100% five times',ru:'5 раз 100%'},function(s){return [s.perfect,5]}],
 ['s3','🔥',{az:'3 gün ardıcıl',en:'3 days in a row',ru:'3 дня подряд'},function(s){return [s.best,3]}],
 ['s7','🚀',{az:'7 gün ardıcıl',en:'7 days in a row',ru:'7 дней подряд'},function(s){return [s.best,7]}],
 ['f10','🔁',{az:'10 səhv düzəltdi',en:'10 mistakes fixed',ru:'10 ошибок исправлено'},function(s){return [s.fixed,10]}],
 ['m1','⏱️',{az:'İlk mini-test',en:'First mini-test',ru:'Первый мини-тест'},function(s){return [s.mini,1]}],
 ['m10','⚡',{az:'Mini-testdə 10/10',en:'10/10 in a mini-test',ru:'10/10 в мини-тесте'},function(s){return [s.miniP,1]}]];
function bestRun(days){var b=0,c=0,prev=null;days.forEach(function(d){var t=new Date(d+'T12:00:00');c=(prev&&Math.round((t-prev)/864e5)==1)?c+1:1;prev=t;if(c>b)b=c});return b}
function badgeState(r){var mi=miniStat(),s={n:r.n||0,perfect:r.perfect||0,best:bestRun(r.days||[]),fixed:Object.keys(fixes()).length,mini:mi.c||0,miniP:mi.p||0};
  return BADGES.map(function(b){var v=b[3](s);return {k:b[0],i:b[1],n:b[2][L]||b[2].en,v:Math.min(v[0],v[1]),g:v[1],ok:v[0]>=v[1]}})}
function loadBadges(t){var m=me(),el=document.getElementById('bg');if(!m){el.innerHTML='<p class="sub">'+t.bin+'</p>';return}
  apiCall('sbadge',[m.code]).then(function(r){var B=badgeState(r);
    el.innerHTML='<p class="sub">'+B.filter(function(b){return b.ok}).length+' / '+B.length+'</p><div class="bgs">'+B.map(function(b){return '<div class="bgi'+(b.ok?' on':'')+'"><span>'+b.i+'</span><b>'+b.n+'</b>'+(b.ok?'':'<small>'+b.v+' / '+b.g+'</small>')+'</div>'}).join('')+'</div>'}).catch(function(){el.innerHTML='<p class="sub">⚠️</p>'})}
function checkNewBadges(t){var m=me();if(!m)return;
  apiCall('sbadge',[m.code]).then(function(r){var B=badgeState(r),got=B.filter(function(b){return b.ok}).map(function(b){return b.k}),key='dm_bdg_'+m.code,old=null;
    try{old=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
    try{localStorage.setItem(key,JSON.stringify(got))}catch(e){}
    if(!old)return;var nw=B.filter(function(b){return b.ok&&old.indexOf(b.k)<0});if(!nw.length)return;
    var d=document.createElement('div');d.className='bpop';d.innerHTML='<div><div class="bpi">'+nw.map(function(b){return b.i}).join(' ')+'</div><b>'+t.bnew+'</b><p>'+nw.map(function(b){return b.n}).join(' · ')+'</p>'+(function(){var u=DM_AV.filter(function(a){return nw.some(function(b){return b.k==a[1]})});return u.length?'<div class="bpav">'+u.map(function(a){return av(a[0],56)}).join('')+'</div><p><b>'+t.avnew+'</b></p>':''})()+'<button>OK</button></div>';
    document.body.appendChild(d);d.querySelector('button').onclick=function(){d.remove()};d.onclick=function(e){if(e.target==d)d.remove()};
    if(window.dmSnd)dmSnd('win');if(window.dmConfetti)dmConfetti()}).catch(function(){})}
// ---------- Avatars (course mascot in outfits; some unlock with badges) ----------
var AVN={santa:{az:'Şaxta baba',en:'Santa',ru:'Дед Мороз'},snowgirl:{az:'Qar qız',en:'Snow Maiden',ru:'Снегурочка'},reindeer:{az:'Maral',en:'Reindeer',ru:'Олень'},snowman:{az:'Qardan adam',en:'Snowman',ru:'Снеговик'},elf:{az:'Elf',en:'Elf',ru:'Эльф'},classic:{az:'Məzun',en:'Graduate',ru:'Выпускник'},cool:{az:'Eynəkli',en:'Cool',ru:'В очках'},headset:{az:'Yayımçı',en:'Streamer',ru:'Стример'},winter:{az:'Qış',en:'Winter',ru:'Зима'},sport:{az:'İdmançı',en:'Athlete',ru:'Спортсмен'},artist:{az:'Rəssam',en:'Artist',ru:'Художник'},
 astro:{az:'Kosmonavt',en:'Astronaut',ru:'Космонавт'},wizard:{az:'Sehrbaz',en:'Wizard',ru:'Волшебник'},detective:{az:'Detektiv',en:'Detective',ru:'Детектив'},hero:{az:'Super qəhrəman',en:'Superhero',ru:'Супергерой'},scientist:{az:'Alim',en:'Scientist',ru:'Учёный'},pirate:{az:'Pirat',en:'Pirate',ru:'Пират'},ninja:{az:'Ninja',en:'Ninja',ru:'Ниндзя'},viking:{az:'Vikinq',en:'Viking',ru:'Викинг'},gold:{az:'Qızıl məzun',en:'Gold graduate',ru:'Золотой выпускник'},king:{az:'Kral',en:'King',ru:'Король'}};
function myAv(){try{return localStorage.getItem('dm_sav')||'classic'}catch(e){return 'classic'}}
function av(k,sz){return window.dmAv?dmAv(k||'classic',sz):''}
// New Year season (20 Dec – 15 Feb): every student automatically shows a winter avatar, picked from their code/name; after 15 Feb their own avatar comes back
var WAV=['santa','snowgirl','reindeer','snowman','elf'];
function winSeason(){var n=new Date(),mo=n.getMonth()+1,da=n.getDate();return (mo==12&&da>=20)||mo==1||(mo==2&&da<=15)}
function wav(k,seed){k=k||'classic';if(!winSeason()||WAV.indexOf(k)>=0)return k;var h=0;seed=String(seed||'');for(var i=0;i<seed.length;i++)h=(h*31+seed.charCodeAt(i))>>>0;return WAV[h%WAV.length]}
function loadAvatar(t){var m=me(),el=document.getElementById('avp');if(!m){el.innerHTML='<p class="sub">'+t.bin+'</p>';return}
  apiCall('sbadge',[m.code]).then(function(r){var B={};badgeState(r).forEach(function(b){B[b.k]=b});var cur=myAv();
    el.innerHTML='<div class="avg">'+DM_AV.map(function(a){var lock=a[1]&&!(B[a[1]]&&B[a[1]].ok),nm=(AVN[a[0]]||{})[L]||a[0];
      return '<div class="avi'+(lock?' lk':'')+(a[0]==cur?' on':'')+'" data-av="'+a[0]+'" data-lk="'+(lock?1:0)+'"><span class="avc">'+av(a[0],64)+'</span><b>'+nm+'</b>'+(lock?'<small>'+B[a[1]].n+'</small>':'')+'</div>'}).join('')+'</div>';
    [].forEach.call(el.querySelectorAll('.avi'),function(d){d.onclick=function(){if(d.getAttribute('data-lk')=='1'){if(window.dmSnd)dmSnd('no');d.classList.add('shake');setTimeout(function(){d.classList.remove('shake')},400);return}
      var k=d.getAttribute('data-av');try{localStorage.setItem('dm_sav',k)}catch(e){}[].forEach.call(el.querySelectorAll('.avi'),function(x){x.classList.toggle('on',x==d)});if(window.dmSnd)dmSnd('ok');
      apiCall('savatar',[m.code,k]).catch(function(){})}})}).catch(function(){el.innerHTML='<p class="sub">⚠️</p>'})}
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
  else if(r=='mist'){h='<h1>🔁 '+t.mt+'</h1><p class="sub">'+t.ms+'</p><div id="ml"><p class="sub">…</p></div>';setTimeout(function(){loadMist(t)},0)}
  else if(r.indexOf('mx/')==0){h='<div id="mx"><p class="sub">…</p></div>';setTimeout(function(){startMx(t,decodeURIComponent(r.slice(3)))},0)}
  else if(r=='mini'){h='<h1>⏱️ '+t.mini+'</h1><p class="sub">'+t.miniS+'</p><div id="mn"><p class="sub">…</p></div>';setTimeout(function(){loadMini(t)},0)}
  else if(r=='avatar'){h='<h1>'+t.avt+'</h1><p class="sub">'+t.avs+'</p><div id="avp"><p class="sub">…</p></div>';setTimeout(function(){loadAvatar(t)},0)}
  else if(r=='badges'){h='<h1>🏅 '+t.bdg+'</h1><div id="bg"><p class="sub">…</p></div>';setTimeout(function(){loadBadges(t)},0)}
  else if(r=='board'){h='<h1>🏆 '+t.bt+'</h1><p class="sub">'+t.bs+'</p><div id="bd"><p class="sub">…</p></div>';BS='';BW=0;setTimeout(function(){loadBoard(t)},0)}
  else if(r=='calc')h='<h1>'+t.calc+'</h1><div class="list"><a href="#dimcalc">DİM</a><a href="#satcalc">SAT Math</a></div>';
  else if(r=='dimcalc')h='<iframe class="calc" src="calc.html?lang='+L+'" title="calc"></iframe>';
  else if(r=='contact')h='<h1>'+t.contact+'</h1><div class="list">'+
    '<a href="https://wa.me/994508332337" target="_blank" rel="noopener">WhatsApp · +994 50 833 23 37</a>'+
    '<a href="https://t.me/Digi_MATH" target="_blank" rel="noopener">Telegram · DigiMATH</a>'+
    '<a href="https://instagram.com/digimath.az" target="_blank" rel="noopener">Instagram · @digimath.az</a>'+
    '<a href="https://www.youtube.com/@tellyteachesmath" target="_blank" rel="noopener">YouTube · @tellyteachesmath</a>'+
    '<a href="'+SITE[L]+'" target="_blank" rel="noopener">'+t.site+' · digimath-az</a></div>';
  else {
    h='<div class="hero"><img src="st/hero.png" alt=""><div><h1>'+t.pick+'</h1><p>'+t.tag+'</p></div></div>'+meHtml(t)+cdHtml(t)+(me()?'<div class="qa4"><a href="#mist">🔁<b>'+t.mt+'</b></a><a href="#mini">⏱️<b>'+t.mini+'</b></a><a href="#badges">🏅<b>'+t.bdg+'</b></a><a href="#board">🏆<b>'+t.bt+'</b></a></div>':'<a class="bdb" href="#board">🏆 '+t.bt+' <span>›</span></a>')+'<div class="tiles">'+
     tile('dim9',t.dim9,t.tests,'#dim9')+tile('dim11',t.dim11,t.tests,'#dim11')+
     tile('sat',t.sat,t.tests,'#sat','o')+tile('books',t.books,t.onsale,'#books','o')+
     tile('calc',t.calc,'','#calc')+tile('contact',t.contact,'WhatsApp · Telegram','#contact')+'</div>'+
     (standalone()?'':'<details class="inst"><summary>📲 '+t.inst+'</summary><ol><li>'+t.ios+'</li><li>'+t.and+'</li></ol></details>');
  }
  $('m').innerHTML=h;window.scrollTo(0,0);meBind(t);if(r=='home')homeFx(t);if(document.getElementById('cd_d')){cdTick();if(!cdTimer)cdTimer=setInterval(cdTick,1000)}
}
$('back').onclick=function(){location.hash=/^#(dim|sat)calc$/.test(location.hash)?'#calc':/^#mx\//.test(location.hash)?'#mist':'#home'};$('lg').onclick=function(){location.hash='#home'};
window.addEventListener('hashchange',render);render();
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});

// ---------- winter / New Year look (20 Dec – 15 Feb, then it switches itself off): fir garland with toys and lights under the header + falling snowflakes ----------
(function(){
  var n=new Date(),mo=n.getMonth()+1,da=n.getDate();
  if(!((mo==12&&da>=20)||mo==1||(mo==2&&da<=15)))return;
  var css='.dmg{position:absolute;left:0;right:0;top:100%;margin-top:-6px;height:50px;pointer-events:none}'+
    '.dmg .lt{animation:dmb 1.8s infinite ease-in-out}'+
    '@keyframes dmb{0%,100%{opacity:1}50%{opacity:.25}}'+
    '#dmsnow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:5}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var hd=document.querySelector('header.top');
  function rnd(k){var x=Math.sin(k*999.7)*43758.5453;return x-Math.floor(x)}
  function garland(){
    if(!hd)return;var old=hd.querySelector('.dmg');if(old)old.remove();
    var W=hd.clientWidth||innerWidth,SP=Math.max(70,Math.min(110,W/4)),k=Math.ceil(W/SP),h='',lights='',toys='',q=0;
    var G=['#14532d','#166534','#15803d','#22c55e','#1f7a3a'],TC=['#e11d48','#f59e0b','#2563eb','#db2777','#7c3aed'],LC=['#ff4d4d','#ffd23f','#4ade80','#60a5fa','#f472b6'];
    function Y(x){var t=(x%SP)/SP;return 8+Math.sin(t*Math.PI)*9}
    for(var x=-4;x<W+6;x+=2.6){var y=Y(x);
      for(var j=0;j<6;j++){q++;var a=(rnd(q)*2-1)*2.6,L=8+rnd(q+.5)*7,c=G[Math.floor(rnd(q+.3)*G.length)];
        h+='<line x1="'+x.toFixed(1)+'" y1="'+y.toFixed(1)+'" x2="'+(x+Math.sin(a)*L).toFixed(1)+'" y2="'+(y+Math.cos(a)*L*.8).toFixed(1)+'" stroke="'+c+'" stroke-width="2" stroke-linecap="round"/>';}}
    for(var i=0;i<k;i++){var cx=i*SP+SP/2,cy=Y(cx)+6,c=TC[i%TC.length];
      if(i%2==0)toys+='<line x1="'+cx+'" y1="'+(cy-4)+'" x2="'+cx+'" y2="'+(cy+6)+'" stroke="#a16207" stroke-width="1"/><circle cx="'+cx+'" cy="'+(cy+13)+'" r="7" fill="'+c+'"/><circle cx="'+(cx-2.5)+'" cy="'+(cy+10.5)+'" r="2" fill="#fff" opacity=".7"/><rect x="'+(cx-2.5)+'" y="'+(cy+4)+'" width="5" height="3" fill="#facc15"/>';
      else toys+='<path d="M'+cx+' '+(cy+3)+' l2.4 5 5.4 .6 -4 3.7 1.1 5.3 -4.9 -2.7 -4.9 2.7 1.1 -5.3 -4 -3.7 5.4 -.6 Z" fill="#facc15" stroke="#ca8a04" stroke-width=".8"/>';
      for(var m=1;m<=3;m++){var lx=i*SP+m*SP/4,ly=Y(lx)+3,lc=LC[(i*3+m)%LC.length];
        lights+='<g class="lt" style="animation-delay:'+((i+m)%3*.6)+'s"><circle cx="'+lx+'" cy="'+(ly+3)+'" r="8" fill="'+lc+'" opacity=".35"/><ellipse cx="'+lx+'" cy="'+(ly+3)+'" rx="3.2" ry="4.2" fill="'+lc+'"/></g>';}}
    var g=document.createElement('div');g.className='dmg';
    g.innerHTML='<svg width="'+W+'" height="50" viewBox="0 0 '+W+' 50">'+h+lights+toys+'</svg>';hd.appendChild(g);
  }
  // decorations on cards and buttons: snow on top, fir sprig, swinging toys, twinkling stars, gifts
  var css2='.dmx{position:absolute;pointer-events:none}.dmsw{animation:dmsw 3s ease-in-out infinite}'+
    '@keyframes dmsw{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}.dmtw{animation:dmtw 2.2s ease-in-out infinite}@keyframes dmtw{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.2;transform:scale(.6)}}'+
    '.tile .pic,.tile b,.tile small{position:relative;z-index:1}.qa4 a,.cd,.bdb,.me,.hero{position:relative;overflow:hidden}.qa4 a>:not(.dmx),.cd>:not(.dmx),.bdb>:not(.dmx),.me>:not(.dmx){position:relative;z-index:1}.bdb{padding-right:70px}';
  var st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2);
  // fir sprig coming in from the top-right corner (0..64 x 0..40)
  function sprig(seed,sc){var p='',q=seed*50,G=['#0f3d1f','#14532d','#166534','#15803d','#22a04b'];
    function br(x0,y0,x1,y1,L0){for(var t=0;t<=1;t+=.03){var X=x0+(x1-x0)*t,Yy=y0+(y1-y0)*t+Math.sin(t*3)*2,L=L0*(.45+.55*Math.sin(Math.PI*Math.min(1,t*1.1+.1))),ang=Math.atan2(y1-y0,x1-x0);
      for(var j=0;j<6;j++){q++;var sd=j%2?1:-1,a=ang+sd*(.55+rnd(q)*.6),l=L*(.7+rnd(q+.4)*.45);
        p+='<line x1="'+X.toFixed(1)+'" y1="'+Yy.toFixed(1)+'" x2="'+(X+Math.cos(a)*l).toFixed(1)+'" y2="'+(Yy+Math.sin(a)*l).toFixed(1)+'" stroke="'+G[Math.floor(rnd(q+.8)*5)]+'" stroke-width="2.2" stroke-linecap="round"/>';}}}
    br(66,-2,14,20,11);br(48,6,36,30,7);
    return '<g transform="scale('+(sc||1)+')">'+p+'</g>'}
  function shine(x,y,r){return '<ellipse cx="'+(x-r*.35)+'" cy="'+(y-r*.35)+'" rx="'+(r*.3)+'" ry="'+(r*.22)+'" fill="#fff" opacity=".75"/>'}
  // hanging toys: ball, bell, candy cane, star, gingerbread-free simple shapes
  function toy(kind,x,y,len,c,dl){var t='<g class="dmsw" style="transform-origin:'+x+'px '+y+'px;animation-delay:'+dl+'s"><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+len)+'" stroke="#b08930" stroke-width="1"/>',b=y+len;
    if(kind=='ball')t+='<rect x="'+(x-3)+'" y="'+b+'" width="6" height="4" rx="1" fill="#facc15"/><circle cx="'+x+'" cy="'+(b+11)+'" r="8" fill="'+c+'"/>'+shine(x,b+11,8)+'<path d="M'+(x-7)+' '+(b+13)+' Q'+x+' '+(b+17)+' '+(x+7)+' '+(b+13)+'" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6"/>';
    else if(kind=='bell')t+='<path d="M'+(x-8)+' '+(b+16)+' Q'+(x-7)+' '+(b+3)+' '+x+' '+(b+2)+' Q'+(x+7)+' '+(b+3)+' '+(x+8)+' '+(b+16)+' Z" fill="#f59e0b" stroke="#b45309" stroke-width="1"/><circle cx="'+x+'" cy="'+(b+17)+'" r="2.4" fill="#b45309"/><path d="M'+(x-5)+' '+(b+2)+' l5 4 5 -4" stroke="#dc2626" stroke-width="2.4" fill="none"/>'+shine(x,b+9,6);
    else if(kind=='cane')t+='<path d="M'+(x+5)+' '+(b+24)+' V'+(b+6)+' Q'+(x+5)+' '+b+' '+x+' '+b+' Q'+(x-5)+' '+b+' '+(x-5)+' '+(b+5)+'" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M'+(x+5)+' '+(b+24)+' V'+(b+6)+' Q'+(x+5)+' '+b+' '+x+' '+b+' Q'+(x-5)+' '+b+' '+(x-5)+' '+(b+5)+'" stroke="#e11d48" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-dasharray="3 3"/>';
    else if(kind=='star'){var p='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?4.5:10;p+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(b+10+Math.sin(a)*rr).toFixed(1)}t+='<path d="'+p+'Z" fill="#facc15" stroke="#ca8a04" stroke-width="1"/>'}
    return t+'</g>'}
  function star5(x,y,r,c,dl){var p='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}return '<path class="dmtw" style="transform-origin:'+x+'px '+y+'px;animation-delay:'+dl+'s" d="'+p+'Z" fill="'+c+'"/>'}
  function snowCap(w,top){var d='M0 0 H'+w+' V4 ';for(var x=w;x>0;x-=22)d+='Q'+(x-11)+' '+(9+(x%3))+' '+(x-22)+' 4 ';
    return '<svg class="dmx" style="left:0;top:'+(top||0)+'px" width="'+w+'" height="16" viewBox="0 0 '+w+' 16">'+'<path d="'+d+'Z" fill="#fff" stroke="#dbe7f5" stroke-width="1"/>'+[.25,.55,.85].map(function(f,k){var x=Math.round(w*f);return '<path d="M'+(x-2)+' 7 L'+x+' '+(13+k%2*2)+' L'+(x+2)+' 7Z" fill="#dbeafe"/>'}).join('')+'</svg>'}
  function gift(x,y,c,r){return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+')"><rect x="-11" y="-8" width="22" height="18" rx="2" fill="'+c+'"/><rect x="-13" y="-12" width="26" height="6" rx="2" fill="'+c+'" stroke="#00000022"/><rect x="-2" y="-12" width="4" height="22" fill="#facc15"/><path d="M0 -12 Q-9 -22 -8 -13 Z M0 -12 Q9 -22 8 -13 Z" fill="#facc15" stroke="#ca8a04" stroke-width=".8"/></g>'}
  var TB=['#e11d48','#2563eb','#f59e0b','#7c3aed','#db2777','#16a34a'],KINDS=['ball','bell','cane','star'];
  function add(el,h){el.insertAdjacentHTML('beforeend',h)}
  function deco(){
    [].forEach.call(document.querySelectorAll('.tile:not(.dmd)'),function(el,i){el.classList.add('dmd');var w=el.clientWidth||170;
      add(el,snowCap(w,4)+'<svg class="dmx" style="right:-2px;top:0" width="70" height="70" viewBox="0 0 70 70">'+sprig(i+1)+toy('ball',36,14,12,TB[i%TB.length],i%3*.7)+'</svg>'+
        '<svg class="dmx" style="left:6px;bottom:6px" width="40" height="30">'+star5(8,20,5,'#facc15',i%3*.5)+star5(24,10,3.5,'#93c5fd',1+i%2*.5)+'</svg>')});
    [].forEach.call(document.querySelectorAll('.qa4 a:not(.dmd)'),function(el,i){el.classList.add('dmd');var w=el.clientWidth||160;
      add(el,snowCap(w,0)+'<svg class="dmx" style="right:4px;top:0" width="40" height="60">'+toy(KINDS[i%4],20,0,8,TB[(i+2)%TB.length],i*.6)+'</svg>'+
        '<svg class="dmx" style="left:6px;bottom:4px" width="30" height="26">'+star5(10,14,5,i%2?'#93c5fd':'#facc15',i*.4)+'</svg>')});
    [].forEach.call(document.querySelectorAll('.cd:not(.dmd)'),function(el){el.classList.add('dmd');var w=el.clientWidth||340;
      add(el,snowCap(w,0)+'<svg class="dmx" style="left:0;top:0" width="'+w+'" height="60">'+toy('ball',18,0,10,'#e11d48',0)+toy('star',w-20,0,6,'',.8)+'</svg>')});
    [].forEach.call(document.querySelectorAll('.bdb:not(.dmd)'),function(el){el.classList.add('dmd');
      add(el,'<svg class="dmx" style="right:30px;bottom:0" width="60" height="44">'+gift(18,30,'#e11d48',-8)+gift(42,32,'#16a34a',6)+'</svg><svg class="dmx" style="left:0;top:0;width:100%;height:100%">'+star5('42%',10,3,'#facc15',0).replace(/transform-origin:[^;]*;/,'')+'</svg>')});
    [].forEach.call(document.querySelectorAll('.me:not(.dmd)'),function(el){el.classList.add('dmd');var w=el.clientWidth||340,h='',q=7,G=['#0f3d1f','#14532d','#166534','#15803d','#22a04b'];
      for(var x=-4;x<w+4;x+=2.4){var y=5+Math.sin(x/w*Math.PI*3)*2;for(var j=0;j<5;j++){q++;var a=(rnd(q)*2-1)*2.7,L=6+rnd(q+.5)*6;
        h+='<line x1="'+x.toFixed(1)+'" y1="'+y.toFixed(1)+'" x2="'+(x+Math.sin(a)*L).toFixed(1)+'" y2="'+(y+Math.cos(a)*L*.7).toFixed(1)+'" stroke="'+G[Math.floor(rnd(q+.3)*5)]+'" stroke-width="2" stroke-linecap="round"/>';}}
      var n=Math.max(4,Math.round(w/70)),LC=['#ff4d4d','#ffd23f','#4ade80','#60a5fa','#f472b6'];
      for(var k=0;k<n;k++){var tx=(k+.5)*w/n;if(k%2)h+='<g class="lt" style="animation-delay:'+(k%3*.6)+'s"><circle cx="'+tx+'" cy="9" r="6" fill="'+LC[k%5]+'" opacity=".35"/><ellipse cx="'+tx+'" cy="9" rx="2.6" ry="3.4" fill="'+LC[k%5]+'"/></g>';
        else h+=toy(k%4==0?'ball':'bell',tx,6,4,TB[k%TB.length],k*.4).replace('r="8"','r="6.5"');}
      el.style.paddingTop='30px';add(el,'<svg class="dmx" style="left:0;top:0" width="'+w+'" height="40">'+h+'</svg>')});
    [].forEach.call(document.querySelectorAll('.hero:not(.dmd)'),function(el){el.classList.add('dmd');var w=el.clientWidth||340;
      add(el,snowCap(w,0)+'<svg class="dmx" style="right:-2px;top:0" width="70" height="70" viewBox="0 0 70 70">'+sprig(9)+toy('bell',36,14,10,'',.3)+'</svg>')});
  }
  deco();var mm=document.getElementById('m');if(mm&&window.MutationObserver)new MutationObserver(function(){deco()}).observe(mm,{childList:true,subtree:true});
  garland();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(garland,200)});
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cv=document.createElement('canvas');cv.id='dmsnow';document.body.appendChild(cv);
  var x=cv.getContext('2d'),W,H,D=Math.min(2,devicePixelRatio||1),F=[];
  function rs(){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0)}rs();addEventListener('resize',rs);
  function flake(f){x.save();x.translate(f.x,f.y);x.rotate(f.a);x.globalAlpha=f.o;x.strokeStyle='#7aa7e6';x.lineWidth=f.r>7?1.6:1.2;x.lineCap='round';x.beginPath();
    for(var i=0;i<6;i++){x.moveTo(0,0);x.lineTo(0,-f.r);x.moveTo(0,-f.r*.55);x.lineTo(-f.r*.28,-f.r*.78);x.moveTo(0,-f.r*.55);x.lineTo(f.r*.28,-f.r*.78);x.rotate(Math.PI/3)}
    x.stroke();x.restore()}
  function nf(top){return{x:Math.random()*W,y:top?-15-Math.random()*40:-Math.random()*H,r:4+Math.random()*6,s:.5+Math.random()*.8,d:Math.random()*6,a:Math.random()*6,v:(Math.random()-.5)*.02,o:.55+Math.random()*.4}}
  var N=Math.min(38,Math.round(innerWidth/12));for(var j=0;j<N;j++)F.push(nf(0));
  function fr(){
    if(!document.hidden){x.clearRect(0,0,W,H);
      F.forEach(function(f,i){f.y+=f.s;f.d+=.012;f.x+=Math.sin(f.d)*.45;f.a+=f.v;if(f.y>H+15)F[i]=nf(1);else flake(f)});}
    requestAnimationFrame(fr);
  }
  fr();
})();
