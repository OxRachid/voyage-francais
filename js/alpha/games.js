'use strict';
/* ===================== ركن الألعاب ===================== */
const GCOL=['#ff8787','#ffa94d','#ffd43b','#69db7c','#38d9a9','#4dabf7','#9775fa','#f783ac'];
const gcol=L=>GCOL[ALL.indexOf(L)%GCOL.length];
function gStars(k){return (S.games&&S.games[k])||0}
function gSave(k,st){S.games=S.games||{};S.games[k]=Math.max(S.games[k]||0,st);save()}
function hdGame(title,si,home){$('#hd').innerHTML=`<button class="x" id="qx" aria-label="خروج">✕</button><div class="stitle">${title}</div>`;$('#qx').onclick=()=>{sTap();(home||games)(si)}}
function games(si){
 ctx=null;const sec=SECS[si];$('#hd').innerHTML=`<button class="x" id="hb" aria-label="القسم">🗺️</button><div class="stitle fr">${sec.L.join(' ')}</div>`;$('#hb').onclick=()=>{sTap();secPage(si)};
 view('center',`<div class="res"><div class="big">🎮</div><h2>ركن الألعاب</h2><p>ألعاب القسم: <span class="fr">${sec.L.join(' ')}</span></p>
  <div class="row">
  <button class="btn go gcard" id="g1"><span class="gi">${PARROT}</span><span class="gt2"><b>فقاعات الحروف الهابطة</b><small class="fr">Les bulles qui tombent</small></span><span>${'⭐'.repeat(gStars('catch'+si))||'◀'}</span></button>
  <button class="btn go gcard gb2" id="g2"><span class="gi"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#a5d8ff" stroke="#4dabf7" stroke-width="3"/><ellipse cx="22" cy="20" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(-35 22 20)"/><path d="M32 60V28M32 20L24 32H40Z" stroke="#e8590c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#e8590c"/></svg></span><span class="gt2"><b>أصِب الفقاعة بالسهم</b><small class="fr">La flèche magique</small></span><span>${'⭐'.repeat(gStars('bubble'+si))||'◀'}</span></button>
  <button class="btn go gcard gb3" id="g3"><span class="gi">${MONSTER}</span><span class="gt2"><b>الوحش الجائع</b><small class="fr">Le monstre gourmand</small></span><span>${'⭐'.repeat(gStars('monster'+si))||'◀'}</span></button>
  <button class="btn" id="gb">العودة إلى القسم</button></div></div>`);
 $('#g3').onclick=()=>{ac();sTap();gameMonster(si)};
 $('#g1').onclick=()=>{ac();sTap();gameCatch(si)};$('#g2').onclick=()=>{ac();sTap();gameBubble(si)};$('#gb').onclick=()=>{sTap();secPage(si)};
}
function gameEnd(key,name,stars,again,si,home){
 clearT();gSave(key,stars);sWin();confetti(50);$('#hd').innerHTML='';
 view('center',`<div class="res"><div class="big">🎉</div><h2>أحسنت! أنهيت اللعبة</h2><p>${name}</p><div class="star3">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
  <div class="row"><button class="btn go" id="r1">🔁 العب مرة أخرى</button><button class="btn" id="r2">ركن الألعاب</button></div></div>`);
 $('#r1').onclick=()=>{sTap();again()};$('#r2').onclick=()=>{sTap();(home||games)(si)};
}

/* ---------- اللعبة 1: فقاعات الحروف الهابطة ---------- */
function fx(gf,x,y,col){
 const r=document.createElement('div');r.className='ring';const z=Math.min(gf.clientWidth*.12,48);r.style.cssText=`left:${x-z/2}px;top:${y-z/2}px;width:${z}px;height:${z}px`;gf.appendChild(r);setTimeout(()=>r.remove(),520);
 for(let i=0;i<12;i++){const t=document.createElement('div'),ang=i/12*Math.PI*2,dd=z*(1.0+Math.random()*.9);t.className='pt';t.style.cssText=`left:${x}px;top:${y}px;background:${i%3?col:'#fff'};--dx:${Math.cos(ang)*dd}px;--dy:${Math.sin(ang)*dd}px`;gf.appendChild(t);setTimeout(()=>t.remove(),650)}
}
function poolOf(si){const cur=SECS[si].L,prev=SECS.slice(0,si).flatMap(x=>x.L);return {cur,prev,all:cur.concat(prev)}}
function gameCatch(si){
 ctx=null;hdGame('فقاعات الحروف الهابطة',si);
 const PL=poolOf(si),GOAL=10;
 view('',`<div class="gm"><div class="gbar"><button class="ab2 sp" id="gs" aria-label="sound">🔊</button><span class="gt">المس الفقاعة التي فيها الحرف الذي تسمعه</span><span class="gc" id="gc">0 / ${GOAL}</span></div><div class="gf" id="gf"></div></div>`);
 const gf=$('#gf'),W=gf.clientWidth,H=gf.clientHeight;
 const d=Math.min(W/4*.8,H/6),v=H/6.4,sp=QA?4:1;
 let got=0,miss=0,alive=true,raf=0,acc=1.2,last=performance.now(),target=null;const items=[];
 const setT=first=>{const src=Math.random()<.65?PL.cur:PL.all;let t,n=0;do{t=pick(src);n++}while(t===target&&n<20);target=t;later(()=>speak(D[t].sp),first?500:380)};
 setT(true);
 $('#gs').onclick=()=>speak(D[target].sp);
 function spawn(){
  const free=[0,1,2,3].filter(l=>!items.some(i=>i.lane===l&&i.y<d*2));
  if(!free.length)return;
  const lane=pick(free),nt=items.filter(i=>i.L===target).length;
  let L;if(nt===0||(nt<2&&Math.random()<.3))L=target;else{const cf=CONF[target]||[];const base=PL.all.filter(x=>x!==target);L=(Math.random()<.4&&cf.length&&cf.some(c=>PL.all.includes(c)))?pick(cf.filter(c=>PL.all.includes(c))):pick(base.length?base:ALL.filter(x=>x!==target))}
  const el=document.createElement('div'),bal=Math.random()<.45;el.className='fl fr '+(bal?'bal':'bub');el.textContent=Math.random()<.5?L:L.toLowerCase();
  const col=gcol(L);el.style.cssText+=`--c:${col};width:${d}px;height:${d}px;font-size:${d*.56}px`;
  const it={el,L,lane,x:lane*(W/4)+(W/4-d)/2,y:-d};el.onpointerdown=e=>{e.preventDefault();tap(it)};
  gf.appendChild(el);items.push(it);
 }
 function tap(it){
  if(!alive||it.gone)return;it.gone=true;
  const cx=it.x+d/2,cy=it.y+d/2;
  if(it.L===target){
   got++;$('#gc').textContent=got+' / '+GOAL;sPop();sCatch();fx(gf,cx,cy,gcol(it.L));it.el.classList.add('pop');setTimeout(()=>it.el.remove(),260);items.splice(items.indexOf(it),1);
   if(got>=GOAL){alive=false;later(()=>gameEnd('catch'+si,'فقاعات الحروف الهابطة',miss<=3?3:miss<=6?2:1,()=>gameCatch(si),si),700);return}
   setT(false);
  }else{miss++;sBoop();it.gone=false;shake(it.el);toast('ليس هذا — استمع مرة أخرى 👂','info',1100);later(()=>speak(D[target].sp),700)}
 }
 function frame(now){
  if(!alive)return;
  const dt=Math.min(.05,(now-last)/1000)*sp;last=now;
  acc+=dt;if(acc>=1.3){acc=0;spawn()}
  for(const it of items.slice()){
   it.y+=v*dt;it.el.style.transform=`translate(${it.x}px,${it.y}px)`;
   if(it.y>H+d*.5){it.el.remove();items.splice(items.indexOf(it),1)}
  }
  raf=requestAnimationFrame(frame);
 }
 gameStop=()=>{alive=false;cancelAnimationFrame(raf)};
 raf=requestAnimationFrame(frame);
 if(QA)window.__g={items:()=>items.map(i=>({L:i.L,x:i.x+d/2,y:i.y+d/2,ok:i.L===target,el:i.el})).map(i=>({L:i.L,x:i.x,y:i.y,ok:i.ok})),tap:L=>{const it=items.find(i=>i.L===L&&i.y>0);if(it)tap(it)},target:()=>target,got:()=>got,miss:()=>miss,pl:()=>PL.all.join('')};
}

/* ---------- اللعبة 2: فقاعات الحروف (سهم) ---------- */
const ARROW=`<svg viewBox="0 0 24 100" preserveAspectRatio="none"><path d="M12 2L21 24H15V78H9V24H3Z" fill="#f76707"/><path d="M12 2L21 24H3Z" fill="#e8590c"/><path d="M9 74L2 94L9 88ZM15 74L22 94L15 88Z" fill="#ffa94d"/><rect x="9" y="70" width="6" height="26" rx="2" fill="#c2410c"/></svg>`;
function gameBubble(si){
 ctx=null;hdGame('أصِب الفقاعة بالسهم',si);
 const R=5,kinds=['U','l','P','U','P'],SL=SECS[si].L,tg=[];for(let k=0;tg.length<R;k++){const bag=sh(SL);if(tg.length&&bag[0]===tg[tg.length-1]&&bag.length>1)bag.push(bag.shift());tg.push(...bag)}tg.length=R;
 view('',`<div class="gm"><div class="gbar"><button class="ab2 sp" id="gs" aria-label="sound">🔊</button><span class="gt" id="gtx"></span><span class="gc" id="gc">1 / ${R}</span></div><div class="gf" id="gf"><svg class="tr" id="tr"></svg><div class="ar" id="ar">${ARROW}</div></div></div>`);
 const gf=$('#gf'),ar=$('#ar'),tr=$('#tr'),W=gf.clientWidth,H=gf.clientHeight;
 const d=Math.min(W/8*.86,H*.17),aw=Math.max(W*.08,22),ah=H*.22,Bx=W/2,By=H-5;
 ar.style.cssText=`width:${aw}px;height:${ah}px;left:${Bx-aw/2}px;top:${By-ah}px`;
 tr.setAttribute('width',W);tr.setAttribute('height',H);
 let r=0,a=0,busy=true,drag=false,tries=0,wrong=0,bubs=[],tL=null,alive=true;
 const lim=1.22;
 function say(){speak(kinds[r]==='P'?D[tL].w:D[tL].sp)}
 $('#gs').onclick=say;
 function begin(){
  bubs.forEach(b=>b.el.remove());bubs=[];tr.innerHTML='';tL=tg[r];tries=0;
  const kind=kinds[r],up=kind!=='l';
  const Ls=sh([tL,...others(tL,up,7,ALL,true)]);
  Ls.forEach((L,i)=>{
   const el=document.createElement('div');el.className='gbub fr';
   el.innerHTML=kind==='P'?`<span class="be">${img(L)}</span>`:`<span>${kind==='l'?L.toLowerCase():L}</span>`;
   const x=(W/8)*(i+.5),y=H*.13+(i%2?d*.55:0);
   el.style.cssText=`width:${d}px;height:${d}px;left:${x-d/2}px;top:${y}px;font-size:${d*.52}px`;
   if(QA&&L===tL)el.dataset.ok='1';
   gf.appendChild(el);bubs.push({el,L,x,y:y+d/2});
  });
  $('#gtx').textContent=kind==='P'?'استمع ثم صوّب نحو الصورة':'استمع ثم صوّب نحو الحرف';
  $('#gc').textContent=(r+1)+' / '+R;
  const pi=$('#pcn');if(pi)pi.textContent=(r+1)+'/'+R;
  a=0;ar.style.transition='none';ar.style.transform='rotate(0rad)';drawTr();busy=false;later(say,500);
 }
 function drawTr(show){
  if(!show){tr.innerHTML='';return}
  const dx=Math.sin(a),dy=-Math.cos(a),L0=Math.hypot(W,H)*1.1;
  tr.innerHTML=`<line x1="${Bx+dx*ah}" y1="${By+dy*ah}" x2="${Bx+dx*L0}" y2="${By+dy*L0}" stroke="#fff" stroke-opacity=".9" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 10"/>`;
 }
 function aim(e){
  const rc=gf.getBoundingClientRect(),px=e.clientX-rc.left,py=e.clientY-rc.top;
  let ang=Math.atan2(px-Bx,Math.max(8,By-py));ang=Math.max(-lim,Math.min(lim,ang));
  a=ang;ar.style.transition='none';ar.style.transform=`rotate(${a}rad)`;drawTr(true);
 }
 gf.onpointerdown=e=>{if(busy)return;drag=true;try{gf.setPointerCapture(e.pointerId)}catch(_){}aim(e);sTap()};
 gf.onpointermove=e=>{if(drag&&!busy)aim(e)};
 gf.onpointerup=e=>{if(!drag)return;drag=false;if(!busy)shoot()};
 function shoot(){
  busy=true;sWhoosh();
  const dx=Math.sin(a),dy=-Math.cos(a);let hit=null,ht=1e9;
  bubs.forEach(b=>{if(b.gone)return;const vx=b.x-Bx,vy=b.y-By,t=vx*dx+vy*dy;if(t<=0)return;const per=Math.abs(vx*dy-vy*dx);if(per<d/2+3&&t<ht){ht=t;hit=b}});
  const dist=hit?ht-d*.15:Math.hypot(W,H);
  ar.style.transition='transform .42s cubic-bezier(.3,.1,.6,1)';
  ar.style.transform=`translate(${dx*dist}px,${dy*dist}px) rotate(${a}rad)`;
  tr.innerHTML='';
  later(()=>{
   if(!alive)return;
   if(hit&&hit.L===tL){
    hit.gone=true;sPop();sOk();hit.el.classList.add('burst');fx(gf,hit.x,hit.y,'#4dabf7');setTimeout(()=>fx(gf,hit.x,hit.y,'#ffd43b'),120);ar.style.opacity='0';
    toast(pick(PRAISE),'ok');
    later(()=>{hideFb();ar.style.opacity='1';if(r>=R-1){alive=false;gameEnd('bubble'+si,'أصِب الفقاعة بالسهم',wrong<=2?3:wrong<=5?2:1,()=>gameBubble(si),si)}else{r++;begin()}},1300);
   }else{
    ar.style.opacity='0';
    if(hit){wrong++;tries++;sBoop();hit.el.classList.remove('wob');void hit.el.offsetWidth;hit.el.classList.add('wob');toast('حاول مرة أخرى 💪','info',1200);later(say,900);
     if(tries>=2){const c=bubs.find(b=>b.L===tL);if(c)c.el.classList.remove('hintp')}}
    else{sMiss();toast('جرّب التصويب مرة أخرى 🎯','info',1200)}
    later(()=>{ar.style.opacity='1';ar.style.transition='none';a=0;ar.style.transform='rotate(0rad)';busy=false},500);
   }
  },440);
 }
 gameStop=()=>{alive=false};
 begin();
 if(QA)window.__g={W:()=>W,H:()=>H,wrong:()=>wrong,r:()=>r};
}

/* ---------- اللعبة 3: الوحش الجائع ---------- */
const MONSTER=`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="92" rx="36" ry="6" fill="rgba(0,0,0,.15)"/><path d="M22 24L28 6L38 20Z M78 24L72 6L62 20Z" fill="#fcc419"/><ellipse cx="50" cy="58" rx="42" ry="40" fill="#9775fa"/><ellipse cx="50" cy="66" rx="30" ry="28" fill="#b197fc" opacity=".6"/><circle cx="36" cy="32" r="11" fill="#fff"/><circle cx="64" cy="32" r="11" fill="#fff"/><circle cx="37" cy="34" r="5.2" fill="#212529"/><circle cx="63" cy="34" r="5.2" fill="#212529"/><circle cx="38.8" cy="32" r="1.6" fill="#fff"/><circle cx="64.8" cy="32" r="1.6" fill="#fff"/><g class="mouth"><ellipse cx="50" cy="66" rx="28" ry="22" fill="#4c2a9b"/><ellipse cx="50" cy="78" rx="16" ry="8" fill="#f06595"/><path d="M28 52L33 62L38 52ZM42 52L47 62L52 52ZM56 52L61 62L66 52ZM70 52L74 60L78 52Z" fill="#fff"/></g><circle cx="12" cy="66" r="7" fill="#9775fa"/><circle cx="88" cy="66" r="7" fill="#9775fa"/></svg>`;
function gameMonster(si){
 ctx=null;hdGame('الوحش الجائع',si);
 const PL=poolOf(si),GOAL=8,RN=2;
 view('',`<div class="gm"><div class="gbar"><button class="ab2 sp" id="gs" aria-label="sound">🔊</button><span class="gt" id="gtx"></span><span class="gc" id="gc"></span></div><div class="gf" id="gf"><div class="mlane" id="l0"></div><div class="mlane" id="l1"></div><div class="mon" id="mon">${MONSTER}</div></div></div>`);
 const gf=$('#gf'),mon=$('#mon'),W=gf.clientWidth,H=gf.clientHeight;
 const cxs=[W*.27,W*.73],d=Math.min(W*.2,H/7),mw=Math.min(W*.42,H*.3),v=H/6.2,sp=QA?4:1;
 [0,1].forEach(i=>{const l=$('#l'+i);l.style.left=(cxs[i]-W*.2)+'px';l.style.width=(W*.4)+'px'});
 mon.style.width=mw+'px';mon.style.height=mw+'px';
 let col=0,rnd=0,got=0,miss=0,alive=true,raf=0,last=performance.now(),paused=false;const items=[];let tclock=0,nextRow=.5;
 const place=()=>{mon.style.transform=`translateX(${cxs[col]-mw/2}px)`};place();
 const setCol=c=>{if(c!==col){col=c;place();sTap()}};
 gf.onpointerdown=e=>{const r=gf.getBoundingClientRect();setCol((e.clientX-r.left)<W/2?0:1)};
 const wantUp=()=>rnd===0;
 const banner=()=>{$('#gtx').innerHTML=wantUp()?'الوحش جائع! يريد <b>الحروف الكبيرة</b> فقط <span class="fr">ABC</span>':'الآن يريد <b>الحروف الصغيرة</b> فقط <span class="fr">abc</span>';$('#gc').textContent=got+' / '+GOAL};
 banner();
 const askW=()=>speak(wantUp()?'Majuscule':'Minuscule');
 $('#gs').onclick=askW;later(askW,500);
 function spawnRow(){
  const upCol=Math.random()<.5?0:1,Ls=sh(PL.all.length>1?PL.all:ALL).slice(0,2);
  if(Math.random()<.6){const c=pick(PL.cur);Ls[Math.random()<.5?0:1]=c}
  [0,1].forEach(c=>{
   const L=Ls[c]===Ls[1-c]?pick(ALL.filter(x=>x!==Ls[1-c])):Ls[c],up=(c===upCol);
   const el=document.createElement('div');el.className='fl fr bub';el.style.cssText+=`--c:${gcol(L)};width:${d}px;height:${d}px;font-size:${d*.58}px;pointer-events:none`;
   el.textContent=up?L:L.toLowerCase();gf.appendChild(el);items.push({el,col:c,L,up,x:cxs[c]-d/2,y:-d});
  });
 }
 function spawnOld(c){
  if(items.some(i=>i.col===c&&i.y<d*2.4))return false;
  const up=Math.random()<.55?wantUp():!wantUp(),L=Math.random()<.6?pick(PL.cur):pick(PL.all);
  const el=document.createElement('div');el.className='fl fr bub';el.style.cssText+=`--c:${gcol(L)};width:${d}px;height:${d}px;font-size:${d*.58}px;pointer-events:none`;
  el.textContent=up?L:L.toLowerCase();gf.appendChild(el);items.push({el,col:c,L,up,x:cxs[c]-d/2,y:-d});return true;
 }
 function eat(it){
  items.splice(items.indexOf(it),1);
  if(it.up===wantUp()){
   got++;sCatch();sweep(520,160,.2,'sine',.12);it.el.style.transition='transform .22s,opacity .22s';it.el.style.transform=`translate(${it.x}px,${H-mw*.45}px) scale(.2)`;it.el.style.opacity='0';setTimeout(()=>it.el.remove(),240);
   mon.classList.remove('chew');void mon.offsetWidth;mon.classList.add('chew');banner();
   if(got>=GOAL){
    paused=true;
    if(rnd>=RN-1){alive=false;later(()=>gameEnd('monster'+si,'الوحش الجائع',miss<=3?3:miss<=7?2:1,()=>gameMonster(si),si),700)}
    else{rnd++;got=0;items.splice(0).forEach(i=>i.el.remove());toast('أحسنت! الآن يريد الحروف الصغيرة 😋','ok',1700);later(()=>{hideFb();banner();paused=false;askW()},1800)}
   }
  }else{
   miss++;sBoop();mon.classList.add('shut','no');setTimeout(()=>mon.classList.remove('shut','no'),400);it.el.style.transition='opacity .25s';it.el.style.opacity='0';setTimeout(()=>it.el.remove(),260);
  }
 }
 function frame(now){
  if(!alive)return;
  const dt=Math.min(.05,(now-last)/1000)*sp;last=now;
  if(!paused){
   tclock+=dt;
   if(tclock>=nextRow&&!items.some(i=>i.y<d*3)){spawnRow();nextRow=tclock+1.2}
   for(const it of items.slice()){
    it.y+=v*dt;it.el.style.transform=`translate(${it.x}px,${it.y}px)`;
    if(it.col===col&&it.y+d>=H-mw*.62&&it.y<=H-mw*.15){eat(it)}
    else if(it.y>H){it.el.remove();items.splice(items.indexOf(it),1)}
   }
  }
  raf=requestAnimationFrame(frame);
 }
 gameStop=()=>{alive=false;cancelAnimationFrame(raf)};
 raf=requestAnimationFrame(frame);
 if(QA)window.__g={items:()=>items.map(i=>({col:i.col,y:i.y,up:i.up,ok:i.up===wantUp()})),setCol,col:()=>col,rnd:()=>rnd,got:()=>got,miss:()=>miss};
}

