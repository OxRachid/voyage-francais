'use strict';
/* ===================== عرض الجولات ===================== */
const REN={};
const pillOf=()=>ctx.j2?ctx.pill:ctx.mode==='exam'?(ctx.fin?'الاختبار الشامل · Test final':PILLX):(ctx.mode==='practice'?'تدريب · Entraînement':ACTS.find(a=>a.k===ctx.key).pill);

REN.learn=function(rd,report){
 const it=D[rd.L];
 shell(ctx.mode==='practice'?'تدريب · Révision':ACTS[0].pill,`<div class="card fill lc">
   <div class="wb"><div class="LL fr"><span class="up">${it.L}</span><span class="lo">${it.l}</span></div><button class="ab2 sp" id="a1">🔊</button></div>
   <div class="nm fr">${it.nm}</div>
   <div class="em lem">${img(it.L)}</div>
   <div class="wb"><div class="wd fr ${it.w.length>8?'lg':''}">${hlw(it.L)}</div><button class="ab2 sp" id="a2">🔊</button></div>
   <div class="snd">الصوت الأول في الكلمة: <b class="fr">${it.snd}</b> ${it.sa?`(${it.sa})`:''}${it.note?`<span class="note">${it.note.replace(/[A-Za-zÉÎ]+/g,m=>`<span class="fr">${m}</span>`)}</span>`:''}</div>
  </div>
  <div class="nav">${(rd.idx>0&&ctx.mode==='act')?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn pri" id="nx">${(ctx.mode==='act'&&rd.idx===rd.n-1)||ctx.mode==='practice'?'أنهيت ✓':'التالي ←'}</button></div>`,it.ar);
 $('.slide').classList.add('grp','lrn');
 $('#a1').onclick=()=>speak(it.sp);$('#a2').onclick=()=>speak(it.w);
 $('#nx').onclick=()=>{sTap();report(true)};
 const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();ctx.i--;nextRound()};
};

/* التمارين التي ينطق فيها المطلوب تلقائياً عند ظهور السؤال (البقية بالضغط فقط) */
const AUTO_SAY=new Set(['hear','case','pic','cloze','shear','csyl','cpic']);
REN.choice=function(rd,report){
 const exam=ctx.mode==='exam',opts=rd.opts;
 shell(pillOf(),`<div class="card fill">${rd.card}</div><div class="opts c${rd.cols}" style="--oh:${rd.oh||22}">${opts.map((o,k)=>`<button class="op" data-k="${k}" ${QA&&o.ok?'data-ok="1"':''}>${o.h}</button>`).join('')}</div>${(!exam&&rd.nav)?`<div class="nav">${ctx.i>=1?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn pri" id="nx" disabled>${ctx.i===ctx.rounds.length-1?'أنهيت ✓':'التالي ←'}</button></div>`:''}`,(!exam&&(rd.kind==='cloze'||rd.kind==='csf'))?rd.arTr:'');
 const manual=!exam&&rd.nav;   /* تنقّل يدوي: السابق / التالي بدل الانتقال التلقائي */
 $('.slide').classList.add('grp');
 {let th=['tile','pill','tint','cut','ring','bubble','tint','train'][ctx.i%8];if(rd.cols===1&&(th==='train'||th==='bubble'))th='ring';if(rd.kind==='whear'||rd.kind==='cpic')th='wsq';$('.slide').classList.add('th-'+th);const tn={wsq:'#f3f0ff',tint:'#ffffff',tile:'#eef5ff',pill:'#eefaf1',sticker:'#fff7e6',cut:'#f5efff',ring:'#fff0ea'}[th];if(tn)document.body.style.setProperty('--pg',tn)}
 if(rd.say){wireAudio(rd.say);if(AUTO_SAY.has(rd.kind))later(()=>speak(rd.say),450)}
 const bs=[...document.querySelectorAll('.op')];let tries=0,locked=false;
 if(manual){const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();clearT();ctx.i-=1;cnext()};$('#nx').onclick=()=>{sTap();report(tries===0)}}
 bs.forEach(b=>b.onclick=()=>{
  if(locked||b.disabled)return;
  const o=opts[+b.dataset.k];
  if(o.ok){
   locked=true;b.classList.add('good');sOk();b.classList.add('pop');
   if(rd.kind==='cloze'){const bl=$('#bl');if(bl){bl.className='hl';bl.textContent=rd.blank}}
   else if(rd.fill){const bl=$('#bl');if(bl){bl.innerHTML=rd.fill;bl.classList.add('on')}}
   markGood(rd.L);
   toast(pick(PRAISE),'ok');
   /* الجملة الكاملة تُنطق بعد لحظة قصيرة من الإجابة الصحيحة */
   if(rd.full)later(()=>speak(rd.full),600);
   if(manual){const fs=$('#fsp');if(fs){fs.hidden=false;fs.onclick=()=>speak(rd.full)}$('#nx').disabled=false}
   else later(()=>report(tries===0),rd.full?3000:exam?900:1500);
  }else{
   tries++;b.classList.add('bad');b.disabled=true;sSoft();shake(b);markWeak(rd.L);if(exam&&tries===1)ctx.wrongL.push(rd.L);
   if(tries>=2){bs.forEach((x,k)=>{if(opts[k].ok)x.classList.remove('hintp')});0}
   else toast('حاول مرة أخرى 💪','info',1400);
  }
 });
};

REN.grid=function(rd,report){
 let up=true;const done=new Set();
 shell(pillOf(),`<div class="hbar"><span class="tx">مراجعة سريعة: المس أي حرف لتسمعه</span><button class="ab2 gtog fr" id="gt">Aa</button></div><div class="lgrid" id="lg"></div><div class="nav"><button class="btn pri" id="nx">هيا نبدأ الأسئلة ←</button></div>`,'');
 const draw=()=>{$('#lg').innerHTML=ALL.map(L=>`<button class="lcell ${done.has(L)?'done':''}" data-L="${L}" style="${lcst(L)}">${up?L:L.toLowerCase()}</button>`).join('');
  document.querySelectorAll('.lcell').forEach(b=>b.onclick=()=>{const L=b.dataset.l;sTap();speak(D[L].sp);done.add(L);b.classList.add('done')})};
 draw();
 $('#gt').onclick=()=>{sTap();up=!up;$('#gt').textContent=up?'Aa':'aA';draw()};
 $('#nx').onclick=()=>{sTap();report(true)};
};

function huntCells(L,up){
 const k=3+(Math.random()<.5?1:0),cf=(up?CONF[L]:CONFL[L])||[];
 const pool=[...cf,...cf,...ALL.filter(x=>x!==L)];
 const cells=[];for(let i=0;i<k;i++)cells.push({t:ld(L,up),ok:true});
 const bag=sh(pool),cnt={};
 let j=0;while(cells.length<30){const x=bag[j++%bag.length];cnt[x]=(cnt[x]||0)+1;if(cnt[x]>3&&j<200)continue;cells.push({t:ld(x,up),ok:false})}
 return {cells:sh(cells),k};
}
REN.hunt=function(rd,report){
 const it=D[rd.L],{cells,k}=huntCells(rd.L,rd.up);let found=0,bad=0,locked=false;
 shell(ACTS[1].pill,`<div class="hbar"><span class="tx">استمع ثم ابحث عن الحرف</span><button class="ab2 sp" id="hs">🔊</button><span class="hc" id="hc">0 / ${k}</span></div>
  <div class="hgrid">${cells.map((c,i)=>`<button class="hcell" data-i="${i}" style="${cst()}" ${QA&&c.ok?'data-ok="1"':''}>${c.t}</button>`).join('')}</div>`,'');
 $('.slide').classList.add('grp','th-h'+(ctx.i%4));
 $('#hs').onclick=()=>speak(it.sp);later(()=>speak(it.sp),450);
 const bs=[...document.querySelectorAll('.hcell')];
 const hintTimer=()=>later(()=>{if(locked)return;const r=bs.find(b=>!b.classList.contains('found')&&cells[+b.dataset.i].ok);if(r)r.classList.remove('hintp');},14000);
 hintTimer();
 bs.forEach(b=>b.onclick=()=>{
  if(locked||b.classList.contains('found'))return;
  const c=cells[+b.dataset.i];
  if(c.ok){
   found++;b.classList.add('found');b.classList.remove('hintp');b.textContent='✓';sOk();
   $('#hc').textContent=found+' / '+k;
   if(found>=k){locked=true;markGood(rd.L);toast(pick(PRAISE),'ok');later(()=>report(bad===0),1400)}
  }else{bad++;sSoft();shake(b);markWeak(rd.L);toast('هذا حرف آخر، استمع وحاول مرة أخرى','info',1400)}
 });
};

REN.match=function(rd,report){
 const Ls=rd.Ls;
 shell(ACTS[2].pill,`<div class="task">اضغط على الحرف الكبير ثم على الحرف الصغير المناسب له</div><div class="card fill"><div class="mt fr" id="mtb"><svg class="lines" id="lns"></svg><div class="col" id="ml">${sh(Ls).map(L=>`<button class="mi" data-i="${L}">${L}</button>`).join('')}</div><div class="col" id="mr">${sh(Ls).map(L=>`<button class="mi" data-i="${L}">${D[L].l}</button>`).join('')}</div></div></div>`,'');
 $('.slide').classList.add('grp','th-m'+(ctx.i%3));
 const PCs=[['#e03131','#ffe3e3'],['#1971c2','#d0ebff'],['#2f9e44','#d3f9d8'],['#7048e8','#e5dbff'],['#495057','#e9ecef'],['#d99a00','#fff3bf']];
 let sl=null,sr=null,done=0,bad=false;
 const chk=()=>{
  if(!sl||!sr)return;
  if(sl.dataset.i===sr.dataset.i){const pc=PCs[done%PCs.length];[sl,sr].forEach(b=>{b.classList.remove('sel');b.classList.add('done');b.style.background=pc[1];b.style.borderColor=pc[0];b.style.color=pc[0]});sPair();markGood(sl.dataset.i);{const mt=$('#mtb').getBoundingClientRect(),a=sl.getBoundingClientRect(),b=sr.getBoundingClientRect();const x1=a.right-mt.left,y1=a.top+a.height/2-mt.top,x2=b.left-mt.left,y2=b.top+b.height/2-mt.top;$('#lns').insertAdjacentHTML('beforeend',`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${pc[0]}" stroke-width="11" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`)}done++;sl=sr=null;
   if(done===Ls.length){toast(pick(PRAISE),'ok');later(()=>report(!bad),1300)}}
  else{bad=true;markWeak(sl.dataset.i);sSoft();shake(sl);shake(sr);sl.classList.remove('sel');sr.classList.remove('sel');sl=sr=null}
 };
 document.querySelectorAll('#ml .mi').forEach(b=>b.onclick=()=>{if(sl)sl.classList.remove('sel');sl=b;b.classList.add('sel');speak(D[b.dataset.i].sp);chk()});
 document.querySelectorAll('#mr .mi').forEach(b=>b.onclick=()=>{if(sr)sr.classList.remove('sel');sr=b;b.classList.add('sel');chk()});
};

REN.mem=function(rd,report){
 const Ls=rd.Ls,isCase=rd.kind==='case';
 let cards=Ls.flatMap(L=>isCase?[{p:L,h:L,say:D[L].sp},{p:L,h:D[L].l,say:D[L].sp}]:[{p:L,h:L,say:D[L].sp},{p:L,h:`<span class="oe">${img(L)}</span>`,say:D[L].w}]);
 cards=sh(cards);const cols=['#e03131','#1971c2','#2f9e44','#7048e8','#495057','#d99a00'];
 shell(ACTS[7].pill,`<div class="task">${isCase?'اقلب بطاقتين: الحرف الكبير مع الصغير':'اقلب بطاقتين: الحرف مع صورة تبدأ به'}</div><div class="mem">${cards.map((c,k)=>`<button class="mc" data-k="${k}" ${QA?`data-p="${c.p}"`:''} style="--c:${cols[k%cols.length]}"><span class="mci"><span class="mf bk">؟</span><span class="mf ft fr">${c.h}</span></span></button>`).join('')}</div>`,'');
 const PCm=[['#e03131','#ffe3e3'],['#1971c2','#d0ebff'],['#2f9e44','#d3f9d8'],['#7048e8','#e5dbff'],['#495057','#e9ecef'],['#d99a00','#fff3bf']];
 let first=null,lock=false,found=0,miss=0;
 document.querySelectorAll('.mc').forEach(b=>b.onclick=()=>{
  if(lock||b.classList.contains('up')||b.classList.contains('ok'))return;
  const c=cards[+b.dataset.k];b.classList.add('up');sTap();speak(c.say);
  if(!first){first=b;return}
  const f=first,a=cards[+f.dataset.k];first=null;
  if(a.p===c.p){
   lock=true;later(()=>{f.classList.replace('up','ok');b.classList.replace('up','ok');const pc=PCm[found%PCm.length];[f,b].forEach(x=>{const ft=x.querySelector('.ft');ft.style.background=pc[1];ft.style.borderColor=pc[0];ft.style.color=pc[0]});sPair();found++;markGood(c.p);lock=false;
    if(found===Ls.length){toast(pick(PRAISE),'ok');later(()=>report(miss<=3),1400)}},500);
  }else{
   miss++;lock=true;sSoft();markWeak(a.p);
   later(()=>{f.classList.remove('up');b.classList.remove('up');lock=false},1000);
  }
 });
};

REN.trace=function(rd,report){
 const g=rd.g,st=GL[g],isU=g!==g.toLowerCase(),it=D[rd.L];
 const lines='<line class="gl" x1="4" x2="96" y1="85" y2="85" stroke-width="1.6"/><line class="gl" x1="4" x2="96" y1="45" y2="45" stroke-dasharray="3 3"/><line class="gl" x1="4" x2="96" y1="10" y2="10" stroke-dasharray="3 3"/><line class="gl" x1="4" x2="96" y1="110" y2="110" opacity=".5"/>';
 shell(ACTS[6].pill,`<div class="card trs fill"><div class="hint">${isU?'الحرف الكبير':'الحرف الصغير'} <span class="fr lt">${g}</span> · ابدأ من النقطة الخضراء</div>
  <svg id="tsv" viewBox="0 0 100 120">${lines}${st.map(d=>`<path class="bg" d="${d}"/>`).join('')}${st.map(d=>`<path class="fg" d="${d}" style="stroke-dasharray:0 9999;visibility:hidden"/>`).join('')}<g id="mk"></g><circle id="dm" r="4.5" fill="#f59f00" visibility="hidden"/></svg></div>
  <div class="aud"><button class="ab" id="demo">▶ شاهد الطريقة</button><button class="ab" id="spk">🔊</button><button class="ab" id="rst">↻ أعد</button></div>
  <div class="aud"><button class="btn" id="skip" hidden>تخطَّ هذا الحرف ←</button></div>`,'');
 $('.slide').classList.add('grp');
 const sv=$('#tsv'),bg=[...sv.querySelectorAll('.bg')],fg=[...sv.querySelectorAll('.fg')],mk=$('#mk'),dm=$('#dm');
 const lens=bg.map(p=>p.getTotalLength());let si=0,cur=0,down=false,raf=0,fails=0,miss=0,fin=false,skipped=false;
 const P=(i,l)=>bg[i].getPointAtLength(l);
 function marks(){
  mk.innerHTML='';if(si>=bg.length)return;
  let h='';
  for(let j=si+1;j<bg.length;j++){const q=P(j,0);h+=`<circle cx="${q.x}" cy="${q.y}" r="6" fill="#adb5bd"/><text x="${q.x}" y="${q.y+2.2}" style="font-size:6px">${j+1}</text>`}
  const p0=P(si,cur),p1=P(si,Math.min(cur+7,lens[si])),pe=P(si,lens[si]),a=Math.atan2(p1.y-p0.y,p1.x-p0.x);
  h+=`<circle cx="${pe.x}" cy="${pe.y}" r="4.5" fill="#e03131"/>`;
  if(cur<3)h+=`<path d="M0 -6L10 0L0 6Z" fill="#2f9e44" transform="translate(${p0.x+Math.cos(a)*15} ${p0.y+Math.sin(a)*15}) rotate(${a*180/Math.PI})"/>`;
  h+=`<g class="sp"><circle cx="${p0.x}" cy="${p0.y}" r="8" fill="#2f9e44"/><text x="${p0.x}" y="${p0.y+2.6}">${si+1}</text></g>`;
  mk.innerHTML=h;
 }
 function pt(e){const r=sv.createSVGPoint();r.x=e.clientX;r.y=e.clientY;return r.matrixTransform(sv.getScreenCTM().inverse())}
 function adv(q){
  if(si>=bg.length||fin)return;let best=cur;const hi=Math.min(lens[si],cur+26);
  for(let l=cur;l<=hi;l+=1){const p=P(si,l);if(Math.hypot(q.x-p.x,q.y-p.y)<14)best=l}
  const f=fg[si];f.style.visibility='visible';
  if(best>cur||cur===0){
   cur=best;f.style.strokeDasharray=Math.max(cur,.01)+' 9999';
   if(cur>=lens[si]-3){f.style.strokeDasharray='9999';si++;cur=0;down=false;sTap();
    if(si>=bg.length){fin=true;marks();sOk();markGood(rd.L);toast(pick(PRAISE),'ok');later(()=>report(fails<=1&&!skipped),1600)}else marks()}
   else if(Math.round(cur)%6===0)marks();
  }
 }
 sv.onpointerdown=e=>{
  e.preventDefault();if(si>=bg.length||fin)return;
  const q=pt(e),p0=P(si,cur);
  if(Math.hypot(q.x-p0.x,q.y-p0.y)<18){down=true;try{sv.setPointerCapture(e.pointerId)}catch(x){}adv(q)}
  else{miss++;sSoft();marks();if(miss>=3){miss=0;demo()}}
 };
 sv.onpointermove=e=>{if(down)adv(pt(e))};
 sv.onpointerup=sv.onpointercancel=()=>{
  if(!down)return;down=false;
  if(!fin&&si<bg.length&&cur>6){fails++;if(fails>=3)$('#skip').hidden=false;if(fails>=2)later(demo,300)}
 };
 function reset(){cancelAnimationFrame(raf);dm.setAttribute('visibility','hidden');si=0;cur=0;down=false;fg.forEach(f=>{f.style.strokeDasharray='0 9999';f.style.visibility='hidden'});marks()}
 function demo(){
  cancelAnimationFrame(raf);dm.setAttribute('visibility','visible');let i=0,t0=null;
  const step=ts=>{if(!document.body.contains(dm))return;if(t0===null)t0=ts;const k=Math.min(1,(ts-t0)/1300),p=P(i,lens[i]*k);dm.setAttribute('cx',p.x);dm.setAttribute('cy',p.y);
   if(k<1)raf=requestAnimationFrame(step);else if(i+1<bg.length){i++;t0=null;raf=requestAnimationFrame(step)}else dm.setAttribute('visibility','hidden')};
  raf=requestAnimationFrame(step);
 }
 $('#demo').onclick=demo;$('#spk').onclick=()=>speak(it.sp);$('#rst').onclick=()=>{sTap();reset()};
 $('#skip').onclick=()=>{if(fin)return;fin=true;skipped=true;markWeak(rd.L);sTap();report(false)};
 marks();later(demo,500);
 if(QA)window.__trace={bg:()=>bg.map(p=>p.getAttribute('d'))};
};

