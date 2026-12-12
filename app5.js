/* ======================= 최종 단계: 용의자 지목 → 캐비닛 공개 ======================= */
(function(){
var css=''+
'#susp,#reveal{position:fixed;inset:0;z-index:140;display:none;overflow:auto;font-family:var(--kr);background:radial-gradient(ellipse at 50% 0%,#0b2440,#02070f 70%)}'+
'#susp.show{display:flex;align-items:center;justify-content:center}#reveal.show{display:block}'+
'#susp .sw{width:100%;max-width:1180px;margin:0 auto;padding:16px 18px 18px}'+
'#susp .stag{font-family:var(--mono);font-size:12px;letter-spacing:.3em;color:var(--line)}'+
'#susp h2{margin:4px 0 6px;font-size:clamp(22px,2.6vw,30px);color:#fff}'+
'#susp .lead{margin:0 0 14px;color:#bfe9f7;font-size:clamp(14px,1.5vw,17px);line-height:1.7}'+
'#susp .ev{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}'+
'#susp .ev div{border:1px solid var(--line-d);background:rgba(25,227,255,.06);padding:10px 12px;font-size:14px;line-height:1.55;color:#d9f6ff}'+
'#susp .ev b{display:block;font-family:var(--mono);font-size:11px;letter-spacing:.2em;color:var(--line);margin-bottom:3px}'+
'#susp .ev i{font-style:normal;color:var(--warn);font-weight:900}'+
'#susp .cards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}'+
'#susp .cd{position:relative;border:2px solid #20425a;background:rgba(5,20,42,.9);padding:12px;cursor:pointer;transition:transform .15s,border-color .15s;display:flex;flex-direction:column}'+
'#susp .cd:hover{transform:translateY(-3px)}'+
'#susp .cd.sel{border-color:var(--warn);box-shadow:0 0 20px rgba(255,204,51,.35)}'+
'#susp .cd.out{cursor:default}#susp .cd.out>:not(.x){opacity:.25;filter:grayscale(.8)}'+
'#susp .cd.out:hover{transform:none}'+
'#susp .cd .no{position:absolute;left:10px;top:8px;font-family:var(--mono);font-weight:900;color:var(--warn);font-size:20px}'+
'#susp .cd img{width:130px;height:130px;object-fit:cover;display:block;margin:0 auto 8px;border-radius:10px;border:2px solid #20425a}'+
'#susp .cd .nm{text-align:center;font-weight:900;font-size:19px;color:#fff}'+
'#susp .cd .rl{text-align:center;font-size:12.5px;color:var(--dim);margin-bottom:8px;min-height:2.6em}'+
'#susp .cd .f{font-size:13.5px;line-height:1.5;color:#d9f6ff;border-top:1px dashed #20425a;padding:6px 0}'+
'#susp .cd .f span{display:block;font-family:var(--mono);font-size:10.5px;letter-spacing:.15em;color:var(--line)}'+
'#susp .cd .mo{margin-top:auto;font-size:12.5px;color:#ffb3c0;padding-top:6px;border-top:1px dashed #20425a}'+
'#susp .cd .x{display:none;position:absolute;inset:0;align-items:center;justify-content:center;flex-direction:column;background:rgba(2,7,15,.6);text-align:center;padding:14px}'+
'#susp .cd.out .x{display:flex}'+
'#susp .cd .x b{font-size:22px;color:var(--bad);border:3px solid var(--bad);padding:4px 12px;transform:rotate(-8deg);margin-bottom:8px}'+
'#susp .cd .x small{font-size:13px;color:#fff;line-height:1.5}'+
'#susp .bar2{display:flex;gap:12px;align-items:center;margin-top:16px;flex-wrap:wrap}'+
'#susp .bar2 .btn:disabled{opacity:.4;cursor:default}'+
'#susp .fb2{font-size:15px;font-weight:700;min-height:1.4em}'+
'#susp .fb2.bad{color:var(--bad)}'+
'@media (max-width:900px) and (orientation:portrait){#susp .cards{grid-template-columns:repeat(2,1fr)}}'+
'#reveal{background:radial-gradient(ellipse at 50% 35%,#16232b,#020406 72%)}'+
'#reveal .rw{position:absolute;inset:0;display:grid;grid-template-columns:minmax(240px,36%) 1fr;gap:8%;padding:3% 5%;align-items:center}'+
'#reveal .cab{position:relative;width:min(78%,340px,calc(86vh*4/5.4));aspect-ratio:4/5.4;margin:0 auto;perspective:1200px}'+
'#reveal .in{position:absolute;inset:3% 3% 2%;background:#05080b;border:4px solid #1b2424;display:flex;flex-direction:column;justify-content:center;gap:8%;padding:8%}'+
'#reveal .shelf{height:16%;display:flex;gap:4%;align-items:flex-end;border-bottom:5px solid #2a3333}'+
'#reveal .shelf i{flex:1;height:90%;display:block}'+
'#reveal .doc{position:absolute;left:-6%;right:-6%;top:26%;z-index:2;background:#f4efe2;color:#2a1a10;padding:6% 7%;font-size:clamp(12px,1.25vw,15px);line-height:1.5;box-shadow:0 0 40px rgba(255,220,150,.45);opacity:0;transform:translateY(30px) scale(.9);transition:all .9s cubic-bezier(.2,.8,.2,1)}'+
'#reveal .doc.on{opacity:1;transform:none}'+
'#reveal .doc h4{margin:0 0 6px;font-size:1.15em;color:#7a1c16;border-bottom:2px solid #7a1c16;padding-bottom:4px}'+
'#reveal .doc .stamp{display:table;margin:8px 0 0 auto;border:3px solid #c62828;color:#c62828;font-weight:900;padding:2px 10px;transform:rotate(-12deg) scale(2);opacity:0;transition:all .35s cubic-bezier(.3,1.6,.5,1)}'+
'#reveal .doc .stamp.on{opacity:.9;transform:rotate(-12deg) scale(1)}'+
'#reveal .dr{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(90deg,#2b3a3a,#55706c 55%,#263333);border:4px solid #141b1b;transition:transform 1.3s cubic-bezier(.6,0,.2,1)}'+
'#reveal .dr.l{left:0;transform-origin:left center}'+
'#reveal .dr.r{right:0;transform-origin:right center}'+
'#reveal .cab.open .dr.l{transform:rotateY(-104deg)}'+
'#reveal .cab.open .dr.r{transform:rotateY(104deg)}'+
'#reveal .dr .lv{position:absolute;left:20%;right:20%;top:6%;height:14%;background:repeating-linear-gradient(#1a2222 0 5px,#7d9692 5px 7px,transparent 7px 12px)}'+
'#reveal .dr .hd{position:absolute;top:42%;width:6%;height:16%;background:#b8c2c0;border-radius:8px}'+
'#reveal .dr.l .hd{right:8%}#reveal .dr.r .hd{left:8%}'+
'#reveal .dr .nt{position:absolute;left:14%;right:14%;top:27%;background:#f4efe2;color:#1b2424;text-align:center;font-weight:900;font-size:clamp(11px,1.2vw,15px);padding:4px 2px;line-height:1.3;backface-visibility:hidden}'+
'#reveal .lk{position:absolute;left:50%;top:56%;width:16%;transform:translateX(-50%);transition:transform .7s cubic-bezier(.5,0,.8,.4),opacity .7s;z-index:3}'+
'#reveal .lk.drop{transform:translate(-50%,260%) rotate(30deg);opacity:0}'+
'#reveal .lk .sh{transition:transform .25s cubic-bezier(.3,1.6,.5,1)}'+
'#reveal .lk.pop .sh{transform:translateY(-14px)}'+
'#reveal .sp{position:relative;z-index:5;background:rgba(3,14,26,.82);border:1px solid var(--line-d);padding:24px 28px}'+
'#reveal .sp .h{font-family:var(--mono);font-size:12px;letter-spacing:.3em;color:var(--line);margin-bottom:10px}'+
'#reveal .sp p{margin:0 0 12px;font-size:clamp(15px,1.7vw,19px);line-height:1.8;color:#e8f8ff;opacity:0;transform:translateY(10px);transition:all .6s}'+
'#reveal .sp p.on{opacity:1;transform:none}'+
'#reveal .sp p b{color:var(--warn)}'+
'#reveal .rb{display:none;margin-top:10px}'+
'#reveal .burst{position:absolute;inset:0;z-index:4;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 45%,rgba(255,240,200,.95),rgba(255,200,120,.35) 35%,rgba(255,200,120,0) 70%)}'+
'#reveal .cab.open .burst{animation:rvBurst 1.4s ease-out}'+
'@keyframes rvBurst{0%{opacity:0}12%{opacity:1}100%{opacity:0}}'+
'#reveal.shk{animation:rvShk .5s}'+
'@keyframes rvShk{0%,100%{transform:none}20%{transform:translate(-10px,6px)}40%{transform:translate(9px,-7px)}60%{transform:translate(-6px,4px)}80%{transform:translate(4px,-3px)}}'+
'#arrest{position:fixed;inset:0;z-index:170;background:#000;display:none}#arrest.show{display:block}#arrest video{width:100%;height:100%;object-fit:contain;background:#000}#arrest .sk{position:absolute;right:20px;top:18px;z-index:2;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.5);color:#fff;font-size:14px;padding:8px 14px;cursor:pointer;font-family:var(--mono);letter-spacing:.1em}#arrest .pl{position:absolute;inset:0;display:none;align-items:center;justify-content:center}#arrest .pl button{font-family:var(--kr);font-weight:900;font-size:20px;padding:16px 26px;border:0;background:#ff3b5c;color:#fff;cursor:pointer}'+
'#reveal .tap{position:absolute;right:18px;bottom:12px;font-family:var(--mono);font-size:11px;color:var(--dim);letter-spacing:.15em}'+
'@media (max-width:820px) and (orientation:portrait){#reveal .rw{grid-template-columns:1fr;align-content:center;gap:3%}#reveal .cab{width:min(56%,calc(38vh*4/5.4))}}';
var stl=document.createElement('style'); stl.textContent=css; document.head.appendChild(stl);

/* 증거 요약 (CH.2~CH.4에서 밝혀낸 것) */
var EVID=[
  ['EVIDENCE ① · 머플러 (CH.2)','보존함을 감싼 침입자의 머플러 라벨: <i>아크릴 100%</i> · 물세탁 금지 · 염소표백 금지 · 저온 다림질'],
  ['EVIDENCE ② · 음료 (CH.3)','침입자가 마신 음료: <i>당류 0g</i> + <i>고카페인이 아님</i> (1mL당 카페인 0.15mg 미만)'],
  ['EVIDENCE ③ · 도주 경로 (CH.4)','<i>가정실 뒷문</i> → 다용도실 → 주방 → 거실 → 침실 → <i>발코니 비상계단</i>. 불 꺼진 체험실을 헤매지 않고 빠져나갔다.']
];
/* 용의자 4명 (가상 인물). ok: 범인, why: 틀렸을 때 맞지 않는 증거 */
var SUSPECTS=[
  {nm:'한기찬', rl:'음료 회사 \'썬더킥\' 마케팅 팀장', tint:'#7a2b2b',
   m:'울 50% · 아크릴 50% 체크 머플러', d:'자사 \'썬더킥 에너지\' 250mL 1캔 · 당류 0g · 1회 제공량(50mL)당 카페인 20mg', a:'지난달 시음 행사 때 받은 가정실 뒷문 출입증을 아직 가지고 있다',
   mo:'동기: 고발 자료가 나가면 썬더킥 광고가 중단될 수 있다', why:'EVIDENCE ①·② 와 맞지 않는다. 머플러 섬유 성분을 다시 보고, 카페인을 1mL당으로 바꿔 계산해 보라.'},
  {nm:'민도현', rl:'학교 자판기 음료 납품업체 \'도현유통\' 대표', tint:'#2b4a7a', ok:true,
   m:'아크릴 100% 회색 머플러 (겨울 내내 같은 것)', d:'레몬 탄산수 500mL · 당류 0g · 카페인 0mg', a:'매주 가정실 뒷문으로 다용도실에 음료 상자를 넣고, 체험실 발코니 비상계단으로 빈 상자를 내린다',
   mo:'동기: 고발 자료가 학교에 제출되면 자판기 납품 계약이 끊긴다'},
  {nm:'서하린', rl:'방과후 요리 교실 강사', tint:'#3f6b3a',
   m:'울 100% 베이지 머플러', d:'무가당 보리차 500mL · 당류 0g · 카페인 0mg', a:'방과후 수업 때문에 가정실 뒷문 열쇠가 있고 주거 체험실도 자주 쓴다',
   mo:'동기: 동아리가 요리 교실 간식 음료도 조사했다', why:'EVIDENCE ① 과 맞지 않는다. 침입자 머플러의 섬유 성분을 다시 보라.'},
  {nm:'오준석', rl:'경쟁 음료 회사 영업 사원', tint:'#6b5a2a',
   m:'아크릴 100% 남색 머플러', d:'제로 콜라 355mL 1캔 · 당류 0g · 카페인 34mg', a:'학교에는 정문 안내실 방문증으로만 왔다. 가정실과 주거 체험실에는 들어가 본 적이 없다',
   mo:'동기: 고발 자료에 자기 회사 음료도 들어 있을지 모른다', why:'EVIDENCE ③ 과 맞지 않는다. 침입자는 어디로 들어와 어떻게 빠져나갔는가?'}
];

function showSuspects(){
  var ov=document.getElementById('susp'); if(!ov){ ov=document.createElement('div'); ov.id='susp'; document.body.appendChild(ov); }
  st.excl=st.excl||[]; var sel=-1;
  var h='<div class="sw"><div class="stag">FINAL // IDENTIFY THE INTRUDER</div><h2>캐비닛을 노린 사람은 누구인가</h2>'+
    '<p class="lead">가정실 캐비닛에는 우리 학교 소비자 동아리가 모은 <b style="color:var(--warn)">음료 표시 고발 자료</b>가 있다. 이 자료가 나가면 손해를 보는 사람은 넷. 모두 동기가 있다. <b style="color:var(--warn)">동기가 아니라 증거</b>로 가려내라. 세 증거와 <b>모두</b> 맞는 사람이 범인이다. <b style="color:var(--bad)">지목 기회는 2번</b>, 두 번 모두 틀리면 <b style="color:var(--bad)">가정실 탈출 실패</b>다.</p>'+
    '<div class="ev">'+EVID.map(function(e){ return '<div><b>'+e[0]+'</b>'+e[1]+'</div>'; }).join('')+'</div><div class="cards">';
  SUSPECTS.forEach(function(s,i){
    h+='<div class="cd'+(st.excl.indexOf(i)>=0?' out':'')+'" data-i="'+i+'"><div class="no">'+'①②③④'[i]+'</div>'+'<img src="img/s'+(i+1)+'.jpg" alt="'+s.nm+'">'+
      '<div class="nm">'+s.nm+'</div><div class="rl">'+s.rl+'</div>'+
      '<div class="f"><span>MUFFLER</span>'+s.m+'</div><div class="f"><span>DRINK</span>'+s.d+'</div><div class="f"><span>ACCESS</span>'+s.a+'</div>'+
      '<div class="mo">'+s.mo+'</div><div class="x"><b>증거 불일치</b><small>'+(s.why||'')+'</small></div></div>';
  });
  h+='</div><div class="bar2"><button class="btn" id="accuse" disabled>이 사람을 범인으로 지목한다 ▶</button><div class="fb2" id="sfb">카드를 눌러 용의자를 고르세요.</div></div></div>';
  ov.innerHTML=h; ov.classList.add('show'); ov.scrollTop=0;
  var fitS=function(){ var sw=ov.querySelector('.sw'); if(sw) fitZoom(sw,innerHeight,innerWidth,1.25,.3); }; fitS(); window.onresize=fitS;
  if(st.excl.length===1){ $('sfb').className='fb2 bad'; $('sfb').textContent='남은 지목 기회 1번. 세 증거를 다시 겹쳐 보라.'; }
  $('mtag').textContent='FINAL // IDENTIFY'; $('mtitle').textContent='범인 지목';
  $('msg').innerHTML='<p>네 개의 흔적을 모두 읽었다. 이제 증거를 겹쳐 범인을 가려낼 차례다.</p>'; $('act').innerHTML='';
  log('suspect lineup opened','w');
  [].forEach.call(ov.querySelectorAll('.cd'),function(cd){ cd.onclick=function(){ var i=+cd.getAttribute('data-i'); if(st.excl.indexOf(i)>=0) return;
    sfx('key'); sel=i; [].forEach.call(ov.querySelectorAll('.cd'),function(x){ x.classList.remove('sel'); }); cd.classList.add('sel');
    $('accuse').disabled=false; $('sfb').className='fb2'; $('sfb').textContent=SUSPECTS[i].nm+'을(를) 골랐다. 세 증거와 모두 맞는지 확인하고 지목하라.'; }; });
  $('accuse').onclick=function(){ if(sel<0) return; var s=SUSPECTS[sel];
    if(s.ok){ st.accused='ok'; saveS(); sfx('ok'); log('intruder identified: '+s.nm,'ok'); ov.classList.remove('show'); ov.innerHTML=''; playReveal(function(){ playArrest(function(){ render(); }); }); return; }
    st.wrong[4]=(st.wrong[4]||0)+1; st.excl.push(sel); saveS(); sfx('bad'); log('accusation rejected: '+s.nm,'bad');
    var cd=ov.querySelector('.cd[data-i="'+sel+'"]'); cd.classList.remove('sel'); cd.classList.add('out'); sel=-1; $('accuse').disabled=true;
    if(st.excl.length>=2){ st.accused='fail'; saveS(); log('intruder not identified · escape failed','bad');
      $('sfb').className='fb2 bad'; $('sfb').textContent='두 번 모두 증거와 맞지 않는다. 수사 종료.';
      Array.prototype.forEach.call(ov.querySelectorAll('.cd'),function(x){ x.onclick=null; });
      setTimeout(function(){ ov.classList.remove('show'); ov.innerHTML=''; playFail(function(){ render(); }); },1800); return; }
    $('sfb').className='fb2 bad'; $('sfb').textContent='증거와 맞지 않는다. 남은 지목 기회 1번. 세 증거를 다시 겹쳐 보라.'; };
}

function lockSVG(){ return '<svg viewBox="0 0 60 80" width="100%"><path class="sh" d="M14 34 V20 a16 16 0 0 1 32 0 V34" fill="none" stroke="#a9b1b3" stroke-width="7"/><rect x="2" y="30" width="56" height="48" rx="8" fill="#d9b45c" stroke="#5e4413" stroke-width="2"/><rect x="9" y="42" width="42" height="18" fill="#1a1408"/><text x="30" y="56" text-anchor="middle" font-size="13" font-weight="900" fill="#f1eee6" font-family="monospace" letter-spacing="1">0514</text></svg>'; }
function playReveal(done,preview){
  var ov=document.getElementById('reveal'); if(!ov){ ov=document.createElement('div'); ov.id='reveal'; document.body.appendChild(ov); }
  var cols=['#5b2b26','#23384f','#6b5a2a','#2e4a35'], sh='';
  for(var k=0;k<3;k++){ sh+='<div class="shelf">'; for(var j=0;j<6;j++) sh+='<i style="background:'+cols[(j+k)%4]+'"></i>'; sh+='</div>'; }
  ov.innerHTML='<div class="rw"><div class="cab" id="rcab"><div class="in">'+sh+'</div>'+
    '<div class="doc" id="rdoc"><img src="img/s2.jpg" alt="민도현" style="float:right;width:28%;margin:0 0 6px 8px;border-radius:6px;border:2px solid #7a1c16"><h4>음료 표시 고발 자료</h4>소비자 동아리 조사 보고서 · 1쪽<br>대상: 자판기 음료 <b>\'썬더킥 에너지\'</b><br>문제: 50mL당 카페인 20mg으로 표시<br>→ 1캔 250mL = 100mg, <b>고카페인</b><br>납품: <b>도현유통 대표 민도현</b><div class="stamp" id="rst">범인 확정</div></div>'+
    '<div class="dr l"><div class="lv"></div><div class="nt">가정실<br><small>자료 보관 05</small></div><div class="hd"></div></div><div class="dr r"><div class="lv"></div><div class="hd"></div></div>'+
    '<div class="lk" id="rlk">'+lockSVG()+'</div><div class="burst"></div></div>'+
    '<div class="sp"><div class="h">CASE CLOSED // 캐비닛 봉인 해제</div><div id="rtx">'+
    '<p>지목 완료. 범인은 <b>민도현</b>, 학교 자판기 음료 납품업체 대표다.</p>'+
    '<p>캐비닛 안, 소비자 동아리의 <b>음료 표시 고발 자료</b>는 무사했다. 첫 장에 그의 회사가 납품하는 음료가 적혀 있다.</p>'+
    '<p>1회 제공량 50mL당 카페인 20mg. 작아 보이는 숫자지만 1캔을 다 마시면 100mg, <b>고카페인</b>이다. 기준을 바꿔 적어 숫자를 작게 보이게 한 것이다.</p>'+
    '<p>자료가 학교에 제출되면 납품 계약이 끊긴다. 그래서 그는 밤에 가정실 캐비닛을 열었다.</p>'+
    '<p>그런데 텀블러 속 그의 음료는 <b>당류 0g · 카페인 0mg</b> 탄산수였다. 그는 자기가 파는 음료의 라벨을 누구보다 잘 읽고 있었다.</p>'+
    '</div><div class="rb" id="rb"><button class="btn" id="rbtn">'+(preview?'미리 보기 닫기':'🚨 검거 작전 개시 ▶')+'</button></div></div></div><div class="tap">화면을 누르면 빨리 넘어가요</div>';
  ov.classList.add('show');
  (function(){ var sp=ov.querySelector('.sp'), ps=sp.querySelectorAll('p'), rb=document.getElementById('rb'); [].forEach.call(ps,function(p){ p.style.transition='none'; p.classList.add('on'); }); rb.style.display='block';
    var portrait=innerWidth<=820&&innerHeight>innerWidth, cab=document.getElementById('rcab');
    fitZoom(sp, portrait? innerHeight-cab.getBoundingClientRect().height-40 : innerHeight*.92, 0, 1.15, .4);
    [].forEach.call(ps,function(p){ p.classList.remove('on'); void p.offsetWidth; p.style.transition=''; }); rb.style.display='none'; })();
  var T=[], fast=false, P=[].slice.call(ov.querySelectorAll('#rtx p'));
  function at(ms,f){ T.push(setTimeout(f,ms)); }
  function lineAt(i){ return 3600+i*1500; }
  at(500,function(){ document.getElementById('rlk').classList.add('pop'); tone(1200,.05); tone(300,.12,'square',.05); });
  at(1100,function(){ document.getElementById('rlk').classList.add('drop'); tone(140,.25,'sawtooth',.04); });
  at(1600,function(){ document.getElementById('rcab').classList.add('open'); ov.classList.remove('shk'); void ov.offsetWidth; ov.classList.add('shk'); tone(70,.6,'sawtooth',.07); tone(220,.9,'triangle',.04); try{ var a=ac(); if(a){ var n=a.sampleRate*.5,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0); for(var i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3); var s=a.createBufferSource(),g=a.createGain(); g.gain.value=.25; s.buffer=b; s.connect(g); g.connect(a.destination); s.start(); } }catch(e){} });
  at(2700,function(){ document.getElementById('rdoc').classList.add('on'); });
  at(3300,function(){ document.getElementById('rst').classList.add('on'); tone(90,.3,'square',.06); });
  P.forEach(function(p,i){ at(lineAt(i),function(){ p.classList.add('on'); }); });
  at(lineAt(P.length)-600,finishAnim);
  function finishAnim(){ T.forEach(clearTimeout); T=[]; ov.onclick=null;
    ['rlk'].forEach(function(id){ var e=document.getElementById(id); if(e) e.classList.add('pop','drop'); });
    var c=document.getElementById('rcab'); if(c) c.classList.add('open'); var d=document.getElementById('rdoc'); if(d) d.classList.add('on'); var s=document.getElementById('rst'); if(s) s.classList.add('on');
    P.forEach(function(p){ p.classList.add('on'); });
    document.getElementById('rb').style.display='block';
    document.getElementById('rbtn').onclick=function(){ ov.classList.remove('show'); ov.innerHTML=''; if(done) done(); }; }
  ov.onclick=function(e){ if(e.target&&e.target.id==='rbtn') return; if(!fast){ fast=true; finishAnim(); } };
}
window.playReveal=playReveal; window.showSuspects=showSuspects;
/* ---------- 검거 장면 영상 (arrest.mp4) · 못 불러오면 그냥 넘어감 ---------- */
function playArrest(done){
  var ov=document.getElementById('arrest'); if(!ov){ ov=document.createElement('div'); ov.id='arrest'; document.body.appendChild(ov); }
  ov.innerHTML='<video playsinline preload="auto" src="arrest.mp4?v=5"></video><button class="sk" id="arSk">SKIP ▶▶</button><div class="pl" id="arPl"><button id="arGo">▶ 검거 장면 보기</button></div>';
  ov.classList.add('show'); var v=ov.querySelector('video'), ended=false, wasBGM=window.BGM&&BGM.on;
  try{ if(wasBGM&&window.bgmStop) bgmStop(); }catch(e){}
  function fin(){ if(ended) return; ended=true; try{ v.pause(); }catch(e){} ov.classList.remove('show'); ov.innerHTML=''; try{ if(wasBGM&&window.bgmStart) bgmStart(); }catch(e){} if(done) done(); }
  v.onended=fin; v.onerror=fin; document.getElementById('arSk').onclick=fin;
  var p=v.play(); if(p&&p.catch) p.catch(function(err){ if(err&&err.name==='NotAllowedError'){ var pl=document.getElementById('arPl'); pl.style.display='flex'; document.getElementById('arGo').onclick=function(){ pl.style.display='none'; v.play().catch(fin); }; } else fin(); });
}
window.playArrest=playArrest;

/* ---------- 탈출 실패 화면 ---------- */
var css2=''+
'#efail,#cert{position:fixed;inset:0;z-index:160;display:none;overflow:auto;font-family:var(--kr)}'+
'#efail.show,#cert.show{display:flex;align-items:center;justify-content:center}'+
'#efail{background:radial-gradient(ellipse at 50% 40%,#3a0610,#0a0103 70%)}'+
'#efail .fw{max-width:760px;padding:30px;text-align:center}'+
'#efail .ft{font-family:var(--disp);font-weight:900;font-size:clamp(30px,6vw,70px);letter-spacing:.1em;white-space:nowrap;color:#ff3b5c;text-shadow:0 0 26px rgba(255,40,80,.8);animation:efBlink 1.1s steps(2) 3}'+
'#efail .fk{font-size:clamp(24px,3.4vw,36px);font-weight:900;color:#fff;margin:6px 0 18px}'+
'#efail p{font-size:clamp(15px,1.8vw,19px);line-height:1.8;color:#ffd9de;margin:0 0 10px;opacity:0;animation:cRise .8s forwards}'+
'#efail .lockd{font-size:64px;margin:8px 0;filter:drop-shadow(0 0 16px rgba(255,60,90,.7))}'+
'#efail button{margin-top:14px;font-family:var(--kr);font-weight:900;font-size:17px;padding:14px 24px;border:0;background:#ff3b5c;color:#fff;cursor:pointer;opacity:0;animation:cRise .8s 3.4s forwards}'+
'@keyframes efBlink{50%{opacity:.25}}'+
'#cert{background:rgba(2,6,12,.88);padding:16px}'+
'#cert .pp{position:relative;width:min(720px,calc(100vw - 24px));background:#fbf6e8;color:#2a2116;padding:clamp(22px,4vw,46px);box-shadow:0 20px 60px rgba(0,0,0,.6);font-family:"Noto Serif KR","Batang",serif;animation:cRise .8s both}'+
'#cert .pp:before{content:"";position:absolute;inset:12px;border:3px double #b58a3a;pointer-events:none}'+
'#cert.fail .pp:before{border-color:#8a2a2a}'+
'#cert .no{font-size:13px;color:#7a6a50}'+
'#cert h2{text-align:center;font-size:clamp(34px,5.4vw,52px);letter-spacing:.5em;margin:10px 0 18px;padding-left:.5em;color:#3a2a10}'+
'#cert.fail h2{color:#7a1c16;letter-spacing:.25em;padding-left:.25em}'+
'#cert .who{font-size:clamp(16px,2vw,20px);margin:0 0 14px;line-height:1.7}'+
'#cert .who b{font-size:1.15em}'+
'#cert .bd{font-size:clamp(15px,1.8vw,18px);line-height:1.95;margin:0 0 14px;word-break:keep-all}'+
'#cert ul{margin:0 0 14px;padding-left:1.2em;font-size:clamp(14px,1.6vw,16px);line-height:1.8}'+
'#cert .st{font-family:var(--mono);font-size:12px;color:#7a6a50;margin-bottom:16px}'+
'#cert .dt{text-align:center;font-size:16px;margin:14px 0 6px}'+
'#cert .sg{text-align:center;font-size:clamp(18px,2.2vw,22px);font-weight:900;position:relative}'+
'#cert .seal{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;border:3px solid #c62828;color:#c62828;font-size:13px;font-weight:900;line-height:1.2;transform:rotate(-12deg);margin-left:10px;vertical-align:middle;font-family:var(--kr)}'+
'#cert .bt{display:flex;gap:10px;justify-content:center;margin-top:16px}'+
'#cert .bt button{font-family:var(--kr);font-weight:900;font-size:15px;padding:12px 20px;border:0;background:#2a2116;color:#fbf6e8;cursor:pointer}'+
'#cert .tip{text-align:center;font-family:var(--kr);font-size:12px;color:#8a7a60;margin-top:8px}';
var stl2=document.createElement('style'); stl2.textContent=css2; document.head.appendChild(stl2);
function playFail(done){
  var ov=document.getElementById('efail'); if(!ov){ ov=document.createElement('div'); ov.id='efail'; document.body.appendChild(ov); }
  ov.innerHTML='<div class="fw"><div class="ft">ESCAPE FAILED</div><div class="fk">가정실 탈출 실패</div><div class="lockd">🔒</div>'+
    '<p style="animation-delay:.9s">두 번의 지목이 모두 증거와 맞지 않았다.</p>'+
    '<p style="animation-delay:1.7s">캐비닛은 다시 봉인되었고, 범인은 아직 이 학교 어딘가에 있다.</p>'+
    '<p style="animation-delay:2.5s">감식반장이 너희를 기다리고 있다.</p>'+
    '<button id="efbtn">감식반장 보고 듣기 ▶</button></div>';
  ov.classList.add('show'); fitZoom(ov.querySelector('.fw'),innerHeight-10,innerWidth-10,1,.35); sfx('bad'); setTimeout(function(){ tone(110,.8,'sawtooth',.05); },300);
  document.getElementById('efbtn').onclick=function(){ ov.classList.remove('show'); ov.innerHTML=''; if(done) done(); };
}
window.playFail=playFail;

/* ---------- 승진 임명장 / 재교육 통지서 ---------- */
function showCert(kind,done){
  var fail=kind?kind==='fail':st.accused==='fail';
  var ov=document.getElementById('cert'); if(!ov){ ov=document.createElement('div'); ov.id='cert'; document.body.appendChild(ov); }
  var s=Math.floor(((st.end||Date.now())-(st.start||Date.now()))/1000), w=(st.wrong||[]).reduce(function(a,b){return a+(b||0)},0), hn=(st.hint||[]).reduce(function(a,b){return a+(b||0)},0);
  var d=new Date(), ds=d.getFullYear()+'년 '+(d.getMonth()+1)+'월 '+d.getDate()+'일';
  var who='<b>'+(st.cls||'○')+'반 '+(st.grp||'○')+'모둠</b> 감식관 일동';
  var h='<div class="pp"><div class="no">'+(fail?'KCSI 재교육 제05-14호':'KCSI 임명 제05-14호')+'</div><h2>'+(fail?'재교육 통지서':'임명장')+'</h2>'+
    '<div class="who">소속 · KCSI ZONE E 잔류 성분 분석실<br>성명 · '+who+'</div>';
  if(!fail) h+='<div class="bd">위 감식관들은 「가정실 캐비닛 침입 사건」에서 손수건의 보이지 않는 얼룩, 머플러의 세탁 라벨, 음료의 영양정보, 주거 공간의 동선을 끝까지 읽어 내고, 세 증거를 겹쳐 범인을 밝혀냈습니다. 그 공을 높이 사 <b>KCSI 수석 감식관</b>으로 승진 임명합니다.</div>';
  else h+='<div class="bd">위 감식관들은 「가정실 캐비닛 침입 사건」에서 흔적 하나하나는 끝까지 읽어 냈으나, 증거를 겹쳐 범인을 가려내는 데에는 이르지 못하였습니다. 이에 <b>가정실 탈출 실패</b>를 통지하며, 아래 과제를 더 연구한 뒤 다음 사건에 다시 출동할 것을 명합니다.</div>'+
    '<ul><li>범인은 동기가 아니라 <b>증거</b>로 가린다. 세 증거와 <b>모두</b> 맞는 사람만 범인이다.</li><li>섬유는 라벨의 <b>성분 표시</b>로 확인한다. (울과 아크릴은 다른 섬유)</li><li>카페인은 반드시 <b>1mL당</b>으로 바꿔 비교한다.</li><li>집의 구조를 아는 사람만 불 꺼진 집을 빠져나갈 수 있다.</li></ul>';
  h+='<div class="st">감식 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 오답 '+w+'회 · 힌트 '+hn+'회</div>'+
    '<div class="dt">'+ds+'</div><div class="sg">KCSI 감식반장<span class="seal">'+(fail?'재교육<br>요망':'KCSI<br>승인')+'</span></div>'+
    '<div class="bt"><button id="certX">닫기</button></div><div class="tip">화면을 캡처해 두면 기념으로 남길 수 있어요.</div></div>';
  ov.className=fail?'fail show':'show'; ov.innerHTML=h; fitZoom(ov.querySelector('.pp'),innerHeight-40,innerWidth-24,1,.3); sfx(fail?'bad':'ok');
  document.getElementById('certX').onclick=function(){ ov.className=''; ov.innerHTML=''; if(done) done(); };
}
window.showCert=showCert;

/* ---------- 흐름 연결: CH.4 뒤 → 용의자 지목 → (정답) 캐비닛 공개 → 완료 화면 + 감식반장 엔딩 ---------- */
var _fin=finale;
finale=function(){
  if(!st.accused && (st.excl||[]).length>=2){ st.accused='fail'; saveS(); }
  if(!st.accused) return showSuspects();
  _fin();
  var fail=st.accused==='fail';
  if(fail){ $('mtag').textContent='ESCAPE FAILED'; $('mtitle').textContent='가정실 탈출 실패';
    var p=$('msg').querySelector('p'); if(p) p.innerHTML='흔적은 모두 읽어 냈지만, 두 번의 지목이 모두 빗나갔다. 캐비닛은 다시 봉인되었다.'; }
  $('act').insertAdjacentHTML('beforeend','<div style="margin-top:12px"><button class="btn" id="certBtn">'+(fail?'📜 재교육 통지서 보기':'🏅 승진 임명장 보기')+'</button></div>');
  $('certBtn').onclick=function(){ showCert(); };
};
var _btc=buildTC;
buildTC=function(){
  _btc();
  var tb=document.querySelector('#tc-ans table'); if(tb) (tb.tBodies[0]||tb).insertAdjacentHTML('beforeend','<tr><td>최종<br>범인 지목</td><td class="ans">② 민도현</td><td>세 증거와 모두 맞는 사람: ① 머플러 아크릴 100% · ② 당류 0g, 카페인 0mg · ③ 가정실 뒷문 납품, 발코니 비상계단 사용<br><span class="dim">지목 기회 2번: 2번 안에 맞히면 승진 임명장, 2번 모두 틀리면 「가정실 탈출 실패」 → 재교육 통지서(범인 비공개). 함정: ① 한기찬(울 섞인 머플러, 50mL당 20mg → 1mL당 0.4mg 고카페인) · ③ 서하린(울 100%) · ④ 오준석(34÷355 ≈ 0.096mg으로 음료는 맞지만 체험실 출입 없음). 틀리면 그 카드에 맞지 않는 증거가 표시되고 오답 1회로 기록</span></td></tr>');
  var c=document.getElementById('tc-ctrl'); if(!c) return;
  var ob=document.getElementById('tcOutro'), row=ob&&ob.parentNode;
  if(row){ row.insertAdjacentHTML('beforeend','<button class="tb g" id="tcReveal">범인 공개 미리 보기</button>');
    document.getElementById('tcReveal').onclick=function(){ hideTC(); playReveal(function(){ playArrest(function(){ showTC(); }); },true); };
    row.insertAdjacentHTML('beforeend','<button class="tb g" id="tcCertOk">승진 임명장 미리 보기</button><button class="tb g" id="tcCertNo">탈출 실패 · 통지서 미리 보기</button>');
    document.getElementById('tcCertOk').onclick=function(){ hideTC(); showCert('ok',function(){ showTC(); }); };
    document.getElementById('tcCertNo').onclick=function(){ hideTC(); playFail(function(){ showCert('fail',function(){ showTC(); }); }); }; }
};
})();