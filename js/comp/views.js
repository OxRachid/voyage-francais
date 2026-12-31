'use strict';
/* ---- عرض أنشطة الرحلة 3 ---- */
REN.clearn=function(rd,report){
 const D=rd.D,c=D.CL[rd.ci],ws=D.CW.filter(x=>x.c===c);
 shell(ctx.pill,`<div class="card fill lc"><div class="hint">المجموعة ${rd.ci+1} من ${D.CL.length}</div>
   <div class="cbig fr">${c}</div>
   <div class="cstg">${(D.SYS?D.SYS[c]:CV3.map(v=>c+v)).map(sy=>`<button class="csy" data-v="${sy}">${kw(sy,c,D.SYS?(sy.length>3?7:8.6):7.6)}</button>`).join('')}</div>
   <div class="cwd">${ws.map(x=>`<button class="cwb" data-w="${x.w}">${stk(x.w)}${aw(x.w,c,8.6)}</button>`).join('')}</div></div>
  <div class="nav">${(ctx.mode==='act'&&ctx.i>=1)?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn pri" id="nx">${ctx.i===ctx.rounds.length-1?'أنهيت ✓':'التالي ←'}</button></div>`,ws.map(x=>AR3[x.w]).join(' · '));
 $('.slide').classList.add('grp','lrn');
 document.querySelectorAll('.csy').forEach(b=>b.onclick=()=>{sTap();speak(b.dataset.v);document.querySelectorAll('.csy').forEach(z=>z.classList.remove('on'));b.classList.add('on')});
 document.querySelectorAll('.cwb').forEach(b=>b.onclick=()=>{sTap();speak(SPW3(b.dataset.w));document.querySelectorAll('.cwb').forEach(z=>z.classList.remove('on'));b.classList.add('on')});
 const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();ctx.i-=1;cnext()};
 $('#nx').onclick=()=>{sTap();report(true)};
};
REN.ccircle=function(rd,report){
 const w=rd.w,c=w.c,n=c.length,at=w.w.indexOf(c),inG=i=>i>=at&&i<at+n;let got=0,bad=0,locked=false;
 shell(ctx.pill,`<div class="hbar"><span class="tx">المس حرفَي المجموعة <b class="fr ctg">${c}</b></span><button class="ab2 sp" id="hs">🔊</button></div>
  <div class="card fill ccard">${stk(w.w)}<span class="aw"><i class="art fr">${dart3(w.w)}</i><div class="clt fr">${w.w.split('').map((ch,i)=>`<button class="cl1" data-i="${i}" ${QA&&inG(i)?'data-ok="1"':''}>${ch}</button>`).join('')}</div></span></div>`,ctx.mode==='exam'?'':AR3[w.w]);
 $('.slide').classList.add('grp');
 $('#hs').onclick=()=>speak(SPW3(w.w));
 document.querySelectorAll('.cl1').forEach(b=>b.onclick=()=>{
  if(locked||b.classList.contains('found'))return;
  if(inG(+b.dataset.i)){b.classList.add('found');sOk();got++;
   if(got>=n){locked=true;markGood(w.w);toast(pick(PRAISE),'ok');later(()=>report(bad===0),1400)}}
  else{bad++;sSoft();shake(b);markWeak(w.w);if(ctx.mode==='exam')ctx.wrongL.push(w.w);toast('ابحث عن حرفَي المجموعة 💪','info',1400)}
 });
};
REN.cbuild=function(rd,report){
 const w=rd.w,seq=w.s;let pos=0,bad=0,locked=false;
 shell(ctx.pill,`<div class="hbar"><span class="tx">استمع ثم رتّب أجزاء الكلمة</span><button class="ab2 sp" id="ps">🔊</button></div>
  <div class="card fill ccard">${stk(w.w)}<span class="aw"><i class="art fr">${dart3(w.w)}</i><div class="cslots fr">${seq.map(()=>`<span class="cs q">؟</span>`).join('')}</div></span></div>
  <div class="opts c${rd.opts.length>3?2:3}" style="--oh:15">${rd.opts.map((o,k)=>`<button class="op" data-k="${k}" ${QA&&o===seq[0]?'data-ok="1"':''}>${kw(o,'',o.length>3?8.6:10.5)}</button>`).join('')}</div>`,ctx.mode==='exam'?'':AR3[w.w]);
 $('.slide').classList.add('grp','th-tint');
 $('#ps').onclick=()=>speak(SPW3(w.w));later(()=>speak(SPW3(w.w)),450);
 const sl=[...document.querySelectorAll('.cs')];
 document.querySelectorAll('.op').forEach(b=>b.onclick=()=>{
  if(locked||b.disabled)return;const o=rd.opts[+b.dataset.k];
  if(o===seq[pos]){sl[pos].innerHTML=kw(o,'',o.length>3?8.6:10.5);sl[pos].classList.remove('q');sl[pos].classList.add('on');b.disabled=true;b.classList.add('good');sPop();pos++;
   if(pos>=seq.length){locked=true;markGood(w.w);sOk();toast(pick(PRAISE),'ok');later(()=>report(bad===0),1400)}}
  else{bad++;sSoft();shake(b);markWeak(w.w);if(ctx.mode==='exam')ctx.wrongL.push(w.w);toast('استمع إلى الكلمة مرة أخرى 👂','info',1300)}
 });
};
REN.csent=function(rd,report){
 const s=rd.s,txt=s.join(' ')+'.';let pos=0,bad=0,locked=false;
 const opts=sh(s.map((x,i)=>({x,i})));
 shell(ctx.pill,`<div class="hbar"><span class="tx">استمع ثم رتّب كلمات الجملة</span><button class="ab2 sp" id="ps">🔊</button></div>
  <div class="card fill ccard"><div class="sline fr" id="sl">${s.map(()=>`<span class="sw q">؟</span>`).join('')}</div></div>
  <div class="swords fr">${opts.map(o=>`<button class="swb" data-i="${o.i}" ${QA&&o.i===0?'data-ok="1"':''}>${o.x}</button>`).join('')}</div>`,rd.ar||'');
 $('.slide').classList.add('grp');
 $('#ps').onclick=()=>speak(txt);
 const sl=[...document.querySelectorAll('.sw')];
 document.querySelectorAll('.swb').forEach(b=>b.onclick=()=>{
  if(locked||b.disabled)return;const i=+b.dataset.i;
  if(s[i]===s[pos]){sl[pos].textContent=s[pos];sl[pos].classList.remove('q');sl[pos].classList.add('on');b.disabled=true;b.classList.add('used');sPop();pos++;
   if(pos>=s.length){locked=true;markGood(rd.L);sOk();toast(pick(PRAISE),'ok');later(()=>report(bad===0),1600)}}
  else{bad++;sSoft();shake(b);markWeak(rd.L);if(ctx.mode==='exam')ctx.wrongL.push(rd.L);toast('استمع إلى الجملة مرة أخرى 👂','info',1300)}
 });
};

REN.cmeet=function(rd,report){
 const w=rd.w,c=rd.hl?SYN3(w):'';
 shell(ctx.pill,`<div class="card fill lc"><div class="hint">الكلمة ${rd.i+1} من ${rd.n}</div>
   <div class="em lem">${stk(w)}</div>
   <div class="wb"><div class="cwr">${aw(w,c,w.length>7?9.4:11)}</div><button class="ab2 sp" id="a2">🔊</button></div></div>
  <div class="nav">${rd.i>0?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn pri" id="nx">${rd.i===rd.n-1?'أنهيت ✓':'التالي ←'}</button></div>`,AR3[w]);
 $('.slide').classList.add('grp','lrn');
 $('#a2').onclick=()=>speak(SPW3(w));
 const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();ctx.i-=1;cnext()};
 $('#nx').onclick=()=>{sTap();report(true)};
};

/* الحوار الشفوي (ص6 من الكتاب): الببغاء يسأل، والطفل يجيب باختيار المكان الصحيح */
REN.cdlg=function(rd,report){
 const d=rd.d,full=dlgFull3(d),manual=ctx.mode==='act';let bad=0,locked=false;
 shell(ctx.pill,`<div class="dlg">
   <div class="dsc">${d.vis||`<img class="dimg" src="assets/stickers/${d.img}.webp" alt="">`}</div>
   <div class="dq"><span class="dpr">${PARROT}</span><div class="dbub fr"><span>${d.q}</span><button class="ab2 sp" id="dq" aria-label="sound">🔊</button></div></div>
   <div class="da"><div class="dbub me fr">${d.a} <b class="q" id="bl">؟</b>${d.post||''}<button class="ab2 sp" id="da" hidden aria-label="sound">🔊</button></div></div>
  </div>
  <div class="opts c1 dopt" style="--oh:12">${rd.opts.map((o,k)=>`<button class="op" data-k="${k}" ${QA&&o.ok?'data-ok="1"':''}>${o.h}</button>`).join('')}</div>
  ${manual?`<div class="nav">${ctx.i>=1?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn pri" id="nx" disabled>${ctx.i===ctx.rounds.length-1?'أنهيت ✓':'التالي ←'}</button></div>`:''}`,manual?d.ar:'');
 $('.slide').classList.add('grp');
 $('#dq').onclick=()=>speak(d.q);
 if(manual){const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();clearT();ctx.i-=1;cnext()};$('#nx').onclick=()=>{sTap();report(bad===0)}}
 document.querySelectorAll('.op').forEach(b=>b.onclick=()=>{
  if(locked||b.disabled)return;const o=rd.opts[+b.dataset.k];
  if(o.ok){locked=true;b.classList.add('good');sOk();const bl=$('#bl');if(bl){bl.textContent=d.t;bl.classList.add('on')}
   markGood(rd.L);toast(pick(PRAISE),'ok');later(()=>speak(KID+full),600);
   if(manual){const da=$('#da');da.hidden=false;da.onclick=()=>speak(KID+full);$('#nx').disabled=false}else later(()=>report(bad===0),3000)}
  else{bad++;b.classList.add('bad');b.disabled=true;sSoft();shake(b);markWeak(rd.L);if(ctx.mode==='exam'&&bad===1)ctx.wrongL.push(rd.L);toast('انظر إلى الصورة ثم حاول مرة أخرى 💪','info',1400)}
 });
};
