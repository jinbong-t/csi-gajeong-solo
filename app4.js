/* ======================= 오프닝 영상 · 감식반장 엔딩 (단독 버전 추가 연출) =======================
   · 오프닝: 처음 입장할 때 한 번 자동 재생 (intro.mp4 · 37초, [건너뛰기] 가능 · 영상을 못 불러오면 예비 연출) → 끝나면 제한 시간 20분 시작
   · 엔딩: 마지막 코드(CH.4 2275)를 맞히면 감식반장의 마무리 인사 → [감식 보고서 받기]
   · 교사 콘솔 [진행 조작] 탭에서 둘 다 다시 볼 수 있음 */
(function(){
var css=''+
'#cine,#outro{position:fixed;inset:0;z-index:150;display:none;overflow:hidden;font-family:var(--kr)}'+
'#cine.show,#outro.show{display:block}'+
'#cine{background:#000}'+
'#cine .scn{position:absolute;inset:0;opacity:0;transition:opacity .9s}'+
'#cine .scn.on{opacity:1}'+
'#cine svg.bg{position:absolute;inset:0;width:100%;height:100%}'+
'#cine .cap{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);width:min(980px,90%);text-align:center;font-size:clamp(20px,2.6vw,30px);font-weight:700;line-height:1.6;color:#fff;text-shadow:0 2px 14px #000,0 0 2px #000;min-height:2em}'+
'#cine .tag{position:absolute;left:4%;top:6%;font-family:var(--mono);font-size:14px;letter-spacing:.3em;color:rgba(255,255,255,.65)}'+
'#cine .skip{position:absolute;right:20px;top:18px;z-index:5;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.5);color:#fff;font-size:14px;padding:8px 14px;cursor:pointer;font-family:var(--mono);letter-spacing:.1em}'+
'#cine .bar{position:absolute;left:0;bottom:0;height:3px;background:var(--line);box-shadow:0 0 10px var(--line);width:0}'+
'@keyframes cFlick{0%,100%{opacity:1}8%{opacity:.2}12%{opacity:1}40%{opacity:1}44%{opacity:0}48%{opacity:1}}'+
'@keyframes cOff{0%{opacity:1}55%{opacity:1}60%{opacity:.1}63%{opacity:.8}66%{opacity:0}100%{opacity:0}}'+
'@keyframes cRed{0%,100%{opacity:.05}50%{opacity:.55}}'+
'@keyframes cRun{from{transform:translateX(-260px)}to{transform:translateX(1900px)}}'+
'@keyframes cFall1{0%{transform:translate(620px,-200px) rotate(-30deg)}60%{transform:translate(640px,610px) rotate(12deg)}100%{transform:translate(650px,640px) rotate(4deg)}}'+
'@keyframes cFall2{0%{transform:translate(960px,-220px) rotate(0)}55%{transform:translate(930px,560px) rotate(80deg)}70%{transform:translate(915px,520px) rotate(84deg)}100%{transform:translate(860px,600px) rotate(90deg)}}'+
'@keyframes cBeam{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(10deg)}}'+
'@keyframes cRise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}'+
'@keyframes cGlow{0%,100%{text-shadow:0 0 18px var(--line)}50%{text-shadow:0 0 42px var(--line),0 0 4px #fff}}'+
'#cine .kc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}'+
'#cine .kc .l1{font-family:var(--mono);letter-spacing:.35em;color:var(--dim);font-size:15px;animation:cRise 1s .2s both}'+
'#cine .kc .l2{font-family:var(--disp);font-weight:900;font-size:clamp(54px,9vw,110px);letter-spacing:.14em;color:var(--line);animation:cRise 1s .7s both,cGlow 2.4s 1.7s infinite}'+
'#cine .kc .l3{font-size:clamp(18px,2.2vw,26px);color:#d9f6ff;animation:cRise 1s 1.4s both}'+
'#cine .kc .l4{margin-top:14px;font-size:clamp(22px,3vw,36px);font-weight:900;color:#fff;animation:cRise 1s 2.6s both}'+
'#outro{background:radial-gradient(ellipse at 30% 40%,#3a2610,#120b05 70%)}'+
'#outro .ow{position:absolute;inset:0;display:grid;grid-template-columns:minmax(220px,32%) 1fr;gap:3%;padding:4% 5%;align-items:center}'+
'#outro .chief{text-align:center;animation:cRise 1.2s both}'+
'#outro .chief svg{width:100%;max-width:300px;height:auto;filter:drop-shadow(0 0 26px rgba(255,190,90,.35))}'+
'#outro .cn{font-size:22px;font-weight:900;color:#ffd79a;margin-top:6px}'+
'#outro .cr{font-family:var(--mono);font-size:12px;letter-spacing:.25em;color:#b8925c}'+
'#outro .sp{background:rgba(30,18,6,.72);border:1px solid rgba(255,200,120,.45);padding:26px 30px;max-height:84vh;overflow:auto;box-shadow:0 0 40px rgba(255,170,60,.12)}'+
'#outro .sp .h{font-family:var(--mono);font-size:12px;letter-spacing:.3em;color:#d9a441;margin-bottom:10px}'+
'#outro .sp p{margin:0 0 12px;font-size:clamp(16px,1.75vw,20px);line-height:1.8;color:#fff3e0}'+
'#outro .sp p b{color:#ffcf7a}'+
'#outro .st2{margin-top:6px;font-family:var(--mono);font-size:13px;color:#d9b27a;letter-spacing:.06em}'+
'#outro .ob{margin-top:16px;display:none}'+
'#outro .ob button{font-family:var(--kr);font-weight:900;font-size:17px;padding:14px 24px;border:0;background:#ffcf7a;color:#2a1700;cursor:pointer;box-shadow:0 0 22px rgba(255,200,110,.5)}'+
'#outro .tap{position:absolute;right:18px;bottom:12px;font-family:var(--mono);font-size:11px;color:#9c7a4a;letter-spacing:.15em}'+
'@media (max-width:820px){#outro .ow{grid-template-columns:1fr;align-content:center}#outro .chief svg{max-width:150px}}';
var stl=document.createElement('style'); stl.textContent=css; document.head.appendChild(stl);

/* ---------- 장면 그림 ---------- */
function school(lit){ var s='<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020611"/><stop offset="1" stop-color="#0b1a33"/></linearGradient></defs>'+
  '<rect width="1600" height="900" fill="url(#sky)"/><circle cx="1290" cy="150" r="58" fill="#e8eefc" opacity=".9"/><circle cx="1312" cy="138" r="56" fill="#08132a"/>';
  for(var i=0;i<60;i++){ var x=(i*263)%1600, y=(i*97)%420; s+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%3?1.2:2)+'" fill="#fff" opacity="'+(.3+(i%5)/8)+'"/>'; }
  s+='<rect x="0" y="770" width="1600" height="130" fill="#050a14"/><rect x="240" y="330" width="1120" height="440" fill="#0d1626" stroke="#1d2b44" stroke-width="4"/><rect x="700" y="250" width="200" height="90" fill="#0d1626" stroke="#1d2b44" stroke-width="4"/><circle cx="800" cy="295" r="30" fill="#162238" stroke="#2a3b58" stroke-width="4"/><path d="M800 295 v-20 M800 295 h14" stroke="#7d8fb0" stroke-width="4"/>';
  s+='<g class="win">'; for(var r=0;r<4;r++) for(var c=0;c<10;c++){ var on=lit&&((r*7+c*3)%5===0); s+='<rect x="'+(290+c*106)+'" y="'+(370+r*96)+'" width="66" height="54" fill="'+(on?'#ffd772':'#16233a')+'" opacity="'+(on?.9:1)+'"/>'; } s+='</g>';
  s+='<rect x="745" y="680" width="110" height="90" fill="#08101e" stroke="#1d2b44" stroke-width="4"/>';
  return s; }
function runner(){ return '<g style="animation:cRun 2.6s .6s linear both"><g fill="#000" stroke="#000"><circle cx="0" cy="560" r="34"/><path d="M-30 600 q30-14 60 0 l18 120 l-30 8 l-14-70 l-30 90 l-34-6 l30-110 z"/><path d="M-24 610 l-70 40 l10 22 l78-36 z"/><path d="M22 612 l66 -36 l12 20 l-72 44 z"/></g>'+
  '<g opacity=".35" fill="#000"><circle cx="-70" cy="560" r="34"/><circle cx="-140" cy="560" r="34" opacity=".5"/></g></g>'; }
function items(){ var h='<g style="animation:cFall1 1.6s .3s cubic-bezier(.5,0,.6,1) both"><rect x="-90" y="-70" width="180" height="140" fill="#fbf6ea"/>';
  for(var i=0;i<5;i++) h+='<rect x="'+(-80+i*38)+'" y="-70" width="12" height="140" fill="#5d86b8" opacity=".5"/>';
  for(i=0;i<4;i++) h+='<rect x="-90" y="'+(-60+i*36)+'" width="180" height="8" fill="#c0605a" opacity=".45"/>';
  h+='<rect x="-90" y="-70" width="180" height="140" fill="none" stroke="#2e5a3a" stroke-width="5" stroke-dasharray="10 6"/></g>';
  h+='<g style="animation:cFall2 1.9s 1.3s cubic-bezier(.4,0,.7,1) both"><rect x="-44" y="-120" width="88" height="240" rx="24" fill="#7f8ea8"/><rect x="-44" y="-120" width="88" height="54" rx="20" fill="#3b4659"/><rect x="-30" y="-40" width="14" height="140" rx="7" fill="#fff" opacity=".35"/></g>';
  return h; }
var SCENES=[
  {d:6500, tag:'PM 11:00', svg:function(){ return school(true); }, cap:'밤 11시. 모두가 떠난 학교에 불빛 몇 개만 남아 있다.', fx:'tick'},
  {d:5200, tag:'PM 11:02', svg:function(){ return '<g style="animation:cOff 2.4s both">'+school(true)+'</g><g style="animation:cFlick 1.2s 2.2s both;opacity:0"><text x="800" y="470" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="64" fill="#ff3b5c" letter-spacing="10">POWER FAILURE · 23:02</text></g>'; }, cap:'23시 02분. 학교 전체의 전기가 한순간에 꺼졌다.', fx:'thud'},
  {d:6000, tag:'ALARM', svg:function(){ return school(false)+'<rect width="1600" height="900" fill="#ff1e3c" style="animation:cRed .6s infinite"/>'+runner(); }, cap:'어둠 속에서 비상벨이 울렸다. 금고 앞에 있던 그림자가 급히 달아났다.', fx:'alarm'},
  {d:7200, tag:'EVIDENCE', svg:function(){ return '<rect width="1600" height="900" fill="#05080f"/><rect x="0" y="640" width="1600" height="260" fill="#0c111c"/>'+
      '<g style="transform-origin:1500px -40px;animation:cBeam 5s ease-in-out infinite"><path d="M1500 -40 L380 900 L1180 900 Z" fill="#fff6c8" opacity=".13"/></g>'+items(); }, cap:'도망치던 침입자는 두 가지를 떨어뜨렸다. <b style="color:#ffd772">손수건</b>, 그리고 <b style="color:#ffd772">보온 텀블러</b>.', fx:'drop'},
  {d:7600, tag:'NEXT MORNING', html:'<div class="kc"><div class="l1">다음 날 아침 · 과학수사대 출동</div><div class="l2">KCSI</div><div class="l3">ZONE E · 잔류 성분 분석실</div><div class="l4">오늘, 당신이 이 사건의 감식관이다.</div></div>', bg:'radial-gradient(ellipse at 50% 40%,#0a2a4a,#020611 70%)', cap:'', fx:'rise'}
];
var cineTimer=[], fxTimer=null;
function cineFx(k){ clearInterval(fxTimer);
  if(k==='tick'){ var n=0; fxTimer=setInterval(function(){ tone(n++%2?1700:1300,.03,'square',.03); },520); }
  if(k==='thud'){ setTimeout(function(){ tone(70,.6,'sine',.2); tone(140,.25,'sawtooth',.05); },1300); }
  if(k==='alarm'){ var a=0; fxTimer=setInterval(function(){ tone(a++%2?660:880,.26,'square',.045); },300); }
  if(k==='drop'){ setTimeout(function(){ tone(220,.12,'triangle',.08); },1100); setTimeout(function(){ tone(900,.08,'triangle',.07); tone(1350,.12,'sine',.05); },2600); setTimeout(function(){ tone(700,.06,'triangle',.05); },3000); }
  if(k==='rise'){ setTimeout(function(){ sfx('ok'); },900); setTimeout(function(){ tone(523,.5,'sine',.05); tone(784,.6,'sine',.04); },2700); }
}
function playIntroAnim(done){   // 영상 파일을 못 불러올 때 쓰는 예비 연출
  var ov=document.getElementById('cine'); if(!ov){ ov=document.createElement('div'); ov.id='cine'; document.body.appendChild(ov); }
  var total=SCENES.reduce(function(a,s){ return a+s.d; },0), t=0, ended=false;
  ov.innerHTML=SCENES.map(function(s,i){ return '<div class="scn" id="scn'+i+'" style="'+(s.bg?'background:'+s.bg:'')+'"></div>'; }).join('')+'<div class="tag" id="ctag"></div><div class="cap" id="ccap"></div><button class="skip" id="cskip">건너뛰기 ▶▶</button><div class="bar" id="cbar"></div>';
  ov.classList.add('show');
  function finish(){ if(ended) return; ended=true; cineTimer.forEach(clearTimeout); cineTimer=[]; clearInterval(fxTimer); ov.classList.remove('show'); ov.innerHTML=''; if(done) done(); }
  document.getElementById('cskip').onclick=function(e){ e.stopPropagation(); finish(); };
  var bar=document.getElementById('cbar'); bar.style.transition='width '+(total/1000)+'s linear'; setTimeout(function(){ bar.style.width='100%'; },50);
  SCENES.forEach(function(s,i){ cineTimer.push(setTimeout(function(){
    var el=document.getElementById('scn'+i); if(!el) return;
    el.innerHTML=s.html||('<svg class="bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">'+s.svg()+'</svg>');
    Array.prototype.forEach.call(ov.querySelectorAll('.scn'),function(x){ x.classList.toggle('on',x===el); });
    document.getElementById('ctag').textContent=s.tag; document.getElementById('ccap').innerHTML=s.cap; cineFx(s.fx);
  },t)); t+=s.d; });
  cineTimer.push(setTimeout(finish,total+300));
}
/* 오프닝 영상(intro.mp4) 재생 · 미리 받아 두기 */
var PRE=document.createElement('video'); PRE.src='intro.mp4'; PRE.preload='auto'; PRE.muted=true; PRE.setAttribute('playsinline',''); PRE.style.display='none'; document.body.appendChild(PRE);
function playIntro(done){
  var ov=document.getElementById('cine'); if(!ov){ ov=document.createElement('div'); ov.id='cine'; document.body.appendChild(ov); }
  ov.innerHTML='<video id="cvid" playsinline preload="auto" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000"></video>'+
    '<button class="skip" id="cskip">건너뛰기 ▶▶</button>'+
    '<button id="cplay" style="display:none;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-family:var(--kr);font-size:22px;font-weight:900;padding:18px 30px;border:2px solid var(--line);background:rgba(0,0,0,.6);color:var(--line);cursor:pointer">▶ 오프닝 영상 보기</button>';
  ov.classList.add('show');
  var v=document.getElementById('cvid'), ended=false, wasBGM=BGM.run;
  if(wasBGM) bgmStop();
  function finish(){ if(ended) return; ended=true; try{ v.pause(); }catch(e){} ov.classList.remove('show'); ov.innerHTML=''; if(wasBGM&&BGM.on) bgmStart(); if(done) done(); }
  function fallback(){ if(ended) return; ended=true; ov.innerHTML=''; ov.classList.remove('show'); if(wasBGM&&BGM.on) bgmStart(); playIntroAnim(done); }
  document.getElementById('cskip').onclick=function(e){ e.stopPropagation(); finish(); };
  v.onended=finish; v.onerror=fallback;
  v.src='intro.mp4';
  var pr=v.play();
  if(pr&&pr.catch) pr.catch(function(err){ if(err&&err.name==='NotAllowedError'){ var b=document.getElementById('cplay'); b.style.display='block'; b.onclick=function(){ b.style.display='none'; v.play().catch(fallback); }; } else fallback(); });
}
window.playIntro=playIntro;

/* ---------- 감식반장 엔딩 ---------- */
function chiefSVG(){ return '<svg viewBox="0 0 300 360"><defs><radialGradient id="cg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>'+
  '<circle cx="150" cy="150" r="140" fill="url(#cg)"/>'+
  '<path d="M40 360 q8-120 110-130 q102 10 110 130 z" fill="#f4efe6"/>'+
  '<path d="M150 232 l-34 128 h68 z" fill="#2d3b52"/><path d="M150 232 l-12 30 l12 98 l12-98 z" fill="#b5463d"/>'+
  '<path d="M106 238 l44 60 l-58 62 h-14 z M194 238 l-44 60 l58 62 h14 z" fill="#e6dfd2"/>'+
  '<rect x="190" y="282" width="46" height="30" rx="4" fill="#d9a441"/><text x="213" y="302" text-anchor="middle" font-size="13" font-weight="900" fill="#2a1700" font-family="sans-serif">KCSI</text>'+
  '<rect x="128" y="196" width="44" height="40" fill="#e9b98f"/>'+
  '<ellipse cx="150" cy="140" rx="62" ry="70" fill="#f1c79f"/>'+
  '<path d="M88 132 q-4-74 62-80 q66 6 62 80 q-8-36-36-44 q-30 10-62 2 q-20 14-26 42 z" fill="#3a2b22"/>'+
  '<path d="M96 130 q2-50 54-56 q52 6 54 56" fill="none" stroke="#8a7a70" stroke-width="3" opacity=".6"/>'+
  '<rect x="104" y="128" width="40" height="26" rx="8" fill="none" stroke="#2a1d15" stroke-width="4"/><rect x="156" y="128" width="40" height="26" rx="8" fill="none" stroke="#2a1d15" stroke-width="4"/><path d="M144 138 h12" stroke="#2a1d15" stroke-width="4"/>'+
  '<circle cx="124" cy="141" r="5" fill="#2a1d15"/><circle cx="176" cy="141" r="5" fill="#2a1d15"/>'+
  '<path d="M126 178 q24 20 48 0" fill="none" stroke="#8c4a3a" stroke-width="5" stroke-linecap="round"/>'+
  '<circle cx="112" cy="168" r="9" fill="#ee9c86" opacity=".45"/><circle cx="188" cy="168" r="9" fill="#ee9c86" opacity=".45"/></svg>'; }
function outroLines(){
  var who=(st.cls||'')+'반 '+(st.grp||'')+'모둠';
  return [
    who+' 감식관들, 오늘 정말 수고 많았다.',
    '손수건의 보이지 않던 얼룩 네 개. 기름은 <b>주방세제</b>로, 김칫국물은 <b>햇볕</b>으로, 땀은 <b>찬물</b>로, 껌은 <b>얼음</b>으로. 성분이 다르면 지우는 방법도 다르다는 걸 너희는 증거로 알아냈다.',
    '머플러 라벨의 작은 기호 세 개도 그냥 지나치지 않았지. <b>물세탁 금지, 염소표백 금지, 저온 다림질.</b> 라벨을 끝까지 읽는 사람만 옷을 오래 지킬 수 있다.',
    '그리고 음료. 큰 숫자에 속지 않고 <b>기준부터</b> 확인했다. 1mL당으로 바꾸자 숨어 있던 진실이 보였어.',
    '마지막 평면도에서는 방 이름 없이 <b>가구 기호</b>로 방을 알아보고, <b>문 기호</b>를 따라 동선을 읽었다. 집은 쓰임에 따라 공간이 나뉘고, 그 쓰임을 알면 집이 보인다.',
    '오늘 너희가 한 일은 범인을 쫓는 일이 아니라, <b>흔적을 끝까지 읽는 일</b>이었다. 옷의 라벨, 음식의 영양정보, 집의 평면도. 의·식·주를 읽는 그 눈이 앞으로 너희와 너희 가족을 지켜 줄 거다.',
    '감식 종료. 정말 잘했다, 감식관.'
  ]; }
function playOutro(done,preview){
  var ov=document.getElementById('outro'); if(!ov){ ov=document.createElement('div'); ov.id='outro'; document.body.appendChild(ov); }
  var s=Math.floor(((st.end||Date.now())-(st.start||Date.now()))/1000), w=(st.wrong||[]).reduce(function(a,b){return a+b},0), hn=(st.hint||[]).reduce(function(a,b){return a+(b||0)},0);
  ov.innerHTML='<div class="ow"><div class="chief">'+chiefSVG()+'<div class="cn">감식반장</div><div class="cr">KCSI · ZONE E CHIEF</div></div>'+
    '<div class="sp" id="osp"><div class="h">FINAL BRIEFING · 감식 종료 보고</div><div id="otx"></div>'+
    '<div class="st2" id="ost" style="display:none">감식 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 오답 '+w+'회 · 힌트 '+hn+'회</div>'+
    '<div class="ob" id="ob"><button id="obtn">'+(preview?'미리 보기 닫기':'감식 보고서 받기 ▶')+'</button></div></div></div><div class="tap">화면을 누르면 빨리 넘어가요</div>';
  ov.classList.add('show');
  tone(392,.9,'sine',.05); setTimeout(function(){ tone(523,.9,'sine',.045); },350); setTimeout(function(){ tone(659,1.2,'sine',.04); },700);
  var L=outroLines(), box=document.getElementById('otx'), li=0, ci=0, p=null, fast=false, plain=L.map(strip), t0=Date.now(), typed=0, iv;
  ov.onclick=function(){ fast=true; };
  iv=setInterval(function(){ var target=fast?1e9:Math.floor((Date.now()-t0)/45), need=target-typed;
    while(need>0&&li<L.length){ if(!p){ p=document.createElement('p'); box.appendChild(p); }
      var take=Math.min(need,plain[li].length-ci); ci+=take; need-=take; typed+=take;
      if(ci>=plain[li].length){ p.innerHTML=L[li]; li++; ci=0; p=null; t0+=650; } }
    if(p) p.textContent=plain[li].slice(0,ci);
    var sp=document.getElementById('osp'); if(sp) sp.scrollTop=sp.scrollHeight;
    if(li>=L.length){ clearInterval(iv); ov.onclick=null; document.getElementById('ost').style.display='block'; document.getElementById('ob').style.display='block'; sfx('ok');
      document.getElementById('obtn').onclick=function(){ ov.classList.remove('show'); ov.innerHTML=''; if(done) done(); }; }
  },40);
}
window.playOutro=playOutro;

/* ---------- 기존 흐름에 연결 ---------- */
var _startApp=startApp;
startApp=function(){
  if(st.step===0 && !st.briefed && !st.introSeen){
    playIntro(function(){ st.introSeen=true; st.start=Date.now(); saveS(); _startApp(); });   // 영상이 끝난 뒤부터 20분 시작
  } else _startApp();
};
var _finale=finale;
finale=function(){
  _finale();
  if(!st.outroSeen){ st.outroSeen=true; saveS(); playOutro(function(){}); }
};
var _buildTC=buildTC;
buildTC=function(){
  _buildTC();
  var c=document.getElementById('tc-ctrl'); if(!c) return;
  c.insertAdjacentHTML('beforeend','<h3>연출 다시 보기</h3><div class="tcbtns"><button class="tb g" id="tcIntro">오프닝 영상 보기</button><button class="tb g" id="tcOutro">감식반장 엔딩 미리 보기</button></div><p class="dim" style="font-size:13px">미리 보기는 진행 기록·제한 시간에 영향을 주지 않습니다. 오프닝은 학생이 처음 입장할 때 한 번, 엔딩은 마지막 CH.4(2275)를 맞히면 한 번 자동으로 나옵니다.</p>');
  document.getElementById('tcIntro').onclick=function(){ hideTC(); playIntro(function(){ showTC(); }); };
  document.getElementById('tcOutro').onclick=function(){ hideTC(); playOutro(function(){ showTC(); },true); };
};
})();
