// DIGIMATH avatars – the course mascot drawn in code (SVG), in different outfits. No text.
(function(){
var NV='#0b1f6b',BL='#1e5bd8',OR='#FF9900';
function head(o){o=o||{};var s='';
  // shoulders / outfit
  s+='<path d="M18 100 Q20 76 50 74 Q80 76 82 100 Z" fill="'+(o.shirt||BL)+'" stroke="'+NV+'" stroke-width="2.2"/>';
  if(o.collar)s+=o.collar;
  // headphones band
  if(!o.noBand)s+='<path d="M22 46 Q22 14 50 14 Q78 14 78 46" fill="none" stroke="'+BL+'" stroke-width="5" stroke-linecap="round"/>';
  // face
  s+='<circle cx="50" cy="47" r="25" fill="#fff" stroke="'+NV+'" stroke-width="2.4"/>';
  // headphones cups
  s+='<ellipse cx="24" cy="49" rx="7.5" ry="11" fill="'+BL+'" stroke="'+NV+'" stroke-width="2"/><ellipse cx="22.5" cy="46" rx="2.5" ry="4" fill="#9cc3ff"/>';
  s+='<ellipse cx="76" cy="49" rx="7.5" ry="11" fill="'+BL+'" stroke="'+NV+'" stroke-width="2"/><ellipse cx="77.5" cy="46" rx="2.5" ry="4" fill="#9cc3ff"/>';
  // eyes
  if(o.eyes)s+=o.eyes;else s+='<ellipse cx="42" cy="46" rx="3.6" ry="5" fill="#111"/><ellipse cx="58" cy="46" rx="3.6" ry="5" fill="#111"/><circle cx="43.2" cy="44" r="1.3" fill="#fff"/><circle cx="59.2" cy="44" r="1.3" fill="#fff"/>';
  // mouth
  s+=o.mouth||'<path d="M42 57 Q50 64 58 57" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>';
  if(o.face)s+=o.face;
  // hat / top
  s+=(o.hat===undefined?cap():o.hat);
  if(o.extra)s+=o.extra;
  return s}
function cap(c,t){c=c||'#1d4fd1';t=t||OR;return '<path d="M30 30 Q50 22 70 30 L70 36 Q50 30 30 36 Z" fill="'+c+'" stroke="'+NV+'" stroke-width="2"/><path d="M50 10 L82 22 L50 34 L18 22 Z" fill="'+c+'" stroke="'+NV+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M50 22 L74 26 L74 36" fill="none" stroke="'+t+'" stroke-width="2.2"/><circle cx="74" cy="38" r="2.6" fill="'+t+'"/>'}
var shades='<path d="M33 42 h13 v6 q-6 4 -13 0 Z M54 42 h13 v6 q-6 4 -13 0 Z" fill="#111"/><path d="M46 44 h8" stroke="#111" stroke-width="2"/>';
var A={
 classic:{bg:['#FF9900','#FFD27A'],d:{}},
 cool:{bg:['#13277A','#3D6FD8'],d:{eyes:shades,mouth:'<path d="M43 58 Q51 62 58 57" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>'}},
 headset:{bg:['#0ea5e9','#7dd3fc'],d:{hat:'',extra:'<path d="M76 58 Q72 70 58 68" fill="none" stroke="'+NV+'" stroke-width="2.2"/><rect x="53" y="65" width="7" height="5" rx="2" fill="#222"/>'}},
 winter:{bg:['#38bdf8','#e0f2fe'],d:{noBand:1,shirt:'#ef4444',hat:'<path d="M27 38 Q28 12 50 12 Q72 12 73 38 Z" fill="'+OR+'" stroke="'+NV+'" stroke-width="2.2"/><rect x="25" y="33" width="50" height="8" rx="4" fill="#fff" stroke="'+NV+'" stroke-width="2"/><circle cx="50" cy="10" r="5" fill="#fff" stroke="'+NV+'" stroke-width="2"/>',collar:'<path d="M30 76 Q50 86 70 76 L70 82 Q50 92 30 82 Z" fill="#fde047" stroke="'+NV+'" stroke-width="2"/>'}},
 sport:{bg:['#16a34a','#86efac'],d:{shirt:'#16a34a',hat:'<path d="M27 32 Q50 14 73 32 L73 34 Q50 28 27 34 Z" fill="#fff" stroke="'+NV+'" stroke-width="2"/><rect x="26" y="30" width="48" height="6" rx="3" fill="#ef4444" stroke="'+NV+'" stroke-width="1.8"/>',collar:'<path d="M24 88 H76" stroke="#fff" stroke-width="4"/><path d="M22 94 H78" stroke="#fde047" stroke-width="3"/>'}},
 artist:{bg:['#db2777','#f9a8d4'],d:{shirt:'#fff',hat:'<ellipse cx="46" cy="25" rx="24" ry="9" fill="#be123c" stroke="'+NV+'" stroke-width="2.2"/><circle cx="46" cy="16" r="2.5" fill="#be123c" stroke="'+NV+'" stroke-width="1.5"/>',collar:'<path d="M40 76 L50 86 L60 76" fill="#ef4444" stroke="'+NV+'" stroke-width="2"/>'}},
 astro:{bg:['#0f172a','#475569'],d:{shirt:'#e5e7eb',hat:'',extra:'<circle cx="50" cy="47" r="33" fill="rgba(186,230,253,.28)" stroke="#cbd5e1" stroke-width="4"/><path d="M30 30 Q40 20 52 20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><circle cx="20" cy="18" r="1.6" fill="#fff"/><circle cx="84" cy="26" r="1.2" fill="#fff"/><circle cx="80" cy="86" r="1.4" fill="#fde047"/>',collar:'<rect x="42" y="80" width="16" height="9" rx="2" fill="'+OR+'" stroke="'+NV+'" stroke-width="1.5"/>'}},
 wizard:{bg:['#4c1d95','#8b5cf6'],d:{shirt:'#6d28d9',hat:'<path d="M26 32 Q50 26 74 32 L52 -2 Z" fill="#5b21b6" stroke="'+NV+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 32 Q50 24 76 32 Q50 40 24 32 Z" fill="#7c3aed" stroke="'+NV+'" stroke-width="2"/><path d="M50 12 l1.8 4 4 .5 -3 2.8 .8 4 -3.6 -2 -3.6 2 .8 -4 -3 -2.8 4 -.5 Z" fill="#fde047"/>',extra:'<path d="M82 60 l2 -14" stroke="#92400e" stroke-width="3"/><circle cx="84" cy="44" r="3.5" fill="#fde047"/>'}},
 detective:{bg:['#78350f','#d6a26b'],d:{shirt:'#a16207',hat:'<path d="M26 34 Q50 4 74 34 Z" fill="#92400e" stroke="'+NV+'" stroke-width="2.2"/><path d="M22 34 Q50 28 78 34 Q50 40 22 34 Z" fill="#78350f" stroke="'+NV+'" stroke-width="2"/>',extra:'<circle cx="74" cy="64" r="8" fill="rgba(186,230,253,.5)" stroke="'+NV+'" stroke-width="3"/><path d="M80 70 L88 80" stroke="'+NV+'" stroke-width="4" stroke-linecap="round"/>'}},
 hero:{bg:['#dc2626','#fca5a5'],d:{shirt:'#dc2626',hat:'',face:'<path d="M32 41 Q50 34 68 41 L68 49 Q58 52 50 47 Q42 52 32 49 Z" fill="#1d4ed8" stroke="'+NV+'" stroke-width="1.8"/><ellipse cx="42" cy="45" rx="3" ry="3.6" fill="#fff"/><ellipse cx="58" cy="45" rx="3" ry="3.6" fill="#fff"/><circle cx="42" cy="45" r="1.8" fill="#111"/><circle cx="58" cy="45" r="1.8" fill="#111"/>',eyes:'',collar:'<path d="M18 100 Q12 80 30 76 L22 100 Z M82 100 Q88 80 70 76 L78 100 Z" fill="#fde047" stroke="'+NV+'" stroke-width="1.5"/><path d="M44 84 L50 78 L56 84 L50 92 Z" fill="#fde047" stroke="'+NV+'" stroke-width="1.5"/>'}},
 scientist:{bg:['#0d9488','#99f6e4'],d:{shirt:'#fff',hat:'',eyes:'<circle cx="41" cy="46" r="7" fill="#e0f2fe" stroke="'+NV+'" stroke-width="2.4"/><circle cx="59" cy="46" r="7" fill="#e0f2fe" stroke="'+NV+'" stroke-width="2.4"/><path d="M48 46 h4" stroke="'+NV+'" stroke-width="2.4"/><circle cx="41" cy="47" r="2.8" fill="#111"/><circle cx="59" cy="47" r="2.8" fill="#111"/>',collar:'<path d="M40 76 L50 92 L60 76" fill="none" stroke="#94a3b8" stroke-width="2"/><rect x="60" y="84" width="8" height="10" fill="#22c55e" stroke="'+NV+'" stroke-width="1.5"/>',extra:'<path d="M34 25 Q38 18 44 22 Q48 14 54 21 Q60 15 66 24" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>'}},
 pirate:{bg:['#1e293b','#64748b'],d:{shirt:'#fff',hat:'<path d="M26 34 Q30 16 50 16 Q70 16 74 34 Z" fill="#dc2626" stroke="'+NV+'" stroke-width="2.2"/><circle cx="40" cy="25" r="2" fill="#fff"/><circle cx="56" cy="22" r="2" fill="#fff"/><path d="M74 30 l10 6 -8 4 Z" fill="#dc2626" stroke="'+NV+'" stroke-width="1.8"/>',eyes:'<ellipse cx="42" cy="46" rx="3.6" ry="5" fill="#111"/><circle cx="43.2" cy="44" r="1.3" fill="#fff"/><path d="M53 41 h12 v9 q-6 4 -12 0 Z" fill="#111"/><path d="M30 38 L70 46" stroke="#111" stroke-width="1.5"/>',collar:'<path d="M26 82 Q50 92 74 82" stroke="#dc2626" stroke-width="5" fill="none"/>'}},
 ninja:{bg:['#111827','#4b5563'],d:{shirt:'#111827',hat:'',face:'<path d="M25 52 Q50 46 75 52 L72 66 Q50 76 28 66 Z" fill="#111827"/>',mouth:'',extra:'<rect x="24" y="30" width="52" height="8" rx="4" fill="#dc2626" stroke="'+NV+'" stroke-width="1.5"/><path d="M76 34 l12 -4 -4 8 Z" fill="#dc2626"/>'}},
 viking:{bg:['#0369a1','#7dd3fc'],d:{shirt:'#92400e',hat:'<path d="M26 34 Q28 14 50 14 Q72 14 74 34 Z" fill="#9ca3af" stroke="'+NV+'" stroke-width="2.2"/><rect x="24" y="30" width="52" height="6" rx="3" fill="#a16207" stroke="'+NV+'" stroke-width="1.8"/><path d="M27 26 Q14 22 14 6 Q22 16 30 18 Z M73 26 Q86 22 86 6 Q78 16 70 18 Z" fill="#fef3c7" stroke="'+NV+'" stroke-width="2"/>',extra:'<path d="M36 64 Q50 84 64 64 Q58 72 50 72 Q42 72 36 64 Z" fill="'+OR+'" stroke="'+NV+'" stroke-width="1.5"/>'}},
 gold:{bg:['#a16207','#fde047'],d:{shirt:'#1e293b',hat:cap('#eab308','#1d4ed8'),collar:'<path d="M40 76 L50 88 L60 76" fill="#eab308" stroke="'+NV+'" stroke-width="2"/><circle cx="50" cy="92" r="4" fill="#eab308" stroke="'+NV+'" stroke-width="1.5"/>'}},
 king:{bg:['#7f1d1d','#f87171'],d:{shirt:'#b91c1c',hat:'<path d="M28 34 L30 12 L40 24 L50 8 L60 24 L70 12 L72 34 Z" fill="#facc15" stroke="'+NV+'" stroke-width="2.2" stroke-linejoin="round"/><circle cx="50" cy="26" r="3" fill="#dc2626"/><circle cx="38" cy="29" r="2" fill="#2563eb"/><circle cx="62" cy="29" r="2" fill="#2563eb"/>',collar:'<path d="M20 96 Q22 78 34 76 Q50 84 66 76 Q78 78 80 96" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 3"/>'}}
};
window.DM_AV=[
 ['classic',0],['cool',0],['headset',0],['winter',0],['sport',0],['artist',0],
 ['astro','s3'],['wizard','m1'],['detective','t10'],['hero','p1'],['scientist','f10'],['pirate','s7'],['ninja','m10'],['viking','p5'],['gold','t50'],['king','t100']];
window.dmAv=function(k,size){var a=A[k]||A.classic,id='g'+k+Math.random().toString(36).slice(2,6);size=size||64;
  return '<svg viewBox="0 0 100 100" width="'+size+'" height="'+size+'" style="border-radius:50%;display:block"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a.bg[0]+'"/><stop offset="1" stop-color="'+a.bg[1]+'"/></linearGradient><clipPath id="c'+id+'"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#c'+id+')"><rect width="100" height="100" fill="url(#'+id+')"/>'+head(a.d)+'</g></svg>'};
// ---------- menu icons: the mascot with a prop that matches the menu item ----------
var HAND=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="#fff" stroke="'+NV+'" stroke-width="2"/>'};
function sign(bg,big,small,fs){return '<g transform="rotate(-6 92 60)"><rect x="66" y="34" width="50" height="46" rx="8" fill="'+bg+'" stroke="'+NV+'" stroke-width="2.4"/>'+
  (small?'<text x="91" y="50" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#fff">'+small+'</text>':'')+
  '<text x="91" y="'+(small?74:68)+'" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="'+(fs||28)+'" fill="#fff">'+big+'</text></g>'+HAND(70,74)+HAND(112,70)}
var PROP={
 dim9:sign(OR,'9','DİM',30),
 dim11:sign('#13277A','11','DİM',26),
 alg:sign('#13277A','x²','',24),
 geo:'<g transform="rotate(-8 92 62)"><path d="M70 82 L112 82 L70 36 Z" fill="#fde047" stroke="'+NV+'" stroke-width="2.4" stroke-linejoin="round"/><path d="M78 74 L94 74 L78 57 Z" fill="#fff" stroke="'+NV+'" stroke-width="1.6"/><path d="M73 78 h3 M73 70 h3 M73 62 h3 M73 54 h3 M73 46 h3" stroke="'+NV+'" stroke-width="1.4"/></g>'+HAND(72,80)+HAND(104,78),
 sat:'<rect x="60" y="50" width="56" height="34" rx="4" fill="#1f2937" stroke="'+NV+'" stroke-width="2.4"/><rect x="64" y="54" width="48" height="26" rx="2" fill="#e0f2fe"/>'+
   '<text x="88" y="66" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="11" fill="#13277A">SAT</text><text x="88" y="77" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="'+OR+'">x² + 2x = 8</text>'+
   '<path d="M54 84 L122 84 L116 92 L60 92 Z" fill="#9ca3af" stroke="'+NV+'" stroke-width="2"/>'+HAND(66,90)+HAND(108,90),
 books:'<g transform="rotate(-8 90 62)"><rect x="66" y="36" width="44" height="54" rx="4" fill="#13277A" stroke="'+NV+'" stroke-width="2.4"/><rect x="66" y="36" width="7" height="54" fill="'+OR+'"/>'+
   '<text x="91" y="58" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="7.5" fill="#fff">DIGI</text><text x="91" y="67" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="7.5" fill="'+OR+'">MATH</text>'+
   '<path d="M80 76 h22" stroke="#fff" stroke-width="2"/></g>'+HAND(70,82)+HAND(108,74),
 calc:'<rect x="70" y="40" width="38" height="50" rx="6" fill="#1e3a8a" stroke="'+NV+'" stroke-width="2.4"/><rect x="75" y="45" width="28" height="11" rx="2" fill="#bbf7d0"/><text x="101" y="54" text-anchor="end" font-family="Arial" font-weight="bold" font-size="8" fill="#14532d">100</text>'+
   [0,1,2].map(function(r){return [0,1,2].map(function(c){return '<rect x="'+(76+c*9)+'" y="'+(60+r*9)+'" width="7" height="7" rx="1.5" fill="'+(c==2?OR:'#fff')+'"/>'}).join('')}).join('')+HAND(72,86)+HAND(106,84),
 contact:'<rect x="74" y="26" width="20" height="36" rx="4" fill="#111827" stroke="'+NV+'" stroke-width="2" transform="rotate(14 84 44)"/><rect x="77" y="31" width="14" height="24" rx="2" fill="#38bdf8" transform="rotate(14 84 44)"/>'+
   '<path d="M100 22 q8 8 0 16 M106 16 q14 14 0 28" fill="none" stroke="'+OR+'" stroke-width="3" stroke-linecap="round"/>'+HAND(80,60)+
   '<g transform="translate(96,62)"><rect width="24" height="18" rx="6" fill="#25D366"/><path d="M6 18 l-2 6 7 -6" fill="#25D366"/><text x="12" y="13" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">Hi!</text></g>',
 byt:'<rect x="66" y="66" width="48" height="10" rx="2" fill="#16a34a" stroke="'+NV+'" stroke-width="2"/><rect x="69" y="56" width="44" height="10" rx="2" fill="'+OR+'" stroke="'+NV+'" stroke-width="2"/><rect x="64" y="46" width="46" height="10" rx="2" fill="#1d4ed8" stroke="'+NV+'" stroke-width="2"/>'+
   '<text x="96" y="40" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="11" fill="#13277A">x² △ π</text><rect x="62" y="76" width="54" height="10" rx="2" fill="#dc2626" stroke="'+NV+'" stroke-width="2"/>'+HAND(64,84)+HAND(114,82),
 pp:'<g transform="rotate(6 90 60)"><rect x="66" y="30" width="44" height="58" rx="3" fill="#fff" stroke="'+NV+'" stroke-width="2.4"/><path d="M72 44 h30 M72 52 h26 M72 60 h30 M72 68 h20" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>'+
   '<circle cx="98" cy="76" r="10" fill="#dc2626"/><text x="98" y="80" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="10" fill="#fff">A+</text></g>'+HAND(70,84),
 ppt:'<rect x="74" y="28" width="40" height="52" rx="3" fill="#e0e7ff" stroke="'+NV+'" stroke-width="2" transform="rotate(10 94 54)"/><rect x="66" y="32" width="40" height="52" rx="3" fill="#fff" stroke="'+NV+'" stroke-width="2.4"/>'+
   '<path d="M72 44 h4 M80 44 h20 M72 54 h4 M80 54 h20 M72 64 h4 M80 64 h20" stroke="'+NV+'" stroke-width="2.2" stroke-linecap="round"/><path d="M71 44 l2 2 4 -4 M71 54 l2 2 4 -4" stroke="#16a34a" stroke-width="2" fill="none"/>'+
   '<circle cx="100" cy="78" r="9" fill="rgba(186,230,253,.6)" stroke="'+NV+'" stroke-width="2.6"/><path d="M106 84 l8 8" stroke="'+NV+'" stroke-width="3.5" stroke-linecap="round"/>'+HAND(68,82),
 otk:'<circle cx="92" cy="62" r="22" fill="#fff" stroke="'+NV+'" stroke-width="2.6"/><circle cx="92" cy="62" r="17" fill="none" stroke="'+OR+'" stroke-width="2"/><rect x="88" y="34" width="8" height="6" rx="1" fill="'+NV+'"/><path d="M92 62 V50 M92 62 L101 66" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>'+HAND(72,76)+HAND(112,72),
 otkt:'<path d="M64 46 h18 l4 5 h26 v32 h-48 Z" fill="'+OR+'" stroke="'+NV+'" stroke-width="2.4" stroke-linejoin="round"/><path d="M68 56 h44 v27 h-44 Z" fill="#fcd34d" stroke="'+NV+'" stroke-width="2"/>'+
   '<path d="M76 64 h28 M76 71 h20" stroke="'+NV+'" stroke-width="2" stroke-linecap="round"/>'+HAND(66,82)+HAND(112,80)
};
var IBG={dim9:['#FF9900','#FFD27A'],dim11:['#13277A','#3D6FD8'],sat:['#0ea5e9','#7dd3fc'],books:['#16a34a','#86efac'],calc:['#6d28d9','#c4b5fd'],contact:['#25D366','#bbf7d0'],
 byt:['#FF9900','#FFD27A'],pp:['#13277A','#3D6FD8'],ppt:['#0d9488','#99f6e4'],otk:['#dc2626','#fca5a5'],otkt:['#FF9900','#fde68a'],alg:['#1d4ed8','#93c5fd'],geo:['#eab308','#fef08a']};
window.dmIcon=function(k,size){var bg=IBG[k]||IBG.dim9,id='i'+k+Math.random().toString(36).slice(2,6);size=size||72;
  return '<svg viewBox="0 0 124 100" width="'+Math.round(size*1.24)+'" height="'+size+'" style="display:block"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+bg[0]+'"/><stop offset="1" stop-color="'+bg[1]+'"/></linearGradient></defs>'+
    '<circle cx="50" cy="52" r="46" fill="url(#'+id+')"/><g transform="translate(2,2) scale(.96)">'+head(k=='sat'?A.headset.d:{})+'</g>'+(PROP[k]||'')+'</svg>'};

})();
