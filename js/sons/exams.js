'use strict';
/* ---- الاختبارات ---- */
function jbuildExam(vi){
 const v=VOW[vi].v,own=sh(SYL[v]),vl=[v],Q=[];
 own.slice(0,6).forEach((s,k)=>Q.push(mkSHear(s,vl,k%3===2)));
 sh(own.filter(s=>s.c!=='h')).slice(0,3).forEach(s=>Q.push(mkSBuild(s)));
 Q.push(mkSTrain(vi,false));Q.push(mkSTrain(vi,false));
 Q.push(...wRounds(vi,['whear','whear','wmiss','wbuild'],wordsFor(vi,4)));
 return [...sh(Q),mkSRead(vi)];
}
function jbuildFinal(){
 const vl=VOW.map(x=>x.v),Q=[];
 VOW.forEach(x=>sh(SYL[x.v]).slice(0,3).forEach((s,k)=>Q.push(mkSHear(s,vl,k%3===2))));
 sh(VOW.flatMap(x=>SYL[x.v]).filter(s=>s.c!=='h')).slice(0,4).forEach(s=>Q.push(mkSBuild(s)));
 for(let k=0;k<2;k++)Q.push(mkSTrain(5,true));
 Q.push(...wRounds(5,['whear','whear','wmiss','wbuild'],sh(WORDS).slice(0,4)));
 return [...sh(Q),mkReadGen(5,80,true)];
}
function jstartExam(vi){clearT();ac();ctx={j2:1,mode:'exam',vi,rounds:jbuildExam(vi),i:0,ok:0,cnt:0,wrongL:[],pill:PILLX};jhdRun();jnext()}
function jstartFinal(){clearT();ac();ctx={j2:1,mode:'exam',fin:true,vi:5,rounds:jbuildFinal(),i:0,ok:0,cnt:0,wrongL:[],pill:'الاختبار الشامل · Test final'};jhdRun();jnext()}
function jwrongChips(weak){return weak.length?`<p>لنراجع هذه المقاطع معًا:</p><div class="chips">${weak.slice(0,8).map(t=>`<span>${sy(SYM[t],false)}<button class="ab2" data-s="${SYM[t].ph}">🔊</button></span>`).join('')}</div>`:''}
function jfailScreen(vi,fin,weak,pct){
 sSoft();
 view('center',`<div class="res"><div class="big">💪</div><h2>قريب جدًا! لنتدرب قليلًا</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪) — المطلوب 85٪</p>${jwrongChips(weak)}
  <div class="row"><button class="btn go" id="r1">ابدأ التدريب ←</button><button class="btn" id="r3">${fin?'العودة إلى الأقسام':'العودة إلى القسم'}</button></div></div>`);
 document.querySelectorAll('.chips .ab2').forEach(b=>b.onclick=()=>speak(b.dataset.s));
 $('#r1').onclick=()=>{sTap();jstartPractice(vi,weak,fin)};$('#r3').onclick=()=>{sTap();fin?smap():ssec(vi)};
}
function jfinishExam(){
 clearT();const vi=ctx.vi,fin=ctx.fin,weak=[...new Set(ctx.wrongL.flatMap(x=>WM[x]?WM[x].s:[x]))].filter(x=>SYM[x]),pass=ctx.ok*100>=85*ctx.cnt,pct=Math.round(ctx.ok/ctx.cnt*100);
 $('#hd').innerHTML='';
 if(fin){
  const old=J2().final||{best:0,pass:false,tries:0};J2().final={best:Math.max(old.best||0,pct),pass:old.pass||pass,tries:(old.tries||0)+1};save();
  if(pass){sWin();confetti(90);view('center',`<div class="res"><div class="big">🎓</div><h2>مبروك! أتقنت رحلة الأصوات كاملة</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪)</p><p>رحلات جديدة قادمة قريبًا 🌟</p><div class="row"><button class="btn go" id="r1">إلى خريطة الرحلات ←</button><button class="btn" id="r2">العودة إلى الأقسام</button></div></div>`);$('#r1').onclick=()=>{sTap();world()};$('#r2').onclick=()=>{sTap();smap()}}
  else jfailScreen(5,true,weak,pct);
  return;
 }
 const ss=JSS(VOW[vi].v),old=ss.exam||{best:0,pass:false,tries:0};ss.exam={best:Math.max(old.best||0,pct),pass:old.pass||pass,tries:(old.tries||0)+1};save();
 if(pass){
  sWin();confetti(70);const last=vi===VOW.length-1;
  view('center',`<div class="res"><div class="big">🏆</div><h2>${last?'مبروك! أنهيت الأصوات الستة':'مبروك! نجحت في الصوت <span class="sy"><b class="vv">'+VOW[vi].v+'</b></span>'}</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪)</p>${last?'<p>🔓 فُتح الآن الاختبار الشامل</p>':`<p>🔓 فُتح الصوت التالي: <span class="sy"><b class="vv">${VOW[vi+1].v}</b></span></p>`}
   <div class="row"><button class="btn go" id="r1">${last?'إلى الاختبار الشامل ←':'الصوت التالي ←'}</button><button class="btn" id="r2">الخريطة</button></div></div>`);
  $('#r1').onclick=()=>{sTap();last?smap():ssec(vi+1)};$('#r2').onclick=()=>{sTap();smap()};
 }else jfailScreen(vi,false,weak,pct);
}
function jstartPractice(vi,weak,fin){
 clearT();ac();const vl=fin?VOW.map(x=>x.v):vis(vi),W=(weak.length?weak:sh(SYL[VOW[vi].v]).slice(0,3).map(s=>s.t)).slice(0,4),rounds=[];
 W.forEach(t=>{const s=SYM[t];rounds.push(mkSHear(s,vl,false));if(s.c!=='h')rounds.push(mkSBuild(s))});
 ctx={j2:1,mode:'practice',fin:!!fin,vi,rounds,i:0,ok:0,cnt:0,wrongL:[],pill:'تدريب · Entraînement'};jhdRun();jnext();
}
function jfinishPractice(){
 clearT();sWin();confetti(40);$('#hd').innerHTML='';const vi=ctx.vi,fin=ctx.fin;
 view('center',`<div class="res"><div class="big">🌟</div><h2>أحسنت! انتهى التدريب</h2><p>أنت الآن جاهز لاختبار جديد بأسئلة مختلفة</p><div class="row"><button class="btn go" id="r1">أعد الاختبار 🏆</button><button class="btn" id="r3">العودة</button></div></div>`);
 $('#r1').onclick=()=>{sTap();fin?jstartFinal():jstartExam(vi)};$('#r3').onclick=()=>{sTap();fin?smap():ssec(vi)};
}

