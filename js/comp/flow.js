'use strict';
/* ---- خريطة الرحلة 3 وصفحات الأقسام ---- */
function hdC(st){const tr=st?`${cTroph3()}/${SEC3.length}`:`${cSt1()?1:0}/2`;$('#hd').innerHTML=`<button class="x" id="hw" aria-label="${st?'الرحلة':'الخريطة الكبرى'}">${st?'🏜️':'🏝️'}</button><div class="stats"><span>⭐ ${cStars3()}</span><span>🏆 ${tr}</span></div>`;$('#hw').onclick=()=>{sTap();st?cmap():world()}}
function cFooter(items,reset){
 const a=items.filter(x=>x.show),has=reset&&Object.keys(J3().secs).length>0;
 $('#main').insertAdjacentHTML('beforeend',`${a.length?`<div class="tbw">${a.map((x,i)=>`<button class="tb" data-ti="${i}">🔒 ${x.label}</button>`).join('')}</div>`:''}${has?`<div class="rsw"><button class="rs" id="rsj">↺ ابدأ هذه الرحلة من جديد</button></div>`:''}`);
 document.querySelectorAll('.tb').forEach(b=>b.onclick=()=>{const x=a[+b.dataset.ti];sTap();if(S.tu)delete S.tu[x.k];save();sSoft();x.then()});
 const r=$('#rsj');if(r)r.onclick=()=>{sTap();askReset(2)};
}
/* خريطة الرحلة: محطتان */
function cmap(){
 ctx=null;hdC(0);const d1=cDone3(5),n1=[0,1,2,3,4].filter(cDone3).length+(d1?1:0);
 view('scroll',`${banner('desert','Les Sons Composés','رحلة الأصوات المركبة')}
 <div class="unit">
  <button class="ls ${d1?'done':'next'}" id="st1"><span class="n">1</span><span class="t"><b class="fr c3t">Mon école</b><small>المحطة 1 · ${d1?'مكتملة':n1?`${n1} من 6 مكتملة`:'جاهزة للبدء'}</small></span><span class="st">${d1?'✅':'◀'}</span></button>
  <button class="ls lock" id="st2"><span class="n">2</span><span class="t"><b class="fr c3t">Ma maison, ma famille</b><small>المحطة 2 · قريبًا</small></span><span class="st">🔒</span></button>
 </div>`);
 curEnv='desert';envPg();
 $('#st1').onclick=()=>{sTap();cstation()};
 $('#st2').onclick=()=>{sSoft();toast('هذه المحطة قادمة قريبًا 🌟','info',1600)};
 cFooter([],true);
}
/* صفحة المحطة 1: خمسة أقسام + المراجعة الشاملة */
function cstation(){
 ctx=null;hdC(1);const nextI=SEC3.findIndex((s,i)=>!s.soon&&cUnl3(i)&&!cDone3(i));
 $('#hd').insertAdjacentHTML('beforeend','');
 view('scroll',`<div class="stt"><b class="fr">Mon école</b><small>المحطة 1 · الفترة 1</small></div><div class="unit">${SEC3.map((s,i)=>{
  const lock=s.soon||!cUnl3(i),done=cDone3(i),d=cActs3(i);
  const sub=s.soon?'قريبًا':lock?(i===5?'تُفتح بعد الأقسام الخمسة':'مقفل'):done?`مكتمل · ${'⭐'.repeat(Math.max(1,cSecStars3(i)))}`:(d?`${d} من ${s.acts.length} أنشطة`:'جاهز للبدء');
  return `<button class="ls ${lock?'lock':''} ${done?'done':''} ${i===nextI?'next':''}" data-i="${i}"><span class="n">${i===5?'🏁':i+1}</span><span class="t"><b class="fr c3t ${i===5?'':'cl'}">${s.fr}</b><small>${s.ar} · ${sub}</small></span><span class="st">${s.soon?'🔒':lock?'🔒':done?'✅':'◀'}</span></button>`}).join('')}</div>`);
 curEnv='desert';envPg();
 document.querySelectorAll('.ls[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,s=SEC3[i];if(s.soon){sSoft();toast('هذا القسم قادم قريبًا 🌟','info',1600);return}if(!cUnl3(i)){sSoft();teacherGate('C'+i,cstation,i===5?'🔒 أكمل الأقسام الخمسة واجتز اختباراتها أولًا':'🔒 أكمل القسم السابق واجتز اختباره أولًا');return}sTap();csec(i)});
 cFooter([{k:'C5',show:tOpen('C5')&&![0,1,2,3,4].every(cDone3),label:'أعد قفل المراجعة الشاملة',then:cstation}],false);
}
function csec(i){
 ctx=null;const s=SEC3[i],id=s.id,N=s.acts.length;
 const d=cActs3(i),pct=Math.round(d/N*100),nextK=s.acts.find(a=>!CA3(id,a.k).done);
 const ex=CS3(id).exam,allDone=d===N||tOpen('CX'+id),pass=!!(ex&&ex.pass),gOpen=pass||tOpen('CG'+id);
 $('#hd').innerHTML=`<button class="x" id="hb" aria-label="الخريطة">🗺️</button><div class="stitle fr c3h">${s.h}</div><div class="stats mini"><span>⭐ ${s.acts.reduce((a,k)=>a+CA3(id,k.k).stars,0)}</span></div>`;
 view('scroll',`<div class="unit">
  <div class="prog"><div class="pb"><i style="width:${pct}%"></i></div><div class="pt">${d} من ${N} مكتملة · المتبقي ${N-d} · ${pct}٪</div></div>
  ${s.acts.map((a,k)=>{const A=CA3(id,a.k);return `<button class="ls ${A.done?'done':''} ${(!A.done&&nextK&&nextK.k===a.k)?'next':''}" data-k="${a.k}"><span class="n">${IC3[id][k]}</span><span class="t">${a.n}<small class="fr" style="text-align:right">${a.fr}</small></span><span class="st">${A.done?'⭐'.repeat(A.stars):(A.step>0?'…':'○')}</span></button>`}).join('')}
  <button class="ls test ${allDone?'':'lock'} ${(allDone&&!pass)?'next':''} ${pass?'done':''}" id="ex"><span class="n">🏆</span><span class="t">اختبار الإتقان<small>${pass?`أفضل نتيجة ${ex.best}٪ · نجحت`:allDone?'الدرجة المطلوبة 85٪ — ابدأ الآن':'يُفتح بعد إكمال كل الأنشطة'}</small></span><span class="st">${pass?'🏆':allDone?'◀':'🔒'}</span></button>
  ${STORY3[i]?`<button class="ls test ${gOpen?'':'lock'}" id="sy" style="margin-top:calc(var(--s)*2.5)"><span class="n">📖</span><span class="t">${STORY3[i].who?'قصة '+STORY3[i].who:'قصة Crabi'}<small>${gOpen?'قصة قصيرة للاستمتاع':'مكافأة تُفتح بعد اجتياز الاختبار'}</small></span><span class="st">${gOpen?'◀':'🔒'}</span></button>`:''}
  <button class="ls test ${gOpen?'':'lock'}" id="gx" style="margin-top:calc(var(--s)*2.5)"><span class="n">🎮</span><span class="t">ركن الألعاب<small>${gOpen?'لعبة خاصة بكلمات هذا القسم':'مكافأة تُفتح بعد اجتياز الاختبار'}</small></span><span class="st">${gOpen?'◀':'🔒'}</span></button>
 </div>`);
 curEnv='desert';envPg();
 const sy=$('#sy');if(sy)sy.onclick=()=>{if(!gOpen){sSoft();teacherGate('CG'+id,()=>csec(i),'🔒 اجتز اختبار هذا القسم لتفتح القصة');return}sTap();cstory(i)};
 $('#gx').onclick=()=>{if(!gOpen){sSoft();teacherGate('CG'+id,()=>csec(i),'🔒 اجتز اختبار هذا القسم لتفتح اللعبة');return}sTap();cgames(i)};
 $('#hb').onclick=()=>{sTap();cstation()};
 document.querySelectorAll('.ls[data-k]').forEach(b=>b.onclick=()=>{sTap();cstartAct(i,b.dataset.k)});
 $('#ex').onclick=()=>{if(!allDone){sSoft();teacherGate('CX'+id,()=>csec(i),'🔒 أكمل كل الأنشطة أولًا لفتح الاختبار');return}sTap();cstartExam(i)};
 cFooter([{k:'CX'+id,show:tOpen('CX'+id)&&d!==N,label:'أعد قفل الاختبار',then:()=>csec(i)},{k:'CG'+id,show:tOpen('CG'+id)&&!pass,label:'أعد قفل اللعبة',then:()=>csec(i)}],false);
}
/* ---- المشغّل ---- */
function chdRun(){
 $('#hd').innerHTML=`<button class="x" id="qx" aria-label="خروج">✕</button><div class="pbw" id="pbw" style="--p:0"><div class="pb"><i id="pbi"></i></div><span class="pbp" id="pbp">${PARROT}</span></div><span class="cnt" id="pcn"></span>${ctx.mode==='exam'?'<span class="tag">اختبار</span>':''}`;
 $('#qx').onclick=()=>{clearT();csec(ctx.si)};
}
function cstartAct(si,key){
 clearT();ac();const s=SEC3[si],A=CA3(s.id,key),rounds=JB3[s.id][key](),st=(!A.done&&A.step>0&&A.step<rounds.length)?A.step:0;
 ctx={j2:1,j3:1,mode:'act',si,key,rounds,i:st,seen:st,ok:st,cnt:st,wrongL:[],pill:s.acts.find(a=>a.k===key).pill};
 chdRun();cnext();
}
function cnext(){
 clearT();setPb();
 if(ctx.i>=ctx.rounds.length)return ctx.mode==='exam'?cfinishExam():cfinishAct();
 const rd=ctx.rounds[ctx.i];
 const rep=ok=>{const first=ctx.i>=ctx.seen;   /* الجولة المُعادة بعد «السابق» لا تُحتسب مرة ثانية */
  if(first&&rd.t!=='clearn'&&rd.t!=='cmeet'){ctx.cnt++;if(ok)ctx.ok++}ctx.i++;ctx.seen=Math.max(ctx.seen,ctx.i);if(ctx.mode==='act'){const A=CA3(SEC3[ctx.si].id,ctx.key);A.step=ctx.seen;save()}cnext()};
 REN[rd.t](rd,rep);
}
function cfinishAct(){
 clearT();const si=ctx.si,s=SEC3[si],id=s.id,a=s.acts.find(x=>x.k===ctx.key),A=CA3(id,ctx.key),N=s.acts.length;
 const acc=ctx.cnt?ctx.ok/ctx.cnt:1,stars=(ctx.key==='learn'||ctx.key==='meet')?3:(acc>=.85?3:acc>=.6?2:1);
 A.done=true;A.step=0;A.stars=Math.max(A.stars,stars);save();sWin();confetti(30);
 const d=cActs3(si),nk=s.acts.find(x=>!CA3(id,x.k).done),key=ctx.key;
 $('#hd').innerHTML='';
 view('center',`<div class="res"><div class="big">🎉</div><h2>أحسنت! أنهيت النشاط</h2><p>${a.n}</p><div class="star3">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p>الأنشطة المكتملة: ${d} من ${N}</p>
  <div class="row">${d===N?'<button class="btn go" id="r1">ابدأ اختبار الإتقان 🏆</button>':(nk?`<button class="btn go" id="r1">النشاط التالي: ${nk.n} ←</button>`:'')}<button class="btn" id="r2">🔁 أعد النشاط</button><button class="btn" id="r3">العودة إلى القسم</button></div></div>`);
 const r1=$('#r1');if(r1)r1.onclick=()=>{sTap();d===N?cstartExam(si):cstartAct(si,nk.k)};
 $('#r2').onclick=()=>{sTap();cstartAct(si,key)};$('#r3').onclick=()=>{sTap();csec(si)};
}
function cstartExam(si){clearT();ac();ctx={j2:1,j3:1,mode:'exam',si,rounds:cBuildExam(si),i:0,seen:0,ok:0,cnt:0,wrongL:[],pill:PILLX};chdRun();cnext()}
function cfinishExam(){
 clearT();const si=ctx.si,s=SEC3[si],ss=CS3(s.id),pass=ctx.ok*100>=85*ctx.cnt,pct=Math.round(ctx.ok/ctx.cnt*100);
 const old=ss.exam||{best:0,pass:false,tries:0};ss.exam={best:Math.max(old.best||0,pct),pass:old.pass||pass,tries:(old.tries||0)+1};save();$('#hd').innerHTML='';
 if(pass){
  sWin();confetti(70);const last=si===5,ord=['الأول','الثاني','الثالث','الرابع','الخامس'][si];
  view('center',`<div class="res"><div class="big">🏆</div><h2>${last?'مبروك! أنهيت المحطة 1 Mon école':`مبروك! نجحت في القسم ${ord}`}</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪)</p>${last?'<p>المحطة 2 قادمة قريبًا 🌟</p>':'<p>أحسنت! تابع بقية أقسام المحطة</p>'}
   <div class="row">${STORY3[si]?`<button class="btn go" id="r0">📖 ${STORY3[si].who?'اقرأ القصة':'اقرأ قصة Crabi'} ←</button>`:''}<button class="btn ${STORY3[si]?'':'go'}" id="r1">${last?'إلى خريطة الرحلات ←':'العودة إلى المحطة ←'}</button>${last?'<button class="btn" id="r2">العودة إلى المحطة</button>':''}</div></div>`);
  const r0=$('#r0');if(r0)r0.onclick=()=>{sTap();cstory(si)};
  $('#r1').onclick=()=>{sTap();last?world():cstation()};const r2=$('#r2');if(r2)r2.onclick=()=>{sTap();cstation()};
 }else{
  sSoft();view('center',`<div class="res"><div class="big">💪</div><h2>قريب جدًا! لنحاول مرة أخرى</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪) — المطلوب 85٪</p><p>راجع الأنشطة ثم أعد الاختبار بأسئلة جديدة</p>
   <div class="row"><button class="btn go" id="r1">أعد الاختبار 🏆</button><button class="btn" id="r3">العودة إلى القسم</button></div></div>`);
  $('#r1').onclick=()=>{sTap();cstartExam(si)};$('#r3').onclick=()=>{sTap();csec(si)};
 }
}
/* ---- الألعاب ---- */
function cgames(si){
 ctx=null;hdC(1);const s=SEC3[si],k='cgame'+si;
 view('center',`<div class="res"><div class="big">🎮</div><h2>ركن الألعاب</h2><p>${s.ar}</p><div class="row">
  <button class="btn go gcard" id="g1"><span class="gi">${PARROT}</span><span class="gt2"><b>${SEC3[si].D?'صائد الكلمات':'صائد الصور'}</b><small class="fr">${SEC3[si].D?'Les mots qui tombent':'Les images qui tombent'}</small></span><span>${'⭐'.repeat(gStars(k))||'◀'}</span></button>
  <button class="btn" id="gb">العودة إلى القسم</button></div></div>`);
 $('#g1').onclick=()=>{ac();sTap();gameCatch3(si)};$('#gb').onclick=()=>{sTap();csec(si)};
}
function gameCatch3(si){
 ctx=null;hdGame(SEC3[si].D?'صائد الكلمات':'صائد الصور',si,cgames);
 const D=SEC3[si].D,cc=!!D,GOAL=cc?12:10,PER=4,LN=3,key='cgame'+si;
 view('',`<div class="gm"><div class="gbar"><button class="ab2 sp" id="gs" aria-label="sound">🔊</button><span class="gt" id="gtx"></span><span class="gc" id="gc">0 / ${GOAL}</span></div><div class="gf sylg" id="gf"></div></div>`);
 const gf=$('#gf'),W=gf.clientWidth,H=gf.clientHeight,d=Math.min(W/LN*.86,H/5),v=H/6.4,sp=QA?4:1,lw=W/LN;
 let got=0,miss=0,alive=true,raf=0,acc=1.2,last=performance.now(),tgt=null,ord=cc?sh(D.CL).slice(0,3):[],ri=0;
 const pool=cc?D.CW.map(x=>x.w):RV3.ALL;
 const setT=first=>{
  if(cc){tgt=ord[Math.floor(got/PER)%ord.length];$('#gtx').innerHTML=D.GH?D.GH[tgt]:`المس الكلمات التي فيها <b class="fr ctg">${tgt}</b>`;$('#gs').style.visibility='hidden'}
  else{let t,n=0;do{t=pick(RV3.ALL);n++}while(t===tgt&&n<20);tgt=t;$('#gtx').textContent='المس الصورة التي تسمعها';later(()=>speak(t),first?500:380)}
 };
 setT(true);$('#gs').onclick=()=>{if(!cc)speak(tgt)};
 const items=[];
 const isOk=w=>cc?CWM[w].c===tgt:w===tgt;
 function spawn(){
  const free=[...Array(LN).keys()].filter(l=>!items.some(i=>i.lane===l&&i.y<d*1.9));if(!free.length)return;
  const lane=pick(free),nt=items.filter(i=>isOk(i.w)).length;
  let w;if(nt===0||(nt<2&&Math.random()<.3))w=pick(pool.filter(isOk));else w=pick(pool.filter(x=>!isOk(x)));
  const el=document.createElement('div'),bal=Math.random()<.45;el.className='fl fr '+(bal?'bal':'bub')+(cc?' cgw':' cgp');
  el.innerHTML=cc?`<span class="fr cgt"><i class="art fr gart">${dart3(w)}</i>${w}</span>`:stk(w);
  el.style.cssText+=`--c:${bal?'#fff3bf':'#e7f5ff'};width:${d}px;height:${d}px;font-size:${d*.21}px`;
  const it={el,w,lane,x:lane*lw+(lw-d)/2,y:-d};el.onpointerdown=e=>{e.preventDefault();tap(it)};gf.appendChild(el);items.push(it);
 }
 function tap(it){
  if(!alive||it.gone)return;it.gone=true;const cx=it.x+d/2,cy=it.y+d/2;
  if(isOk(it.w)){got++;$('#gc').textContent=got+' / '+GOAL;sPop();sCatch();fx(gf,cx,cy,'#4dabf7');it.el.classList.add('pop');setTimeout(()=>it.el.remove(),260);items.splice(items.indexOf(it),1);
   if(got>=GOAL){alive=false;later(()=>gameEnd(key,cc?'صائد الكلمات':'صائد الصور',miss<=3?3:miss<=6?2:1,()=>gameCatch3(si),si,cgames),700);return}
   if(cc&&got%PER===0){items.forEach(i=>i.el.remove());items.length=0;setT(false)}else if(!cc)setT(false)}
  else{miss++;sBoop();it.gone=false;shake(it.el);toast(cc?'هذه كلمة أخرى، جرّب مرة أخرى 💪':'ليست هذه — استمع مرة أخرى 👂','info',1100);if(!cc)later(()=>speak(tgt),700)}
 }
 function frame(now){if(!alive)return;const dt=Math.min(.05,(now-last)/1000)*sp;last=now;acc+=dt;if(acc>=1.3){acc=0;spawn()}
  for(const it of items.slice()){it.y+=v*dt;it.el.style.transform=`translate(${it.x}px,${it.y}px)`;if(it.y>H+d*.5){it.el.remove();items.splice(items.indexOf(it),1)}}raf=requestAnimationFrame(frame)}
 gameStop=()=>{alive=false;cancelAnimationFrame(raf)};raf=requestAnimationFrame(frame);
 if(QA)window.__g3={items:()=>items.map(i=>({w:i.w,ok:isOk(i.w)})),tap:()=>{const it=items.find(i=>isOk(i.w)&&i.y>0);if(it)tap(it)},got:()=>got};
}

/* ---- القصة: مكافأة بعد الامتحان، بلا تقييم ولا نجوم ---- */
function cstory(si,k=0){
 clearT();const st=STORY3[si],sc=st.scenes[k],last=k===st.scenes.length-1;
 $('#hd').innerHTML=`<button class="x" id="qx" aria-label="خروج">✕</button><div class="stitle fr c3h">${st.title}</div>`;
 const play=()=>{clearT();let t=250;sc.lines.forEach((l,j)=>{later(()=>{speak(storyKey3(l));document.querySelectorAll('.sln').forEach((e,q)=>e.classList.toggle('on',q===j))},t);t+=(l.d+0.5)*1000});later(()=>document.querySelectorAll('.sln').forEach(e=>e.classList.remove('on')),t)};
 shell(`قصة · Histoire · ${k+1}/${st.scenes.length}`,`<div class="sty"><img class="simg" src="assets/stickers/${sc.img}.webp" alt="">
   <div class="slines">${sc.lines.map((l,j)=>`<div class="sln ${l.v!=='n'?'kid':'nar'} fr"><button class="ab2 sp" data-j="${j}" aria-label="sound">🔊</button><span>${l.v!=='n'?`<i class="av">${(st.ico&&st.ico[l.v])||'🦀'}</i>`:''}${l.tx||l.t}</span></div>`).join('')}</div></div>
  <div class="nav">${k>0?'<button class="btn sec" id="pv">→ السابق</button>':''}<button class="btn sec" id="rp" aria-label="استمع">▶</button><button class="btn pri" id="nx">${last?'انتهى ✓':'التالي ←'}</button></div>`,sc.lines.map(l=>l.ar).join(' · '));
 $('.slide').classList.add('grp');
 document.querySelectorAll('.sln .sp').forEach(b=>b.onclick=()=>{sTap();clearT();speak(storyKey3(sc.lines[+b.dataset.j]))});
 $('#rp').onclick=()=>{sTap();play()};
 const pv=$('#pv');if(pv)pv.onclick=()=>{sTap();cstory(si,k-1)};
 $('#nx').onclick=()=>{sTap();last?csec(si):cstory(si,k+1)};
 $('#qx').onclick=()=>{clearT();csec(si)};
 later(play,500);
}
