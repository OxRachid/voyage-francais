'use strict';
/* ===================== اختبار الإتقان ===================== */
function reviewQ(L,k,pool){
 const up=Math.random()<.5;
 switch(k%5){
  case 0:return mkHear(L,up,4,2,pool,true,false);
  case 1:return mkCase(L,up?'toSmall':'toBig',pool);
  case 2:return mkPic2let(L,up,4,pool);
  case 3:return mkPic(L,up,4,false,pool);
  default:return mkHearPic(L,pool);
 }
}
function buildExam(si){
 const sec=SECS[si],ls=sec.L,prev=SECS.slice(0,si).flatMap(s=>s.L),pool=ls.concat(prev);
 const L3=cyc(ls,3),L2=cyc(ls,2);let Q=[];
 L3.forEach((L,k)=>Q.push(mkHear(L,(k+Math.floor(Math.random()*2))%2===0,4,2,pool,true,false)));
 L3.forEach((L,k)=>Q.push(mkCase(L,(k+Math.floor(Math.random()*2))%2===0?'toSmall':'toBig',pool)));
 const p2=L3.map(L=>mkPic2let(L,Math.random()<.5,4,pool));Q.push(...p2);
 L2.forEach(L=>Q.push(mkPic(L,Math.random()<.5,4,false,pool)));
 L2.forEach((L,k)=>Q.push(mkCloze(L,(k+Math.floor(Math.random()*2))%2===0,4,pool.length>=3?sh(pool).slice(0,3):pad3(sec))));
 Q.push(mkHearPic(pick(ls),pool));
 /* مراجعة الحروف السابقة: الضعيفة أولًا ثم الأقل مراجعة */
 if(prev.length){
  S.seen=S.seen||{};
  const n=Math.min(prev.length,8);
  const rv=sh(prev).sort((a,b)=>((S.weak[b]?1:0)-(S.weak[a]?1:0))||((S.seen[a]||0)-(S.seen[b]||0))).slice(0,n);
  rv.forEach((L,k)=>{Q.push(reviewQ(L,k,pool));S.seen[L]=(S.seen[L]||0)+1});save();
 }
 return sh(Q);
}
function buildFinal(){
 const pool=ALL.slice();
 return [{t:'grid'},...sh(sh(ALL).map((L,k)=>k%6===5?mkCloze(L,Math.random()<.5,4,sh(pool).slice(0,3)):reviewQ(L,k%6,pool)))];
}
function startFinal(){
 clearT();ac();
 ctx={mode:'exam',fin:true,si:SECS.length-1,rounds:buildFinal(),i:0,ok:0,cnt:0,wrongL:[]};hdRun();nextRound();
}
function startExam(si){
 clearT();ac();const sec=SECS[si],rounds=buildExam(si);
 ctx={mode:'exam',si,rounds,i:0,ok:0,cnt:0,wrongL:[]};hdRun();nextRound();
}
function finishExam(){
 if(ctx.fin)return finishFinal();
 clearT();const sec=SECS[ctx.si],ss=SS(sec.id),old=ss.exam||{best:0,pass:false,tries:0};
 const pass=ctx.ok*100>=85*ctx.cnt,pct=Math.round(ctx.ok/ctx.cnt*100);
 ss.exam={best:Math.max(old.best||0,pct),pass:old.pass||pass,tries:(old.tries||0)+1};save();
 $('#hd').innerHTML='';
 const si=ctx.si,weak=[...new Set(ctx.wrongL)];
 if(pass){
  sWin();confetti(70);
  const last=si===SECS.length-1,nx=!last?SECS[si+1]:null;
  view('center',`<div class="res"><div class="big">🏆</div><h2>${last?'مبروك! أنهيت الأبجدية كاملة':'مبروك! نجحت في القسم '+`<span class="fr">${sec.L.join(' ')}</span>`}</h2>
   <p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪)</p>${nx?`<p>🔓 فُتح القسم التالي: <span class="fr">${nx.L.join(' ')}</span></p>`:'<p>🔓 فُتح الآن الاختبار الشامل لكل الحروف</p>'}
   <div class="row">${nx?'<button class="btn go" id="r1">القسم التالي ←</button>':'<button class="btn go" id="r1">إلى الاختبار الشامل ←</button>'}<button class="btn" id="r2">${nx?'الخريطة':'أقسام الرحلة'}</button></div></div>`);
  const r1=$('#r1');if(r1)r1.onclick=()=>{sTap();nx?secPage(si+1):map()};$('#r2').onclick=()=>{sTap();map()};
 }else{
  sSoft();
  view('center',`<div class="res"><div class="big">💪</div><h2>قريب جدًا! لنتدرب قليلًا</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪) — المطلوب 85٪</p>
   ${weak.length?`<p>لنراجع هذه الحروف معًا:</p><div class="chips">${weak.map(L=>`<span>${Aa(L)}<button class="ab2" data-s="${D[L].sp}">🔊</button></span>`).join('')}</div>`:''}
   <div class="row"><button class="btn go" id="r1">ابدأ التدريب ←</button><button class="btn" id="r3">العودة إلى القسم</button></div></div>`);
  document.querySelectorAll('.chips .ab2').forEach(b=>b.onclick=()=>speak(b.dataset.s));
  $('#r1').onclick=()=>{sTap();startPractice(si,weak)};$('#r3').onclick=()=>{sTap();secPage(si)};
 }
}
function finishFinal(){
 clearT();const old=S.final||{best:0,pass:false,tries:0};
 const pass=ctx.ok*100>=85*ctx.cnt,pct=Math.round(ctx.ok/ctx.cnt*100);
 S.final={best:Math.max(old.best||0,pct),pass:old.pass||pass,tries:(old.tries||0)+1};save();
 $('#hd').innerHTML='';const weak=[...new Set(ctx.wrongL)];
 if(pass){
  sWin();confetti(90);
  view('center',`<div class="res"><div class="big">🎓</div><h2>مبروك! أتقنت رحلة الحروف كاملة</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪)</p>
   <p>🔓 فُتحت رحلة جديدة: <span class="fr">Les Sons</span></p>
   <div class="row"><button class="btn go" id="r1">إلى خريطة الرحلات ←</button><button class="btn" id="r2">العودة إلى الأقسام</button></div></div>`);
  $('#r1').onclick=()=>{sTap();world()};$('#r2').onclick=()=>{sTap();map()};
 }else{
  sSoft();
  view('center',`<div class="res"><div class="big">💪</div><h2>قريب جدًا! لنراجع قليلًا</h2><p>النتيجة: ${ctx.ok} من ${ctx.cnt} (${pct}٪) — المطلوب 85٪</p>
   ${weak.length?`<p>لنراجع هذه الحروف معًا:</p><div class="chips">${weak.slice(0,8).map(L=>`<span>${Aa(L)}<button class="ab2" data-s="${D[L].sp}">🔊</button></span>`).join('')}</div>`:''}
   <div class="row"><button class="btn go" id="r1">ابدأ التدريب ←</button><button class="btn" id="r3">العودة إلى الأقسام</button></div></div>`);
  document.querySelectorAll('.chips .ab2').forEach(b=>b.onclick=()=>speak(b.dataset.s));
  $('#r1').onclick=()=>{sTap();startPractice(SECS.length-1,weak,true)};$('#r3').onclick=()=>{sTap();map()};
 }
}
function startPractice(si,weak,fin){
 clearT();ac();const ls=SECS.slice(0,si+1).flatMap(s=>s.L);
 const W=(weak.length?weak:ls.slice(0,3)).slice(0,4),rounds=[];
 W.forEach(L=>{rounds.push({t:'learn',L,idx:0,n:1});rounds.push(mkHear(L,true,4,2,ls,true,false));rounds.push(mkPic2let(L,false,4,ls))});
 ctx={mode:'practice',fin:!!fin,si,rounds,i:0,ok:0,cnt:0,wrongL:[]};hdRun();nextRound();
}
function finishPractice(){
 clearT();sWin();confetti(40);$('#hd').innerHTML='';const si=ctx.si,fin=ctx.fin;
 view('center',`<div class="res"><div class="big">🌟</div><h2>أحسنت! انتهى التدريب</h2><p>أنت الآن جاهز لاختبار جديد بأسئلة مختلفة</p>
  <div class="row"><button class="btn go" id="r1">أعد الاختبار 🏆</button><button class="btn" id="r3">العودة إلى القسم</button></div></div>`);
 $('#r1').onclick=()=>{sTap();fin?startFinal():startExam(si)};$('#r3').onclick=()=>{sTap();fin?map():secPage(si)};
}


