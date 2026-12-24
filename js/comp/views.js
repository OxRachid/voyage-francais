'use strict';
/* ---- عرض أنشطة الرحلة 3 ---- */
REN.clearn=function(rd,report){
 const c=CL3[rd.ci],ws=CW3.filter(x=>x.c===c);
 shell(ctx.pill,`<div class="card fill lc"><div class="hint">المجموعة ${rd.ci+1} من ${CL3.length}</div>
   <div class="cbig fr">${c}</div>
   <div class="cstg">${CV3.map(v=>`<button class="csy" data-v="${v}">${kw(c+v,c,7.6)}</button>`).join('')}</div>
   <div class="cwd">${ws.map(x=>`<button class="cwb" data-w="${x.w}">${stk(x.w)}${kw(x.w,c,8.6)}</button>`).join('')}</div></div>
  <div class="nav">${(ctx.mode==='act'&&ctx.i>=1)?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn pri" id="nx">${ctx.i===ctx.rounds.length-1?'أنهيت ✓':'التالي ←'}</button></div>`,'');
 $('.slide').classList.add('grp','lrn');
 document.querySelectorAll('.csy').forEach(b=>b.onclick=()=>{sTap();speak(cph3(c,b.dataset.v));document.querySelectorAll('.csy').forEach(z=>z.classList.remove('on'));b.classList.add('on')});
 document.querySelectorAll('.cwb').forEach(b=>b.onclick=()=>{sTap();speak(b.dataset.w);document.querySelectorAll('.cwb').forEach(z=>z.classList.remove('on'));b.classList.add('on')});
 later(()=>speak(ws[0].w),300);
 const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();ctx.i-=1;cnext()};
 $('#nx').onclick=()=>{sTap();report(true)};
};
REN.ccircle=function(rd,report){
 const w=rd.w,c=w.c,n=c.length;let got=0,bad=0,locked=false;
 shell(ctx.pill,`<div class="hbar"><span class="tx">المس حرفَي المجموعة <b class="fr ctg">${c}</b></span><button class="ab2 sp" id="hs">🔊</button></div>
  <div class="card fill ccard">${stk(w.w)}<div class="clt fr">${w.w.split('').map((ch,i)=>`<button class="cl1" data-i="${i}" ${QA&&i<n?'data-ok="1"':''}>${ch}</button>`).join('')}</div></div>`,'');
 $('.slide').classList.add('grp');
 $('#hs').onclick=()=>speak(w.w);later(()=>speak(w.w),300);
 document.querySelectorAll('.cl1').forEach(b=>b.onclick=()=>{
  if(locked||b.classList.contains('found'))return;
  if(+b.dataset.i<n){b.classList.add('found');sOk();got++;
   if(got>=n){locked=true;markGood(w.w);toast(pick(PRAISE),'ok');later(()=>report(bad===0),1400)}}
  else{bad++;sSoft();shake(b);markWeak(w.w);if(ctx.mode==='exam')ctx.wrongL.push(w.w);toast('ابحث عن الحرفين الأولين من المجموعة 💪','info',1400)}
 });
};
REN.cbuild=function(rd,report){
 const w=rd.w,seq=w.s;let pos=0,bad=0,locked=false;
 shell(ctx.pill,`<div class="hbar"><span class="tx">استمع ثم رتّب أجزاء الكلمة</span><button class="ab2 sp" id="ps">🔊</button></div>
  <div class="card fill ccard">${stk(w.w)}<div class="cslots fr">${seq.map(()=>`<span class="cs q">؟</span>`).join('')}</div></div>
  <div class="opts c${rd.opts.length>3?2:3}" style="--oh:15">${rd.opts.map((o,k)=>`<button class="op" data-k="${k}" ${QA&&o===seq[0]?'data-ok="1"':''}>${kw(o,'',o.length>3?8.6:10.5)}</button>`).join('')}</div>`,'');
 $('.slide').classList.add('grp','th-tint');
 $('#ps').onclick=()=>speak(w.w);later(()=>speak(w.w),300);
 const sl=[...document.querySelectorAll('.cs')];
 document.querySelectorAll('.op').forEach(b=>b.onclick=()=>{
  if(locked||b.disabled)return;const o=rd.opts[+b.dataset.k];
  if(o===seq[pos]){sl[pos].innerHTML=kw(o,'',o.length>3?8.6:10.5);sl[pos].classList.remove('q');sl[pos].classList.add('on');b.disabled=true;b.classList.add('good');sPop();pos++;
   if(pos>=seq.length){locked=true;markGood(w.w);toast(pick(PRAISE),'ok');later(()=>report(bad===0),1400)}}
  else{bad++;sSoft();shake(b);markWeak(w.w);if(ctx.mode==='exam')ctx.wrongL.push(w.w);toast('استمع إلى الكلمة مرة أخرى 👂','info',1300);later(()=>speak(w.w),900)}
 });
};
REN.csent=function(rd,report){
 const s=rd.s,txt=s.join(' ')+'.';let pos=0,bad=0,locked=false;
 const opts=sh(s.map((x,i)=>({x,i})));
 shell(ctx.pill,`<div class="hbar"><span class="tx">استمع ثم رتّب كلمات الجملة</span><button class="ab2 sp" id="ps">🔊</button></div>
  <div class="card fill ccard"><div class="sline fr" id="sl">${s.map(()=>`<span class="sw q">؟</span>`).join('')}</div></div>
  <div class="swords fr">${opts.map(o=>`<button class="swb" data-i="${o.i}" ${QA&&o.i===0?'data-ok="1"':''}>${o.x}</button>`).join('')}</div>`,'');
 $('.slide').classList.add('grp');
 $('#ps').onclick=()=>speak(txt);later(()=>speak(txt),300);
 const sl=[...document.querySelectorAll('.sw')];
 document.querySelectorAll('.swb').forEach(b=>b.onclick=()=>{
  if(locked||b.disabled)return;const i=+b.dataset.i;
  if(s[i]===s[pos]){sl[pos].textContent=s[pos];sl[pos].classList.remove('q');sl[pos].classList.add('on');b.disabled=true;b.classList.add('used');sPop();pos++;
   if(pos>=s.length){locked=true;markGood(rd.L);toast(pick(PRAISE),'ok');later(()=>report(bad===0),1500)}}
  else{bad++;sSoft();shake(b);markWeak(rd.L);if(ctx.mode==='exam')ctx.wrongL.push(rd.L);toast('استمع إلى الجملة مرة أخرى 👂','info',1300);later(()=>speak(txt),900)}
 });
};
