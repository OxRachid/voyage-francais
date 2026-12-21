'use strict';
/* ===================== رحلة الأصوات (Les Sons) ===================== */
const VOW=[
 {v:'a',ar:'القسم الأول',tip:'يُنطق تقريبًا مثل «آ»'},
 {v:'o',ar:'القسم الثاني',tip:'يُنطق تقريبًا مثل «أُو» قصيرة'},
 {v:'i',ar:'القسم الثالث',tip:'يُنطق تقريبًا مثل «إي»'},
 {v:'u',ar:'القسم الرابع',tip:'صوت خاص بالفرنسية: استدر بشفتيك وانطق «إي»'},
 {v:'e',ar:'القسم الخامس',tip:'صوت خفيف قصير مثل «سُ» و«دُ» و«نُ»'},
 {v:'é',ar:'القسم السادس',tip:'يُنطق تقريبًا مثل «إيه»'}
];
const CONS=['b','c','d','f','g','h','j','k','l','m','n','p','r','s','t','v','w','x','y','z'];
const okCV=(c,v)=>c==='x'?v==='i':c==='y'?'aoé'.includes(v):c==='w'?(v!=='u'&&v!=='e'):true;
const VSP={a:'a',o:'o',i:'i',u:'u',e:'eu',é:'é'};
const VINTRO={a:'a',o:'o',i:'i',u:'u',e:'e',é:'et'};
const PHO={co:'koh',ko:'kau',cu:'kû',ku:'kû',zu:'zue',fo:'faux',lo:'lot',wa:'oie',wi:'oui',wé:'wé',he:'e',hé:'hé',wo:'wo',ya:'ya',yo:'yo',yé:'yé',ja:'jà',jo:'jô'};
function cph(c,v){const soft='eéi'.includes(v);
 if(c==='c')return soft?'s':'k';if(c==='g')return soft?'j':'g';if(c==='q')return 'k';
 if(c==='x')return 'ks';if(c==='y')return 'i';if(c==='w')return 'ou';return c}
const mkS=(c,v)=>({c,cs:c==='q'?'qu':c,v,t:(c==='q'?'qu':c)+v,ph:PHO[c+v]||(c==='h'?VSP[v]:cph(c,v)+VSP[v])});
const SYL={};VOW.forEach(x=>SYL[x.v]=CONS.filter(c=>okCV(c,x.v)).map(c=>mkS(c,x.v)));
const SYM={};Object.values(SYL).flat().forEach(s=>SYM[s.t]=s);
const CC={b:['d','p','q'],d:['b','p','q'],p:['q','b','d'],q:['p','g','d'],m:['n','w'],n:['m','r','h'],f:['t'],t:['f','l'],l:['t'],v:['w','y'],w:['v','m'],k:['h','x'],h:['k','n'],g:['q','y'],y:['v','g'],j:['g'],r:['n'],s:['z'],z:['s'],x:['k','y'],c:[]};
const vis=vi=>VOW.slice(0,vi+1).map(x=>x.v);
const sy=(s,up)=>`<span class="sy fr">${s.cs?`<b class="cc${s.c==='h'?' hs':''}">${up?s.cs.toUpperCase():s.cs}</b>`:''}<b class="vv">${up?s.v.toUpperCase():s.v}</b></span>`;
function snote(s){const c=s.c,soft='eéi'.includes(s.v);let n='';
 if(c==='c')n=soft?'c قبل e é i تُنطق «س»':'c قبل a o u تُنطق «ك»';
 else if(c==='g')n=soft?'g قبل e é i تُنطق «ج»':'g قبل a o u تُنطق «غ»';
 else if(c==='q')n='q تأتي دائمًا مع u وتُنطق «ك»';
 else if(c==='h')n=`h حرف صامت لا يُنطق، لذلك ${s.t} تُنطق مثل ${s.v}`;
 else if(c==='x')n='x تُنطق «كس»';
 else if(c==='y')n='y هنا تُنطق «ي»';
 else if(c==='w')n='w تُنطق «و» في الكلمات المستعارة';
 return n.replace(/[A-Za-zé]+/g,m=>`<span class="fr">${m}</span>`)}
function synDistract(t,n,vl){
 const pool=vl.flatMap(v=>SYL[v]).filter(s=>s.ph!==t.ph);
 const sameV=pool.filter(s=>s.v===t.v),sameC=pool.filter(s=>s.c===t.c),conf=sameV.filter(s=>(CC[t.c]||[]).includes(s.c));
 const out=[];const add=a=>{for(const s of sh(a)){if(out.length>=n)break;if(!out.some(o=>o.ph===s.ph))out.push(s)}};
 add(conf.slice(0,2));add(sameC.slice(0,2));add(sameV);add(pool);return out;
}
/* حالة الرحلة */
function J2(){return S.j2||(S.j2={secs:{},final:null})}
const JSS=id=>J2().secs[id]||(J2().secs[id]={acts:{},exam:null});
const JA=(id,k)=>{const s=JSS(id);return s.acts[k]||(s.acts[k]={done:false,step:0,stars:0})};
const ACTS2=[
{k:'learn',n:'تعرّف على المقاطع',fr:'Découvrir les syllabes',pill:'تعرّف · Découvrir'},
{k:'build',n:'ركّب المقطع',fr:'Construis la syllabe',pill:'ركّب المقطع · Construis'},
{k:'hear',n:'استمع واختر',fr:'Écoute et choisis',pill:'استمع واختر · Écoute'},
{k:'link',n:'اربط الصوت بالمقطع',fr:'Relie le son',pill:'الربط · Relie'},
{k:'hunt',n:'صائد المقاطع',fr:'Chasse aux syllabes',pill:'صائد المقاطع · Chasse'},
{k:'train',n:'قطار المقاطع',fr:'Le train des syllabes',pill:'القطار · Le train'},
{k:'mem',n:'لعبة الذاكرة',fr:'Jeu de mémoire',pill:'الذاكرة · Mémoire'},
{k:'words',n:'ألعب بالكلمات',fr:'Jouons avec les mots',pill:'كلمات · Mots'},
{k:'read',n:'اقرأ الكلمات',fr:'Lis les mots',pill:'اقرأ · Lis'}];
const N2=ACTS2.length;
const IC2=['📘','🧩','🎧','🔗','🔍','🚂','🃏','📖','👀'];
const jactsDone=id=>ACTS2.filter(a=>JA(id,a.k).done).length;
const jsecDone=i=>{const s=J2().secs[VOW[i].v];return !!(s&&s.exam&&s.exam.pass)};
const junl=i=>i===0||jsecDone(i-1)||tOpen('S'+i);
const jfinOpen=()=>VOW.every((x,i)=>jsecDone(i))||tOpen('SF');
const jfinDone=()=>!!(J2().final&&J2().final.pass);
const jStars=()=>VOW.reduce((a,x)=>a+ACTS2.reduce((b,k)=>b+JA(x.v,k.k).stars,0),0);
const jTrophies=()=>VOW.filter((x,i)=>jsecDone(i)).length;
const jSecStars=i=>{const n=ACTS2.map(a=>JA(VOW[i].v,a.k).stars);return n.every(x=>x>0)?Math.max(1,Math.round(n.reduce((a,b)=>a+b,0)/n.length)):0};

function hdJ(){$('#hd').innerHTML=`<button class="x" id="hw" aria-label="الخريطة الكبرى">🏝️</button><div class="stats"><span>⭐ ${jStars()}</span><span>🏆 ${jTrophies()}/6</span></div>`;$('#hw').onclick=()=>{sTap();world()}}
function smap(){
 ctx=null;hdJ();const nextI=VOW.findIndex((x,i)=>junl(i)&&!jsecDone(i));
 view('scroll',`${banner('beach','Les Sons','اختر صوتًا وابدأ التعلّم')}
 <div class="unit">${VOW.map((x,i)=>{
  const lock=!junl(i),done=jsecDone(i),d=jactsDone(x.v);
  const sub=lock?'مقفل':done?`مكتمل · ${'⭐'.repeat(Math.max(1,jSecStars(i)))}`:(d?`${d} من ${N2} أنشطة`:'جاهز للبدء');
  return `<button class="ls ${lock?'lock':''} ${done?'done':''} ${i===nextI?'next':''}" data-i="${i}"><span class="n">${i+1}</span><span class="t"><b class="fr big2"><span class="sy"><b class="vv">${x.v}</b></span></b><small>${x.ar} · ${sub}</small></span><span class="st">${lock?'🔒':done?'✅':'◀'}</span></button>`}).join('')}
  <button class="ls test ${jfinOpen()?'':'lock'} ${(jfinOpen()&&!jfinDone())?'next':''} ${jfinDone()?'done':''}" id="fx"><span class="n">🎓</span><span class="t">الاختبار الشامل<small>${jfinDone()?`أفضل نتيجة ${J2().final.best}٪ · نجحت`:jfinOpen()?'كل الأصوات معًا — الدرجة المطلوبة 85٪':'يُفتح بعد إنهاء الأقسام الستة'}</small></span><span class="st">${jfinDone()?'🏆':jfinOpen()?'◀':'🔒'}</span></button></div>`);
 curEnv='beach';envPg();
 $('#fx').onclick=()=>{if(!jfinOpen()){sSoft();teacherGate('SF',smap,'🔒 أنهِ الأقسام الستة واجتز اختباراتها أولًا');return}sTap();jstartFinal()};
 document.querySelectorAll('.ls[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!junl(i)){sSoft();teacherGate('S'+i,smap,'🔒 أكمل القسم السابق واجتز اختباره أولًا');return}sTap();ssec(i)});
 jFooter(1,[{k:'J1',show:tOpen('J1')&&!jDone(0),label:'أعد قفل هذه الرحلة',then:world},{k:'SF',show:tOpen('SF')&&!VOW.every((x,i)=>jsecDone(i)),label:'أعد قفل الاختبار الشامل',then:smap}],true);
}
function ssec(i){
 ctx=null;const x=VOW[i],id=x.v;
 const d=jactsDone(id),pct=Math.round(d/N2*100),nextK=ACTS2.find(a=>!JA(id,a.k).done);
 const ex=JSS(id).exam,allDone=d===N2||tOpen('SX'+id),pass=!!(ex&&ex.pass),gOpen=pass||tOpen('SG'+id);
 $('#hd').innerHTML=`<button class="x" id="hb" aria-label="الخريطة">🗺️</button><div class="stitle fr"><span class="sy"><b class="vv">${x.v}</b></span></div><div class="stats mini"><span>⭐ ${ACTS2.reduce((a,k)=>a+JA(id,k.k).stars,0)}</span></div>`;
 view('scroll',`<div class="unit">
  <div class="prog"><div class="pb"><i style="width:${pct}%"></i></div><div class="pt">${d} من ${N2} مكتملة · المتبقي ${N2-d} · ${pct}٪</div></div>
  ${ACTS2.map((a,k)=>{const A=JA(id,a.k);return `<button class="ls ${A.done?'done':''} ${(!A.done&&nextK&&nextK.k===a.k)?'next':''}" data-k="${a.k}"><span class="n">${IC2[k]}</span><span class="t">${a.n}<small class="fr" style="text-align:right">${a.fr}</small></span><span class="st">${A.done?'⭐'.repeat(A.stars):(A.step>0?'…':'○')}</span></button>`}).join('')}
  <button class="ls test ${allDone?'':'lock'} ${(allDone&&!pass)?'next':''} ${pass?'done':''}" id="ex"><span class="n">🏆</span><span class="t">اختبار الإتقان<small>${pass?`أفضل نتيجة ${ex.best}٪ · نجحت`:allDone?'الدرجة المطلوبة 85٪ — ابدأ الآن':'يُفتح بعد إكمال كل الأنشطة'}</small></span><span class="st">${pass?'🏆':allDone?'◀':'🔒'}</span></button>
  <button class="ls test ${gOpen?'':'lock'}" id="gx" style="margin-top:calc(var(--s)*2.5)"><span class="n">🎮</span><span class="t">ركن الألعاب<small>${gOpen?'ألعاب خاصة بمقاطع هذا الصوت':'مكافأة تُفتح بعد اجتياز الاختبار'}</small></span><span class="st">${gOpen?'◀':'🔒'}</span></button>
 </div>`);
 $('#gx').onclick=()=>{if(!gOpen){sSoft();teacherGate('SG'+id,()=>ssec(i),'🔒 اجتز اختبار هذا القسم لتفتح الألعاب');return}sTap();sgames(i)};
 $('#hb').onclick=()=>{sTap();smap()};
 document.querySelectorAll('.ls[data-k]').forEach(b=>b.onclick=()=>{sTap();jstartAct(i,b.dataset.k)});
 $('#ex').onclick=()=>{if(!allDone){sSoft();teacherGate('SX'+id,()=>ssec(i),'🔒 أكمل كل الأنشطة أولًا لفتح الاختبار');return}sTap();jstartExam(i)};
 jFooter(null,[{k:'S'+i,show:tOpen('S'+i)&&!(i===0||jsecDone(i-1)),label:'أعد قفل هذا القسم',then:smap},{k:'SX'+id,show:tOpen('SX'+id)&&d!==N2,label:'أعد قفل الاختبار',then:()=>ssec(i)},{k:'SG'+id,show:tOpen('SG'+id)&&!pass,label:'أعد قفل ركن الألعاب',then:()=>ssec(i)}],false);
}

