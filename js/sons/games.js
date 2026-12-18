'use strict';
/* ---- ألعاب المقاطع ---- */
function sgames(vi){
 ctx=null;hdJ();
 view('center',`<div class="res"><div class="big">🎮</div><h2>ركن الألعاب</h2><p>ألعاب الصوت <span class="sy"><b class="vv">${VOW[vi].v}</b></span></p><div class="row">
  <button class="btn go gcard" id="g1"><span class="gi">${PARROT}</span><span class="gt2"><b>مقاطع هابطة</b><small class="fr">Les syllabes qui tombent</small></span><span>${'⭐'.repeat(gStars('scatch'+vi))||'◀'}</span></button>
  <button class="btn go gcard gb2" id="g2"><span class="gi"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#a5d8ff" stroke="#4dabf7" stroke-width="3"/><ellipse cx="22" cy="20" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(-35 22 20)"/><path d="M32 60V28M32 20L24 32H40Z" stroke="#e8590c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#e8590c"/></svg></span><span class="gt2"><b>أصِب الفقاعة بالسهم</b><small class="fr">La flèche magique</small></span><span>${'⭐'.repeat(gStars('sbubble'+vi))||'◀'}</span></button>
  <button class="btn go gcard gb2" id="g3"><span class="gi"><svg viewBox="0 0 64 64"><circle cx="32" cy="14" r="11" fill="#ffd8a8" stroke="#ff922b" stroke-width="3"/><path d="M32 58V28M32 22L25 33H39Z" stroke="#e8590c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#e8590c"/></svg></span><span class="gt2"><b>السهم والحرف الصوتي</b><small class="fr">La flèche des voyelles</small></span><span>${'⭐'.repeat(gStars('sarrow'+vi))||'◀'}</span></button>
  <button class="btn" id="gb">العودة إلى القسم</button></div></div>`);
 $('#g3').onclick=()=>{ac();sTap();gameSylArrow(vi)};$('#g1').onclick=()=>{ac();sTap();gameSylCatch(vi)};$('#g2').onclick=()=>{ac();sTap();gameSylBubble(vi)};$('#gb').onclick=()=>{sTap();ssec(vi)};
}
function gameSylCatch(vi){
 ctx=null;hdGame('مقاطع هابطة',vi,sgames);
 const own=SYL[VOW[vi].v],all=vis(vi).flatMap(v=>SYL[v]),GOAL=10;
 view('',`<div class="gm"><div class="gbar"><button class="ab2 sp" id="gs" aria-label="sound">🔊</button><span class="gt">المس الفقاعة التي فيها المقطع الذي تسمعه</span><span class="gc" id="gc">0 / ${GOAL}</span></div><div class="gf sylg" id="gf"></div></div>`);
 const gf=$('#gf'),W=gf.clientWidth,H=gf.clientHeight,d=Math.min(W/4*.84,H/5.6),v=H/6.4,sp=QA?4:1;
 let got=0,miss=0,alive=true,raf=0,acc=1.2,last=performance.now(),target=null;const items=[];
 const setT=first=>{const src=Math.random()<.65?own:all;let t,n=0;do{t=pick(src);n++}while(t===target&&n<20);target=t;later(()=>speak(t.ph),first?500:380)};
 setT(true);$('#gs').onclick=()=>speak(target.ph);
 function spawn(){
  const free=[0,1,2,3].filter(l=>!items.some(i=>i.lane===l&&i.y<d*2));if(!free.length)return;
  const lane=pick(free),nt=items.filter(i=>i.L===target).length;
  let L;if(nt===0||(nt<2&&Math.random()<.3))L=target;else L=pick(synDistract(target,6,vis(vi)));
  const el=document.createElement('div'),bal=Math.random()<.45;el.className='fl fr '+(bal?'bal':'bub');el.innerHTML=sy(L,false);
  const col=bal?'#fff3bf':'#e7f5ff';el.style.cssText+=`--c:${col};width:${d}px;height:${d}px;font-size:${d*.4}px`;
  const it={el,L,lane,x:lane*(W/4)+(W/4-d)/2,y:-d};el.onpointerdown=e=>{e.preventDefault();tap(it)};gf.appendChild(el);items.push(it);
 }
 function tap(it){
  if(!alive||it.gone)return;it.gone=true;const cx=it.x+d/2,cy=it.y+d/2;
  if(it.L===target){got++;$('#gc').textContent=got+' / '+GOAL;sPop();sCatch();fx(gf,cx,cy,'#4dabf7');it.el.classList.add('pop');setTimeout(()=>it.el.remove(),260);items.splice(items.indexOf(it),1);
   if(got>=GOAL){alive=false;later(()=>gameEnd('scatch'+vi,'مقاطع هابطة',miss<=3?3:miss<=6?2:1,()=>gameSylCatch(vi),vi,sgames),700);return}setT(false)}
  else{miss++;sBoop();it.gone=false;shake(it.el);toast('ليس هذا — استمع مرة أخرى 👂','info',1100);later(()=>speak(target.ph),700)}
 }
 function frame(now){if(!alive)return;const dt=Math.min(.05,(now-last)/1000)*sp;last=now;acc+=dt;if(acc>=1.3){acc=0;spawn()}
  for(const it of items.slice()){it.y+=v*dt;it.el.style.transform=`translate(${it.x}px,${it.y}px)`;if(it.y>H+d*.5){it.el.remove();items.splice(items.indexOf(it),1)}}raf=requestAnimationFrame(frame)}
 gameStop=()=>{alive=false;cancelAnimationFrame(raf)};raf=requestAnimationFrame(frame);
 if(QA)window.__g={items:()=>items.map(i=>({t:i.L.t,ok:i.L===target})),tap:()=>{const it=items.find(i=>i.L===target&&i.y>0);if(it)tap(it)},got:()=>got};
}
function gameSylArrow(vi){
 ctx=null;hdGame('السهم والحرف الصوتي',vi,sgames);
 const R=8,V=VOW.map(x=>x.v),vk=v=>VSP[v]||v,tg=[];
 const bag=sh(V);for(let k=0;k<R;k++){const v=k<V.length?bag[k]:pick(V);const c=pick(SYL[v].filter(q=>q.c!=='h'));tg.push(c)}
 sh(tg);
 view('',`<div class="gm"><div class="gbar"><button class="ab2 sp" id="gs" aria-label="sound">🔊</button><span class="gt" id="gtx">استمع ثم صوّب نحو الحرف الصوتي</span><span class="gc" id="gc">1 / ${R}</span></div><div class="gf" id="gf"><svg class="tr" id="tr"></svg><div class="ar" id="ar">${ARROW}</div><div class="cbase fr" id="cb"></div></div></div>`);
 const gf=$('#gf'),ar=$('#ar'),tr=$('#tr'),cb=$('#cb'),W=gf.clientWidth,H=gf.clientHeight;
 const d=Math.min(W/6*.92,H*.17),cH=Math.min(H*.15,W*.2),aw=Math.max(W*.07,20),ah=H*.17,Bx=W/2,By=H-cH-6,lim=1.25;
 cb.style.cssText=`height:${cH}px;min-width:${cH*1.1}px;font-size:${cH*.78}px`;
 ar.style.cssText=`width:${aw}px;height:${ah}px;left:${Bx-aw/2}px;top:${By-ah}px`;tr.setAttribute('width',W);tr.setAttribute('height',H);
 let r=0,a=0,busy=true,drag=false,tries=0,wrong=0,bubs=[],tS=null,alive=true;
 const say=()=>speak(tS.ph);$('#gs').onclick=say;
 function begin(){
  bubs.forEach(b=>b.el.remove());bubs=[];tr.innerHTML='';tS=tg[r];tries=0;
  cb.innerHTML=`<b class="cc">${tS.cs}</b><span class="qm">؟</span>`;
  sh(V).forEach((v,i)=>{const el=document.createElement('div');el.className='gbub fr vb';el.innerHTML=`<b class="vv">${v}</b>`;
   const x=(W/6)*(i+.5),y=H*.09+(i%2?d*.7:0);el.style.cssText=`width:${d}px;height:${d}px;left:${x-d/2}px;top:${y}px;font-size:${d*.55}px`;
   if(QA&&vk(v)===vk(tS.v))el.dataset.ok='1';gf.appendChild(el);bubs.push({el,v,x,y:y+d/2})});
  $('#gc').textContent=(r+1)+' / '+R;a=0;ar.style.transition='none';ar.style.transform='rotate(0rad)';tr.innerHTML='';busy=false;later(say,500);
 }
 function drawTr(show){if(!show){tr.innerHTML='';return}const dx=Math.sin(a),dy=-Math.cos(a),L0=Math.hypot(W,H)*1.1;tr.innerHTML=`<line x1="${Bx+dx*ah}" y1="${By+dy*ah}" x2="${Bx+dx*L0}" y2="${By+dy*L0}" stroke="#adb5bd" stroke-opacity=".9" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 10"/>`}
 function aim(e){const rc=gf.getBoundingClientRect(),px=e.clientX-rc.left,py=e.clientY-rc.top;let ang=Math.atan2(px-Bx,Math.max(8,By-py));a=Math.max(-lim,Math.min(lim,ang));ar.style.transition='none';ar.style.transform=`rotate(${a}rad)`;drawTr(true)}
 gf.onpointerdown=e=>{if(busy)return;drag=true;try{gf.setPointerCapture(e.pointerId)}catch(_){}aim(e);sTap()};
 gf.onpointermove=e=>{if(drag&&!busy)aim(e)};gf.onpointerup=()=>{if(!drag)return;drag=false;if(!busy)shoot()};
 function shoot(){
  busy=true;sWhoosh();const dx=Math.sin(a),dy=-Math.cos(a);let hit=null,ht=1e9;
  bubs.forEach(b=>{if(b.gone)return;const vx=b.x-Bx,vy=b.y-By,t=vx*dx+vy*dy;if(t<=0)return;const per=Math.abs(vx*dy-vy*dx);if(per<d/2+3&&t<ht){ht=t;hit=b}});
  const dist=hit?ht-d*.15:Math.hypot(W,H);ar.style.transition='transform .42s cubic-bezier(.3,.1,.6,1)';ar.style.transform=`translate(${dx*dist}px,${dy*dist}px) rotate(${a}rad)`;tr.innerHTML='';
  later(()=>{if(!alive)return;
   if(hit&&vk(hit.v)===vk(tS.v)){hit.gone=true;sPop();sOk();hit.el.classList.add('burst');fx(gf,hit.x,hit.y,'#4dabf7');setTimeout(()=>fx(gf,hit.x,hit.y,'#ffd43b'),120);ar.style.opacity='0';cb.innerHTML=sy(tS,false);toast(pick(PRAISE),'ok');
    later(()=>{hideFb();ar.style.opacity='1';if(r>=R-1){alive=false;gameEnd('sarrow'+vi,'السهم والحرف الصوتي',wrong<=2?3:wrong<=5?2:1,()=>gameSylArrow(vi),vi,sgames)}else{r++;begin()}},1400)}
   else{ar.style.opacity='0';
    if(hit){wrong++;tries++;sBoop();hit.el.classList.remove('wob');void hit.el.offsetWidth;hit.el.classList.add('wob');toast('حاول مرة أخرى 💪','info',1200);later(say,900);if(tries>=2){const c=bubs.find(b=>vk(b.v)===vk(tS.v));if(c)c.el.classList.remove('hintp')}}
    else{sMiss();toast('جرّب التصويب مرة أخرى 🎯','info',1200)}
    later(()=>{ar.style.opacity='1';ar.style.transition='none';a=0;ar.style.transform='rotate(0rad)';busy=false},500)}
  },440);
 }
 gameStop=()=>{alive=false};begin();
}
function gameSylBubble(vi){
 ctx=null;hdGame('أصِب الفقاعة بالسهم',vi,sgames);
 const R=5,own=SYL[VOW[vi].v].filter(s=>s.c!=='h'),tg=[];for(;tg.length<R;){const bag=sh(own);if(tg.length&&bag[0]===tg[tg.length-1])bag.push(bag.shift());tg.push(...bag)}tg.length=R;
 view('',`<div class="gm"><div class="gbar"><button class="ab2 sp" id="gs" aria-label="sound">🔊</button><span class="gt" id="gtx">استمع ثم صوّب نحو المقطع</span><span class="gc" id="gc">1 / ${R}</span></div><div class="gf" id="gf"><svg class="tr" id="tr"></svg><div class="ar" id="ar">${ARROW}</div></div></div>`);
 const gf=$('#gf'),ar=$('#ar'),tr=$('#tr'),W=gf.clientWidth,H=gf.clientHeight;
 const d=Math.min(W/8*.9,H*.17),aw=Math.max(W*.08,22),ah=H*.22,Bx=W/2,By=H-5,lim=1.22;
 ar.style.cssText=`width:${aw}px;height:${ah}px;left:${Bx-aw/2}px;top:${By-ah}px`;tr.setAttribute('width',W);tr.setAttribute('height',H);
 let r=0,a=0,busy=true,drag=false,tries=0,wrong=0,bubs=[],tS=null,alive=true;
 const say=()=>speak(tS.ph);$('#gs').onclick=say;
 function begin(){
  bubs.forEach(b=>b.el.remove());bubs=[];tr.innerHTML='';tS=tg[r];tries=0;
  const Ss=sh([tS,...synDistract(tS,7,vis(vi))]);
  Ss.forEach((s,i)=>{const el=document.createElement('div');el.className='gbub fr';el.innerHTML=sy(s,false);
   const x=(W/8)*(i+.5),y=H*.13+(i%2?d*.55:0);el.style.cssText=`width:${d}px;height:${d}px;left:${x-d/2}px;top:${y}px;font-size:${d*.34}px`;
   if(QA&&s===tS)el.dataset.ok='1';gf.appendChild(el);bubs.push({el,s,x,y:y+d/2})});
  $('#gc').textContent=(r+1)+' / '+R;a=0;ar.style.transition='none';ar.style.transform='rotate(0rad)';tr.innerHTML='';busy=false;later(say,500);
 }
 function drawTr(show){if(!show){tr.innerHTML='';return}const dx=Math.sin(a),dy=-Math.cos(a),L0=Math.hypot(W,H)*1.1;tr.innerHTML=`<line x1="${Bx+dx*ah}" y1="${By+dy*ah}" x2="${Bx+dx*L0}" y2="${By+dy*L0}" stroke="#fff" stroke-opacity=".9" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 10"/>`}
 function aim(e){const rc=gf.getBoundingClientRect(),px=e.clientX-rc.left,py=e.clientY-rc.top;let ang=Math.atan2(px-Bx,Math.max(8,By-py));a=Math.max(-lim,Math.min(lim,ang));ar.style.transition='none';ar.style.transform=`rotate(${a}rad)`;drawTr(true)}
 gf.onpointerdown=e=>{if(busy)return;drag=true;try{gf.setPointerCapture(e.pointerId)}catch(_){}aim(e);sTap()};
 gf.onpointermove=e=>{if(drag&&!busy)aim(e)};gf.onpointerup=()=>{if(!drag)return;drag=false;if(!busy)shoot()};
 function shoot(){
  busy=true;sWhoosh();const dx=Math.sin(a),dy=-Math.cos(a);let hit=null,ht=1e9;
  bubs.forEach(b=>{if(b.gone)return;const vx=b.x-Bx,vy=b.y-By,t=vx*dx+vy*dy;if(t<=0)return;const per=Math.abs(vx*dy-vy*dx);if(per<d/2+3&&t<ht){ht=t;hit=b}});
  const dist=hit?ht-d*.15:Math.hypot(W,H);ar.style.transition='transform .42s cubic-bezier(.3,.1,.6,1)';ar.style.transform=`translate(${dx*dist}px,${dy*dist}px) rotate(${a}rad)`;tr.innerHTML='';
  later(()=>{if(!alive)return;
   if(hit&&hit.s===tS){hit.gone=true;sPop();sOk();hit.el.classList.add('burst');fx(gf,hit.x,hit.y,'#4dabf7');setTimeout(()=>fx(gf,hit.x,hit.y,'#ffd43b'),120);ar.style.opacity='0';toast(pick(PRAISE),'ok');
    later(()=>{hideFb();ar.style.opacity='1';if(r>=R-1){alive=false;gameEnd('sbubble'+vi,'أصِب الفقاعة بالسهم',wrong<=2?3:wrong<=5?2:1,()=>gameSylBubble(vi),vi,sgames)}else{r++;begin()}},1300)}
   else{ar.style.opacity='0';
    if(hit){wrong++;tries++;sBoop();hit.el.classList.remove('wob');void hit.el.offsetWidth;hit.el.classList.add('wob');toast('حاول مرة أخرى 💪','info',1200);later(say,900);if(tries>=2){const c=bubs.find(b=>b.s===tS);if(c)c.el.classList.remove('hintp')}}
    else{sMiss();toast('جرّب التصويب مرة أخرى 🎯','info',1200)}
    later(()=>{ar.style.opacity='1';ar.style.transition='none';a=0;ar.style.transform='rotate(0rad)';busy=false},500)}
  },440);
 }
 gameStop=()=>{alive=false};begin();
}

const A6='M70 58C62 44 32 44 32 65C32 86 62 86 70 72';
const GL={
a:[A6,'M70 45L70 85'],b:['M30 10L30 85','M30 60C36 44 70 44 70 65C70 86 38 86 30 70'],c:['M70 55C60 42 30 42 30 65C30 88 60 88 70 75'],
d:[A6,'M70 10L70 85'],e:['M30 65L70 65C70 40 30 40 30 65C30 88 62 90 70 76'],f:['M68 15C50 5 42 15 42 30L42 85','M28 45L62 45'],
g:[A6,'M70 45L70 95C70 112 40 112 30 100'],h:['M30 10L30 85','M30 58C36 42 70 42 70 62L70 85'],i:['M50 45L50 85','M50 22L50 24'],
j:['M50 45L50 100C50 112 38 112 30 105','M50 22L50 24'],k:['M30 10L30 85','M68 45L30 68','M42 62L70 85'],l:['M50 10L50 85'],
m:['M25 45L25 85','M25 58C30 42 50 42 50 60L50 85','M50 58C55 42 75 42 75 60L75 85'],n:['M30 45L30 85','M30 58C36 42 70 42 70 62L70 85'],
o:['M50 45C25 45 25 85 50 85C75 85 75 45 50 45'],p:['M30 45L30 110','M30 60C36 44 70 44 70 65C70 86 38 86 30 70'],q:[A6,'M70 45L70 110'],
r:['M35 45L35 85','M35 62C40 46 55 42 66 48'],s:['M68 52C60 42 34 42 34 56C34 70 66 62 66 76C66 90 38 90 30 78'],
t:['M45 18L45 78C45 88 55 88 62 84','M30 45L62 45'],u:['M30 45L30 70C30 92 66 92 70 68','M70 45L70 85'],v:['M28 45L50 85L72 45'],
w:['M20 45L35 85L50 55L65 85L80 45'],x:['M30 45L70 85','M70 45L30 85'],y:['M28 45L50 85','M72 45L45 105C40 112 32 112 28 108'],z:['M30 45L70 45L30 85L70 85'],
A:['M50 10L25 85','M50 10L75 85','M35 60L65 60'],B:['M30 10L30 85','M30 10L50 10C74 10 74 46 50 46L30 46','M50 46C78 46 78 85 50 85L30 85'],
C:['M72 25C62 5 28 8 28 47C28 86 62 90 72 70'],D:['M30 10L30 85','M30 10L46 10C82 10 82 85 46 85L30 85'],
E:['M30 10L30 85','M30 10L70 10','M30 46L62 46','M30 85L70 85'],F:['M30 10L30 85','M30 10L70 10','M30 46L62 46'],
G:['M72 25C62 5 28 8 28 47C28 86 72 92 72 62','M72 62L52 62'],H:['M28 10L28 85','M72 10L72 85','M28 46L72 46'],
I:['M50 10L50 85','M36 10L64 10','M36 85L64 85'],J:['M62 10L62 65C62 90 30 90 28 68'],K:['M30 10L30 85','M70 10L30 52','M44 42L72 85'],
L:['M30 10L30 85L70 85'],M:['M22 85L22 10L50 60L78 10L78 85'],N:['M28 85L28 10L72 85L72 10'],O:['M50 10C15 10 15 85 50 85C85 85 85 10 50 10'],
P:['M30 10L30 85','M30 10L50 10C78 10 78 50 50 50L30 50'],Q:['M50 10C15 10 15 85 50 85C85 85 85 10 50 10','M54 65L74 90'],
R:['M30 10L30 85','M30 10L50 10C78 10 78 50 50 50L30 50','M48 50L72 85'],S:['M70 22C62 8 32 8 32 28C32 48 70 44 70 66C70 90 38 90 28 74'],
T:['M25 10L75 10','M50 10L50 85'],U:['M28 10L28 60C28 94 72 94 72 60L72 10'],V:['M25 10L50 85L75 10'],W:['M15 10L32 85L50 30L68 85L85 10'],
X:['M28 10L72 85','M72 10L28 85'],Y:['M25 10L50 48','M75 10L50 48L50 85'],Z:['M28 10L72 10L28 85L72 85']

};


