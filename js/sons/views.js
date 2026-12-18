'use strict';
/* ---- العرض ---- */
REN.slearn=function(rd,report){
 const x=VOW[rd.vi];
 if(rd.kind==='intro'){
  shell(ctx.pill,`<div class="card fill lc"><div class="hint">الصوت الجديد</div>
   <div class="wb"><div class="vbig fr">${x.v}</div><button class="ab2 sp" id="a1">🔊</button></div>
   <div class="snd">${x.tip}</div>
   <div class="eqp"><div class="eq">${sy(mkS('b',x.v),false)}</div><div class="legend"><i class="dot b"></i> الحرف الصامت &nbsp; <i class="dot r"></i> الصوت</div></div></div>
   <div class="nav"><button class="btn pri" id="nx">التالي ←</button></div>`,'');
  $('.slide').classList.add('grp','lrn');
  $('#a1').onclick=()=>speak(VINTRO[x.v]);later(()=>speak(VINTRO[x.v]),300);
  $('#nx').onclick=()=>{sTap();report(true)};return;
 }
 shell(ctx.pill,`<div class="card fill lc"><div class="eqp" id="eq"><div class="eq" style="opacity:.45;font-size:calc(var(--s)*5)">المس مقطعًا لتسمعه</div></div>
   <div class="stg">${rd.list.map((s,k)=>`<button class="sgt ${snote(s)?'sp1':''}" data-k="${k}">${sy(s,false)}</button>`).join('')}</div></div>
  <div class="nav">${(ctx.mode==='act'&&ctx.i>=1)?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn pri" id="nx">${ctx.i===ctx.rounds.length-1?'أنهيت ✓':'التالي ←'}</button></div>`,'');
 $('.slide').classList.add('grp','lrn');
 document.querySelectorAll('.sgt').forEach(b=>b.onclick=()=>{
  const s=rd.list[+b.dataset.k];sTap();speak(s.ph);
  document.querySelectorAll('.sgt').forEach(z=>z.classList.remove('on'));b.classList.add('on');
  const n=snote(s);$('#eq').innerHTML=`<div class="eq"><span class="sy"><b class="cc${s.c==='h'?' hs':''}">${s.cs}</b></span> <span class="plus">+</span> <span class="sy"><b class="vv">${s.v}</b></span> <span class="plus">=</span> ${sy(s,false)}</div>${n?`<div class="nt">${n}</div>`:''}`;
 });
 const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();ctx.i-=1;jnext()};
 $('#nx').onclick=()=>{sTap();report(true)};
};

REN.sread=function(rd,report){
 let p=0;const P=rd.pages;
 const draw=()=>{
  const ws=P[p];
  shell(ctx.pill,`<div class="task">اقرأ الكلمات <b>(دون نطق)</b> — الصفحة ${p+1} من ${P.length}</div>
   <div class="rgrid fr">${ws.map((w,i)=>`<button class="rw" data-i="${i}">${cw(w.w,true)}</button>`).join('')}</div>
   <div class="nav"><button class="btn pri" id="nx">${p===P.length-1?'أنهيت ✓':'التالي ←'}</button></div>`,'');
  $('.slide').classList.add('grp');
  document.querySelectorAll('.rw').forEach(b=>b.onclick=()=>{const w=ws[+b.dataset.i];b.classList.add('ok');sTap();speak(wsay(w))});
  $('#nx').onclick=()=>{sTap();if(p<P.length-1){p++;draw()}else report(true)};
 };
 draw();
};
REN.slink=function(rd,report){
 const it=rd.items;let sl=null,sr=null,done=0,bad=false;
 const PC=['#e03131','#1971c2','#2f9e44','#7048e8','#495057','#d99a00'];
 shell(ctx.pill,`<div class="task">${rd.tx}</div><div class="card fill"><div class="lk"><div class="lkc l" id="lkl">${sh(it).map((x,k)=>`<button class="ab2 sp lks" data-i="${x.id}" data-c="${PC[k%PC.length]}" style="--spc:${PC[k%PC.length]}">🔊</button>`).join('')}</div><div class="lkc" id="lkr">${sh(it).map(x=>`<button class="lki" data-i="${x.id}">${x.h}</button>`).join('')}</div></div></div>`,'');
 $('.slide').classList.add('grp','th-m'+(ctx.i%3));
 const chk=()=>{
  if(!sl||!sr)return;
  if(sl.dataset.i===sr.dataset.i){const c=sl.dataset.c;[sl,sr].forEach(b=>{b.classList.remove('sel');b.classList.add('done');b.style.setProperty('--lc',c)});sr.style.background=c;sr.style.borderColor=c;sPair();markGood(sl.dataset.i);done++;sl=sr=null;
   if(done===it.length){toast(pick(PRAISE),'ok');later(()=>report(!bad),1400)}}
  else{bad=true;markWeak(sl.dataset.i);sSoft();shake(sl);shake(sr);sl.classList.remove('sel');sr.classList.remove('sel');sl=sr=null}
 };
 document.querySelectorAll('#lkl .lks').forEach(b=>b.onclick=()=>{speak(it.find(x=>x.id===b.dataset.i).say);if(b.classList.contains('done'))return;if(sl)sl.classList.remove('sel');sl=b;b.classList.add('sel');chk()});
 document.querySelectorAll('#lkr .lki').forEach(b=>b.onclick=()=>{if(b.classList.contains('done'))return;if(sr)sr.classList.remove('sel');sr=b;b.classList.add('sel');chk()});
};

REN.sbuild=function(rd,report){
 const s=rd.s;let tries=0,locked=false;
 shell(ctx.pill,`<div class="card fill bcard"><div class="hint">اسمع ثم اسحب الحرف الصامت إلى مكانه</div>
   <div class="brow"><div class="slot" id="slot">؟</div><span class="plus">+</span><div class="vtile fr">${s.v}</div><button class="ab2 sp" id="bs">🔊</button></div></div>
  <div class="tiles" id="tiles">${rd.opts.map((c,k)=>`<button class="ct fr" data-c="${c}" ${QA&&c===s.cs?'data-ok="1"':''}>${c}</button>`).join('')}</div>`,'');
 $('.slide').classList.add('grp');
 $('#bs').onclick=()=>speak(s.ph);later(()=>speak(s.ph),300);
 const slot=$('#slot');
 function attempt(el){
  if(locked)return;
  if(el.dataset.c===s.cs){
   locked=true;el.classList.add('used');slot.classList.add('on');slot.innerHTML=`<span class="sy"><b class="cc${s.c==='h'?' hs':''}">${s.cs}</b></span>`;sPop();markGood(s.t);
   document.querySelector('.brow').classList.add('joined');toast(pick(PRAISE),'ok');
   later(()=>report(tries===0),1500);
  }else{
   tries++;sSoft();markWeak(s.t);if(ctx.mode==='exam')ctx.wrongL.push(s.t);shake(el);el.style.transform='';later(()=>speak(s.ph),700);
   if(tries>=2){const c=[...document.querySelectorAll('.ct')].find(b=>b.dataset.c===s.cs);if(c)c.classList.remove('hintp')}
   else toast('حاول مرة أخرى 💪','info',1300);
  }
 }
 document.querySelectorAll('.ct').forEach(el=>{
  let st=null;
  el.onpointerdown=e=>{if(locked||el.classList.contains('used'))return;st={x:e.clientX,y:e.clientY,m:false};try{el.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('drag')};
  el.onpointermove=e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)>8)st.m=true;el.style.transform=`translate(${dx}px,${dy}px) scale(1.08)`};
  el.onpointerup=e=>{if(!st)return;const m=st.m;st=null;el.classList.remove('drag');
   const r=slot.getBoundingClientRect(),inside=e.clientX>r.left-24&&e.clientX<r.right+24&&e.clientY>r.top-24&&e.clientY<r.bottom+24;
   if(!m||inside){el.style.transform='';attempt(el)}else{el.classList.add('back');el.style.transform='';setTimeout(()=>el.classList.remove('back'),260)}};
  el.onpointercancel=()=>{st=null;el.classList.remove('drag');el.style.transform=''};
 });
};

REN.shunt=function(rd,report){
 const s=rd.s,{cells,k}=sHuntCells(s,rd.vl);let found=0,bad=0,locked=false;
 shell(ctx.pill,`<div class="hbar"><span class="tx">استمع ثم ابحث عن المقطع</span><button class="ab2 sp" id="hs">🔊</button><span class="hc" id="hc">0 / ${k}</span></div>
  <div class="hgrid">${cells.map((c,i)=>`<button class="hcell" data-i="${i}" style="--tb:#1c7ed624" ${QA&&c.ok?'data-ok="1"':''}>${sy(c.s,false)}</button>`).join('')}</div>`,'');
 $('.slide').classList.add('grp','sg','th-h'+(ctx.i%4));
 $('#hs').onclick=()=>speak(s.ph);later(()=>speak(s.ph),300);
 const bs=[...document.querySelectorAll('.hcell')];
 later(()=>{if(locked)return;const r=bs.find(b=>!b.classList.contains('found')&&cells[+b.dataset.i].ok);if(r)r.classList.remove('hintp')},14000);
 bs.forEach(b=>b.onclick=()=>{
  if(locked||b.classList.contains('found'))return;const c=cells[+b.dataset.i];
  if(c.ok){found++;b.classList.add('found');b.classList.remove('hintp');b.textContent='✓';sOk();$('#hc').textContent=found+' / '+k;
   if(found>=k){locked=true;markGood(s.t);toast(pick(PRAISE),'ok');later(()=>report(bad===0),1400)}}
  else{bad++;sSoft();shake(b);markWeak(s.t);toast('هذا مقطع آخر، استمع وحاول مرة أخرى','info',1400);later(()=>speak(s.ph),900)}
 });
};

const LOCO=`<svg viewBox="0 0 64 56"><rect x="22" y="4" width="10" height="16" rx="2" fill="#495057"/><rect x="18" y="1" width="18" height="5" rx="2" fill="#212529"/><rect x="36" y="10" width="26" height="30" rx="4" fill="#fd7e14"/><rect x="41" y="15" width="14" height="12" rx="2" fill="#a5d8ff"/><rect x="2" y="20" width="38" height="22" rx="8" fill="#343a40"/><circle cx="8" cy="31" r="5" fill="#ffd43b"/><rect x="2" y="40" width="60" height="5" rx="2" fill="#e03131"/><circle cx="14" cy="48" r="6" fill="#212529"/><circle cx="14" cy="48" r="2.4" fill="#ffd43b"/><circle cx="34" cy="48" r="6" fill="#212529"/><circle cx="34" cy="48" r="2.4" fill="#ffd43b"/><circle cx="52" cy="48" r="6" fill="#212529"/><circle cx="52" cy="48" r="2.4" fill="#ffd43b"/></svg>`;
REN.strain=function(rd,report){
 const seq=rd.seq;let pos=0,bad=0,locked=false;
 shell(ctx.pill,`<div class="hbar"><span class="tx">${rd.tx||'استمع إلى القطار ثم رتّب المقاطع'}</span><button class="ab2 sp" id="ps">🔊</button></div>
  <div class="card fill trn"><div class="train"><span class="loco">${LOCO}</span>${seq.map((s,i)=>`<span class="wg" data-i="${i}"><i class="q">؟</i></span>`).join('')}</div></div>
  <div class="opts c2" style="--oh:19">${rd.opts.map((o,k)=>`<button class="op" data-k="${k}" ${QA?`data-t="${o.t}"`:''}><span class="lt3 fr sy3">${sy(o,false)}</span></button>`).join('')}</div>`,'');
 $('.slide').classList.add('grp');
 const wg=[...document.querySelectorAll('.wg')];
 function play(){if(rd.word){speak(rd.word);wg.forEach(w=>w.classList.add('glow'));later(()=>wg.forEach(w=>w.classList.remove('glow')),900);return}seq.forEach((s,i)=>{later(()=>{speak(s.ph);wg.forEach(w=>w.classList.remove('glow'));wg[i].classList.add('glow')},i*1300)});later(()=>wg.forEach(w=>w.classList.remove('glow')),seq.length*1300)}
 $('#ps').onclick=play;later(play,300);
 const bs=[...document.querySelectorAll('.op')];
 bs.forEach(b=>b.onclick=()=>{
  if(locked||b.disabled)return;const o=rd.opts[+b.dataset.k];
  if(o.t===seq[pos].t){
   wg[pos].innerHTML=sy(o,false);wg[pos].classList.add('filled');b.disabled=true;b.classList.add('good');sPop();markGood(o.t);pos++;
   if(pos>=seq.length){locked=true;toast(pick(PRAISE),'ok');later(()=>report(bad===0),1400)}
  }else{bad++;sSoft();shake(b);markWeak(seq[pos].t);if(ctx.mode==='exam')ctx.wrongL.push(seq[pos].t);toast('استمع إلى القطار مرة أخرى 👂','info',1300);later(play,1000)}
 });
};

REN.smem=function(rd,report){
 const Ss=rd.Ss,snd=rd.kind==='snd';
 let cards=rd.cards||Ss.flatMap(s=>snd?[{p:s.t,h:sy(s,false),say:s.ph},{p:s.t,h:'<span class="spk">🔊</span>',say:s.ph}]:[{p:s.t,h:sy(s,false),say:s.ph},{p:s.t,h:sy(s,true),say:s.ph}]);
 cards=sh(cards);const cols=['#e03131','#1971c2','#2f9e44','#7048e8','#495057','#d99a00'];
 shell(ctx.pill,`<div class="task">${rd.task?rd.task:snd?'اقلب بطاقتين: المقطع المكتوب مع صوته':'اقلب بطاقتين: المقطع بالحروف الصغيرة مع الكبيرة'}</div><div class="mem sm">${cards.map((c,k)=>`<button class="mc" data-k="${k}" ${QA?`data-p="${c.p}"`:''} style="--c:${cols[k%cols.length]}"><span class="mci"><span class="mf bk">؟</span><span class="mf ft fr">${c.h}</span></span></button>`).join('')}</div>`,'');
 const PCm=[['#e03131','#ffe3e3'],['#1971c2','#d0ebff'],['#2f9e44','#d3f9d8']];
 let first=null,lock=false,found=0,miss=0;
 document.querySelectorAll('.mc').forEach(b=>b.onclick=()=>{
  if(lock||b.classList.contains('up')||b.classList.contains('ok'))return;
  const c=cards[+b.dataset.k];b.classList.add('up');sTap();speak(c.say);
  if(!first){first=b;return}
  const f=first,a=cards[+f.dataset.k];first=null;
  if(a.p===c.p){lock=true;later(()=>{f.classList.replace('up','ok');b.classList.replace('up','ok');const pc=PCm[found%PCm.length];[f,b].forEach(x=>{const ft=x.querySelector('.ft');ft.style.background=pc[1];ft.style.borderColor=pc[0]});sPair();found++;markGood(c.p);lock=false;
    if(found===Ss.length){toast(pick(PRAISE),'ok');later(()=>report(miss<=3),1400)}},500)}
  else{miss++;lock=true;sSoft();markWeak(a.p);later(()=>{f.classList.remove('up');b.classList.remove('up');lock=false},1000)}
 });
};

