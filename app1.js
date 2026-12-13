/* ======================= CONFIG ======================= */
var BOOT_LINES = [
  ['KCSI FORENSIC OS v3.2.1  (c) Korea Cyber Science Investigation',''],
  ['> mounting /zone-e/residue-lab ............','ok'],
  ['> loading module: fiber_uv_scanner ........','ok'],
  ['> loading module: nutrition_crossmatch ....','ok'],
  ['> linking case file 05-14 (잔류 성분 감식) ','ok'],
  ['> power grid: EMERGENCY (23:02 blackout logged)','w'],
  ['> awaiting investigator authentication ...','']
];
var BRIEFING = [
  '오늘 당신은 <span class="hl">잔류 성분 감식관</span>이 되었다. ROOM 05 가정실, 잔류 성분 분석실에 온 것을 환영한다.',
  '어젯밤 23시경 침입자는 가정실 <span class="hl">캐비닛</span>을 열다 비상벨이 울리자 급히 도망치며 <span class="hl">손수건</span>과 <span class="hl">보온 텀블러</span>를 떨어뜨렸다.',
  '캐비닛에는 우리 학교 소비자 동아리가 모은 <span class="hl">음료 표시 고발 자료</span>가 보관되어 있다. 침입자는 이 자료를 노렸다.',
  '손수건에는 맨눈에 보이지 않는 얼룩이, 텀블러에는 마시다 남은 음료가 남아 있다. 텀블러는 머플러로 감싼 증거 보존함에 봉인되어 있다.',
  '<span class="hl">MISSION 05 · 흔적을 읽어 침입자를 밝혀라.</span> 얼룩 → 세탁 라벨 → 음료 → 도주 경로 순서로 감식하고, 단계마다 찾은 코드를 <span class="hl">이 단말기</span>에 입력한다. 마지막에는 증거를 겹쳐 <span class="hl">용의자 4명 중 범인을 지목</span>한다.',
  '감식관의 메모: “옷과 음식에 남은 흔적은 거짓말을 하지 않는다. 라벨과 영양정보는 끝까지 읽어라.”'
];
var MISSIONS = [
  { code:'CH.1', tag:'CH.1 // UV FIBER FORENSICS', title:'보이지 않는 얼룩', track:'보이지 않는 얼룩',
    lines:['분석대 위 손수건은 맨눈으로 보면 깨끗하다.','그러나 UV 스캐너로 비추면 숨은 얼룩 ㉠~㉣이 드러난다.',
           '<span class="hl">UV 스캐너</span>로 손수건 카드를 비추고, 섬유 감식반 매뉴얼에서 얼룩마다 알맞은 제거법 번호를 찾아라. 쓰면 안 되는 제거법도 섞여 있다.',
           '제거법 번호를 <span class="hl">얼룩 번호 순서(㉠ → ㉡ → ㉢ → ㉣)대로</span> 이어 입력하라.'],
    uv:true, answer:'3524', ok:'정답. 손수건 얼룩 감식 완료. 다음 유류품을 확인하라.' },
  { code:'CH.2', tag:'CH.2 // FIBER EVIDENCE SEAL', title:'증거 보존함을 열어라', track:'증거 보존함을 열어라',
    lines:['텀블러는 증거 보존함에 봉인되어 있고, 보존함은 머플러로 감싸져 있다.','보존함을 감싼 <span class="hl">머플러의 세탁 라벨</span>을 찾아 기호의 <span class="hl">뜻을 해석</span>하라. 감식 규정 제5조 <span class="hl">관리 지시서</span>의 질문마다 라벨이 허락하는 관리 방법을 골라, 질문 순서대로 번호를 잇는다.','<span class="hl">라벨에 기호가 없는 질문은 건너뛴다.</span> 라벨에 적힌 섬유 성분도 판단의 근거가 된다.',
           '<span class="hl">자물쇠를 먼저 직접 열고</span>, 연 그 번호를 이 단말기에도 입력해야 다음 지시가 열린다.'],
    lock:true, answer:'408', ok:'보존함 개봉 확인! 물세탁 금지 → 드라이클리닝, 염소표백 금지, 아크릴은 열에 약해 저온 다림질. 보존함 안의 증거물(잔여액 분석 결과서 · 음료 표본 6개)을 모두 꺼내라.' },
  { code:'CH.3', tag:'CH.3 // RESIDUE CROSS-MATCH', title:'침입자가 마신 음료', track:'침입자가 마신 음료',
    lines:['보존함 속 <span class="hl">잔여액 분석 결과서</span>와 <span class="hl">음료 표본 6개</span>를 꺼내라. 결과서에 적힌 침입자 음료의 조건은 두 가지다.',
           '<span class="hl">조건 1 · 당류 0g</span> &nbsp; <span class="hl">조건 2 · 고카페인이 아님</span> — 고카페인 = 1mL당 카페인 0.15mg 이상. 그러니까 <span class="hl">1mL당 카페인이 0.15mg보다 적어야</span> 한다.',
           '표본마다 영양정보 기준(100mL당 · 1캔당 · 1회 제공량당 · 총 내용량당)이 다르다. <span class="hl">카페인(mg) ÷ 기준량(mL)</span>으로 모두 1mL당으로 바꿔라. 예) 100mL에 카페인 20mg → 20 ÷ 100 = 0.2mg → 고카페인(탈락)',
           '<span class="hl">두 조건을 모두 통과하는 표본</span>을 찾아라. 그 표본들에서 찾아낸 <span class="hl">4자리 숫자</span>를 <span class="hl">이 단말기</span>에 입력하라.'],
    answer:'4171', ok:'정답! 침입자가 마신 음료를 밝혀냈다. 남은 단서는 하나, 침입자가 빠져나간 길이다.' },
  { code:'CH.4', tag:'CH.4 // ESCAPE ROUTE', title:'침입자가 빠져나간 길', track:'침입자가 빠져나간 길',
    lines:['침입자는 가정실 뒷문과 이어진 <span class="hl">주거 체험실</span>(실제 크기의 모형 집)을 지나 달아났다. 체험실 바닥에 침입자의 발자국이 남아 있지만 <span class="hl">맨눈에는 보이지 않는다</span>. 평면도를 열고 <span class="hl">족적 현출 시약</span>을 뿌려라.',
           '<span class="hl">평면도</span>에는 방 이름이 없다. <span class="hl">가구 기호</span>로 방을 알아내고, <span class="hl">문 기호</span>를 따라 발자국을 쫓아라.',
           '침입자가 지나간 방을 순서대로, 그 방이 어떤 공간인지 <span class="hl">A 개인 생활 · B 공동 생활 · C 가사 작업 · D 생리 위생</span> 중에서 골라 이어 입력하라. <span class="hl">들어갔다가 되돌아 나온 방</span>은 도주 경로가 아니다.'],
    plan:true, answer:'CCBA', letters:true, ok:'도주 경로 확인! 다용도실 → 주방 → 거실 → 침실 → 발코니 비상계단. 침입자의 흔적을 모두 읽어 냈다. 이제 용의자를 가려낼 차례다.' }
];
var HINTS = [
  ['얼룩의 색과 느낌(번들거림 · 색깔 · 테두리 · 끈적함)으로 무엇이 묻었는지 먼저 정하세요. 매뉴얼의 [처리 원리]와 [금지 사항]을 함께 읽으면 쓰면 안 되는 방법을 지울 수 있어요.',
   '㉠은 기름, ㉡은 김칫국물, ㉢은 땀, ㉣은 껌이에요. 기름은 세제로, 껌은 굳혀서, 땀은 찬물로 떠올려 보세요. (땀은 뜨거운 물에 굳어요!)'],
  ['라벨 기호 3개가 각각 무엇을 하지 말라는 뜻인지, 어떻게 하라는 뜻인지 먼저 정하세요. 기호에 X 표시가 있으면 금지예요. 지시서 질문 중에는 라벨에 기호가 없는 질문도 하나 있어요.',
   '라벨 기호는 물세탁 금지, 염소표백 금지, 다림질 80~120℃(저온)예요. 말리는 방법(Q3)은 라벨에 기호가 없으니 건너뛰세요. 물에 담그지 못하면 어떻게 세탁할지 떠올려 보세요.'],
  ['두 조건을 모두 통과하는 표본은 2개예요. 통과한 카드에는 숨은 숫자(2자리)가 있으니 카드를 자세히 살펴보세요.',
   '통과한 두 카드의 로고 글자에서 색이 살짝 다른 선만 이어 보세요. 카드 번호가 작은 표본의 숫자를 앞에, 큰 표본의 숫자를 뒤에 붙이면 4자리예요. 예) ①번 카드 숫자 + ④번 카드 숫자 → 네 자리'],
  ['가구 기호로 방을 먼저 정하세요. 침대·옷장은 침실, 싱크대·가스레인지는 주방, 세탁기는 다용도실, 소파·식탁은 거실이에요. 발자국은 문 기호(부채꼴)가 있는 곳으로만 다른 방에 들어가요.',
   '발자국이 들어갔다가 그대로 되돌아 나온 방이 하나 있어요. 그 방과 현관·발코니(출입 공간)는 빼고, 지나간 방 4곳을 순서대로 A~D로 바꿔 이으세요. 빨래·요리는 가사 작업, 가족이 모이는 곳은 공동 생활, 잠자는 곳은 개인 생활이에요.']
];
var COMMON_CALL='<div class="cbox"><div class="ch">▶ 최종 코드 입력 위치</div>'+
 '<div class="cb">가정실 최종 코드(4자리)는 <b>이 단말기가 아니라 공통 수사 앱</b>에 입력합니다.</div>'+
 '<ol><li>모둠 태블릿의 <b>공통 수사 앱(THE UNDERGROUND)</b>으로 돌아간다</li><li>가정실 화면의 입력기 <b>[잔류 성분 분석기]</b>에 4자리를 입력한다</li><li>정답이면 선생님께 <b>정식 증거 #05 봉투</b>를 받는다</li></ol>'+
 '<div class="chint">💡 막히면? 공통 수사 앱 가정실 화면의 <b>[수사 본부 통신]</b> → <b>단계 3 · 침입자가 마신 음료</b>에서 힌트를 열 수 있어요. <span>(1단계 −5점 · 2단계 −10점)</span></div></div>';
var LOCKERS = [ ['손수건','HANDKERCHIEF · UV'], ['증거 보존함','EVIDENCE SEAL · 408'], ['음료 표본 6종','SAMPLES · IN SEAL 408'], ['주거 체험실 평면도','FLOOR PLAN · ESCAPE ROUTE'] ];
/* 얼룩 ㉠~㉣: 손수건 카드(800×600) 위 위치·크기, 감식 문구 (번호 순으로 읽음) */
var STAINS = [
  {k:'㉠', sp:'기역', s:'oil',    x:540, y:425, w:190, c:'#9ff7ff', d:'반투명하게 번들거림. 물이 스며들지 않음. 지방 성분 검출.'},
  {k:'㉡', sp:'니은', s:'kimchi', x:675, y:200, w:130, c:'#ff8a3d', d:'붉은 주황색. 고추 색소·젓갈 성분 검출.'},
  {k:'㉢', sp:'디귿', s:'sweat',  x:375, y:238, w:170, c:'#f7e36b', d:'누런 테두리. 염분·단백질 성분 검출.'},
  {k:'㉣', sp:'리을', s:'gum',    x:175, y:400, w:150, c:'#ff5ad8', d:'섬유 사이에 끈적하게 엉겨 붙음. 고무·당류 성분 검출.'}
];
/* 제한 시간 (20분 · 오프닝 영상이 끝난 순간부터 카운트다운, 끝나도 진행은 막지 않음) */
var LIMIT_SEC=20*60;
/* 공통 수사 앱 안에서 열렸는지 (그때는 공통 앱 타이머를 쓰므로 이 앱 타이머는 숨김) */
var EMBED=false;   // 단독 버전: 다른 페이지 안에 넣어도 자체 타이머·결과 화면 사용
/* 교사용 콘솔 비밀번호 (AGENT 칸의 ADMIN › · 로그인 화면 제목 5번 · 주소 뒤 ?teacher=1) */
var TEACHER_PIN = '1120';
/* 모둠 신분증 색 (1~5모둠) */
var UNIT_COLORS = ['#19e3ff','#33ffa6','#ffcc33','#ff5ad8','#b388ff'];
/* ===================================================== */

var q=new URLSearchParams(location.search), AR=q.get('ar')==='1';
if(q.get('reset')==='1'){ try{localStorage.removeItem('csi-state')}catch(e){} }
var st=loadS()||{step:0,wrong:[0,0,0,0],start:0,cls:'1',grp:'1',done:[]};
while(st.wrong.length<MISSIONS.length) st.wrong.push(0);
/* 공통 수사 앱이 넘겨준 반·모둠 (있으면 그대로 고정) */
var FIX_CLS=(q.get('ucls')||'').replace(/[^1-4]/g,'').slice(0,1), FIX_GRP=(q.get('ugrp')||'').replace(/[^1-5]/g,'').slice(0,1);
if(FIX_CLS&&FIX_GRP){ if(st.start&&(st.cls!==FIX_CLS||st.grp!==FIX_GRP)) st={step:0,wrong:[0,0,0,0],start:0,cls:FIX_CLS,grp:FIX_GRP,done:[]}; st.cls=FIX_CLS; st.grp=FIX_GRP; }
function loadS(){try{return JSON.parse(localStorage.getItem('csi-state'))}catch(e){return null}}
function saveS(){try{localStorage.setItem('csi-state',JSON.stringify(st))}catch(e){}}
function $(i){return document.getElementById(i)}

/* ---------- 소리 ---------- */
var AC=null, lastSay='';
function ac(){ if(!AC){ try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){} } return AC; }
function tone(f,d,type,vol){ var a=ac(); if(!a)return; var o=a.createOscillator(),g=a.createGain(); o.type=type||'square'; o.frequency.value=f; g.gain.value=vol||.035;
  g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+(d||.08)); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime+(d||.08)); }
function sfx(n){ if(n==='key')tone(1400,.04); else if(n==='ok'){tone(880,.1);setTimeout(function(){tone(1320,.18)},110);} else if(n==='bad'){tone(180,.35,'sawtooth',.05);}
  else if(n==='boot')tone(520,.06); else if(n==='scan')tone(300+Math.random()*900,.03,'sine',.03); else if(n==='lock')tone(660,.12,'triangle',.05); }
function strip(h){ var d=document.createElement('div'); d.innerHTML=h; return d.textContent; }
function say(t){ lastSay=t; }   /* 음성 낭독 사용 안 함 (배경음악으로 대체) */
/* ---------- 배경음악 (CSI 분위기 · 실시간 합성, 외부 파일 없음) ---------- */
var BGM={on:true,run:false,t:0,step:0,timer:null,out:null,dly:null,noise:null};
try{ if(localStorage.getItem('csi-bgm')==='off') BGM.on=false; }catch(e){}
function bgmInit(){ var a=ac(); if(!a) return false; if(BGM.out) return true;
  BGM.out=a.createGain(); BGM.out.gain.value=0; BGM.out.connect(a.destination);
  BGM.dly=a.createDelay(1); BGM.dly.delayTime.value=60/96*0.75; var fb=a.createGain(); fb.gain.value=.38; var dg=a.createGain(); dg.gain.value=.5;
  BGM.dly.connect(fb); fb.connect(BGM.dly); BGM.dly.connect(dg); dg.connect(BGM.out);
  var len=Math.floor(a.sampleRate*0.2), nb=a.createBuffer(1,len,a.sampleRate), d=nb.getChannelData(0); for(var i=0;i<len;i++) d[i]=Math.random()*2-1; BGM.noise=nb;
  BGM.pf=a.createBiquadFilter(); BGM.pf.type='lowpass'; BGM.pf.frequency.value=520; BGM.pf.Q.value=4; BGM.pg=a.createGain(); BGM.pg.gain.value=.05;
  BGM.pf.connect(BGM.pg); BGM.pg.connect(BGM.out); BGM.pads=[];
  for(var k=0;k<3;k++){ var o=a.createOscillator(); o.type='sawtooth'; o.detune.value=(k-1)*9; o.frequency.value=147; o.connect(BGM.pf); o.start(); BGM.pads.push(o); }
  var l=a.createOscillator(), lg=a.createGain(); l.frequency.value=.07; lg.gain.value=260; l.connect(lg); lg.connect(BGM.pf.frequency); l.start();
  return true; }
var BGM_ROOT=[38,34,31,33];              // D · Bb · G · A (어두운 단조 진행)
var BGM_ARP=[0,7,12,15,12,7,3,7];
function mtof(m){ return 440*Math.pow(2,(m-69)/12); }
function bNote(t,f,d,type,v,dest,fq){ var a=AC,o=a.createOscillator(),g=a.createGain(); o.type=type; o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+.01); g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  if(fq){ var f2=a.createBiquadFilter(); f2.type='lowpass'; f2.frequency.value=fq; o.connect(f2); f2.connect(g); } else o.connect(g);
  g.connect(dest||BGM.out); o.start(t); o.stop(t+d+.05); }
function bHat(t,v){ var a=AC,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(); s.buffer=BGM.noise; f.type='highpass'; f.frequency.value=7000;
  g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(0.0001,t+.05); s.connect(f); f.connect(g); g.connect(BGM.out); s.start(t); s.stop(t+.06); }
function bKick(t){ var a=AC,o=a.createOscillator(),g=a.createGain(); o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(40,t+.18);
  g.gain.setValueAtTime(.22,t); g.gain.exponentialRampToValueAtTime(0.0001,t+.3); o.connect(g); g.connect(BGM.out); o.start(t); o.stop(t+.32); }
function bgmTick(){ var a=AC, sp=60/96/4;   // 96 BPM, 16분음표
  if(BGM.t < a.currentTime) BGM.t=a.currentTime+.05;   // 탭이 잠시 멈췄다 돌아와도 몰아서 재생하지 않게
  while(BGM.t < a.currentTime+.15){ var t=BGM.t, s=BGM.step, bar=Math.floor(s/16)%16, chord=BGM_ROOT[Math.floor(bar/4)], i=s%16;
    if(i===0){ BGM.pads.forEach(function(o,k){ o.frequency.setTargetAtTime(mtof(chord+12+[0,3,7][k]),t,.4); }); }
    if(i===0||i===8) bKick(t);
    if(i%2===0) bNote(t,mtof(chord),.16,'triangle',.11,null,420);           // 심장 박동 같은 베이스
    bHat(t,(i%4===2)?.05:.018);                                            // 시계 초침 같은 틱
    if(bar>=4 && i%2===1 && Math.floor(s/2)%4!==3) bNote(t,mtof(chord+36+BGM_ARP[(s>>1)%8]),.12,'sine',.035,BGM.dly);   // 전자음 아르페지오(에코)
    if(i===12 && bar%2===1) bNote(t,mtof(chord+48+7),.5,'sine',.02,BGM.dly);  // 소나 핑
    BGM.t+=sp; BGM.step++; } }
function bgmStart(){ if(!BGM.on||BGM.run) return; if(!bgmInit()) return; var a=AC; if(a.state==='suspended') a.resume();
  BGM.run=true; BGM.t=a.currentTime+.1; BGM.out.gain.cancelScheduledValues(a.currentTime); BGM.out.gain.setTargetAtTime(.55,a.currentTime,1.2);
  BGM.timer=setInterval(bgmTick,40); }
function bgmStop(){ if(!BGM.run) return; BGM.run=false; clearInterval(BGM.timer); if(BGM.out) BGM.out.gain.setTargetAtTime(0,AC.currentTime,.25); }
function bgmUI(){ var b=$('bgmBtn'); if(b){ b.textContent=BGM.on?'♪ BGM ON':'♪ BGM OFF'; b.classList.toggle('off',!BGM.on); } }
document.addEventListener('pointerdown',function(){ bgmStart(); },true);   // 브라우저 정책상 첫 터치 때 재생 시작


/* ---------- 라이브 로그 ---------- */
function ts(){ var d=new Date(); return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+':'+('0'+d.getSeconds()).slice(-2); }
function log(t,c){ var L=$('log'); if(!L)return; var e=document.createElement('div'); e.className='e '+(c||''); e.textContent='['+ts()+'] '+t; L.insertBefore(e,L.firstChild); while(L.children.length>60)L.removeChild(L.lastChild); }
var NOISE=['heartbeat ok','sensor array nominal','packet 0x'+'%h'+' synced','fiber db index refreshed','zone-e humidity 41%','uplink latency 12ms','cam feed #2 idle','spectral cache warm'];
setInterval(function(){ if($('app').style.display==='flex'&&Math.random()<.55){ log(NOISE[Math.floor(Math.random()*NOISE.length)].replace('%h',Math.floor(Math.random()*65535).toString(16))); } },2600);

/* ---------- 부팅 ---------- */
function runBoot(){
  var i=0, box=$('tlines');
  (function next(){
    if(i>=BOOT_LINES.length){ $('tbar').style.width='100%'; setTimeout(function(){ $('term').style.display='none'; $('auth').style.display='flex'; setupAuth(); },500); return; }
    var L=BOOT_LINES[i], d=document.createElement('div'); d.className='l'; box.appendChild(d); var s=L[0], k=0;
    var iv=setInterval(function(){ k+=3; d.textContent=s.slice(0,k); if(k>=s.length){ clearInterval(iv);
      if(L[1]==='ok') d.innerHTML+=' <span class="ok">[ OK ]</span>'; if(L[1]==='w') d.innerHTML+=' <span class="w">[ WARN ]</span>';
      sfx('boot'); i++; $('tbar').style.width=(i/BOOT_LINES.length*100)+'%'; setTimeout(next,160); } },14);
  })();
}
// 지문 인증 (길게 누르기 1.2초)
(function(){
  var f=$('finger'), t0=0, raf=0, done=false;
  function down(e){ e.preventDefault(); if(done)return; ac(); t0=Date.now(); f.classList.add('hold'); loop(); }
  function up(){ if(done)return; cancelAnimationFrame(raf); f.classList.remove('hold'); $('ffill').style.height='0'; }
  function loop(){ var p=Math.min(1,(Date.now()-t0)/1200); $('ffill').style.height=(p*100)+'%'; if(p%0.1<0.02)sfx('scan');
    if(p>=1){ done=true; grant(); return; } raf=requestAnimationFrame(loop); }
  f.addEventListener('pointerdown',down); f.addEventListener('pointerup',up); f.addEventListener('pointerleave',up);
})();
function lockUnit(){ if(!(FIX_CLS&&FIX_GRP)) return; $('selCls').value=FIX_CLS; $('selGrp').value=FIX_GRP; $('selCls').disabled=true; $('selGrp').disabled=true;
  var sl=document.querySelector('#auth .sel'); if(sl&&!$('fixNote')){ var d=document.createElement('div'); d.id='fixNote'; d.style.cssText='margin-top:6px;font-size:13px;color:var(--ok);letter-spacing:.05em'; d.textContent='공통 수사 앱에서 확인된 모둠: '+FIX_CLS+'반 '+FIX_GRP+'모둠'; sl.parentNode.insertBefore(d,sl.nextSibling); } }
function setupAuth(){
  lockUnit();
  if(!AR) return; // 데모 모드: 지문 인증 그대로
  $('finger').style.display='none'; $('fhint').style.display='none'; $('selGrp').style.display='none'; $('selGrp').nextElementSibling.style.display='none';
  $('badgeBtn').style.display='inline-block';
  $('badgeBtn').onclick=function(){ ac(); st.cls=$('selCls').value; saveS(); startBadgeScan(); };
}
function fallbackAuth(){ // 카메라 실패 시: 모둠 선택 + 지문
  st.badge=false; stopAR(); $('loginHud').classList.remove('show'); $('boot').style.display='flex';
  $('badgeBtn').style.display='none'; $('finger').style.display='flex'; $('fhint').style.display='block'; $('selGrp').style.display=''; $('selGrp').nextElementSibling.style.display='';
}
function grant(){
  st.cls=$('selCls').value; if(!AR||!st.badge) st.grp=$('selGrp').value; if(!st.start)st.start=Date.now(); saveS();
  $('finger').style.display='none'; $('fhint').style.display='none'; var g=$('granted'); g.style.display='block'; g.classList.add('glitch'); sfx('ok');
  say('수사관 인증 완료.');
  setTimeout(function(){ $('boot').style.display='none'; $('app').style.display='flex'; startApp(); },1600);
}

/* ---------- 메인 ---------- */
var typing=null;
function typeHTML(el,lines,done,preview){
  clearInterval(typing);
  // 글자가 다 나온 최종 모습으로 먼저 크기를 맞춰 두고(보이지 않게) 타이핑 → 중간에 글씨가 커졌다 작아지는 일 없음
  var z=$('dz'); if(z){ z.style.visibility='hidden'; el.innerHTML=lines.map(function(t){return '<p>'+t+'</p>';}).join(''); if(preview!=null) $('act').innerHTML=preview; fitDossier(); if(preview!=null) $('act').innerHTML=''; z.style.visibility=''; }
  el.innerHTML=''; var li=0, ci=0, p=null, plain=lines.map(strip);
  // 시간 기준 타이핑: 태블릿이 잠깐 버벅여도 늦어진 만큼 따라잡아 항상 같은 속도(초당 약 60자)로 나옴 · 글자를 누르면 한 번에 다 나옴
  var MS=16, t0=Date.now(), skip=false, typed=0;
  el.onclick=function(){ skip=true; };
  typing=setInterval(function(){
    var target=skip?1e9:Math.floor((Date.now()-t0)/MS), need=target-typed;
    if(need<=0) return;
    while(need>0 && li<lines.length){
      if(!p){ p=document.createElement('p'); el.appendChild(p); }
      var take=Math.min(need, plain[li].length-ci); ci+=take; need-=take; typed+=take;
      if(ci>=plain[li].length){ p.innerHTML=lines[li]; li++; ci=0; p=null; }
    }
    if(p) p.innerHTML=plain[li].slice(0,ci)+'<span class="cur"></span>';
    if(li>=lines.length){ clearInterval(typing); el.onclick=null; if(done)done(); }
  },30);
}
function startApp(){
  if(st.cls) $('selCls').value=st.cls;
  $('unit').textContent=st.cls+'반-'+st.grp+'모둠';
  log('investigator authenticated · unit '+st.cls+'-'+st.grp,'ok');
  if(!appStarted){ appStarted=true; setInterval(tick,1000); } tick();
  if(st.step===0 && !st.briefed) showBriefing(); else render();
}
function tick(){
  $('clock').textContent=ts();
  if(EMBED){ $('elapsed').textContent='공통'; $('tLbl').textContent='TIME · 공통 앱'; $('elapsed').style.fontSize='16px'; }
  else if(st.start&&st.step<MISSIONS.length){ var s=Math.max(0,LIMIT_SEC-Math.floor((Date.now()-st.start)/1000)), e=$('elapsed'); e.textContent=('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2);
    e.className='big-time'+(s===0?' tover':s<=120?' tlow':''); $('tLbl').textContent=s===0?'TIME OVER':'TIME LEFT'; }
}
function renderSide(){
  var h=''; MISSIONS.forEach(function(m,i){ var c=i<st.step?'done':(i===st.step?'active':'lock');
    h+='<div class="node '+c+'"><div class="dot">'+(i<st.step?'✓':(i+1))+'</div><div class="nt">'+m.track+'<small>'+m.code+' · '+(c==='done'?'CLEARED':c==='active'?'ACTIVE':'LOCKED')+'</small></div></div>'; });
  $('track').innerHTML=h; $('trk').textContent=Math.min(st.step,MISSIONS.length)+'/'+MISSIONS.length;
  var ic=['<path d="M4 6h16v12H4z M4 10h16 M9 6v12" stroke="currentColor" fill="none"/>','<path d="M5 10h14v10H5z M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" fill="none"/>','<path d="M8 3h8v4l2 3v11H6V10l2-3z" stroke="currentColor" fill="none"/>','<path d="M3 11l9-7 9 7v9H3z M9 20v-6h6v6" stroke="currentColor" fill="none"/>'];
  var l=''; LOCKERS.forEach(function(k,i){ var on=st.step>=i;
    l+='<div class="lk '+(on?'on':'off')+'"><div class="ic" style="color:'+(on?'#33ffa6':'#3d5a70')+'"><svg viewBox="0 0 24 24" stroke-width="1.6">'+ic[i]+'</svg></div><div>'+(on?k[0]:'— 잠김 —')+'<small>'+(on?k[1]:'LOCKED')+'</small></div></div>'; });
  $('lockers').innerHTML=l; $('lkc').textContent=Math.min(st.step+1,LOCKERS.length)+'/'+LOCKERS.length;
  $('errs').textContent=st.wrong.reduce(function(a,b){return a+b},0);
}
function showBriefing(){
  renderSide(); $('mtag').textContent='BRIEFING // CASE 05-14'; $('mtitle').textContent='사건 브리핑'; $('act').innerHTML='';
  say(BRIEFING.map(strip).join(' '));
  var goH='<button class="btn" id="go">첫 번째 지시 수신 ▶</button>';
  typeHTML($('msg'),BRIEFING,function(){ $('act').innerHTML=goH; fitDossier(); $('go').onclick=function(){ st.briefed=true; saveS(); render(); }; },goH);
}