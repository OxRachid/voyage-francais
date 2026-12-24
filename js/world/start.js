'use strict';
/* ===================== الشاشات الرئيسية ===================== */
function hdHome(){$('#hd').innerHTML=`<div class="stats"><span>⭐ ${totalStars()}</span><span>🏆 ${trophies()}/9</span></div>`}

function start(){
 ctx=null;$('#hd').innerHTML='';
 world();
 const sp=document.createElement('div');sp.id='splash';
 sp.innerHTML=`<div class="sp-bg" style="background-image:url(${WM_PANO})"></div><div class="sp-sh"></div>
 <div class="sp-c"><img class="sp-logo" alt="" src="assets/logo.webp">
 <div class="sp-t">رحلتك تبدأ الآن</div><div class="sp-s">نجهّز لك العالم…</div></div>
 <div class="sp-bw"><div class="sp-bar"><i id="spf"></i><b id="spstar">⭐</b></div><div class="sp-p" id="spp">0%</div></div>`;
 document.body.appendChild(sp);
 const urls=[...Object.values(WM_EMB),...Object.values(WM_BAN),...Object.keys(SVGI).map(k=>(SVGI[k].match(/src="([^"]+)"/)||[])[1]).filter(Boolean)];
 const tasks=[PANO_EL,...Object.values(GATE_EL),...window.__keep].map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve());
 urls.forEach(u=>{const im=new Image();im.src=u;tasks.push(im.decode?im.decode().catch(()=>{}):Promise.resolve())});
 tasks.push(Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,1500))]));
 let done=0;tasks.forEach(t=>t.then(()=>{done++}));
 const T0=performance.now(),MIN=1600;let disp=0,fin=false;
 const f=$('#spf'),st=$('#spstar'),pp=$('#spp');
 const tick=()=>{const el=performance.now()-T0,real=done/tasks.length*100,tgt=Math.min(real,el/MIN*100);
  disp+=Math.max(.35,(tgt-disp)*.12);if(disp>tgt)disp=tgt;
  f.style.width=disp+'%';st.style.left=disp+'%';pp.textContent=Math.round(disp)+'%';
  if(disp>=99.9&&done>=tasks.length&&!fin){fin=true;f.style.width='100%';st.style.left='100%';pp.textContent='100%';
   setTimeout(()=>{sp.classList.add('out');setTimeout(()=>sp.remove(),700)},260);return}
  if(!fin)requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
 setTimeout(()=>{done=tasks.length},6000);
}

function resetJ(j){
 S.games=S.games||{};S.tu=S.tu||{};S.weak=S.weak||{};
 if(j===0){S.secs={};S.final=null;S.seen={};Object.keys(S.weak).forEach(k=>{if(k.length===1)delete S.weak[k]});
  Object.keys(S.games).forEach(k=>{if(!/^s(catch|bubble)/.test(k))delete S.games[k]});Object.keys(S.tu).forEach(k=>{if(/^A/.test(k))delete S.tu[k]})}
 else if(j===2){S.j3=null;Object.keys(S.games).forEach(k=>{if(/^cgame/.test(k))delete S.games[k]});Object.keys(S.tu).forEach(k=>{if(/^C/.test(k))delete S.tu[k]})}
 else{S.j2=null;Object.keys(S.weak).forEach(k=>{if(k.length>1)delete S.weak[k]});
  Object.keys(S.games).forEach(k=>{if(/^s(catch|bubble)/.test(k))delete S.games[k]});Object.keys(S.tu).forEach(k=>{if(/^S/.test(k))delete S.tu[k]})}
 save();
}
function askReset(j){
 const o=document.createElement('div');o.className='modal';o.id='md';
 o.innerHTML=`<div class="mbox"><div class="mp">${PARROT}</div><h3>هل تريد بدء هذه الرحلة من جديد؟</h3><p>سيُمحى ما أنجزته في هذه الرحلة فقط: النجوم والأقسام والاختبارات، ولن تعود إليها.</p><div class="row"><button class="btn go" id="mn">لا، أكمل رحلتي</button><button class="btn warn" id="my">نعم، ابدأ من جديد</button></div></div>`;
 document.body.appendChild(o);
 $('#mn').onclick=()=>{sTap();o.remove()};
 $('#my').onclick=()=>{o.remove();resetJ(j);sSoft();[map,smap,cmap][j]();toast('تمّت إعادة الرحلة من البداية 🌱','info',2200)};
}
function teacherGate(key,onOk,msg){
 const o=document.createElement('div');o.className='modal';o.id='tg';document.body.appendChild(o);
 const close=()=>o.remove();
 const ask=()=>{
  o.innerHTML=`<div class="mbox gate"><div class="mp">${PARROT}</div><h3>هل أنت أستاذ؟</h3><p>${msg||'هذا الجزء مقفل حاليًا'}</p><div class="row"><button class="btn go" id="tg_y">نعم، أنا الأستاذ</button><button class="btn" id="tg_n">لا</button></div></div>`;
  $('#tg_n').onclick=()=>{sTap();close();sSoft()};$('#tg_y').onclick=()=>{sTap();sum('')};
 };
 const sum=m=>{
  const a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8),ans=String(a+b);let cur='';o.dataset.ans=ans;
  o.innerHTML=`<div class="mbox gate"><h3>حلّ المسألة</h3><div class="sum fr">${a} + ${b} = ؟</div><div class="ansd fr" id="tg_d">&nbsp;</div><div class="msg" id="tg_m">${m||'&nbsp;'}</div><div class="keys fr">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}<button class="dl" id="tg_b">⌫</button><button data-n="0">0</button><button class="ok" id="tg_k">✓</button></div><div class="row"><button class="btn" id="tg_c">إلغاء</button></div></div>`;
  const dsp=()=>{$('#tg_d').textContent=cur||' '};
  o.querySelectorAll('.keys [data-n]').forEach(b=>b.onclick=()=>{if(cur.length<3){cur+=b.dataset.n;sTap();dsp()}});
  $('#tg_b').onclick=()=>{cur=cur.slice(0,-1);sTap();dsp()};
  $('#tg_c').onclick=()=>{sTap();close()};
  $('#tg_k').onclick=()=>{
   if(cur===ans){close();S.tu=S.tu||{};S.tu[key]=1;save();sOk();onOk();toast('🔓 فُتح بواسطة الأستاذ','ok',2000)}
   else{sSoft();shake($('#tg_d'));later(()=>sum('حاول مرة أخرى 💪'),500)}
  };
 };
 ask();
}
