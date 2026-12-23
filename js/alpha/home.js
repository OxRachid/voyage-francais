'use strict';
const PGTINT={nature:'#eef7e8',beach:'#eaf6f9',desert:'#fcf3df'};
function banner(env,h,p){return `<div class="tbn hasinfo" data-info="${env}" ${WM_BAN[env]?`style="background-image:url(${WM_BAN[env]})"`:`style="background:linear-gradient(135deg,#ffe3a3,#f4b860 60%,#e8a14a)"`}><img class="emb" alt="" src="${WM_EMB[env]}"><div class="tt"><h1 class="fr">${h}</h1><p>${p}</p></div><span class="inf">i</span></div>`}
function map(){
 ctx=null;hdMap();
 const nextI=SECS.findIndex((s,i)=>unlocked(i)&&!secDone(i));
 view('scroll',`${banner('nature','Alphabet Français','اختر قسمًا وابدأ التعلّم')}
 <div class="unit">${SECS.map((s,i)=>{
  const lock=!unlocked(i),done=secDone(i),d=actsDone(s.id);
  const sub=lock?'مقفل':done?`مكتمل · ${'⭐'.repeat(Math.max(1,secStars(i)))}`:(d?`${d} من 8 أنشطة`:'جاهز للبدء');
  return `<button class="ls ${lock?'lock':''} ${done?'done':''} ${i===nextI?'next':''}" data-i="${i}"><span class="n">${i+1}</span><span class="t"><b class="fr big2">${s.L.join(' ')}</b><small>${s.ar} · ${sub}</small></span><span class="st">${lock?'🔒':done?'✅':'◀'}</span></button>`}).join('')}
  <button class="ls test ${finOpen()?'':'lock'} ${(finOpen()&&!finDone())?'next':''} ${finDone()?'done':''}" id="fx"><span class="n">🎓</span><span class="t">الاختبار الشامل<small>${finDone()?`أفضل نتيجة ${S.final.best}٪ · نجحت`:finOpen()?'كل الحروف معًا — الدرجة المطلوبة 85٪':'يُفتح بعد إنهاء الأقسام التسعة'}</small></span><span class="st">${finDone()?'🏆':finOpen()?'◀':'🔒'}</span></button></div>`);
 curEnv='nature';envPg();
 $('#fx').onclick=()=>{if(!finOpen()){sSoft();teacherGate('AF',map,'🔒 أنهِ الأقسام التسعة واجتز اختباراتها أولًا');return}sTap();startFinal()};
 document.querySelectorAll('.ls[data-i]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i;
  if(!unlocked(i)){sSoft();teacherGate('A'+i,map,'🔒 أكمل القسم السابق واجتز اختباره أولًا');return}
  sTap();secPage(i);
 });
 jFooter(0,[{k:'AF',show:tOpen('AF')&&!SECS.every((x,i)=>secDone(i)),label:'أعد قفل الاختبار الشامل',then:map}],true);
}

function secPage(i){
 ctx=null;const s=SECS[i];
 const d=actsDone(s.id),pct=Math.round(d/8*100),nextK=ACTS.find(a=>!AS(s.id,a.k).done);
 const ex=SS(s.id).exam,allDone=d===8||tOpen('AX'+s.id),pass=!!(ex&&ex.pass),gOpen=pass||tOpen('AG'+s.id);
 $('#hd').innerHTML=`<button class="x" id="hb" aria-label="الخريطة">🗺️</button><div class="stitle fr">${s.L.join(' ')}</div><div class="stats mini"><span>⭐ ${ACTS.reduce((a,x)=>a+AS(s.id,x.k).stars,0)}</span></div>`;
 const wk=weakIn(i);
 view('scroll',`<div class="unit">
  <div class="prog"><div class="pb"><i style="width:${pct}%"></i></div><div class="pt">${d} من 8 مكتملة · المتبقي ${8-d} · ${pct}٪</div></div>
  ${wk.length?`<div class="weak">حروف تحتاج مراجعة: ${wk.map(L=>`<b>${Aa(L)}</b>`).join('')}</div>`:''}
  ${ACTS.map((a,k)=>{const A=AS(s.id,a.k);return `<button class="ls ${A.done?'done':''} ${(!A.done&&nextK&&nextK.k===a.k)?'next':''}" data-k="${a.k}"><span class="n">${IC[k]}</span><span class="t">${a.n}<small class="fr" style="text-align:right">${a.fr}</small></span><span class="st">${A.done?'⭐'.repeat(A.stars):(A.step>0?'…':'○')}</span></button>`}).join('')}
  <button class="ls test ${allDone?'':'lock'} ${(allDone&&!pass)?'next':''} ${pass?'done':''}" id="ex"><span class="n">🏆</span><span class="t">اختبار الإتقان<small>${pass?`أفضل نتيجة ${ex.best}٪ · نجحت`:allDone?'الدرجة المطلوبة 85٪ — ابدأ الآن':'يُفتح بعد إكمال الأنشطة الثمانية'}</small></span><span class="st">${pass?'🏆':allDone?'◀':'🔒'}</span></button>
  <button class="ls test ${gOpen?'':'lock'}" id="gx" style="margin-top:calc(var(--s)*2.5)"><span class="n">🎮</span><span class="t">ركن الألعاب<small>${gOpen?'ألعاب خاصة بحروف هذا القسم':'مكافأة تُفتح بعد اجتياز الاختبار'}</small></span><span class="st">${gOpen?'◀':'🔒'}</span></button>
 </div>`);
 $('#gx').onclick=()=>{if(!gOpen){sSoft();teacherGate('AG'+s.id,()=>secPage(i),'🔒 اجتز اختبار هذا القسم لتفتح الألعاب');return}sTap();games(i)};
 $('#hb').onclick=()=>{sTap();map()};
 document.querySelectorAll('.ls[data-k]').forEach(b=>b.onclick=()=>{sTap();startAct(i,b.dataset.k)});
 $('#ex').onclick=()=>{if(!allDone){sSoft();teacherGate('AX'+s.id,()=>secPage(i),'🔒 أكمل الأنشطة الثمانية أولًا لفتح الاختبار');return}sTap();startExam(i)};
 jFooter(null,[{k:'A'+i,show:tOpen('A'+i)&&!(i===0||secDone(i-1)),label:'أعد قفل هذا القسم',then:map},{k:'AX'+s.id,show:tOpen('AX'+s.id)&&d!==8,label:'أعد قفل الاختبار',then:()=>secPage(i)},{k:'AG'+s.id,show:tOpen('AG'+s.id)&&!pass,label:'أعد قفل ركن الألعاب',then:()=>secPage(i)}],false);
}

