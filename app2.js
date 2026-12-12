function fitDossier(){ var d=$('dossier'), z=$('dz'); if(!d||!z) return; z.style.zoom=1;
  var H=d.clientHeight-30, h=z.scrollHeight; if(h>H&&H>100) z.style.zoom=Math.max(0.62,H/h); }
window.addEventListener('resize',function(){ fitDossier(); });
function showHints(){ var hs=HINTS[st.step]||[], n=((st.hint||[])[st.step])||0, b=$('hintBtn'), box=$('hintBox'); if(!b||!box) return;
  box.innerHTML=hs.slice(0,n).map(function(t,i){ return '<div class="hintc"><span>HINT '+(i+1)+(hs.length>1?' / '+hs.length:'')+'</span>'+t+'</div>'; }).join('');
  if(n>=hs.length){ b.disabled=true; b.textContent='💡 힌트를 모두 열었어요'; } else b.textContent=n?'💡 다음 힌트 ('+(n+1)+'/'+hs.length+')':'💡 힌트 요청'+(hs.length>1?' (1/'+hs.length+')':''); }
function render(){
  renderSide();
  if(st.step>=3){ return finale(); }
  var m=MISSIONS[st.step];
  $('mtag').textContent=m.tag; $('mtitle').textContent=m.title; $('act').innerHTML='';
  log('mission '+m.code+' dispatched');
  say(m.title+'. '+m.lines.map(strip).join(' '));
  var h='';
  if(m.uv) h+='<button class="btn uv" id="openUV">◉ UV 스캐너 가동</button><div style="height:0"></div>';
  if(m.lock) h+='<div class="lockc"><div class="li">🔒</div><div><div class="lt">이 단계는 <b>두 곳</b>에서 풀어야 해요!</div><div class="ls"><i>1</i>책상 위 <b>증거 보존함 자물쇠</b>를 직접 연다 <span class="dim">→</span> <i>2</i>연 번호 3자리를 <b>아래 단말기</b>에도 입력</div></div></div>';
  if(m.answer) h+=keypadHTML(m.answer.length);
  if(m.final) h+=COMMON_CALL+'<div style="margin-top:12px"><button class="btn" id="fin">확인했어요 · 공통 앱으로 이동 ▶</button></div>';
  if(!m.final) h+='<div class="hintw"><button class="hintb" id="hintBtn">💡 힌트 요청</button><div id="hintBox"></div></div>';
  typeHTML($('msg'),m.lines,function(){
    $('act').innerHTML=h; showHints(); fitDossier();
    if($('hintBtn')) $('hintBtn').onclick=function(){ var hs=HINTS[st.step]||[], n=(st.hint=st.hint||[])[st.step]||0; if(n>=hs.length) return;
      var lv=n+1, cf=$('hconf'); $('hcT').textContent=lv+'단계 힌트를 열까요?'; $('hcP').innerHTML='힌트를 연 횟수는 감식 결과에 기록돼요. 한 번 연 힌트는 다시 봐도 횟수가 늘지 않아요.'; cf.classList.add('show');
      $('hcN').onclick=function(){ cf.classList.remove('show'); };
      $('hcY').onclick=function(){ cf.classList.remove('show'); var n2=(st.hint=st.hint||[])[st.step]||0; if(n2>=hs.length) return; st.hint[st.step]=n2+1; saveS(); emit('hint',n2+1); log('hint '+m.code+' #'+(n+1)+' requested','w'); showHints(); fitDossier(); var hb=$('hintBox'); if(hb&&hb.lastChild) hb.lastChild.scrollIntoView({behavior:'smooth',block:'nearest'}); }; };
    if(m.uv) $('openUV').onclick=openUV;
    if(m.answer) bindKeypad(m);
    if(m.final) $('fin').onclick=function(){ st.step=3; st.end=Date.now(); saveS(); log('final directive acknowledged','ok'); render(); if(EMBED) setTimeout(function(){ try{ window.parent.postMessage({ug:'close'},'*'); }catch(e){} },1500); };
  },h);
}
function keypadHTML(n){
  var s=''; for(var i=0;i<n;i++) s+='<div class="slot" id="sl'+i+'"></div>';
  var k=''; [1,2,3,4,5,6,7,8,9].forEach(function(d){ k+='<button class="key" data-k="'+d+'">'+d+'</button>'; });
  k+='<button class="key del" data-k="del">DEL</button><button class="key" data-k="0">0</button><button class="key ent" data-k="ent">ENTER</button>';
  return '<div class="kp"><div><div class="mono dim" style="font-size:11px;letter-spacing:.2em;margin-bottom:6px">ACCESS CODE</div><div class="slots" id="slots">'+s+'</div><div class="fb" id="fb"></div></div><div class="keys">'+k+'</div></div>';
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
  $('msg').innerHTML='<p>모든 지시를 수행했다. 침입자가 마신 음료의 정체를 밝혀냈다.</p><p>감식 시간 <span class="hl">'+Math.floor(s/60)+'분 '+(s%60)+'초</span> · 오답 <span class="hl">'+w+'회</span> · 힌트 <span class="hl">'+hn+'회</span></p><p>감식관의 메모: “옷과 음식에 남은 흔적은 거짓말을 하지 않는다.”</p>';
  $('act').innerHTML='<div class="cbox"><div class="ch">▶ 수사 완료</div><div class="cb">선생님께 이 화면을 보여 주세요.</div></div>'; renderSide(); fitDossier(); say('가정실 감식 완료. 수고했다, 감식관.');
}
/* 기록 연동(선택): Firestore 등을 붙이려면 window.csiEmit 함수를 정의하세요 */
function emit(type,val){ emitUG(type,val); if(window.csiEmit) try{ window.csiEmit({cls:st.cls,grp:st.grp,step:st.step,type:type,val:val,ts:Date.now()}); }catch(e){} }
function emitUG(type,val){ if(!EMBED) return; try{ if(type==='hint') window.parent.postMessage({ug:'hint',step:st.step,level:val},'*'); else if(type==='wrong') window.parent.postMessage({ug:'wrong',step:st.step},'*'); }catch(e){} }   // 공통 앱에 힌트·오답 알림 → 점수·교사 대시보드 반영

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
