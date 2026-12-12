/* 화면 맞춤: el이 (w,h) 안에 다 들어가는 가장 큰 배율을 찾는다 → 어떤 기기에서도 위아래 스크롤 없음 */
function fitZoom(el,h,w,maxZ,minZ){ if(!el) return 1; maxZ=maxZ||1; minZ=minZ||.3;
  function ok(z){ el.style.zoom=z; var r=el.getBoundingClientRect(); return r.height<=h+.5 && (!w||r.width<=w+.5); }
  if(ok(maxZ)) return maxZ; var lo=minZ, hi=maxZ; for(var i=0;i<9;i++){ var m=(lo+hi)/2; if(ok(m)) lo=m; else hi=m; } el.style.zoom=lo; return lo; }
window.fitZoom=fitZoom;
function fitDossier(){ var d=$('dossier'), z=$('dz'); if(!d||!z) return;
  var H=d.clientHeight-28; if(H<80) return; fitZoom(z,H,0,1.45,.45); }
window.addEventListener('resize',function(){ fitDossier(); });
function showHints(){ var hs=HINTS[st.step]||[], n=((st.hint||[])[st.step])||0, b=$('hintBtn'), box=$('hintBox'); if(!b||!box) return;
  box.innerHTML=hs.slice(0,n).map(function(t,i){ return '<div class="hintc"><span>HINT '+(i+1)+(hs.length>1?' / '+hs.length:'')+'</span>'+t+'</div>'; }).join('');
  if(n>=hs.length){ b.disabled=true; b.textContent='💡 힌트를 모두 열었어요'; } else b.textContent=n?'💡 다음 힌트 ('+(n+1)+'/'+hs.length+')':'💡 힌트 요청'+(hs.length>1?' (1/'+hs.length+')':''); }
function render(){
  renderSide();
  if(st.step>=MISSIONS.length){ return finale(); }
  var m=MISSIONS[st.step];
  $('mtag').textContent=m.tag; $('mtitle').textContent=m.title; $('act').innerHTML='';
  log('mission '+m.code+' dispatched');
  say(m.title+'. '+m.lines.map(strip).join(' '));
  var h='';
  if(m.uv) h+='<button class="btn uv" id="openUV">◉ UV 스캐너 가동</button><div style="height:0"></div>';
  if(m.plan) h+='<button class="btn uv" id="openPlan">◉ 주거 체험실 평면도 열기</button><div style="height:0"></div>';
  if(m.lock) h+='<div class="lockc"><div class="li">🔒</div><div><div class="lt">이 단계는 <b>두 곳</b>에서 풀어야 해요!</div><div class="ls"><i>1</i>책상 위 <b>증거 보존함 자물쇠</b>를 직접 연다 <span class="dim">→</span> <i>2</i>연 번호 3자리를 <b>아래 단말기</b>에도 입력</div></div></div>';
  if(m.answer) h+=keypadHTML(m.answer.length,m.letters);
  if(m.final) h+=COMMON_CALL+'<div style="margin-top:12px"><button class="btn" id="fin">확인했어요 · 공통 앱으로 이동 ▶</button></div>';
  if(!m.final) h+='<div class="hintw"><button class="hintb" id="hintBtn">💡 힌트 요청</button><div id="hintBox"></div></div>';
  typeHTML($('msg'),m.lines,function(){
    $('act').innerHTML=h; showHints(); fitDossier();
    if($('hintBtn')) $('hintBtn').onclick=function(){ var hs=HINTS[st.step]||[], n=(st.hint=st.hint||[])[st.step]||0; if(n>=hs.length) return;
      var lv=n+1, cf=$('hconf'); $('hcT').textContent=lv+'단계 힌트를 열까요?'; $('hcP').innerHTML='힌트를 연 횟수는 감식 결과에 기록돼요. 한 번 연 힌트는 다시 봐도 횟수가 늘지 않아요.'; cf.classList.add('show');
      $('hcN').onclick=function(){ cf.classList.remove('show'); };
      $('hcY').onclick=function(){ cf.classList.remove('show'); var n2=(st.hint=st.hint||[])[st.step]||0; if(n2>=hs.length) return; st.hint[st.step]=n2+1; saveS(); emit('hint',n2+1); log('hint '+m.code+' #'+(n+1)+' requested','w'); showHints(); fitDossier(); var hb=$('hintBox'); if(hb&&hb.lastChild) hb.lastChild.scrollIntoView({behavior:'smooth',block:'nearest'}); }; };
    if(m.uv) $('openUV').onclick=openUV;
    if(m.plan) $('openPlan').onclick=openPlan;
    if(m.answer) bindKeypad(m);
    if(m.final) $('fin').onclick=function(){ st.step=3; st.end=Date.now(); saveS(); log('final directive acknowledged','ok'); render(); if(EMBED) setTimeout(function(){ try{ window.parent.postMessage({ug:'close'},'*'); }catch(e){} },1500); };
  },h);
}
function keypadHTML(n,letters){
  var s=''; for(var i=0;i<n;i++) s+='<div class="slot" id="sl'+i+'"></div>';
  var k='';
  if(letters){ [['A','개인 생활'],['B','공동 생활'],['C','가사 작업'],['D','생리 위생']].forEach(function(d){ k+='<button class="key lk" data-k="'+d[0]+'"><b>'+d[0]+'</b><small>'+d[1]+'</small></button>'; });
    k+='<button class="key del" data-k="del">DEL</button><button class="key ent" data-k="ent">ENTER</button>'; }
  else { [1,2,3,4,5,6,7,8,9].forEach(function(d){ k+='<button class="key" data-k="'+d+'">'+d+'</button>'; });
    k+='<button class="key del" data-k="del">DEL</button><button class="key" data-k="0">0</button><button class="key ent" data-k="ent">ENTER</button>'; }
  return '<div class="kp"><div><div class="mono dim" style="font-size:11px;letter-spacing:.2em;margin-bottom:6px">'+(letters?'SPACE CODE':'ACCESS CODE')+'</div><div class="slots" id="slots">'+s+'</div><div class="fb" id="fb"></div></div><div class="keys'+(letters?' lt':'')+'">'+k+'</div></div>';
}
var entry='';
function bindKeypad(m){
  entry=''; draw();
  Array.prototype.forEach.call(document.querySelectorAll('.key'),function(b){ b.onclick=function(){ var k=b.dataset.k; ac();
    if(k==='del'){ entry=entry.slice(0,-1); } else if(k==='ent'){ return submit(m); } else if(entry.length<m.answer.length){ entry+=k; }
    sfx('key'); draw(); }; });
  function draw(){ for(var i=0;i<m.answer.length;i++){ var s=$('sl'+i); s.textContent=entry[i]||''; s.className='slot'+(entry[i]?' f':''); } }
}
function submit(m){
  if(entry.length<m.answer.length){ $('fb').className='fb bad'; $('fb').textContent='INCOMPLETE CODE'; sfx('bad'); return; }
  if(entry===m.answer){
    sfx('ok'); $('fb').className='fb ok'; $('fb').textContent='CODE VERIFIED';
    Array.prototype.forEach.call(document.querySelectorAll('.key'),function(b){ b.disabled=true; b.onclick=null; });
    log(m.code+' cleared · code accepted','ok'); st.done[st.step]=Date.now(); emit('clear',entry);
    st.step++; saveS();
    clearInterval(typing);
    $('xfT').textContent=m.code+' CLEAR'; $('xfC').textContent='CODE '+entry+' VERIFIED'; $('xfM').textContent=m.ok;
    var x=$('xfer'); x.classList.remove('show'); void x.offsetWidth; x.classList.add('show');
    setTimeout(function(){ x.classList.remove('show'); render(); },3000);
  } else {
    sfx('bad'); verdict(false); st.wrong[st.step]++; saveS(); emit('wrong',entry);
    log(m.code+' rejected · input '+entry,'bad'); $('slots').classList.remove('shake'); void $('slots').offsetWidth; $('slots').classList.add('shake');
    $('fb').className='fb bad'; $('fb').textContent='ACCESS DENIED · 감식 결과와 불일치'; say('일치하지 않는다. 증거를 다시 확인하라.');
    entry=''; setTimeout(function(){ for(var i=0;i<m.answer.length;i++){ $('sl'+i).textContent=''; $('sl'+i).className='slot'; } },500);
    renderSide();
  }
}
function verdict(ok){ var v=$('verdict'); v.className=ok?'ok':'bad'; $('vtext').textContent=ok?'VERIFIED':'ACCESS DENIED'; $('vtext').classList.remove('glitch'); void v.offsetWidth; $('vtext').classList.add('glitch'); setTimeout(function(){ v.className=''; },1100); }
function finale(){
  var s=Math.floor(((st.end||Date.now())-st.start)/1000), w=st.wrong.reduce(function(a,b){return a+b},0), hn=(st.hint||[]).reduce(function(a,b){return a+(b||0)},0);
  if(!st.end){ st.end=Date.now(); saveS(); }
  $('mtag').textContent='CASE FILE UPLOADED'; $('mtitle').textContent='가정실 감식 완료';
  $('msg').innerHTML='<p>모든 지시를 수행했다. 얼룩, 세탁 라벨, 음료, 발자국까지 침입자가 남긴 흔적을 모두 읽어 내고, 증거를 겹쳐 범인을 가려냈다.</p><p>감식 시간 <span class="hl">'+Math.floor(s/60)+'분 '+(s%60)+'초</span> · 오답 <span class="hl">'+w+'회</span> · 힌트 <span class="hl">'+hn+'회</span></p><p>감식관의 메모: “옷과 음식에 남은 흔적은 거짓말을 하지 않는다.”</p>';
  $('act').innerHTML='<div class="cbox"><div class="ch">▶ 수사 완료</div><div class="cb">선생님께 이 화면을 보여 주세요.</div></div>'; renderSide(); fitDossier(); say('가정실 감식 완료. 수고했다, 감식관.');
}
/* 기록 연동(선택): Firestore 등을 붙이려면 window.csiEmit 함수를 정의하세요 */
function emit(type,val){ emitUG(type,val); if(window.csiEmit) try{ window.csiEmit({cls:st.cls,grp:st.grp,step:st.step,type:type,val:val,ts:Date.now()}); }catch(e){} }
function emitUG(type,val){ if(!EMBED) return; try{ if(type==='hint') window.parent.postMessage({ug:'hint',step:st.step,level:val},'*'); else if(type==='wrong') window.parent.postMessage({ug:'wrong',step:st.step},'*'); }catch(e){} }   // 공통 앱에 힌트·오답 알림 → 점수·교사 대시보드 반영

/* ---------- CH.4 주거 체험실 평면도 (방 이름 없이 가구·문·창문 기호만) ---------- */
function planSVG(){
  var s='', W='#1c2733', w=8, F='Noto Sans KR,sans-serif', G='#4a5563';
  function wall(x1,y1,x2,y2){ s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+W+'" stroke-width="'+w+'" stroke-linecap="square"/>'; }
  function door(hx,hy,len,ang,sw){ // 여닫이문: 경첩(hx,hy)에서 문짝 + 열리는 호
    var a=ang*Math.PI/180, b=(ang+sw)*Math.PI/180, x1=hx+len*Math.cos(a), y1=hy+len*Math.sin(a), x2=hx+len*Math.cos(b), y2=hy+len*Math.sin(b);
    s+='<line x1="'+hx+'" y1="'+hy+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="#1c2733" stroke-width="3.5"/>'+
       '<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+' A'+len+' '+len+' 0 0 '+(sw>0?1:0)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'" fill="none" stroke="#1c2733" stroke-width="1.6" stroke-dasharray="5 4"/>'; }
  function gapH(x1,x2,y){ s+='<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="#f6f1e4" stroke-width="'+(w+2)+'"/>'; }
  function gapV(x,y1,y2){ s+='<line x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+y2+'" stroke="#f6f1e4" stroke-width="'+(w+2)+'"/>'; }
  function winH(x1,x2,y){ gapH(x1,x2,y); [-4,0,4].forEach(function(d){ s+='<line x1="'+x1+'" y1="'+(y+d)+'" x2="'+x2+'" y2="'+(y+d)+'" stroke="#1c2733" stroke-width="1.4"/>'; }); }
  function winV(x,y1,y2){ gapV(x,y1,y2); [-4,0,4].forEach(function(d){ s+='<line x1="'+(x+d)+'" y1="'+y1+'" x2="'+(x+d)+'" y2="'+y2+'" stroke="#1c2733" stroke-width="1.4"/>'; }); }
  function rc(x,y,ww,hh,r,fill){ s+='<rect x="'+x+'" y="'+y+'" width="'+ww+'" height="'+hh+'" rx="'+(r||2)+'" fill="'+(fill||'#fff')+'" stroke="'+G+'" stroke-width="2"/>'; }
  function ln(x1,y1,x2,y2,sw){ s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+G+'" stroke-width="'+(sw||1.6)+'"/>'; }
  function ci(x,y,r,sw,fill){ s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(fill||'none')+'" stroke="'+G+'" stroke-width="'+(sw||1.8)+'"/>'; }
  s+='<rect width="1000" height="640" fill="#f6f1e4"/>';
  for(var gx=0;gx<1000;gx+=40) s+='<line x1="'+gx+'" y1="0" x2="'+gx+'" y2="640" stroke="#e8e1cf" stroke-width="1"/>';
  for(var gy=0;gy<640;gy+=40) s+='<line x1="0" y1="'+gy+'" x2="1000" y2="'+gy+'" stroke="#e8e1cf" stroke-width="1"/>';
  s+='<rect x="904" y="44" width="62" height="292" fill="#ece6d6"/>';   // 발코니 바닥
  for(var by=60;by<336;by+=24) s+='<line x1="904" y1="'+by+'" x2="966" y2="'+by+'" stroke="#d6cfbd" stroke-width="1"/>';
  // ── 벽 ──
  wall(120,40,970,40); wall(120,40,120,260); wall(120,260,300,260); wall(300,260,300,600); wall(300,600,900,600); wall(900,600,900,340); wall(900,340,970,340); wall(970,40,970,340);
  wall(300,40,300,260); wall(560,40,560,260); wall(700,40,700,600); wall(900,40,900,340); wall(300,260,700,260); wall(700,340,900,340);
  wall(440,470,440,600); wall(300,470,440,470);
  // ── 문 ──
  gapV(120,120,180); door(120,120,60,90,-90);            // 가정실 뒷문 → 다용도실
  gapV(300,150,210); door(300,150,60,90,-90);            // 다용도실 → 주방
  gapH(390,460,260); door(390,260,70,0,90);              // 주방 → 거실
  gapH(600,660,260); door(660,260,60,180,90);            // 거실 ↔ 화장실
  gapV(700,272,332); door(700,272,60,90,-90);            // 거실 → 침실
  gapV(700,440,500); door(700,500,60,-90,90);            // 거실 ↔ 공부방
  gapH(350,410,470); door(350,470,60,0,90);              // 거실 ↔ 현관
  gapH(330,410,600); s+='<line x1="330" y1="600" x2="410" y2="600" stroke="#b5463d" stroke-width="7"/>';   // 현관문(잠김)
  gapV(900,110,210); s+='<line x1="896" y1="110" x2="896" y2="168" stroke="#1c2733" stroke-width="3.5"/><line x1="904" y1="152" x2="904" y2="210" stroke="#1c2733" stroke-width="3.5"/>';   // 침실 → 발코니 미닫이문
  gapV(970,240,300);   // 발코니 → 비상계단
  // ── 창문 ──
  winH(160,260,40); winH(380,480,40); winH(600,660,40); winH(740,860,40); winV(900,420,540); winH(500,640,600);
  // ── 가구 기호 ──
  // 다용도실: 세탁기 · 선반
  rc(180,52,96,96); ci(228,100,32,2); ci(228,100,20,1.4); rc(250,58,18,10,2);
  rc(140,200,140,30); ln(140,215,280,215,1.2);
  // 주방: 싱크대(개수대 2칸 + 수도꼭지) · 가스레인지 · 냉장고 · 조리대
  rc(312,48,236,62,2,'#fbfaf6');
  rc(322,58,48,40,8); rc(376,58,48,40,8); ci(373,54,3,1.4,'#fff');
  rc(448,56,90,46,3); ci(472,70,10); ci(514,70,10); ci(472,90,7); ci(514,90,7);
  rc(486,150,64,96,3); ln(486,182,550,182); ln(540,160,540,174,2.4); ln(540,192,540,212,2.4);
  // 화장실: 변기 · 세면대 · 샤워 부스
  rc(578,50,36,20,3); s+='<ellipse cx="596" cy="94" rx="16" ry="22" fill="#fff" stroke="'+G+'" stroke-width="2"/>';
  rc(632,50,60,64,2); ln(632,50,692,114,1.2); ln(692,50,632,114,1.2); ci(662,82,5,1.6,'#fff');
  rc(566,150,30,50,4); s+='<ellipse cx="581" cy="175" rx="9" ry="15" fill="none" stroke="'+G+'" stroke-width="1.6"/>';
  // 침실: 더블 침대(베개 2) · 협탁 2 · 붙박이 옷장
  rc(730,70,120,160,4); rc(742,80,44,26,8); rc(794,80,44,26,8); ln(730,126,850,126); ln(730,138,850,138,1);
  rc(708,70,20,26,2); rc(852,70,20,26,2);
  rc(800,290,90,42,2); ln(800,311,890,311,1.2); for(var hx=814;hx<890;hx+=14) ln(hx,303,hx,319,1.2);
  // 거실: 식탁(의자 4) · L자 소파 · 탁자 · TV
  rc(480,360,110,62,4); [[492,342],[548,342],[492,428],[548,428]].forEach(function(c){ rc(c[0],c[1],32,14,4); });
  s+='<path d="M490 586 h196 v-120 h-30 v90 h-166 z" fill="#fff" stroke="'+G+'" stroke-width="2"/>'; ln(520,556,520,586,1.2); ln(580,556,580,586,1.2); ln(656,500,686,500,1.2);
  rc(530,488,90,40,6,'#fbfaf6');
  rc(448,488,14,90,2,'#dfe3e8'); ln(455,498,455,568,1);
  // 공부방: 책상 · 의자 · 책장
  rc(730,540,120,48,2); ci(790,516,15,2,'#fff'); rc(860,360,32,130,2); [384,410,436,462].forEach(function(yy){ ln(860,yy,892,yy,1.2); });
  // 현관: 신발장 · 단차
  rc(310,480,30,110,2); [502,524,546,568].forEach(function(yy){ ln(310,yy,340,yy,1.2); });
  s+='<line x1="344" y1="540" x2="436" y2="540" stroke="#8a919b" stroke-width="2" stroke-dasharray="7 5"/>';
  // ── 흙 발자국: 들어간 길은 아래 줄, 화장실은 들어갔다가(왼쪽 줄) 돌아 나옴(오른쪽 줄) ──
  var legs=[
    [[40,150],[150,150],[230,175],[330,180],[400,200],[425,240],[430,300],[520,305],[610,300]],
    [[610,300],[616,240],[618,190],[622,176]],             // 화장실로 들어감
    [[642,176],[646,190],[648,240],[652,300]],             // 되돌아 나옴
    [[652,300],[725,302],[770,270],[860,190],[930,160],[936,210],[936,270],[995,270]]
  ];
  var foot='', k=0;
  legs.forEach(function(path){ for(var i=0;i<path.length-1;i++){ var A=path[i],B=path[i+1], dx=B[0]-A[0], dy=B[1]-A[1], L=Math.sqrt(dx*dx+dy*dy), n=Math.max(1,Math.round(L/28)), ang=Math.atan2(dy,dx)*180/Math.PI;
    for(var j=0;j<n;j++){ var t=(j+.5)/n, px=A[0]+dx*t, py=A[1]+dy*t, off=(k++%2?6:-6), nx=-dy/L*off, ny=dx/L*off;
      foot+='<g class="fp" style="animation-delay:'+(k*0.11).toFixed(2)+'s" transform="translate('+(px+nx).toFixed(1)+','+(py+ny).toFixed(1)+') rotate('+(ang+90).toFixed(1)+')"><path d="M-4.6 -9 q4.6 -4 9.2 0 q1.4 6 -1 10 h-7.2 q-2.4 -4 -1 -10 z" fill="#12d6a4"/><ellipse cx="0" cy="7" rx="3.6" ry="3.4" fill="#12d6a4"/></g>'; } } });
  // 화장실 안에서 돌아선 자리
  foot+='<g class="fp" style="animation-delay:4.6s" transform="translate(632,166)"><path d="M-10 6 q10 -18 20 0" fill="none" stroke="#12d6a4" stroke-width="2" stroke-dasharray="3 3"/></g>';
  s+=foot;
  s+='<text x="18" y="106" font-size="15" font-weight="700" fill="#2e5a3a" font-family="'+F+'">가정실</text><text x="18" y="126" font-size="13" fill="#2e5a3a" font-family="'+F+'">뒷문 ▶</text>';
  s+='<text x="300" y="630" font-size="14" font-weight="700" fill="#b5463d" font-family="'+F+'">현관문 (정전으로 잠김)</text>';
  s+='<text x="935" y="306" font-size="13" font-weight="700" fill="#2e7d4f" text-anchor="middle" font-family="'+F+'">비상</text><text x="935" y="322" font-size="13" font-weight="700" fill="#2e7d4f" text-anchor="middle" font-family="'+F+'">계단 ▶</text>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 640" style="width:100%;height:auto;display:block"><defs><filter id="fpg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><style>.fp{opacity:0;filter:url(#fpg)}.rev .fp{animation:fpIn .4s ease-out forwards}.rev.gone .fp{animation:fpOut 2.5s ease-in forwards !important;animation-delay:0s !important}@keyframes fpOut{from{opacity:.92}to{opacity:0}}@keyframes fpIn{0%{opacity:0;transform-box:fill-box}60%{opacity:1}100%{opacity:.92}}@media (prefers-reduced-motion:reduce){.rev .fp{animation:none;opacity:.92}}</style>'+s+'</svg>';
}
function openPlan(){
  ac(); sfx('lock'); log('floor plan opened','uv');
  var ov=document.createElement('div'); ov.id='planov';
  ov.style.cssText='position:fixed;inset:0;z-index:60;background:#06111f;display:flex;flex-direction:column';
  ov.innerHTML='<div class="uvtop" style="position:relative;background:none"><span class="t" style="color:var(--line)">FLOOR PLAN · 주거 체험실</span><span class="mono" style="color:var(--dim);font-size:12px">EVIDENCE · FOOTPRINTS</span><span class="sp"></span><span class="chip" id="planClose">CLOSE</span></div>'+
    '<div class="plgrid" style="flex:1;display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:14px;padding:0 16px 16px;min-height:0;align-items:center">'+
    '<div style="min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto"><div style="width:min(100%,calc((100vh - 90px)*1.5625));background:#f6f1e4;border:2px solid var(--line-d)">'+'<div id="planBox" style="position:relative">'+planSVG()+'<div id="mist"></div></div></div></div>'+
    '<div class="plside" style="overflow:hidden;font-size:14px;line-height:1.6;color:var(--txt);min-height:0"><div id="planSide">'+
      '<button class="spray" id="planSpray">'+bottleSVG()+'<span class="stx"><b>족적 현출 시약</b><i id="sprayLbl">눌러서 평면도에 뿌리기</i></span></button>'+
      '<div class="pnl" style="margin-bottom:10px"><div class="ph"><span>공간 분류</span><span>KCSI-HS</span></div>'+
      '<div><b style="color:var(--line)">A</b> · 개인 생활 공간 <span class="dim">(잠·공부·휴식)</span></div><div><b style="color:var(--line)">B</b> · 공동 생활 공간 <span class="dim">(가족 모임·식사)</span></div>'+
      '<div><b style="color:var(--line)">C</b> · 가사 작업 공간 <span class="dim">(조리·세탁)</span></div><div><b style="color:var(--line)">D</b> · 생리 위생 공간 <span class="dim">(씻기·용변)</span></div>'+
      '<div class="dim" style="margin-top:4px">현관·발코니는 출입 공간이라 넣지 않는다.</div></div>'+
      '<div class="pnl" style="margin-bottom:10px"><div class="ph"><span>평면도 기호</span><span>LEGEND</span></div>'+
      '<div>부채꼴 + 선 · <b>여닫이문</b></div><div>엇갈린 두 선 · <b>미닫이문</b></div><div>벽 속 가는 세 줄 · <b>창문</b> (지나갈 수 없음)</div><div>시약에 빛나는 신발 자국 · <b>발자국</b> (앞코 방향 = 걸어간 방향)</div></div>'+
      '<div class="pnl"><div class="ph"><span>감식 지시</span><span>ORDER</span></div>발자국은 맨눈에 보이지 않는다. 먼저 <b>족적 현출 시약</b>을 뿌려라. 방 이름은 지워져 있으니 가구 기호로 방을 알아내고, 발자국이 지나간 방을 순서대로 A~D로 이어라. 들어갔다가 되돌아 나온 방은 빼라.</div>'+
    '</div></div></div>';
  document.body.appendChild(ov);
  var fitP=function(){ var sd=ov.querySelector('.plside'), ps=$('planSide'), pb=$('planBox'), gr=ov.querySelector('.plgrid'); if(!sd||!ps||!pb) return;
    var stacked=getComputedStyle(gr).gridTemplateColumns.split(' ').length<2;
    sd.style.height=''; ps.style.height=''; ps.style.zoom=1;
    var H=stacked? innerHeight-sd.getBoundingClientRect().top-18 : pb.getBoundingClientRect().height, Wd=sd.clientWidth;
    if(!stacked) sd.style.height=H+'px';
    var z=fitZoom(ps,H,Wd,1.45,.4); ps.style.height=(H/z)+'px'; };
  fitP(); setTimeout(fitP,60); window.onresize=fitP;
  $('planClose').onclick=function(){ sprayT.forEach(clearTimeout); sprayT=[]; ov.remove(); };
  $('planSpray').onclick=function(){ sprayPlan(); };
}
function bottleSVG(){ return '<svg class="btl" viewBox="0 0 90 150">'+
  '<path d="M30 18 h26 v16 h-26 z" fill="#d9dee5"/><path d="M56 22 h22 l4 6 h-26 z" fill="#c2c9d1"/><rect x="78" y="24" width="8" height="6" rx="2" fill="#8a949f"/>'+
  '<path d="M40 34 l-8 10 h22 l-8 -10 z" fill="#b8c0c9"/><path d="M58 30 q8 6 6 18" fill="none" stroke="#9aa3ad" stroke-width="5" stroke-linecap="round"/>'+
  '<rect x="20" y="44" width="46" height="98" rx="12" fill="rgba(170,255,230,.18)" stroke="#9fe9d4" stroke-width="2.5"/>'+
  '<rect x="23" y="78" width="40" height="61" rx="10" fill="#12d6a4" opacity=".75"/><rect x="26" y="50" width="6" height="84" rx="3" fill="#fff" opacity=".35"/>'+
  '<rect x="24" y="86" width="38" height="34" rx="3" fill="#f4efe2"/><text x="43" y="99" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0b4a3a" font-family="sans-serif">KCSI</text><text x="43" y="112" text-anchor="middle" font-size="7" fill="#0b4a3a" font-family="sans-serif">REAGENT</text>'+
  '<g class="puff"><circle cx="94" cy="26" r="6" fill="#bff7e8"/><circle cx="104" cy="22" r="9" fill="#bff7e8"/><circle cx="116" cy="28" r="11" fill="#bff7e8"/></g></svg>'; }
var sprayT=[];
function sprayPlan(){
  var box=$('planBox'); if(!box) return; sprayT.forEach(clearTimeout); sprayT=[];
  box.innerHTML=planSVG()+'<div id="mist"></div>'; log('latent footprint reagent sprayed','uv');
  var sb=$('planSpray'); if(sb){ sb.classList.remove('psh'); void sb.offsetWidth; sb.classList.add('psh','used'); }
  var m=$('mist'); m.className=''; void m.offsetWidth; m.className='go';
  try{ var a=ac(); if(a){ var n=a.sampleRate*1.4, buf=a.createBuffer(1,n,a.sampleRate), d=buf.getChannelData(0); for(var i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.min(1,i/2000)*Math.max(0,1-i/n);
    var src=a.createBufferSource(), f=a.createBiquadFilter(), g=a.createGain(); f.type='highpass'; f.frequency.value=2500; g.gain.value=.16; src.buffer=buf; src.connect(f); f.connect(g); g.connect(a.destination); src.start(); } }catch(e){}
  var l0=$('sprayLbl'); if(l0) l0.textContent='발자국이 나타나는 중…';
  sprayT.push(setTimeout(function(){ var sv=box.querySelector('svg'); if(sv) sv.classList.add('rev'); },900));
  // 시약은 시간이 지나면 날아간다: 발자국이 다 나오고 약 12초 뒤 서서히 사라짐 → 다시 뿌리면 다시 보임
  sprayT.push(setTimeout(function(){ var l=$('sprayLbl'); if(l) l.textContent='발자국 현출 완료 · 동선을 읽어라'; },7000));
  sprayT.push(setTimeout(function(){ var l=$('sprayLbl'); if(l) l.textContent='시약이 곧 날아가요'; },15000));
  sprayT.push(setTimeout(function(){ var sv=box.querySelector('svg'); if(sv) sv.classList.add('gone'); var sb=$('planSpray'); if(sb) sb.classList.remove('used'); },18500));
  sprayT.push(setTimeout(function(){ var l=$('sprayLbl'); if(l) l.textContent='눌러서 다시 뿌리기'; },20500));
}
/* ---------- 손수건 카드 그림 (인쇄용 카드와 AR 인식 이미지가 같은 코드로 그려짐) ---------- */
function hankySVG(){
  var W=800,H=600, s='';
  s+='<rect width="800" height="600" fill="#fbf6ea"/>';
  for(var x=40;x<800;x+=80) s+='<rect x="'+x+'" y="0" width="22" height="600" fill="#5d86b8" opacity=".28"/>';
  for(var y=40;y<600;y+=80) s+='<rect x="0" y="'+y+'" width="800" height="14" fill="#c0605a" opacity=".24"/>';
  s+='<rect x="18" y="18" width="764" height="564" fill="none" stroke="#2e5a3a" stroke-width="7" stroke-dasharray="16 9"/>';
  s+='<rect x="34" y="34" width="732" height="532" fill="none" stroke="#2e5a3a" stroke-width="2.5"/>';
  // 모서리 자수 (각기 다른 모양)
  s+='<g fill="none" stroke="#2e5a3a" stroke-width="4"><path d="M50,110 q20,-60 60,-60 M50,80 q10,-20 30,-30"/><circle cx="90" cy="90" r="14"/></g>';
  s+='<g fill="#a33b3b"><circle cx="720" cy="80" r="11"/><circle cx="742" cy="98" r="8"/><circle cx="706" cy="104" r="7"/><path d="M700,60 l12,-18 l12,18 z"/></g>';
  s+='<g fill="none" stroke="#7a4f9a" stroke-width="5"><path d="M60,530 l30,-40 l30,40 l30,-40"/><path d="M60,550 h110"/></g>';
  s+='<g stroke="#2e5a3a" stroke-width="4" fill="none"><path d="M640,520 q24,-46 48,0 q24,-46 48,0"/><circle cx="688" cy="478" r="12"/><path d="M628,540 h124"/></g>';
  // 흩어진 작은 꽃·잎 자수 (불규칙 배치 = AR 특징점)
  var F=[[230,120,'#c0605a'],[470,95,'#2e5a3a'],[300,330,'#7a4f9a'],[610,300,'#c0605a'],[420,500,'#2e5a3a'],[150,250,'#7a4f9a'],[560,150,'#2e5a3a'],[700,380,'#7a4f9a'],[260,520,'#c0605a']];
  F.forEach(function(f,i){ var r=8+(i%3)*3; s+='<g transform="translate('+f[0]+','+f[1]+') rotate('+(i*37)+')" fill="'+f[2]+'">'+
    '<ellipse cx="0" cy="-'+r+'" rx="'+(r*.55)+'" ry="'+r+'"/><ellipse cx="0" cy="'+r+'" rx="'+(r*.55)+'" ry="'+r+'"/><ellipse cx="-'+r+'" cy="0" rx="'+r+'" ry="'+(r*.55)+'"/><ellipse cx="'+r+'" cy="0" rx="'+r+'" ry="'+(r*.55)+'"/>'+
    '<circle r="'+(r*.45)+'" fill="#f2c94c"/></g>'; });
  var Lf=[[350,160],[520,230],[200,430],[640,450],[480,380],[110,170]];
  Lf.forEach(function(p,i){ s+='<path transform="translate('+p[0]+','+p[1]+') rotate('+(i*53)+')" d="M0,0 q14,-22 0,-44 q-14,22 0,44 M0,0 v-40" fill="#5b8f4f" stroke="#2e5a3a" stroke-width="2"/>'; });
  // 이니셜 자수 (글꼴 없이 선으로)
  s+='<g stroke="#2e5a3a" stroke-width="5" fill="none" stroke-linecap="round"><path d="M560,560 l10,-34 l10,22 l10,-22 l10,34"/><path d="M630,528 q-18,-6 -18,8 q0,10 16,12 q16,4 12,14 q-6,10 -22,4"/></g>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">'+s+'</svg>';
}
/* ---------- 모둠 신분증 그림 (도형만 사용) ---------- */
function seg7(d,x,y,w,h,c,t){ var M={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd'}[d], P={a:[x,y,x+w,y],b:[x+w,y,x+w,y+h/2],c:[x+w,y+h/2,x+w,y+h],d:[x,y+h,x+w,y+h],e:[x,y+h/2,x,y+h],f:[x,y,x,y+h/2],g:[x,y+h/2,x+w,y+h/2]}, o='';
  M.split('').forEach(function(k){ var p=P[k]; o+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+p[2]+'" y2="'+p[3]+'" stroke="'+c+'" stroke-width="'+t+'" stroke-linecap="round"/>'; }); return o; }
function badgeSVG(n){
  var c=UNIT_COLORS[n-1], s='', i, j, L='#d9f6ff';
  var flip=(n%2===0);   // 짝수 모둠은 좌우 배치를 바꿔 흑백에서도 확연히 다르게
  var LAY={1:[44,620,300,150],2:[556,410,44,650],3:[300,620,44,650],4:[556,410,44,650],5:[44,620,300,150]}[n];
  var PX=LAY[0], EX=LAY[1], TX=LAY[2], HX=LAY[3];
  s+='<rect width="800" height="500" rx="28" fill="#0a1a30"/>';
  // 모둠마다 전혀 다른 굵은 배경 무늬 (AR이 흑백으로 구별하도록)
  s+='<g fill="'+L+'" fill-opacity=".42" stroke="'+L+'" stroke-opacity=".42">';
  if(n===1){ for(i=0;i<16;i++) for(j=0;j<10;j++) if((i+j)%2===0) s+='<rect x="'+(i*50)+'" y="'+(92+j*50)+'" width="50" height="50" stroke="none"/>'; }
  if(n===2){ for(i=1;i<14;i++) s+='<circle cx="'+(flip?720:80)+'" cy="500" r="'+(i*46)+'" fill="none" stroke-width="16"/>'; }
  if(n===3){ for(i=0;i<9;i++) s+='<rect x="0" y="'+(100+i*48)+'" width="800" height="22" stroke="none"/>'; }
  if(n===4){ for(i=0;i<17;i++) for(j=0;j<9;j++) s+='<circle cx="'+(25+i*48+(j%2)*24)+'" cy="'+(115+j*46)+'" r="11" stroke="none"/>'; }
  if(n===5){ var d=''; for(j=0;j<7;j++){ d+='M0 '+(130+j*62); for(i=0;i<=16;i++) d+=' L'+(i*50)+' '+(130+j*62+(i%2?-34:0)); } s+='<path d="'+d+'" fill="none" stroke-width="14" stroke-linejoin="miter"/>'; }
  s+='</g>';
  s+='<rect x="0" y="0" width="800" height="92" rx="28" fill="'+c+'"/><rect x="0" y="60" width="800" height="32" fill="'+c+'"/>';
  // 상단 엠블럼(방패+별)과 막대 로고
  s+='<path d="M40,18 h52 v30 q0,28 -26,38 q-26,-10 -26,-38 z" fill="#0a1a30"/><path d="M66,30 l6,13 l14,1 l-11,9 l4,14 l-13,-8 l-13,8 l4,-14 l-11,-9 l14,-1 z" fill="'+c+'"/>';
  // 머리띠 무늬도 모둠마다 다르게 (공통 무늬를 줄여 인식 혼동 방지)
  var hs=n*131; for(i=0;i<22;i++){ hs=(hs*16807)%2147483647; var hh=10+hs%38; if(hs%3) s+='<rect x="'+(120+i*28)+'" y="'+(70-hh)+'" width="18" height="'+hh+'" fill="#0a1a30"/>'; }
  // 사진칸 + 실루엣
  s+='<rect x="'+PX+'" y="124" width="200" height="250" rx="10" fill="#122b4a" stroke="'+c+'" stroke-width="4"/><circle cx="'+(PX+100)+'" cy="215" r="52" fill="#2a4a70"/><path d="M'+(PX+20)+',374 q0,-90 80,-96 q80,6 80,96 z" fill="#2a4a70"/>';
  // 모둠 고유 엠블럼 (삼각·사각·오각·육각·별)
  var pts='', k=[3,4,5,6,10][n-1];
  for(i=0;i<k;i++){ var r=(k===10&&i%2)?38:76, ang=-Math.PI/2+i*2*Math.PI/k; pts+=(EX+r*Math.cos(ang)).toFixed(1)+','+(230+r*Math.sin(ang)).toFixed(1)+' '; }
  s+='<polygon points="'+pts+'" fill="#0a1a30" stroke="'+c+'" stroke-width="10" stroke-linejoin="round"/><circle cx="'+EX+'" cy="230" r="18" fill="'+c+'"/>';
  // 큰 숫자 (7세그먼트)
  s+='<rect x="'+(TX-10)+'" y="128" width="190" height="136" rx="8" fill="#0a1a30"/>'+seg7(0,TX,140,60,110,c,14)+seg7(n,TX+90,140,60,110,c,14);
  // 정보 줄(글자 대신 막대)
  for(i=0;i<3;i++) s+='<rect x="'+TX+'" y="'+(290+i*28)+'" width="'+[230,180,250][(i+n)%3]+'" height="12" rx="6" fill="'+L+'" fill-opacity=".55"/>';
  // 바코드 (모둠마다 다름)
  var x=TX, seed=n*7919; s+='<rect x="'+(TX-8)+'" y="392" width="476" height="80" fill="#0a1a30"/>';
  for(i=0;i<46;i++){ seed=(seed*16807)%2147483647; var w=2+seed%7; if(x+w>TX+460)break; if(i%2===0) s+='<rect x="'+x+'" y="400" width="'+w+'" height="64" fill="'+L+'"/>'; x+=w+2; }
  // 홀로그램 스티커
  s+='<g transform="translate('+HX+',430)"><circle r="44" fill="#0a1a30" stroke="'+c+'" stroke-width="3"/><circle r="30" fill="none" stroke="'+L+'" stroke-width="2" stroke-dasharray="6 5"/><circle r="'+(8+n*3)+'" fill="'+c+'" fill-opacity=".7"/></g>';
  s+='<rect x="6" y="6" width="788" height="488" rx="24" fill="none" stroke="'+c+'" stroke-width="5"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">'+s+'</svg>';
}
window.badgeSVG=badgeSVG;
/* ---------- 얼룩 그림 (SVG 필터로 자연스러운 번짐) ---------- */
function stainSVG(kind,seed,lab){
  var D='<defs><filter id="r" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="'+seed+'" result="n"/>'+
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="1.4"/></filter>'+
    '<filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter></defs>', B='';
  if(kind==='gum') B='<g filter="url(#g)" opacity=".7"><circle cx="128" cy="128" r="62" fill="#ff4fd8"/></g><g filter="url(#r)"><circle cx="128" cy="128" r="52" fill="#ff5ad8" opacity=".9"/><path d="M80 140 Q55 170 40 200" stroke="#ff5ad8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M170 110 Q200 90 222 70" stroke="#ff5ad8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="112" cy="112" r="16" fill="#ffd1f4" opacity=".55"/></g>';
  if(kind==='sweat') B='<g filter="url(#g)" opacity=".55"><circle cx="128" cy="128" r="74" fill="#f7e36b"/></g><g filter="url(#r)"><circle cx="128" cy="128" r="70" fill="#f7e36b" opacity=".22"/><circle cx="128" cy="128" r="66" fill="none" stroke="#ffe34a" stroke-width="9" opacity=".95"/><circle cx="128" cy="128" r="54" fill="none" stroke="#fff3a0" stroke-width="3" opacity=".5"/></g>';
  if(kind==='oil') B='<g filter="url(#g)" opacity=".6"><ellipse cx="128" cy="128" rx="84" ry="62" fill="#7ff3ff"/></g><g filter="url(#r)"><ellipse cx="128" cy="128" rx="80" ry="58" fill="#9ff7ff" opacity=".45"/><ellipse cx="128" cy="128" rx="78" ry="56" fill="none" stroke="#5be9ff" stroke-width="5" opacity=".9"/><ellipse cx="108" cy="112" rx="30" ry="10" fill="#fff" opacity=".45" transform="rotate(-18 108 112)"/></g>';
  if(kind==='kimchi') B='<g filter="url(#g)" opacity=".65"><circle cx="128" cy="128" r="58" fill="#ff7a2e"/></g><g filter="url(#r)"><circle cx="128" cy="128" r="48" fill="#ff8a3d" opacity=".92"/><circle cx="192" cy="96" r="11" fill="#ff8a3d"/><circle cx="62" cy="168" r="9" fill="#ff8a3d"/><circle cx="186" cy="176" r="6" fill="#ff8a3d"/><circle cx="84" cy="70" r="7" fill="#ff8a3d"/><circle cx="140" cy="140" r="20" fill="#d9431a" opacity=".5"/></g>';
  var L=lab?'<circle cx="222" cy="34" r="28" fill="#14062e" stroke="#fff" stroke-width="4"/><text x="222" y="47" font-size="36" font-weight="900" text-anchor="middle" fill="#fff" font-family="Noto Sans KR,sans-serif">'+lab+'</text>':'';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">'+D+B+L+'</svg>';
}
function svgToPNG(svg,w,h){ return new Promise(function(ok,no){ var img=new Image(); img.onload=function(){ var c=document.createElement('canvas'); c.width=w; c.height=h; c.getContext('2d').drawImage(img,0,0,w,h); ok(c.toDataURL('image/png')); };
  img.onerror=no; img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); }); }
var STAIN_PNG={}, STAIN_AR={};
function prepStains(){ var seeds={gum:3,sweat:11,oil:21,kimchi:31}; return Promise.all(STAINS.map(function(a){ return svgToPNG(stainSVG(a.s,seeds[a.s]),256,256).then(function(u){ STAIN_PNG[a.s]=u; return svgToPNG(stainSVG(a.s,seeds[a.s],a.k),256,256); }).then(function(u){ STAIN_AR[a.s]=u; }); })); }

/* ---------- UV 스캐너 ---------- */
var uvDone=false;
function openUV(){
  revealed=false; ac(); $('uv').classList.add('show'); sfx('lock'); log('uv scanner online','uv');
  $('uvside').innerHTML='<div class="scanpct" id="spct">SPECTRAL SCAN 0%</div><div class="scanbar"><i id="sbar"></i></div><div class="uvmsg" id="uvmsg">손수건 카드를 화면 중앙에 비추세요.</div>';
  prepStains().then(function(){
    if(AR||tcForceAR){ $('uv').classList.add('ar'); $('uvstage').innerHTML=''; $('uvState').textContent='CAMERA · SEARCHING TARGET'; startAR(); }
    else { $('uvState').textContent='DEMO MODE'; $('uvstage').innerHTML=demoStage(false)+'';
      $('uvmsg').innerHTML='데모 모드입니다. 실제 수업에서는 주소 뒤에 ?ar=1 을 붙이면 카메라가 켜집니다.<br><br><button class="btn uv" id="dscan">◉ 데모 스캔</button>';
      $('dscan').onclick=function(){ $('uvstage').innerHTML=demoStage(true); reveal(); }; }
  });
}
function demoStage(show){
  var inner=hankySVG().replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,''), s='';
  if(show) STAINS.forEach(function(a){ s+='<image href="'+STAIN_PNG[a.s]+'" x="'+(a.x-a.w/2)+'" y="'+(a.y-a.w/2)+'" width="'+a.w+'" height="'+a.w+'"><animate attributeName="opacity" values=".55;1;.55" dur="1.6s" repeatCount="indefinite"/></image>'+
    '<g><line x1="'+(a.x+a.w*.3)+'" y1="'+(a.y-a.w*.3)+'" x2="'+(a.x+a.w*.55)+'" y2="'+(a.y-a.w*.55)+'" stroke="#fff" stroke-width="2"/><circle cx="'+(a.x+a.w*.6)+'" cy="'+(a.y-a.w*.6)+'" r="22" fill="#14062e" stroke="'+a.c+'" stroke-width="3"/>'+
    '<text x="'+(a.x+a.w*.6)+'" y="'+(a.y-a.w*.6+9)+'" font-size="26" font-weight="900" text-anchor="middle" fill="#fff" font-family="Orbitron,sans-serif">'+a.k+'</text></g>'; });
  return '<svg viewBox="0 0 800 600" style="width:100%;height:100%;filter:'+(show?'hue-rotate(250deg) saturate(.55) brightness(.55) contrast(1.2)':'none')+'">'+'<g>'+inner+'</g></svg>'+
         (show?'<svg viewBox="0 0 800 600" style="position:absolute;inset:0;width:100%;height:100%">'+s+'</svg>':'');
}
var revealed=false;
function reveal(){
  if(revealed) return; revealed=true;
  if(uvDone){ fillStains(true); return; }
  var p=0;
  var t=setInterval(function(){ p+=4; $('sbar').style.width=Math.min(p,100)+'%'; $('spct').textContent='SPECTRAL SCAN '+Math.min(p,100)+'%'; sfx('scan');
    if(p>=100){ clearInterval(t); uvDone=true; fillStains(false); } },50);
}
function fillStains(quick){
  $('uvState').textContent='4 RESIDUES DETECTED'; $('spct').textContent='SPECTRAL SCAN COMPLETE'; $('sbar').style.width='100%';
  var h=''; STAINS.forEach(function(a){ h+='<div class="st"><span class="k" style="color:'+a.c+'">'+a.k+'</span><br>'+a.d+'</div>'; });
  $('uvmsg').innerHTML='매뉴얼에서 얼룩마다 제거법을 찾고, 얼룩 번호 순서(㉠→㉣)대로 번호를 이어라.';
  $('uvside').insertAdjacentHTML('beforeend',h);
  Array.prototype.forEach.call(document.querySelectorAll('.st'),function(e,i){ setTimeout(function(){ e.classList.add('in'); sfx('lock'); },quick?0:300*i); });
  log('uv: 4 residues detected (A,B,C,D)','uv');
  if(!quick) say('숨겨진 얼룩 네 개 검출. '+STAINS.map(function(a){ return '얼룩 '+a.sp+'. '+a.d; }).join(' '));
}
function closeUV(){ $('uv').classList.remove('show','ar'); stopAR();
  if(tcTest==='uv'){ var ok=uvDone; uvDone=false; revealed=false; tcEndTest(ok?'✓ UV 스캔 시험 성공: 손수건 카드 인식, 얼룩 4개 표시':'UV 스캔 시험 종료 (인식 전에 닫음)'); } }
$('uvClose').onclick=closeUV;

/* ---------- AR: 타깃(손수건+신분증 5장)을 이 기기에서 직접 컴파일 (최초 1회, 이후 저장본 사용)
   ※ MindAR은 stop() 후 start()하면 인식이 안 되므로 pause()/unpause()만 사용 ---------- */
var CDN='https://cdn.jsdelivr.net/npm/', arReady=false;
function loadScript(src){ return new Promise(function(ok,no){ var s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); }
function b64(buf){ var s='',b=new Uint8Array(buf); for(var i=0;i<b.length;i+=0x8000) s+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000)); return btoa(s); }
function unb64(t){ var s=atob(t),b=new Uint8Array(s.length); for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i); return b; }
var TKEY='csi-mind-v3', arMode='', arReady=false, arLoading=null;
function setProg(p,label){ var t=label+' '+Math.round(p)+'%';
  if($('tcProg')&&$('tc').classList.contains('show')) $('tcProg').textContent=t; if(arMode==='login'){ $('lhSub').textContent=t; $('lhBar').style.width=Math.round(p)+'%'; } else if($('spct')){ $('spct').textContent=t; $('sbar').style.width=Math.round(p)+'%'; } }
function getTargets(){
  var saved=null; try{ saved=localStorage.getItem(TKEY); }catch(e){}
  if(saved) return Promise.resolve(URL.createObjectURL(new Blob([unb64(saved)])));
  if(arMode==='login'){ $('lhBig').textContent='감식 엔진 초기화 중'; }
  var svgs=[[hankySVG(),800,600]]; for(var n=1;n<=5;n++) svgs.push([badgeSVG(n),800,500]);
  return import(CDN+'mind-ar@1.2.5/dist/mindar-image.prod.js').then(function(){
    return Promise.all(svgs.map(function(v){ return svgToPNG(v[0],v[1],v[2]).then(function(png){ return new Promise(function(ok){ var im=new Image(); im.onload=function(){ ok(im); }; im.src=png; }); }); }));
  }).then(function(imgs){
    var comp=new window.MINDAR.IMAGE.Compiler();
    return comp.compileImageTargets(imgs,function(p){ setProg(p,'ENGINE CALIBRATION'); }).then(function(){ return comp.exportData(); });
  }).then(function(buf){ try{ localStorage.setItem(TKEY,b64(buf)); }catch(e){} return URL.createObjectURL(new Blob([buf])); });
}