'use strict';
/* ===================== مشغّل الدروس ===================== */
function hdRun(){
 $('#hd').innerHTML=`<button class="x" id="qx" aria-label="خروج">✕</button><div class="pbw" id="pbw" style="--p:0"><div class="pb"><i id="pbi"></i></div><span class="pbp" id="pbp">${PARROT}</span></div><span class="cnt" id="pcn"></span>${ctx.mode==='exam'?'<span class="tag">اختبار</span>':''}`;
 $('#qx').onclick=()=>{clearT();ctx.fin?map():secPage(ctx.si)};
}
function setPb(){const i=$('#pbi'),f=ctx.i/ctx.rounds.length;if(i)i.style.width=Math.round(f*100)+'%';const w=$('#pbw');if(w)w.style.setProperty('--p',f);const bp=$('#pbp');if(bp&&ctx.lastI!==undefined&&ctx.lastI!==ctx.i){bp.classList.remove('hop');void bp.offsetWidth;bp.classList.add('hop')}ctx.lastI=ctx.i;const c=$('#pcn');if(c)c.textContent=Math.min(ctx.i+1,ctx.rounds.length)+'/'+ctx.rounds.length}
function startAct(si,key){
 clearT();ac();const sec=SECS[si],A=AS(sec.id,key),rounds=BUILD[key](sec);
 const st=(!A.done&&A.step>0&&A.step<rounds.length)?A.step:0;
 ctx={mode:'act',si,key,rounds,i:st,ok:st,cnt:st,wrongL:[]};
 hdRun();nextRound();
}
function nextRound(){
 clearT();setPb();
 if(ctx.i>=ctx.rounds.length){return ctx.mode==='exam'?finishExam():ctx.mode==='practice'?finishPractice():finishAct()}
 const rd=ctx.rounds[ctx.i];
 const rep=ok=>{
  if(rd.t!=='learn'&&rd.t!=='grid'){ctx.cnt++;if(ok)ctx.ok++}
  ctx.i++;
  if(ctx.mode==='act'){const A=AS(SECS[ctx.si].id,ctx.key);A.step=ctx.i;save()}
  nextRound();
 };
 REN[rd.t](rd,rep);
}

function finishAct(){
 clearT();const sec=SECS[ctx.si],a=ACTS.find(x=>x.k===ctx.key),A=AS(sec.id,ctx.key);
 const acc=ctx.cnt?ctx.ok/ctx.cnt:1,stars=ctx.key==='learn'?3:(acc>=.85?3:acc>=.6?2:1);
 A.done=true;A.step=0;A.stars=Math.max(A.stars,stars);save();
 sWin();confetti(30);
 const d=actsDone(sec.id),nk=ACTS.find(x=>!AS(sec.id,x.k).done);
 $('#hd').innerHTML='';
 view('center',`<div class="res"><div class="big">🎉</div><h2>أحسنت! أنهيت النشاط</h2><p>${a.n}</p><div class="star3">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
  <p>الأنشطة المكتملة: ${d} من 8</p>
  <div class="row">${d===8?'<button class="btn go" id="r1">ابدأ اختبار الإتقان 🏆</button>':(nk?`<button class="btn go" id="r1">النشاط التالي: ${nk.n} ←</button>`:'')}
  <button class="btn" id="r2">🔁 أعد النشاط</button><button class="btn" id="r3">العودة إلى القسم</button></div></div>`);
 const r1=$('#r1');if(r1)r1.onclick=()=>{sTap();d===8?startExam(ctx.si):startAct(ctx.si,nk.k)};
 $('#r2').onclick=()=>{sTap();startAct(ctx.si,ctx.key)};
 $('#r3').onclick=()=>{sTap();secPage(ctx.si)};
}

