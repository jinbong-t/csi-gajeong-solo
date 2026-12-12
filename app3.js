function initAR(){
  if(arLoading) return arLoading;
  arLoading = prepStains().then(getTargets).then(function(url){
    return loadScript(CDN+'aframe@1.5.0/dist/aframe-v1.5.0.min.js').then(function(){ return loadScript(CDN+'mind-ar@1.2.5/dist/mindar-image-aframe.prod.js'); }).then(function(){ return url; });
  }).then(function(url){
    var e=''; // 손수건: 가로 1, 세로 0.75
    STAINS.forEach(function(a){ var x=(a.x/800-.5).toFixed(3), y=(.375-a.y/800).toFixed(3), w=(a.w/800).toFixed(3);
      e+='<a-image src="'+STAIN_AR[a.s]+'" width="'+w+'" height="'+w+'" position="'+x+' '+y+' 0.02" material="transparent:true; shader:flat; alphaTest:0.01" '+
         'animation="property: position; to: '+x+' '+y+' 0.07; dir: alternate; loop: true; dur: 1100" animation__glow="property: material.opacity; from: 0.55; to: 1; dir: alternate; loop: true; dur: 800"></a-image>'; });
    var b=''; // 신분증: 가로 1, 세로 0.625
    for(var n=1;n<=5;n++){ var c=UNIT_COLORS[n-1];
      b+='<a-entity class="tgb" data-n="'+n+'" mindar-image-target="targetIndex: '+n+'"><a-entity class="ovB">'+
         '<a-plane width="1.04" height="0.66" material="color:'+c+'; opacity:0.18; transparent:true; shader:flat"></a-plane>'+
         '<a-ring radius-inner="0.15" radius-outer="0.17" position="0.225 0.04 0.03" material="color:'+c+'; shader:flat" animation="property: rotation; to: 0 0 360; loop: true; dur: 2500; easing: linear"></a-ring>'+
         '<a-ring radius-inner="0.2" radius-outer="0.205" position="0.225 0.04 0.03" material="color:#ffffff; shader:flat; opacity:0.7; transparent:true" animation="property: scale; from: 0.8 0.8 0.8; to: 1.2 1.2 1.2; dir: alternate; loop: true; dur: 700"></a-ring>'+
         '<a-text value="UNIT 0'+n+'  VERIFIED" align="center" color="'+c+'" width="1.4" position="0 0.42 0.05"></a-text></a-entity></a-entity>'; }
    $('arwrap').innerHTML='<a-scene mindar-image="imageTargetSrc: '+url+'; maxTrack: 1; uiScanning: no; uiLoading: no; filterMinCF: 0.0001; filterBeta: 0.001" color-space="sRGB" vr-mode-ui="enabled: false" device-orientation-permission-ui="enabled: false" embedded>'+
      '<a-camera position="0 0 0" look-controls="enabled: false"></a-camera><a-entity id="tg" mindar-image-target="targetIndex: 0"><a-entity id="ovH">'+
      '<a-plane width="1" height="0.75" material="color:#5a1fd0; opacity:0.35; transparent:true; shader:flat"></a-plane>'+e+'</a-entity></a-entity>'+b+'</a-scene>';
    $('tg').addEventListener('targetFound',function(){ if(arMode!=='uv')return; $('uvState').textContent='TARGET LOCKED'; sfx('lock'); log('uv target locked','uv'); reveal(); });
    $('tg').addEventListener('targetLost',function(){ if(arMode==='uv') $('uvState').textContent='TARGET LOST · 다시 비추세요'; });
    Array.prototype.forEach.call(document.querySelectorAll('.tgb'),function(el){ el.addEventListener('targetFound',function(){ if(arMode==='login') onBadge(+el.dataset.n); }); });
    return new Promise(function(ok){ var sc=document.querySelector('a-scene'); if(sc.hasLoaded) ok(); else sc.addEventListener('loaded',ok); });
  }).then(function(){ arReady=true; applyMode(); });
  return arLoading;
}
var wantMode='';
function applyMode(){ var sc=document.querySelector('a-scene'); if(!sc)return; setARMode(wantMode); try{ if(wantMode){ $('arwrap').style.display='block'; } else { sc.systems['mindar-image-system'].pause(); $('arwrap').style.display='none'; } }catch(e){} }
function setARMode(m){ arMode=m; // 타깃 자체가 아니라 안쪽 장식만 숨김 (타깃 visible을 건드리면 인식 이벤트가 안 옴)
  var t=document.getElementById('ovH'); if(t) t.setAttribute('visible', m==='uv');
  Array.prototype.forEach.call(document.querySelectorAll('.ovB'),function(el){ el.setAttribute('visible', m==='login'); }); }
// 모드를 바꿀 때 이미 추적 중인 카드가 있으면 바로 처리 (인식 이벤트를 놓친 경우 대비)
function checkTracked(){
  if(arMode==='uv'){ var t=document.getElementById('tg'); if(t&&t.object3D&&t.object3D.visible){ $('uvState').textContent='TARGET LOCKED'; reveal(); } }
  if(arMode==='login'){ Array.prototype.forEach.call(document.querySelectorAll('.tgb'),function(el){ if(el.object3D&&el.object3D.visible) onBadge(+el.dataset.n); }); }
}
setInterval(function(){ if(arReady&&arMode&&wantMode) checkTracked(); },700);
function startAR(){
  wantMode='uv'; setARMode('uv'); $('arwrap').style.display='block';
  if(arReady){ try{ document.querySelector('a-scene').systems['mindar-image-system'].unpause(); }catch(e){} return; }
  initAR().then(function(){ if(wantMode==='uv') $('uvmsg').innerHTML='손수건 카드를 화면 중앙에 비추세요.'; })
  .catch(function(err){ console.error(err); arLoading=null; $('uvmsg').innerHTML='<span style="color:#ff3b5c">AR을 시작하지 못했습니다.</span><br>인터넷 연결과 카메라 권한을 확인하고, 안 되면 선생님께 백업 카드를 요청하세요.'; log('ar init failed','bad'); });
}
/* ---------- 로그인: 신분증 스캔 → 홍채 연출 ---------- */
var badgeDone=false;
function startBadgeScan(){
  wantMode='login'; setARMode('login'); badgeDone=false; $('boot').style.display='none'; $('loginHud').classList.add('show'); $('arwrap').style.display='block';
  $('lhBig').textContent='수사관 신분증을 비추세요'; $('lhBig').className='big'; $('lhSub').textContent='CAMERA ONLINE · SEARCHING ID'; $('lhState').textContent='STEP 1 / 2';
  $('lhFallback').onclick=function(){ if(tcTest==='badge') tcEndTest('신분증 시험을 중단했습니다.'); else fallbackAuth(); };
  if(arReady){ try{ document.querySelector('a-scene').systems['mindar-image-system'].unpause(); }catch(e){} return; }
  initAR().then(function(){ if(wantMode!=='login')return; $('lhBig').textContent='수사관 신분증을 비추세요'; $('lhSub').textContent='CAMERA ONLINE · SEARCHING ID'; $('lhBar').style.width='0'; })
  .catch(function(err){ console.error(err); arLoading=null; $('lhBig').textContent='카메라를 시작하지 못했습니다'; $('lhSub').textContent='아래 수동 입장을 선생님과 함께 진행하세요'; });
}
function onBadge(n){
  if(badgeDone) return;
  if(FIX_GRP&&String(n)!==FIX_GRP&&tcTest!=='badge'){ badgeDone=true; sfx('bad');   // 다른 모둠 신분증
    $('lhBig').innerHTML='<span style="color:#ff5a5a">UNIT 0'+n+' · 우리 모둠 신분증이 아니에요</span>'; $('lhSub').textContent=FIX_GRP+'모둠 신분증을 비춰 주세요';
    setTimeout(function(){ badgeDone=false; $('lhBig').textContent=FIX_GRP+'모둠 수사관 신분증을 비추세요'; $('lhSub').textContent='CAMERA ONLINE · SEARCHING ID'; },2200); return; }
  badgeDone=true; sfx('ok');
  if(tcTest==='badge'){ $('lhBig').innerHTML='<span class="ok">UNIT 0'+n+' 인식 성공</span>'; say(n+'모둠 신분증 인식 성공.'); setTimeout(function(){ tcEndTest('✓ '+n+'모둠 신분증 인식 성공 ('+new Date().toLocaleTimeString()+')'); },1500); return; }
  st.grp=String(n); st.badge=true; saveS();
  $('lhSub').textContent='ID MATCH · '+st.cls+'반'; $('lhBig').innerHTML='<span class="ok">UNIT 0'+n+' · 수사관 신원 일치</span>'; $('lhBar').style.width='100%';
  say(n+'모둠 수사관 신원이 확인되었다. 홍채 인증을 진행한다.');
  setTimeout(function(){ stopAR(); $('loginHud').classList.remove('show'); startIris(); },1800);
}
function startIris(){
  $('iris').classList.add('show'); var v=$('ivid'), stream=null, p=0;
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
    navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false}).then(function(s){ stream=s; v.srcObject=s; v.style.display='block'; }).catch(function(){});
  }
  var t=setInterval(function(){ p+=Math.random()*6+2; if(p>100)p=100; $('ipct').textContent=(p<100?p.toFixed(1):'100')+'%'; if(Math.random()<.5)sfx('scan');
    if(p>=40&&p<42) $('itxt').firstChild.textContent='홍채 패턴 대조 중';
    if(p>=100){ clearInterval(t); $('itxt').firstChild.textContent='IRIS MATCH · 일치율 99.2%'; sfx('ok');
      setTimeout(function(){ if(stream) stream.getTracks().forEach(function(k){k.stop()}); $('iris').classList.remove('show'); $('boot').style.display='flex'; $('term').style.display='none'; $('auth').style.display='flex'; $('badgeBtn').style.display='none'; grant(); },900); } },120);
}
function stopAR(){ wantMode=''; var sc=document.querySelector('a-scene'); try{ if(sc) sc.systems['mindar-image-system'].pause(); }catch(e){}
  // 다시 켰을 때 같은 카드도 '새로 인식'되도록 추적 상태를 지움
  Array.prototype.forEach.call(document.querySelectorAll('[mindar-image-target]'),function(el){ if(el.object3D) el.object3D.visible=false; }); $('arwrap').style.display='none'; }

/* ======================= 교사용 콘솔 =======================
   열기: 왼쪽 AGENT 칸 오른쪽 아래 'ADMIN ›' / 로그인 화면 KCSI 제목 5번 터치 / 주소 뒤 ?teacher=1 · 빠른 초기화: KCSI 로고 5번 → [초기화]
   비밀번호는 CONFIG의 TEACHER_PIN (학생 화면에 보이지 않게 관리) */
var tcOK=false, tcTest='', tcForceAR=false, tcCamStream=null, tcCardIdx=0;
function quickReset(){
  var ov=document.createElement('div'); ov.id='qreset';
  ov.innerHTML='<div class="qbox"><div class="qt">이 태블릿 초기화</div><div class="qd">진행 기록(모둠·단계·오답·시간)을 지우고 첫 화면으로 돌아갑니다.</div><div class="qb"><button id="qNo">취소</button><button id="qYes">초기화</button></div><div class="qs" id="qSec">5초 뒤 자동 취소</div></div>';
  document.body.appendChild(ov); var n=5, tm=setInterval(function(){ n--; var e=document.getElementById('qSec'); if(e) e.textContent=n+'초 뒤 자동 취소'; if(n<=0){ clearInterval(tm); ov.remove(); } },1000);
  document.getElementById('qNo').onclick=function(){ clearInterval(tm); ov.remove(); };
  document.getElementById('qYes').onclick=function(){ clearInterval(tm); try{localStorage.removeItem('csi-state')}catch(e){} try{sfx('ok')}catch(e){} location.href=location.pathname+(AR?'?ar=1':''); };
}
function tap5(el,fn){ var n=0,t=0; el.addEventListener('click',function(){ var now=Date.now(); n=(now-t<700)?n+1:1; t=now; if(n>=5){ n=0; fn(); } }); }
function openTeacher(){ if(tcOK){ showTC(); return; } var e='';
  $('tpin').classList.add('show'); drawPin();
  var k=''; [1,2,3,4,5,6,7,8,9].forEach(function(d){ k+='<button class="key" data-k="'+d+'">'+d+'</button>'; });
  k+='<button class="key del" data-k="del">DEL</button><button class="key" data-k="0">0</button><button class="key ent" data-k="ent">OK</button>';
  $('tpKeys').innerHTML=k; $('tpFb').textContent='';
  Array.prototype.forEach.call($('tpKeys').querySelectorAll('.key'),function(b){ b.onclick=function(){ ac(); var v=b.dataset.k;
    if(v==='del') e=e.slice(0,-1); else if(v==='ent'){ check(); return; } else if(e.length<4){ e+=v; if(e.length===4){ drawPin(); setTimeout(check,150); return; } }
    sfx('key'); drawPin(); }; });
  function drawPin(){ Array.prototype.forEach.call($('tpSlots').children,function(s,i){ s.textContent=e[i]?'●':''; s.className='slot'+(e[i]?' f':''); }); }
  function check(){ if(e===TEACHER_PIN){ sfx('ok'); tcOK=true; $('tpin').classList.remove('show'); showTC(); }
    else { sfx('bad'); $('tpFb').className='fb bad'; $('tpFb').textContent='비밀번호가 맞지 않습니다'; e=''; drawPin(); $('tpSlots').classList.remove('shake'); void $('tpSlots').offsetWidth; $('tpSlots').classList.add('shake'); } }
  $('tpCancel').onclick=function(){ $('tpin').classList.remove('show'); };
}
function showTC(){  $('tcFlag').style.display='none'; buildTC(); $('tc').classList.add('show'); }
function hideTC(){ tcCamStop(); $('tc').classList.remove('show'); }
$('tcClose').onclick=hideTC;
Array.prototype.forEach.call(document.querySelectorAll('#tcTabs button'),function(b){ b.onclick=function(){
  Array.prototype.forEach.call(document.querySelectorAll('#tcTabs button'),function(x){ x.classList.toggle('on',x===b); });
  Array.prototype.forEach.call(document.querySelectorAll('.tcsec'),function(x){ x.classList.toggle('on',x.id==='tc-'+b.dataset.t); }); tcCamStop(); }; });

var BASE=location.origin+location.pathname;
function buildTC(){
  /* 1. 시험 방법 */
  $('tc-guide').innerHTML=
   '<h3>① 전체 흐름 빠르게 보기 (카메라 없이, 5분)</h3><ol>'+
   '<li><b class="c">진행 조작</b> 탭 → <b class="y">데모 모드로 다시 열기</b> (카메라 대신 [데모 스캔] 버튼이 나옵니다)</li>'+
   '<li>반 선택 → 지문 센서를 길게 누르기 → 브리핑 → <b class="c">첫 번째 지시 수신</b></li>'+
   '<li>CH.1: [UV 스캐너 가동] → [데모 스캔] → 얼룩 ㉠~㉣ 확인 → <b class="y">3524</b> 입력 (일부러 틀린 번호도 넣어 ACCESS DENIED 확인)</li>'+
   '<li>CH.2: <b class="y">408</b> → CH.3: <b class="y">4171</b> → CH.4 평면도: 시약 뿌리기 → <b class="y">CCBA</b> 입력 → 범인 지목 <b class="y">② 민도현</b> → 캐비닛 공개 → 감식반장 엔딩 → 완료 화면</li>'+
   '<li>중간 화면만 보고 싶으면 <b class="c">진행 조작</b> 탭의 <b class="y">미션 바로가기</b>를 쓰세요.</li></ol>'+
   '<h3>② AR(카메라) 시험 — 인쇄 전에도 가능</h3><ol>'+
   '<li>다른 기기(휴대폰·PC)에서 이 주소를 열고 콘솔의 <b class="c">인식 카드</b> 탭에서 손수건·신분증 카드를 화면에 띄웁니다. (인쇄한 카드가 있으면 그것을 사용)</li>'+
   '<li>시험할 태블릿에서 <b class="c">장비 점검</b> 탭 → <b class="y">AR 엔진 미리 준비</b> (처음 1회 30초~1분)</li>'+
   '<li><b class="y">신분증 인식 시험</b> → 카드를 비추면 몇 모둠인지 결과가 나옵니다. 진행 기록은 바뀌지 않습니다.</li>'+
   '<li><b class="y">UV 스캔 시험</b> → 손수건 카드를 비추면 얼룩 4개가 떠오르는지 확인합니다. 닫으면 콘솔로 돌아옵니다.</li>'+
   '<li>실제 로그인 흐름 전체를 보려면 <b class="c">진행 조작</b> → <b class="y">AR 모드로 다시 열기</b>.</li></ol>'+
   '<h3>③ 행사 당일 태블릿 준비 (반이 바뀔 때마다)</h3><ol>'+
   '<li>수업 주소를 엽니다: <span class="mono">'+BASE+'?ar=1</span></li>'+
   '<li>콘솔 → <b class="c">장비 점검</b>: 카메라·소리 확인, AR 엔진 준비 상태가 <b class="y">저장됨</b>인지 확인</li>'+
   '<li>콘솔 → <b class="c">진행 조작</b> → <b class="r" style="color:#ff8fa3">이 태블릿 초기화</b> → 다음 모둠 입장</li></ol>'+
   '<h3>④ 수업 중 문제가 생기면</h3><ul>'+
   '<li>신분증 인식이 안 됨 → 로그인 화면 아래 [수동 입장] 또는 콘솔에서 반·모둠을 직접 지정</li>'+
   '<li>UV 스캐너가 안 켜짐 → 백업 UV 결과 카드를 주거나, 콘솔에서 <b class="y">CH.2로 건너뛰기</b></li>'+
   '<li>앱이 이전 모둠 상태로 남아 있음 → <b class="r" style="color:#ff8fa3">이 태블릿 초기화</b></li>'+
   '<li>소리가 안 남 → 태블릿 무음 모드 해제, 화면 위 VOICE ON 확인</li></ul>'+
   '<p class="dim" style="font-size:13px">콘솔 비밀번호는 index.html 의 CONFIG(TEACHER_PIN)에서 바꿀 수 있습니다. 학생 앞에서는 입력하지 마세요.</p>';

  /* 2. 진행 조작 */
  var stepName=['브리핑 / CH.1','CH.2','CH.3','CH.4','완료'][Math.min(st.step,MISSIONS.length)];
  var w=st.wrong.reduce(function(a,b){return a+b},0), el=st.start?Math.floor(((st.end||Date.now())-st.start)/1000):0;
  $('tc-ctrl').innerHTML=
   '<h3>현재 이 태블릿 상태</h3><div class="tcgrid">'+
   box('모둠',st.cls+'반 '+st.grp+'모둠')+box('진행 단계',stepName)+box('오답 (CH.1~CH.4)',st.wrong.join(' / ')+'  · 합계 '+w)+box('힌트 (CH.1~CH.4)',MISSIONS.map(function(m,i){ return (st.hint||[])[i]||0; }).join(' / '))+box('경과 시간',Math.floor(el/60)+'분 '+(el%60)+'초')+box('모드',(AR?'AR 수업용':'데모 (카메라 없음)'))+'</div>'+
   '<h3>반·모둠 직접 지정</h3><div class="tcbtns tcsel"><select id="tcCls">'+['1','2','3','4'].map(function(c){return '<option'+(c===st.cls?' selected':'')+'>'+c+'</option>'}).join('')+'</select> 반 '+
   '<select id="tcGrp">'+['1','2','3','4','5'].map(function(c){return '<option'+(c===st.grp?' selected':'')+'>'+c+'</option>'}).join('')+'</select> 모둠 <button class="tb y" id="tcSetU">적용</button></div><div class="tcres" id="tcUres"></div>'+
   '<h3>미션 바로가기 (시험·막혔을 때)</h3><div class="tcbtns">'+
   '<button class="tb" data-go="b">브리핑부터</button><button class="tb" data-go="0">CH.1 (UV)</button><button class="tb" data-go="1">CH.2 (408)</button><button class="tb" data-go="2">CH.3 (음료)</button><button class="tb" data-go="3">CH.4 (평면도)</button><button class="tb" data-go="4">범인 지목 (최종)</button></div>'+
   '<h3>모드 바꿔 다시 열기</h3><div class="tcbtns"><button class="tb y" id="tcDemo">데모 모드로 다시 열기</button><button class="tb y" id="tcAR">AR 모드로 다시 열기</button></div>'+
   '<p class="dim" style="font-size:13px">진행 기록은 그대로 두고 처음 화면(로그인)부터 다시 엽니다.</p>'+
   '<h3>초기화</h3><div class="tcbtns"><button class="tb r" id="tcReset">이 태블릿 초기화 (다음 모둠 준비)</button></div>';
  $('tcSetU').onclick=function(){ st.cls=$('tcCls').value; st.grp=$('tcGrp').value; saveS(); $('selCls').value=st.cls; $('selGrp').value=st.grp; if($('unit'))$('unit').textContent=st.cls+'반-'+st.grp+'모둠'; $('tcUres').textContent='✓ '+st.cls+'반 '+st.grp+'모둠으로 지정했습니다.'; log('teacher: unit set '+st.cls+'-'+st.grp,'ok'); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-go]'),function(b){ b.onclick=function(){ tcGo(b.dataset.go); }; });
  $('tcDemo').onclick=function(){ location.href=location.pathname; };
  $('tcAR').onclick=function(){ location.href=location.pathname+'?ar=1'; };
  $('tcReset').onclick=function(){ if(confirm('이 태블릿의 진행 기록(모둠·단계·오답·시간)을 지우고 처음 화면으로 돌아갈까요?')){ try{localStorage.removeItem('csi-state')}catch(e){} location.href=location.pathname+(AR?'?ar=1':''); } };

  /* 3. 장비 점검 */
  var saved=false; try{ saved=!!localStorage.getItem(TKEY); }catch(e){}
  $('tc-dev').innerHTML=
   '<div class="tcgrid">'+box('인터넷',navigator.onLine?'연결됨':'끊김')+box('카메라 지원',(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)?'가능':'불가 (https 주소인지 확인)')+
   box('배경음악',BGM.on?'켜짐':'꺼짐')+box('AR 엔진',saved?'저장됨 (바로 시작)':'아직 없음 (준비 필요)')+'</div>'+
   '<h3>카메라</h3><div class="tcbtns"><button class="tb" id="tcCamB">뒤 카메라 켜기</button><button class="tb" id="tcCamF">앞 카메라 켜기 (홍채 연출용)</button><button class="tb" id="tcCamX">끄기</button></div><video id="tcCam" playsinline muted></video><div class="tcres" id="tcCamR"></div>'+
   '<h3>소리</h3><div class="tcbtns"><button class="tb" id="tcSnd">효과음 + 배경음악 재생</button></div><div class="tcres" id="tcSndR"></div>'+
   '<h3>AR 엔진</h3><div class="tcbtns"><button class="tb y" id="tcPre">AR 엔진 미리 준비</button><button class="tb r" id="tcDel">저장본 삭제</button></div><div class="tcres" id="tcProg"></div>'+
   '<p class="dim" style="font-size:13px">손수건·신분증 그림을 바꿨을 때만 저장본을 삭제하고 다시 준비하세요.</p>'+
   '<h3>AR 인식 시험 (진행 기록은 바뀌지 않음)</h3><div class="tcbtns"><button class="tb g" id="tcBadge">신분증 인식 시험</button><button class="tb g" id="tcUV">UV 스캔 시험</button></div><div class="tcres" id="tcArR">'+(tcLastAR||'')+'</div>';
  $('tcCamB').onclick=function(){ tcCam('environment'); }; $('tcCamF').onclick=function(){ tcCam('user'); }; $('tcCamX').onclick=tcCamStop;
  $('tcSnd').onclick=function(){ ac(); sfx('ok'); BGM.on=true; bgmUI(); bgmStart(); $('tcSndR').textContent='삐 소리와 배경음악이 들리면 정상입니다. 안 들리면 무음 모드·볼륨을 확인하세요.'; };
  $('tcPre').onclick=function(){ var r=$('tcProg'); r.className='tcres'; r.textContent='준비 시작 …';
    prepStains().then(getTargets).then(function(){ r.textContent='✓ AR 엔진 준비 완료 (이 기기에 저장됨)'; log('teacher: ar engine ready','ok'); })
    .catch(function(e){ r.className='tcres bad'; r.textContent='실패: 인터넷 연결을 확인하세요. ('+(e&&e.message||e)+')'; }); };
  $('tcDel').onclick=function(){ try{ localStorage.removeItem(TKEY); }catch(e){} $('tcProg').textContent='저장본을 삭제했습니다. 새로고침 후 다시 준비하세요.'; };
  $('tcBadge').onclick=function(){ tcBootWas=$('boot').style.display; tcTest='badge'; hideTC(); $('tcFlag').style.display='block'; startBadgeScan(); };
  $('tcUV').onclick=function(){ tcBootWas=$('boot').style.display; $('boot').style.display='none'; tcTest='uv'; tcForceAR=true; uvDone=false; hideTC(); openUV(); };

  /* 4. 정답·해설 */
  $('tc-ans').innerHTML='<table class="tctable"><tr><th>단계</th><th>정답</th><th>푸는 법</th></tr>'+
   '<tr><td>입장</td><td class="ans">신분증</td><td>모둠 신분증 카드(1~5)를 비추면 모둠 자동 인식 → 홍채 연출. 안 되면 [수동 입장]: 반·모둠 선택 + 지문 길게 누르기</td></tr>'+
   '<tr><td>CH.1<br>UV 얼룩</td><td class="ans">3524</td><td>㉠ 식용유 → 3 주방세제 / ㉡ 김칫국물 → 5 세제·햇볕 / ㉢ 땀 → 2 찬물·세제 / ㉣ 껌 → 4 얼음<br>얼룩 번호 순(㉠→㉣)으로 3 · 5 · 2 · 4<br><span class="dim">막다른 길: 제거법 1·6·7·8 (땀에 뜨거운 물을 쓰면 얼룩이 굳음)</span></td></tr>'+
   '<tr><td>CH.2<br>세탁 라벨</td><td class="ans">408</td><td>라벨 기호(물세탁 금지 · 염소표백 금지 · 다림질 80~120℃)를 해석해 관리 지시서 질문에 답함: Q1 드라이클리닝 <b>4</b> · Q2 염소계 표백제 쓰지 않음 <b>0</b> · Q3 건조는 라벨에 기호 없음 → <b>건너뜀</b> · Q4 저온 다림질 <b>8</b>. 보존함 비밀번호와 같음<br><span class="dim">함정: 찬물 손세탁(6)·희석 염소 표백(5)·Q3에 답하기·중온 다림질(6)</span></td></tr>'+
   '<tr><td>CH.3<br>음료 대조</td><td class="ans">4171</td><td>잔여액 분석 결과서 조건과 같은 표본을 찾고(기준량 환산 주의) 로고 속 숨은 숫자를 표본 번호 순서대로 이음</td></tr>'+
   '<tr><td>CH.4<br>평면도</td><td class="ans">CCBA</td><td>평면도에서 족적 현출 시약을 뿌리면 발자국이 나타남 → 가구 기호로 방 판별 → 경로: 다용도실(세탁기, 가사 작업 <b>C</b>) → 주방(개수대·가스레인지, 가사 작업 <b>C</b>) → 거실(식탁·소파, 공동 생활 <b>B</b>) → 침실(침대·옷장, 개인 생활 <b>A</b>) → 발코니 → 비상계단<br><span class="dim">함정: 들어갔다 되돌아 나온 화장실(생리 위생 D) · 현관·발코니는 출입 공간이라 제외</span></td></tr></table>'+
   '<p class="dim" style="font-size:13px;margin-top:10px">학생 화면에 정답이 보이지 않도록, 확인 후 바로 콘솔을 닫으세요.</p>';

  /* 5. 인식 카드 */
  var h='<p>다른 기기에서 카드를 크게 띄우고 시험할 태블릿 카메라로 비추세요. 화면 밝기는 최대로, 반사가 없게 기울여 주세요.</p><div class="cardpick">';
  tcCards().forEach(function(c,i){ h+='<div data-c="'+i+'">'+c[0]+c[1]+'</div>'; }); h+='</div>';
  $('tc-cards').innerHTML=h;
  Array.prototype.forEach.call(document.querySelectorAll('[data-c]'),function(d){ d.onclick=function(){ tcCardIdx=+d.dataset.c; showCard(); }; });
}
function box(k,v){ return '<div class="tcbox"><div class="k">'+k+'</div><div class="v">'+v+'</div></div>'; }
var tcLastAR='';
function tcCards(){ var a=[[hankySVG(),'손수건 카드 (UV)']]; for(var n=1;n<=5;n++) a.push([badgeSVG(n),n+'모둠 신분증']); return a; }
function showCard(){ var c=tcCards()[tcCardIdx]; $('tcardW').innerHTML=c[0]; $('tcard').classList.add('show'); }
$('tcPrev').onclick=function(){ tcCardIdx=(tcCardIdx+5)%6; showCard(); };
$('tcNext').onclick=function(){ tcCardIdx=(tcCardIdx+1)%6; showCard(); };
$('tcardX').onclick=function(){ $('tcard').classList.remove('show'); };
function tcCam(face){ tcCamStop(); var r=$('tcCamR'); r.className='tcres';
  if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){ r.className='tcres bad'; r.textContent='이 브라우저에서는 카메라를 쓸 수 없습니다. https 주소인지, 크롬·사파리인지 확인하세요.'; return; }
  navigator.mediaDevices.getUserMedia({video:{facingMode:face},audio:false}).then(function(s){ tcCamStream=s; var v=$('tcCam'); v.srcObject=s; v.style.display='block'; v.play(); r.textContent='✓ 카메라 정상 ('+(face==='user'?'앞':'뒤')+')'; })
  .catch(function(e){ r.className='tcres bad'; r.textContent='카메라를 켜지 못했습니다: 주소창의 카메라 권한을 "허용"으로 바꿔 주세요. ('+(e.name||e)+')'; }); }
function tcCamStop(){ if(tcCamStream){ tcCamStream.getTracks().forEach(function(t){t.stop()}); tcCamStream=null; } var v=$('tcCam'); if(v) v.style.display='none'; }
var tcBootWas='';
function tcEndTest(msg){ if(tcTest&&$('app').style.display!=='flex') $('boot').style.display=tcBootWas||'flex'; tcTest=''; tcForceAR=false; tcLastAR=msg; stopAR(); $('loginHud').classList.remove('show'); $('tcFlag').style.display='none'; showTC();
  Array.prototype.forEach.call(document.querySelectorAll('#tcTabs button'),function(x){ if(x.dataset.t==='dev') x.click(); }); }
$('tcFlag').onclick=function(){ if(tcTest==='badge') tcEndTest('신분증 시험을 중단했습니다.'); else showTC(); };
var appStarted=false;
function enterApp(){ stopAR(); $('loginHud').classList.remove('show'); $('iris').classList.remove('show'); $('uv').classList.remove('show','ar');
  $('boot').style.display='none'; $('app').style.display='flex'; startApp(); }
function tcGo(g){ if(!st.start) st.start=Date.now(); uvDone=false; revealed=false;
  if(g==='b'){ st.step=0; st.briefed=false; } else { st.step=+g; st.briefed=true; }
  delete st.accused; delete st.excl;
  if(st.step>=MISSIONS.length) st.end=Date.now(); else delete st.end; saveS(); log('teacher: jump to '+(g==='b'?'briefing':'step '+g),'ok'); hideTC(); enterApp(); }
tap5($('logo'),quickReset);   // KCSI 로고 5번 → 이 태블릿 빠른 초기화
if($('tcOpenBtn')) $('tcOpenBtn').onclick=openTeacher;   // AGENT 아래 버튼 → 교사 콘솔(PIN)
tap5(document.querySelector('#auth h1'),openTeacher);
if(q.get('teacher')==='1') setTimeout(openTeacher,300);

bgmUI(); $('bgmBtn').onclick=function(){ BGM.on=!BGM.on; try{ localStorage.setItem('csi-bgm',BGM.on?'on':'off'); }catch(e){} bgmUI(); if(BGM.on) bgmStart(); else bgmStop(); };
window.hankySVG=hankySVG;
if(st.cls){ $('selCls').value=st.cls; $('selGrp').value=st.grp; }
runBoot();