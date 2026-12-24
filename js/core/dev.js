'use strict';
/* ===== زر اختبار مؤقت (للمطوّر فقط): اجعل DEV=false أو احذف هذه الكتلة قبل النسخة النهائية ===== */
const DEV=false;
function devFinish(j){
 S.devbak=S.devbak||{};
 if(!S.devbak['j'+j])S.devbak['j'+j]=JSON.stringify(j===0?{secs:S.secs,final:S.final}:{j2:S.j2||null});
 if(j===0){SECS.forEach(s=>{const acts={};ACTS.forEach(a=>{acts[a.k]={done:true,step:0,stars:3}});S.secs[s.id]={acts,exam:{best:100,pass:true,tries:1}}});S.final={pass:true,best:100,tries:1}}
 else{const J=J2();VOW.forEach(x=>{const acts={};ACTS2.forEach(a=>{acts[a.k]={done:true,step:0,stars:3}});J.secs[x.v]={acts,exam:{best:100,pass:true,tries:1}}});J.final={pass:true,best:100,tries:1}}
 if(S.fx){delete S.fx.f1;delete S.fx.f2;delete S.fx.s0;delete S.fx.s1}
 save();
}
function devUndo(j){
 const b=S.devbak&&S.devbak['j'+j];if(!b)return;const o=JSON.parse(b);
 if(j===0){S.secs=o.secs||{};S.final=o.final||null}else{S.j2=o.j2||null}
 delete S.devbak['j'+j];if(S.fx){delete S.fx.f1;delete S.fx.f2;delete S.fx.s0;delete S.fx.s1}save();
}
