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
/* مفردات المدرسة (الصفحة 6 من الكتاب): بلا مجموعة مستهدفة، وتُتعلَّم مع بقية مفردات القسم */
const XW3=[
 {w:'classe',c:'',s:['clas','se']},{w:'directeur',c:'',s:['di','rec','teur']},{w:'cour',c:''},
 {w:'porte',c:'',s:['por','te']},{w:'couloir',c:'',s:['cou','loir']},{w:'escaliers',c:'',s:['es','ca','liers']}];
const ALW3=[...CW3,...XW3];
const WM3={};ALW3.forEach(x=>WM3[x.w]=x);
const CWM=WM3;
const ALL3=ALW3.map(x=>x.w);
/* أداة التعريف: [المعرَّف, النكرة] — تُعرض مع الاسم ليتعلّم الطفل استعماله في الجملة */
const ART3={grenade:['la','une'],grue:['la','une'],trousse:['la','une'],train:['le','un'],prune:['la','une'],prince:['le','un'],bras:['le','un'],brosse:['la','une'],crabe:['le','un'],crayon:['le','un'],drapeau:['le','un'],dragon:['le','un'],fromage:['le','un'],fraise:['la','une'],classe:['la','une'],directeur:['le','un'],cour:['la','une'],porte:['la','une'],couloir:['le','un'],escaliers:['les','des']};
const art3=(w,def)=>ART3[w][def?0:1];
const capf=t=>t.charAt(0).toUpperCase()+t.slice(1);
const OUT3=['dans','est','sont','devant','derrière','ici','là-bas','où'];
const SENT3=[
 ['Le','directeur','est','dans','la','classe'],
 ['Les','élèves','sont','dans','la','cour'],
 ['La','trousse','est','dans','la','classe'],
 ['La','porte','est','dans','le','couloir'],
 ['Le','directeur','est','dans','le','couloir'],
 ['Les','escaliers','sont','ici']];
const AR3={grenade:'رمّانة',grue:'رافعة',trousse:'مقلمة',train:'قطار',prune:'برقوق',prince:'أمير',bras:'ذراع',brosse:'فرشاة',crabe:'سلطعون',crayon:'قلم رصاص',drapeau:'علم',dragon:'تنين',fromage:'جبن',fraise:'فراولة',classe:'قسم',directeur:'مدير',cour:'ساحة',porte:'باب',couloir:'ممر',escaliers:'درج',dans:'داخل',est:'هو / هي',sont:'هم / هنّ',devant:'أمام',derrière:'خلف',ici:'هنا','là-bas':'هناك',où:'أين'};
/* ترجمة جمل الترتيب (المفتاح: الجملة كما تُنطق) */
const SENTAR3={'Le directeur est dans la classe':'المدير في القسم.','Les élèves sont dans la cour':'التلاميذ في الساحة.','La trousse est dans la classe':'المقلمة في القسم.','La porte est dans le couloir':'الباب في الممر.','Le directeur est dans le couloir':'المدير في الممر.','Les escaliers sont ici':'الدرج هنا.'};
/* جمل إتمام إضافية بحرف الجرّ (الكتاب ص7-8)، وصورة الكلمة المطلوبة ترافق الجملة */
const RVS3=[{w:'classe',s:'Le maître est dans la {}.',ar:'المعلّم في القسم.'},{w:'porte',s:"L'élève est devant la {}.",ar:'التلميذ أمام الباب.'},{w:'cour',s:'Les élèves sont dans la {}.',ar:'التلاميذ في الساحة.'},{w:'couloir',s:'Le directeur est dans le {}.',ar:'المدير في الممر.'},{w:'directeur',s:'Le {} est dans la classe.',ar:'المدير في القسم.'},{w:'trousse',s:'La {} est dans la classe.',ar:'المقلمة في القسم.'}];
/* الحوار الشفوي (الكتاب ص6): من يسأل؟ أين هو؟ — الصورة تحدّد المكان */
const PLC3={classe:'dans la classe',cour:'dans la cour',couloir:'dans le couloir',porte:'devant la porte'};
const DLG3=[
 {q:'Où est la maîtresse ?',a:'La maîtresse est',img:'maitresse_classe',p:'classe',ar:'أين المعلمة؟ المعلمة في القسم.'},
 {q:'Où est le directeur ?',a:'Le directeur est',img:'directeur_couloir',p:'couloir',ar:'أين المدير؟ المدير في الممر.'},
 {q:'Où sont les élèves ?',a:'Les élèves sont',img:'eleves_cour',p:'cour',ar:'أين التلاميذ؟ التلاميذ في الساحة.'},
 {q:'Où sont les élèves ?',a:'Les élèves sont',img:'eleves_classe',p:'classe',ar:'أين التلاميذ؟ التلاميذ في القسم.'},
 {q:'Où est le directeur ?',a:'Le directeur est',img:'directeur_classe',p:'classe',ar:'أين المدير؟ المدير في القسم.'},
 {q:"Où est l'élève ?",a:"L'élève est",img:'eleve_porte',p:'porte',ar:'أين التلميذ؟ التلميذ أمام الباب.'}];
/* جواب الحوار الكامل (يُنطق بصوت طفل) */
const dlgFull3=d=>`${d.a} ${PLC3[d.p]}.`;
const GEN3=Object.fromEntries(Object.entries(ART3).map(([w,a])=>[w,a[0]==='les'?'p':a[0]==='la'?'f':'m']));
const cph3=(c,v)=>c+v;
const stk=w=>`<img class="stk" alt="" src="assets/stickers/${w}.webp">`;
/* كلمة بحروف محايدة، وتُلوَّن المجموعة المستهدفة وحدها (اختياري) */
function kw(t,c,cf){
 const i=c?t.indexOf(c):-1,n=t.length;
 const h=i<0?`<b>${t}</b>`:`<b>${t.slice(0,i)}</b><b class="k">${c}</b><b>${t.slice(i+c.length)}</b>`;
 return `<span class="cx fr" style="--cf:${cf||(n<=4?13:n<=6?11:n<=8?9.4:8)}">${h}</span>`;
}
/* الكلمة مع أداة تعريفها فوقها (الكلمات المدرسية معرَّفة كما في الكتاب، وغيرها نكرة) */
const DEF3=new Set(['directeur','cour','porte','couloir','escaliers']);
const dart3=w=>art3(w,DEF3.has(w));
function aw(w,c,cf){return `<span class="aw"><i class="art fr">${dart3(w)}</i>${kw(w,c,cf)}</span>`}
/* ---- حالة الرحلة ---- */
function J3(){return S.j3||(S.j3={secs:{}})}
const ACT_CC=[
{k:'learn',n:'اكتشف المجموعات',fr:'Découvrir les groupes',pill:'اكتشف · Découvre'},
{k:'meet',n:'تعرّف على المفردات',fr:'Je découvre les mots',pill:'المفردات · Les mots'},
{k:'dlg',n:'الحوار الشفوي',fr:'Le dialogue',pill:'حوار · Dialogue'},
{k:'circle',n:'أحيط المجموعة',fr:"J'entoure le groupe",pill:'أحيط · J’entoure'},
{k:'syl',n:'اقرأ المقاطع',fr:'Je lis les syllabes',pill:'المقاطع · Syllabes'},
{k:'hear',n:'اسمع واختر الصورة',fr:"J'écoute et je choisis",pill:'اسمع · Écoute'},
{k:'build',n:'ركّب الكلمة',fr:'Je construis le mot',pill:'ركّب · Construis'},
{k:'read',n:'اقرأ واختر الصورة',fr:'Je lis et je choisis',pill:'اقرأ · Lis'},
{k:'fill',n:'أكمل الكلمة',fr:'Je complète le mot',pill:'أكمل · Complète'},
{k:'sfill',n:'أكمل الجملة',fr:'Je complète la phrase',pill:'الجملة · La phrase'},
{k:'sent',n:'رتّب الجملة',fr:'Je remets les mots en ordre',pill:'الجملة · La phrase'},
{k:'mem',n:'ورق الذاكرة',fr:'Jeu de mémoire',pill:'الذاكرة · Mémoire'}];
const ACT_RV=[
{k:'hear',n:'اسمع واختر الصورة',fr:"J'écoute et je choisis",pill:'اسمع · Écoute'},
{k:'read',n:'اقرأ واختر الصورة',fr:'Je lis et je choisis',pill:'اقرأ · Lis'},
{k:'mem',n:'ورق الذاكرة',fr:'Jeu de mémoire',pill:'الذاكرة · Mémoire'},
{k:'dlg',n:'الحوار الشفوي',fr:'Le dialogue',pill:'حوار · Dialogue'},
{k:'out',n:'الكلمات الأدوات',fr:'Les mots-outils',pill:'كلمات أدوات · Mots-outils'},
{k:'sfill',n:'أكمل الجملة',fr:'Je complète la phrase',pill:'الجملة · La phrase'},
{k:'sent',n:'رتّب الجملة',fr:'Je remets les mots en ordre',pill:'الجملة · La phrase'}];
const IC3={cc:['📘','🖼️','💬','⭕','🔤','🎧','🧩','👀','✏️','📝','🔀','🃏'],rv:['🎧','👀','🃏','💬','🔑','📝','🧾']};
const SEC3=[
 {id:'cc',ar:'القسم الأول',fr:'cr · dr · fr · gr · tr',h:'cr · dr · fr · gr · tr',acts:ACT_CC,pool:ALL3,hasC:true},
 {id:'s2',ar:'القسم الثاني',fr:'bl · cl · fl · gl · pl',h:'bl · cl · fl · gl · pl',soon:true,acts:[]},
 {id:'s3',ar:'القسم الثالث',fr:'au · eau',h:'au · eau',soon:true,acts:[]},
 {id:'s4',ar:'القسم الرابع',fr:'oi',h:'oi',soon:true,acts:[]},
 {id:'s5',ar:'القسم الخامس',fr:'ai · ei',h:'ai · ei',soon:true,acts:[]},
 {id:'rv',ar:'المراجعة الشاملة للمحطة 1',fr:'Révision',h:'Révision',acts:ACT_RV,pool:ALL3,hasC:false}];
const CS3=id=>J3().secs[id]||(J3().secs[id]={acts:{},exam:null});
const CA3=(id,k)=>{const s=CS3(id);return s.acts[k]||(s.acts[k]={done:false,step:0,stars:0})};
const cDone3=i=>{const s=J3().secs[SEC3[i].id];return !!(s&&s.exam&&s.exam.pass)};
const cUnl3=i=>i===0||tOpen('C'+i)||(i===5?[0,1,2,3,4].every(cDone3):cDone3(i-1));
const cActs3=i=>SEC3[i].acts.filter(a=>CA3(SEC3[i].id,a.k).done).length;
const cStars3=()=>SEC3.reduce((a,s)=>a+s.acts.reduce((b,k)=>b+CA3(s.id,k.k).stars,0),0);
const cTroph3=()=>SEC3.filter((s,i)=>cDone3(i)).length;
const cSt1=()=>cDone3(5);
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
  card:`<div class="hint">اقرأ الكلمة ثم اختر صورتها</div><div class="cwr">${aw(w,c)}</div>`,
  opts:o.map(x=>({h:stk(x),ok:x===w}))};
}
function mkCFill(w){
 const c=SYN3(w),rest=w.slice(c.length),o=sh([c,...sh(CL3.filter(x=>x!==c)).slice(0,2)]);
 return {t:'choice',kind:'cfill',L:w,say:w,cols:3,oh:21,fill:`<b class="k">${c}</b>`,
  card:`<div class="cfp">${stk(w)}<span class="aw"><i class="art fr">${dart3(w)}</i><span class="cx fr" style="--cf:${rest.length+c.length<=5?13:10.5}"><b class="q" id="bl">؟</b><b>${rest}</b></span></span></div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(x=>({h:`<span class="cx fr" style="--cf:13"><b>${x}</b></span>`,ok:x===c}))};
}
function mkCSyl(c){
 const vs=sh(CV3).slice(0,3),t=vs[0],o=sh(vs);
 return {t:'choice',kind:'csyl',L:c+t,say:cph3(c,t),cols:3,oh:21,
  card:`<div class="hint">اسمع ثم اختر المقطع</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(v=>({h:kw(c+v,c,10.5),ok:v===t}))};
}
function mkCBuild(w){
 const x=CWM[w],seq=x.s,dis=sh(ALW3.filter(y=>y.s&&y.w!==w).flatMap(y=>y.s).filter(s=>!seq.includes(s)));
 return {t:'cbuild',w:x,L:w,opts:sh([...seq,...dis.slice(0,seq.length===2?2:1)])};
}
function mkCCircle(w){return {t:'ccircle',w:CWM[w],L:w}}
function mkCMem(ws,hl){
 const cards=ws.flatMap(w=>[{p:w,h:aw(w,hl?SYN3(w):'',7),say:w},{p:w,h:stk(w),say:w}]);
 return {t:'smem',kind:'snd',wm:1,Ss:ws,cards,task:'اقلب بطاقتين: الكلمة وصورتها',L:ws[0]};
}
function mkCOut(w){
 const o=sh([w,...sh(OUT3.filter(x=>x!==w)).slice(0,3)]);
 return {t:'choice',kind:'cout',L:w,say:w,cols:2,oh:18,
  card:`<div class="hint">اسمع ثم اختر الكلمة</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(x=>({h:kw(x,'',x.length>6?7.6:9.4),ok:x===w}))};
}
function mkCSent(s){return {t:'csent',s,L:s.join(' '),ar:SENTAR3[s.join(' ')]}}
function mkCMeet(ws,hl){return ws.map((w,i)=>({t:'cmeet',w,hl,i,n:ws.length,L:w}))}
const SFW3=ALL3.filter(w=>GEN3[w]!=='p');
/* لكل كلمة جملة واحدة ثابتة (تطابق التسجيلات الصوتية): الفردية في الوسط، والزوجية في النهاية */
function sfItem(w){const pos=SFW3.indexOf(w)%2?'e':'m';return {w,g:GEN3[w],ar:pos==='m'?`${AR3[w]} هنا.`:`أرى ${AR3[w]}.`,s:pos==='m'?`${capf(art3(w,1))} {} est ici.`:`Je vois ${art3(w,0)} {}.`}}
function mkCSFill(it,pool){
 const ds=sh(pool.filter(x=>x!==it.w&&GEN3[x]===it.g)).slice(0,2),o=sh([it.w,...ds]),[pre,post]=it.s.split('{}');
 const long=o.some(x=>x.length>7),ml=Math.max(...o.map(x=>x.length)),cf=long?7.2:ml>=7?6.4:ml>5?8:9.6;
 return {t:'choice',kind:'csf',nav:true,arTr:it.ar,L:it.w,full:it.s.replace('{}',it.w),cols:long?1:3,oh:long?13:17,fill:`<b class="k">${it.w}</b>`,
  card:`<div class="cfp col">${stk(it.w)}<div class="sfp fr">${pre}<b class="q" id="bl">؟</b>${post}</div><button class="ab2 sp fsp" id="fsp" hidden aria-label="sound">🔊</button></div>`,
  opts:o.map(x=>({h:kw(x,'',cf),ok:x===it.w}))};
}
function mkCDlg(d){
 const keys=Object.keys(PLC3),o=sh([d.p,...sh(keys.filter(k=>k!==d.p)).slice(0,2)]);
 return {t:'cdlg',d,L:d.p,opts:o.map(k=>({k,h:`<span class="fr dph">${PLC3[k]}</span>`,ok:k===d.p}))};
}
const pk3=(a,n)=>sh(a).slice(0,n);
const JB3={
 cc:{
  learn:()=>CL3.map((c,i)=>({t:'clearn',ci:i,L:c})),
  meet:()=>mkCMeet(ALL3,true),
  dlg:()=>pk3(DLG3,5).map(mkCDlg),
  circle:()=>pk3(CW3.map(x=>x.w),8).map(mkCCircle),
  syl:()=>pk3(CL3.concat(CL3),8).map(mkCSyl),
  hear:()=>pk3(ALL3,8).map(w=>mkCHear(w,ALL3)),
  build:()=>pk3(ALW3.filter(x=>x.s).map(x=>x.w),8).map(mkCBuild),
  read:()=>pk3(ALL3,8).map(w=>mkCRead(w,ALL3,true)),
  fill:()=>pk3(CW3.map(x=>x.w),8).map(mkCFill),
  sfill:()=>pk3(SFW3,8).map(w=>mkCSFill(sfItem(w),SFW3)),
  sent:()=>pk3(SENT3,4).map(mkCSent),
  mem:()=>{const a=sh(ALL3);return [mkCMem(a.slice(0,3),true),mkCMem(a.slice(3,6),true)]}
 },
 rv:{
  hear:()=>pk3(ALL3,6).map(w=>mkCHear(w,ALL3)),
  read:()=>pk3(ALL3,6).map(w=>mkCRead(w,ALL3,false)),
  mem:()=>{const a=sh(ALL3);return [mkCMem(a.slice(0,3),false),mkCMem(a.slice(3,6),false)]},
  dlg:()=>pk3(DLG3,4).map(mkCDlg),
  out:()=>pk3(OUT3,6).map(mkCOut),
  sfill:()=>pk3(RVS3,6).map(x=>mkCSFill({w:x.w,g:GEN3[x.w],s:x.s},SFW3)),
  sent:()=>pk3(SENT3,4).map(mkCSent)
 }};
function cBuildExam(i){
 if(i===0){const W=CW3.map(x=>x.w);
  return sh([...pk3(CL3,3).map(mkCSyl),...pk3(ALL3,4).map(w=>mkCHear(w,ALL3)),...pk3(ALL3,4).map(w=>mkCRead(w,ALL3,true)),...pk3(W,3).map(mkCFill),...pk3(SFW3,2).map(w=>mkCSFill(sfItem(w),SFW3)),...pk3(ALW3.filter(x=>x.s).map(x=>x.w),2).map(mkCBuild),...pk3(DLG3,2).map(mkCDlg),...pk3(SENT3,1).map(mkCSent)])}
 return sh([...pk3(ALL3,3).map(w=>mkCHear(w,ALL3)),...pk3(ALL3,3).map(w=>mkCRead(w,ALL3,false)),...pk3(OUT3,3).map(mkCOut),...pk3(DLG3,2).map(mkCDlg),...pk3(RVS3,2).map(x=>mkCSFill({w:x.w,g:GEN3[x.w],s:x.s},SFW3)),...pk3(SENT3,3).map(mkCSent)]);
}

/* ===== القصص (مكافأة بعد اجتياز اختبار القسم) =====
   v: n = الراوي (صوت المعلمة)، c = Crabi (صوت طفل) — d = مدة التسجيل بالثواني لتتابع المقاطع */
const STORY3={
 0:{title:'Où est la trousse de Crabi ?',scenes:[
  {img:'crabi_cour',lines:[{v:'n',t:'Crabi est un crabe.',ar:'كرابي سلطعون.',d:2.0},{v:'n',t:'Il est dans la cour. Il a une trousse.',ar:'هو في الساحة. معه مقلمة.',d:2.5}]},
  {img:'crabi_classe',lines:[{v:'n',t:'Crabi est dans la classe.',ar:'كرابي في القسم.',d:1.7},{v:'c',t:'Oh non ! Où est la trousse ?',ar:'يا إلهي! أين المقلمة؟',d:2.2}]},
  {img:'crabi_couloir',lines:[{v:'n',t:'Crabi cherche.',ar:'كرابي يبحث.',d:1.3},{v:'c',t:'Dans la cour ? Non ! Dans le couloir ? Non !',ar:'في الساحة؟ لا! في الممر؟ لا!',d:5.0}]},
  {img:'crabi_directeur',lines:[{v:'n',t:'Le directeur est devant la porte. Il a la trousse !',ar:'المدير أمام الباب. معه المقلمة!',d:2.9}]},
  {img:'crabi_content',lines:[{v:'c',t:'Merci, directeur !',ar:'شكراً أيها المدير!',d:1.8},{v:'n',t:'Crabi est content.',ar:'كرابي سعيد.',d:2.4}]}]}
};
const storyKey3=l=>l.v==='c'?KID+l.t:l.t;
