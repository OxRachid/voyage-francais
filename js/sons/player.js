'use strict';
/* ---- المشغّل ---- */
function jhdRun(){
 $('#hd').innerHTML=`<button class="x" id="qx" aria-label="خروج">✕</button><div class="pbw" id="pbw" style="--p:0"><div class="pb"><i id="pbi"></i></div><span class="pbp" id="pbp">${PARROT}</span></div><span class="cnt" id="pcn"></span>${ctx.mode==='exam'?'<span class="tag">اختبار</span>':''}`;
 $('#qx').onclick=()=>{clearT();ctx.fin?smap():ssec(ctx.vi)};
}
function jstartAct(vi,key){
 clearT();ac();const id=VOW[vi].v,A=JA(id,key),rounds=JB[key](vi);
 const st=(!A.done&&A.step>0&&A.step<rounds.length)?A.step:0;
 ctx={j2:1,mode:'act',vi,key,rounds,i:st,ok:st,cnt:st,wrongL:[],pill:ACTS2.find(a=>a.k===key).pill};
 jhdRun();jnext();
}
function jnext(){
 clearT();setPb();
 if(ctx.i>=ctx.rounds.length){return ctx.mode==='exam'?jfinishExam():ctx.mode==='practice'?jfinishPractice():jfinishAct()}
 const rd=ctx.rounds[ctx.i];
 const rep=ok=>{if(rd.t!=='slearn'&&rd.t!=='sread'){ctx.cnt++;if(ok)ctx.ok++}ctx.i++;if(ctx.mode==='act'){const A=JA(VOW[ctx.vi].v,ctx.key);A.step=ctx.i;save()}jnext()};
 REN[rd.t](rd,rep);
}
function jfinishAct(){
 clearT();const id=VOW[ctx.vi].v,a=ACTS2.find(x=>x.k===ctx.key),A=JA(id,ctx.key);
 const acc=ctx.cnt?ctx.ok/ctx.cnt:1,stars=ctx.key==='learn'?3:(acc>=.85?3:acc>=.6?2:1);
 A.done=true;A.step=0;A.stars=Math.max(A.stars,stars);save();sWin();confetti(30);
 const d=jactsDone(id),nk=ACTS2.find(x=>!JA(id,x.k).done),vi=ctx.vi,key=ctx.key;
 $('#hd').innerHTML='';
 view('center',`<div class="res"><div class="big">🎉</div><h2>أحسنت! أنهيت النشاط</h2><p>${a.n}</p><div class="star3">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p>الأنشطة المكتملة: ${d} من ${N2}</p>
  <div class="row">${d===N2?'<button class="btn go" id="r1">ابدأ اختبار الإتقان 🏆</button>':(nk?`<button class="btn go" id="r1">النشاط التالي: ${nk.n} ←</button>`:'')}<button class="btn" id="r2">🔁 أعد النشاط</button><button class="btn" id="r3">العودة إلى القسم</button></div></div>`);
 const r1=$('#r1');if(r1)r1.onclick=()=>{sTap();d===N2?jstartExam(vi):jstartAct(vi,nk.k)};
 $('#r2').onclick=()=>{sTap();jstartAct(vi,key)};$('#r3').onclick=()=>{sTap();ssec(vi)};
}

/* ---- بناء الجولات ---- */
const deck=vi=>SYL[VOW[vi].v];
function mkSHear(s,vl,up){
 const opts=sh([s,...synDistract(s,5,vl)]);
 return {t:'choice',kind:'shear',L:s.t,say:s.ph,cols:3,oh:21,
  card:`<div class="hint">اسمع ثم اختر المقطع الذي سمعته</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:opts.map(x=>({h:`<span class="lt3 fr sy3">${sy(x,up)}</span>`,ok:x===s,say:x.ph})),ans:sy(s,up),sayAns:s.ph};
}
function mkSBuild(s){
 const pool=SYL[s.v].filter(x=>x.ph!==s.ph&&x.c!==s.c&&x.c!=='h'),cf=pool.filter(x=>(CC[s.c]||[]).includes(x.c)),o=[];
 [...sh(cf).slice(0,2),...sh(pool)].forEach(x=>{if(o.length<3&&!o.some(y=>y.c===x.c))o.push(x)});
 return {t:'sbuild',s,L:s.t,opts:sh([s,...o]).map(x=>x.cs)};
}
function sHuntCells(s,vl){
 const k=3+(Math.random()<.5?1:0),pool=vl.flatMap(v=>SYL[v]).filter(x=>x.ph!==s.ph);
 const cf=pool.filter(x=>x.v===s.v&&(CC[s.c]||[]).includes(x.c)),sc=pool.filter(x=>x.c===s.c);
 const bag=sh([...cf,...cf,...sc,...pool]),cells=[],cnt={};
 for(let i=0;i<k;i++)cells.push({s,ok:true});
 let j=0;while(cells.length<30){const x=bag[j++%bag.length];cnt[x.t]=(cnt[x.t]||0)+1;if(cnt[x.t]>3&&j<300)continue;cells.push({s:x,ok:false})}
 return {cells:sh(cells),k};
}
function mkSTrain(vi,anyV){
 const v=anyV?pick(VOW.slice(0,vi+1)).v:VOW[vi].v,seq=[];
 for(const s of sh(SYL[v].filter(x=>x.c!=='h'))){if(seq.length<2&&!seq.some(q=>q.ph===s.ph))seq.push(s)}
 const ds=[];for(const s of sh(SYL[v].filter(x=>x.c!=='h'))){if(ds.length<2&&!seq.some(q=>q.ph===s.ph)&&!ds.some(q=>q.ph===s.ph))ds.push(s)}
 return {t:'strain',seq,opts:sh([...seq,...ds]),L:seq[0].t};
}

