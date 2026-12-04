// DIGIMATH sounds + confetti – made in code (no sound files).
(function(){
  var AC=null,unlocked=false,pending=[];
  function ctx(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state=='suspended')AC.resume();return AC}
  function tone(c,f,t0,d,type,vol){var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type||'triangle';o.frequency.value=f;
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.25,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+0.05)}
  var S={
    ok:    [[880,0,.12],[1320,.1,.22]],
    no:    [[311,0,.14,'sine',.18],[233,.12,.22,'sine',.15]],
    tada:  [[523,0,.12],[659,.1,.12],[784,.2,.12],[1047,.3,.35]],
    win:   [[523,0,.1],[659,.09,.1],[784,.18,.1],[1047,.27,.18],[784,.47,.1],[1047,.57,.5],[1319,.57,.5,'triangle',.15]],
    done:  [[659,0,.12],[784,.12,.12],[988,.24,.12],[1319,.36,.15],[1047,.55,.12],[1319,.67,.45]],
    hello: [[659,0,.12],[988,.11,.25]],
    warn:  [[880,0,.15,'sine',.2],[880,.25,.15,'sine',.2],[660,.5,.3,'sine',.2]],
    up:    [[523,0,.1],[784,.1,.1],[1047,.2,.3]],
    combo: [[988,0,.08],[1319,.08,.08],[1568,.16,.25]],
    streak:[[392,0,.1],[523,.1,.1],[659,.2,.1],[784,.3,.1],[1047,.4,.35]]
  };
  function play(k){var c=ctx();if(!c||!S[k])return;S[k].forEach(function(n){tone(c,n[0],n[1],n[2],n[3],n[4])})}
  // phones allow sound only after the first tap: sounds asked for before that are played on the first tap
  var un=function(){unlocked=true;ctx();var p=pending;pending=[];p.forEach(function(k,i){setTimeout(function(){play(k)},i*700)});
    document.removeEventListener('touchend',un,true);document.removeEventListener('click',un,true)};
  document.addEventListener('touchend',un,true);document.addEventListener('click',un,true);
  window.dmSnd=function(k){if(!unlocked&&(!AC||AC.state!='running')){if(pending.indexOf(k)<0)pending.push(k);return}play(k)};
  // confetti for 100%
  window.dmConfetti=function(){
    var cv=document.createElement('canvas'),W=cv.width=innerWidth,H=cv.height=innerHeight,x=cv.getContext('2d'),P=[],C=['#FF9900','#13277A','#1C4587','#2e7d32','#e8456b','#ffd24d'];
    cv.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:9999';document.body.appendChild(cv);
    for(var i=0;i<140;i++)P.push({x:Math.random()*W,y:-20-Math.random()*H*.5,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,s:5+Math.random()*6,c:C[i%C.length]});
    var t0=Date.now();(function f(){var dt=Date.now()-t0;x.clearRect(0,0,W,H);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-dt/3200);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
      if(dt<3200)requestAnimationFrame(f);else cv.remove()})()};
})();
