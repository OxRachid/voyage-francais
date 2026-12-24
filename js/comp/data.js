'use strict';
/* ===================== رحلة الأصوات المركبة (Les Sons Composés) ===================== */
/* المحطة 1: Mon école — القسم الأول: المجموعات الصامتة، ثم محطة المراجعة */
const CL3=['gr','tr','pr','br','cr','dr','fr'];
const CV3=['a','e','i','o','u'];
const CW3=[
 {w:'grenade',c:'gr',s:['gre','na','de']},{w:'grue',c:'gr'},
 {w:'trousse',c:'tr',s:['trous','se']},{w:'train',c:'tr'},
 {w:'prune',c:'pr',s:['pru','ne']},{w:'prince',c:'pr',s:['prin','ce']},
 {w:'bras',c:'br'},{w:'brosse',c:'br',s:['bros','se']},
 {w:'crabe',c:'cr',s:['cra','be']},{w:'crayon',c:'cr',s:['cra','yon']},
 {w:'drapeau',c:'dr',s:['dra','peau']},{w:'dragon',c:'dr',s:['dra','gon']},
 {w:'fromage',c:'fr',s:['fro','ma','ge']},{w:'fraise',c:'fr'}];
const CWM={};CW3.forEach(x=>CWM[x.w]=x);
const VOC3=['classe','directeur','cour','porte','grenade','trousse','couloir','escaliers','prune','bras'];
const OUT3=['dans','est','sont','devant','derrière','ici','là-bas','où'];
const SENT3=[
 ['Le','directeur','est','dans','la','classe'],
 ['Les','élèves','sont','dans','la','cour'],
 ['La','trousse','est','dans','la','classe'],
 ['La','porte','est','dans','le','couloir'],
 ['Le','directeur','est','dans','le','couloir'],
 ['Les','escaliers','sont','ici']];
const cph3=(c,v)=>c+(v==='e'?'eu':v);
const stk=w=>`<img class="stk" alt="" src="assets/stickers/${w}.webp">`;
/* كلمة بحروف محايدة، وتُلوَّن المجموعة المستهدفة وحدها (اختياري) */
function kw(t,c,cf){
 const i=c?t.indexOf(c):-1,n=t.length;
 const h=i<0?`<b>${t}</b>`:`<b>${t.slice(0,i)}</b><b class="k">${c}</b><b>${t.slice(i+c.length)}</b>`;
 return `<span class="cx fr" style="--cf:${cf||(n<=4?13:n<=6?11:n<=8?9.4:8)}">${h}</span>`;
}
/* ---- حالة الرحلة ---- */
function J3(){return S.j3||(S.j3={secs:{}})}
const ACT_CC=[
{k:'learn',n:'اكتشف المجموعات',fr:'Découvrir les groupes',pill:'اكتشف · Découvre'},
{k:'circle',n:'أحيط المجموعة',fr:"J'entoure le groupe",pill:'أحيط · J’entoure'},
{k:'syl',n:'اقرأ المقاطع',fr:'Je lis les syllabes',pill:'المقاطع · Syllabes'},
{k:'hear',n:'اسمع واختر الصورة',fr:"J'écoute et je choisis",pill:'اسمع · Écoute'},
{k:'build',n:'ركّب الكلمة',fr:'Je construis le mot',pill:'ركّب · Construis'},
{k:'read',n:'اقرأ واختر الصورة',fr:'Je lis et je choisis',pill:'اقرأ · Lis'},
{k:'fill',n:'أكمل الكلمة',fr:'Je complète le mot',pill:'أكمل · Complète'},
{k:'mem',n:'ورق الذاكرة',fr:'Jeu de mémoire',pill:'الذاكرة · Mémoire'}];
const ACT_RV=[
{k:'hear',n:'اسمع واختر الصورة',fr:"J'écoute et je choisis",pill:'اسمع · Écoute'},
{k:'read',n:'اقرأ واختر الصورة',fr:'Je lis et je choisis',pill:'اقرأ · Lis'},
{k:'mem',n:'ورق الذاكرة',fr:'Jeu de mémoire',pill:'الذاكرة · Mémoire'},
{k:'out',n:'الكلمات الأدوات',fr:'Les mots-outils',pill:'كلمات أدوات · Mots-outils'},
{k:'sent',n:'رتّب الجملة',fr:'Je remets les mots en ordre',pill:'الجملة · La phrase'}];
const IC3={cc:['📘','⭕','🔤','🎧','🧩','👀','✏️','🃏'],rv:['🎧','👀','🃏','🔑','📝']};
const SEC3=[
 {id:'cc',ar:'المجموعات الصامتة',fr:'gr tr pr br cr dr fr',h:'Les groupes',acts:ACT_CC,pool:CW3.map(x=>x.w),hasC:true},
 {id:'rv',ar:'محطة المراجعة · Mon école',fr:'Mon école',h:'Mon école',acts:ACT_RV,pool:VOC3,hasC:false}];
const CS3=id=>J3().secs[id]||(J3().secs[id]={acts:{},exam:null});
const CA3=(id,k)=>{const s=CS3(id);return s.acts[k]||(s.acts[k]={done:false,step:0,stars:0})};
const cDone3=i=>{const s=J3().secs[SEC3[i].id];return !!(s&&s.exam&&s.exam.pass)};
const cUnl3=i=>i===0||cDone3(i-1)||tOpen('C'+i);
const cActs3=i=>SEC3[i].acts.filter(a=>CA3(SEC3[i].id,a.k).done).length;
const cStars3=()=>SEC3.reduce((a,s)=>a+s.acts.reduce((b,k)=>b+CA3(s.id,k.k).stars,0),0);
const cTroph3=()=>SEC3.filter((s,i)=>cDone3(i)).length;
const cSecStars3=i=>{const n=SEC3[i].acts.map(a=>CA3(SEC3[i].id,a.k).stars);return n.every(x=>x>0)?Math.max(1,Math.round(n.reduce((a,b)=>a+b,0)/n.length)):0};
/* ---- بناء الجولات ---- */
const SYN3=w=>CWM[w]?CWM[w].c:'';
function picOpts(w,pool,n){
 const t=SYN3(w),ds=sh(pool.filter(x=>x!==w&&(!t||SYN3(x)!==t)));
 return sh([w,...ds.slice(0,n-1)]);
}
function mkCHear(w,pool){
 const o=picOpts(w,pool,4);
 return {t:'choice',kind:'cpic',L:w,say:w,cols:2,oh:31,
  card:`<div class="hint">اسمع ثم اختر الصورة</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(x=>({h:stk(x),ok:x===w}))};
}
function mkCRead(w,pool,hl){
 const o=picOpts(w,pool,4),c=hl?SYN3(w):'';
 return {t:'choice',kind:'cpic',L:w,cols:2,oh:31,
  card:`<div class="hint">اقرأ الكلمة ثم اختر صورتها</div><div class="cwr">${kw(w,c)}</div>`,
  opts:o.map(x=>({h:stk(x),ok:x===w}))};
}
function mkCFill(w){
 const c=SYN3(w),rest=w.slice(c.length),o=sh([c,...sh(CL3.filter(x=>x!==c)).slice(0,2)]);
 return {t:'choice',kind:'cfill',L:w,say:w,cols:3,oh:21,fill:`<b class="k">${c}</b>`,
  card:`<div class="cfp">${stk(w)}<span class="cx fr" style="--cf:${rest.length+c.length<=5?13:10.5}"><b class="q" id="bl">؟</b><b>${rest}</b></span></div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(x=>({h:`<span class="cx fr" style="--cf:13"><b>${x}</b></span>`,ok:x===c}))};
}
function mkCSyl(c){
 const vs=sh(CV3).slice(0,3),t=vs[0],o=sh(vs);
 return {t:'choice',kind:'csyl',L:c+t,say:cph3(c,t),cols:3,oh:21,
  card:`<div class="hint">اسمع ثم اختر المقطع</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(v=>({h:kw(c+v,c,10.5),ok:v===t}))};
}
function mkCBuild(w){
 const x=CWM[w],seq=x.s,dis=sh(CW3.filter(y=>y.s&&y.w!==w).flatMap(y=>y.s).filter(s=>!seq.includes(s)));
 return {t:'cbuild',w:x,L:w,opts:sh([...seq,...dis.slice(0,seq.length===2?2:1)])};
}
function mkCCircle(w){return {t:'ccircle',w:CWM[w],L:w}}
function mkCMem(ws,hl){
 const cards=ws.flatMap(w=>[{p:w,h:kw(w,hl?SYN3(w):'',7),say:w},{p:w,h:stk(w),say:w}]);
 return {t:'smem',kind:'snd',wm:1,Ss:ws,cards,task:'اقلب بطاقتين: الكلمة وصورتها',L:ws[0]};
}
function mkCOut(w){
 const o=sh([w,...sh(OUT3.filter(x=>x!==w)).slice(0,3)]);
 return {t:'choice',kind:'cout',L:w,say:w,cols:2,oh:18,
  card:`<div class="hint">اسمع ثم اختر الكلمة</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(x=>({h:kw(x,'',x.length>6?7.6:9.4),ok:x===w}))};
}
function mkCSent(s){return {t:'csent',s,L:s.join(' ')}}
const pk3=(a,n)=>sh(a).slice(0,n);
const JB3={
 cc:{
  learn:()=>CL3.map((c,i)=>({t:'clearn',ci:i,L:c})),
  circle:()=>pk3(CW3.map(x=>x.w),8).map(mkCCircle),
  syl:()=>pk3(CL3.concat(CL3),8).map(mkCSyl),
  hear:()=>pk3(CW3.map(x=>x.w),8).map(w=>mkCHear(w,SEC3[0].pool)),
  build:()=>pk3(CW3.filter(x=>x.s).map(x=>x.w),8).map(mkCBuild),
  read:()=>pk3(CW3.map(x=>x.w),8).map(w=>mkCRead(w,SEC3[0].pool,true)),
  fill:()=>pk3(CW3.map(x=>x.w),8).map(mkCFill),
  mem:()=>{const a=sh(CW3.map(x=>x.w));return [mkCMem(a.slice(0,3),true),mkCMem(a.slice(3,6),true)]}
 },
 rv:{
  hear:()=>pk3(VOC3.concat(VOC3),8).map(w=>mkCHear(w,VOC3)),
  read:()=>pk3(VOC3.concat(VOC3),8).map(w=>mkCRead(w,VOC3,false)),
  mem:()=>{const a=sh(VOC3);return [mkCMem(a.slice(0,3),false),mkCMem(a.slice(3,6),false)]},
  out:()=>pk3(OUT3,8).map(mkCOut),
  sent:()=>pk3(SENT3,5).map(mkCSent)
 }};
function cBuildExam(i){
 if(i===0){const W=CW3.map(x=>x.w),P=SEC3[0].pool;
  return sh([...pk3(CL3,3).map(mkCSyl),...pk3(W,4).map(w=>mkCHear(w,P)),...pk3(W,4).map(w=>mkCRead(w,P,true)),...pk3(W,3).map(mkCFill),...pk3(CW3.filter(x=>x.s).map(x=>x.w),2).map(mkCBuild)])}
 return sh([...pk3(VOC3,4).map(w=>mkCHear(w,VOC3)),...pk3(VOC3,4).map(w=>mkCRead(w,VOC3,false)),...pk3(OUT3,3).map(mkCOut),...pk3(SENT3,3).map(mkCSent)]);
}
