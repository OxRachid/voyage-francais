'use strict';
/* ===================== رحلة الأصوات المركبة (Les Sons Composés) ===================== */
/* المحطة 1: Mon école — القسم الأول: المجموعات الصامتة، ثم محطة المراجعة */
const OUT3=['dans','est','sont','devant','derrière','ici','là-bas','où'];
const AR3={grenade:'رمّانة',grue:'رافعة',trousse:'مقلمة',train:'قطار',prune:'برقوق',prince:'أمير',bras:'ذراع',brosse:'فرشاة',crabe:'سلطعون',crayon:'قلم رصاص',drapeau:'علم',dragon:'تنين',fromage:'جبن',fraise:'فراولة',classe:'قسم',directeur:'مدير',cour:'ساحة',porte:'باب',couloir:'ممر',escaliers:'درج',dans:'داخل',est:'هو / هي',sont:'هم / هنّ',devant:'أمام',derrière:'خلف',ici:'هنا','là-bas':'هناك',où:'أين',table:'طاولة',portable:'هاتف',cloche:'جرس',cercle:'دائرة',flèche:'سهم',flamme:'لهب',glace:'مثلجات',règle:'مسطرة',plage:'شاطئ',place:'ساحة',sable:'رمل',plume:'ريشة',lecture:'قراءة',dessin:'رسم',écriture:'كتابة'};
const CV3=['a','e','i','o','u'];
/* أداة التعريف: [المعرَّف, النكرة] — تُعرض مع الاسم ليتعلّم الطفل استعماله في الجملة */
const ART3={grenade:['la','une'],grue:['la','une'],trousse:['la','une'],train:['le','un'],prune:['la','une'],prince:['le','un'],bras:['le','un'],brosse:['la','une'],crabe:['le','un'],crayon:['le','un'],drapeau:['le','un'],dragon:['le','un'],fromage:['le','un'],fraise:['la','une'],classe:['la','une'],directeur:['le','un'],cour:['la','une'],porte:['la','une'],couloir:['le','un'],escaliers:['les','des'],
 table:['la','une'],portable:['le','un'],cloche:['la','une'],cercle:['le','un'],flèche:['la','une'],flamme:['la','une'],glace:['la','une'],règle:['la','une'],plage:['la','une'],place:['la','une'],sable:['le','un'],plume:['la','une'],lecture:['la','une'],dessin:['le','un'],écriture:['l’','une']};
Object.assign(ART3,{jaune:['le','un'],autruche:['l’','une'],autocar:['l’','un'],chameau:['le','un'],cadeau:['le','un'],bateau:['le','un'],eau:['l’','de l’']});
Object.assign(AR3,{jaune:'أصفر',autruche:'نعامة',autocar:'حافلة',chameau:'جمل',cadeau:'هدية',bateau:'قارب',eau:'ماء'});
/* مواد الدراسة: تظهر في جمل القسم 3 وتُمثَّل برمز مرسوم بدل صورة */
const SUBJ3=new Set(['arabe','maths','sport','français','dictée','lecture']);
const gen3=w=>SUBJ3.has(w)?'z':GEN3[w];
const SPW3=w=>w==='eau'?'l_eau':w;
const art3=(w,def)=>ART3[w][def?0:1];
const capf=t=>t.charAt(0).toUpperCase()+t.slice(1);
/* الجنس من النكرة: une = مؤنث، un = مذكر، des = جمع */
const GEN3=Object.fromEntries(Object.entries(ART3).map(([w,a])=>[w,a[1]==='des'?'p':a[1]==='une'?'f':'m']));
/* ---- بيانات كل قسم ----
   CL المجموعات · CW كلمات المجموعات (c = المجموعة، s = المقاطع) · XW مفردات إضافية بلا مجموعة
   SENT جمل الترتيب · DLG الحوار الشفوي (t = النص الذي يُملأ به الفراغ، pool = الخيارات) · SFS جملة ثابتة لكل كلمة */
function mkSD(o){
 const ALW=[...o.CW,...o.XW],ALL=ALW.map(x=>x.w),SFW=o.SFW||ALL.filter(w=>GEN3[w]!=='p'),SFS=o.SFS||genSFS(SFW);
 /* SFW: كلمات تصلح خيارات خاطئة · SFT: الكلمات التي لها جملة إتمام */
 return {...o,ALW,ALL,SFW,SFS,SFT:Object.keys(SFS)};
}
/* القسم 1: الفردية في الوسط («Le X est ici.»)، والزوجية في النهاية («Je vois un X.») */
function genSFS(SFW){const r={};SFW.forEach((w,i)=>{const mid=i%2===0;r[w]=mid?{s:`${capf(art3(w,1))} {} est ici.`,ar:`${AR3[w]} هنا.`}:{s:`Je vois ${art3(w,0)} {}.`,ar:`أرى ${AR3[w]}.`}});return r}
const PLC3={classe:'dans la classe',cour:'dans la cour',couloir:'dans le couloir',porte:'devant la porte'};
const plc=(p)=>PLC3[p];
const SD3={};
SD3.cc=mkSD({
 CL:['gr','tr','pr','br','cr','dr','fr'],
 CW:[
 {w:'grenade',c:'gr',s:['gre','na','de']},{w:'grue',c:'gr'},
 {w:'trousse',c:'tr',s:['trous','se']},{w:'train',c:'tr'},
 {w:'prune',c:'pr',s:['pru','ne']},{w:'prince',c:'pr',s:['prin','ce']},
 {w:'bras',c:'br'},{w:'brosse',c:'br',s:['bros','se']},
 {w:'crabe',c:'cr',s:['cra','be']},{w:'crayon',c:'cr',s:['cra','yon']},
 {w:'drapeau',c:'dr',s:['dra','peau']},{w:'dragon',c:'dr',s:['dra','gon']},
 {w:'fromage',c:'fr',s:['fro','ma','ge']},{w:'fraise',c:'fr'}],
 /* مفردات المدرسة (الصفحة 6 من الكتاب): بلا مجموعة مستهدفة، وتُتعلَّم مع بقية مفردات القسم */
 XW:[
 {w:'classe',c:'',s:['clas','se']},{w:'directeur',c:'',s:['di','rec','teur']},{w:'cour',c:''},
 {w:'porte',c:'',s:['por','te']},{w:'couloir',c:'',s:['cou','loir']},{w:'escaliers',c:'',s:['es','ca','liers']}],
 SENT:[
 ['Le','directeur','est','dans','la','classe'],
 ['Les','élèves','sont','dans','la','cour'],
 ['La','trousse','est','dans','la','classe'],
 ['La','porte','est','dans','le','couloir'],
 ['Le','directeur','est','dans','le','couloir'],
 ['Les','escaliers','sont','ici']],
 /* الحوار الشفوي (الكتاب ص6): من يسأل؟ أين هو؟ — الصورة تحدّد المكان */
 DLG:[
 {q:'Où est la maîtresse ?',a:'La maîtresse est',img:'maitresse_classe',t:plc('classe'),ar:'أين المعلمة؟ المعلمة في القسم.'},
 {q:'Où est le directeur ?',a:'Le directeur est',img:'directeur_couloir',t:plc('couloir'),ar:'أين المدير؟ المدير في الممر.'},
 {q:'Où sont les élèves ?',a:'Les élèves sont',img:'eleves_cour',t:plc('cour'),ar:'أين التلاميذ؟ التلاميذ في الساحة.'},
 {q:'Où sont les élèves ?',a:'Les élèves sont',img:'eleves_classe',t:plc('classe'),ar:'أين التلاميذ؟ التلاميذ في القسم.'},
 {q:'Où est le directeur ?',a:'Le directeur est',img:'directeur_classe',t:plc('classe'),ar:'أين المدير؟ المدير في القسم.'},
 {q:"Où est l'élève ?",a:"L'élève est",img:'eleve_porte',t:plc('porte'),ar:'أين التلميذ؟ التلميذ أمام الباب.'}].map(d=>({...d,pool:Object.values(PLC3)}))
});
/* القسم 2: bl · cl · fl · gl · pl — جمل الكتاب ص9-11 مع كلمات الربط (c'est, ce sont, fais, fait, font...) */
SD3.s2=mkSD({
 CL:['bl','cl','fl','gl','pl'],
 CW:[
 {w:'table',c:'bl',s:['ta','ble']},{w:'portable',c:'bl',s:['por','ta','ble']},
 {w:'cloche',c:'cl',s:['clo','che']},{w:'cercle',c:'cl',s:['cer','cle']},
 {w:'flèche',c:'fl',s:['flè','che']},{w:'flamme',c:'fl',s:['flam','me']},
 {w:'glace',c:'gl',s:['gla','ce']},{w:'règle',c:'gl',s:['rè','gle']},
 {w:'plage',c:'pl',s:['pla','ge']},{w:'place',c:'pl',s:['pla','ce']},
 {w:'sable',c:'bl',s:['sa','ble']},{w:'plume',c:'pl',s:['plu','me']}],
 XW:[
 {w:'lecture',c:'',s:['lec','ture']},{w:'dessin',c:'',s:['des','sin']},{w:'écriture',c:'',s:['é','cri','ture']}],
 SENT:[
 ['La','maîtresse','fait','la','lecture'],
 ['Les','élèves','font','un','dessin'],
 ['Nous','faisons','de','la','lecture'],
 ['Je','fais','du','dessin'],
 ['Vous','faites','de',"l'écriture"],
 ['Ce','sont','des','élèves']],
 /* الحوار الشفوي (الكتاب ص9): ماذا تفعل؟ — الصورة تحدّد النشاط */
 DLG:[
 {q:'Que fait la maîtresse ?',a:'La maîtresse fait',img:'lecture',t:'la lecture',ar:'ماذا تفعل المعلمة؟ المعلمة تقوم بالقراءة.'},
 {q:'Que font les élèves ?',a:'Les élèves font',img:'dessin',t:'un dessin',ar:'ماذا يفعل التلاميذ؟ التلاميذ يرسمون.'},
 {q:"Qu'est-ce que tu fais à l'école ?",a:"À l'école, je fais",img:'ecriture',t:"de l'écriture",ar:'ماذا تفعل في المدرسة؟ في المدرسة، أنا أكتب.'}].map((d,_,all)=>({...d,pool:all.map(x=>x.t)})),
 SFS:{
 table:{s:'La {} est dans la classe.',ar:'الطاولة في القسم.'},
 portable:{s:'Je vois un {}.',ar:'أرى هاتفاً.'},
 cloche:{s:'La {} est dans la cour.',ar:'الجرس في الساحة.'},
 cercle:{s:"C'est un {}.",ar:'هذه دائرة.'},
 flèche:{s:'La {} est devant la porte.',ar:'السهم أمام الباب.'},
 flamme:{s:"C'est une {}.",ar:'هذا لهب.'},
 glace:{s:'La {} est sur la table.',ar:'المثلجات على الطاولة.'},
 règle:{s:"C'est une {}.",ar:'هذه مسطرة.'},
 plage:{s:'Les élèves sont sur la {}.',ar:'التلاميذ على الشاطئ.'},
 place:{s:'Le directeur est sur la {}.',ar:'المدير في الساحة العامة.'},
 sable:{s:'Le {} est sur la plage.',ar:'الرمل على الشاطئ.'},
 plume:{s:"C'est une {}.",ar:'هذه ريشة.'}}
});
/* القسم 3: au · eau — كلمات الكتاب ص13-14 وجمل الحصص وكلمات الزمن */
const emo3=(e,t)=>`<span class="emo3">${e}</span>`;
const tday=(day,e,fr)=>{const L=['أمس','اليوم','غدًا'],K=['hier','today','demain'];return `<div class="tday">${L.map((l,i)=>`<div class="tdc ${i===day?'on':''}"><small>${l}</small>${i===day?`<span class="emo3">${e}</span><b class="fr">${fr}</b>`:'<i>—</i>'}</div>`).join('')}</div>`};
SD3.s3=mkSD({
 CL:['au','eau'],
 SYL:{au:['au','bau','cau','dau','fau','gau','lau','mau','pau','rau','sau','tau'],eau:['eau','beau','ceau','deau','feau','geau','leau','meau','peau','reau','seau','teau']},
 SYS:{au:['au','bau','lau','mau','tau'],eau:['eau','beau','deau','teau']},
 GH:{au:'المس الكلمات التي فيها <b class="fr ctg">au</b> (بلا e قبلها)',eau:'المس الكلمات التي فيها <b class="fr ctg">eau</b>'},
 CW:[
 {w:'jaune',c:'au',s:['jau','ne']},{w:'autruche',c:'au',s:['au','truche']},{w:'autocar',c:'au',s:['au','to','car']},
 {w:'chameau',c:'eau',s:['cha','meau']},{w:'cadeau',c:'eau',s:['ca','deau']},{w:'bateau',c:'eau',s:['ba','teau']},{w:'eau',c:'eau'}],
 XW:[],
 SFW:['arabe','maths','sport','français','dictée','lecture'],
 SENT:[
 ['Hier',"c'était",'lundi'],['Aujourd\'hui',"c'est",'mardi'],['Demain',"c'est",'mercredi'],
 ['Avant',"j'avais",'arabe'],['Maintenant',"j'ai",'maths'],['Après',"j'ai",'sport'],
 ['Tu','as','français'],['Nous','avons','arabe'],['Vous','avez','dictée'],
 ['Ils','ont','sport'],['Elles','ont','lecture'],['Aujourd\'hui',"j'ai",'sport']],
 /* الحوار (الكتاب ص12): متى؟ — الجدول المصوَّر يحدّد اليوم، ثم نعم/لا */
 DLG:[
 {q:'Quand est-ce que tu as français ?',a:"J'ai français",f:"J'ai français aujourd'hui.",img:'',vis:tday(1,'📕','français'),t:"aujourd'hui",pool:["aujourd'hui",'demain','hier'],ar:'متى لديك الفرنسية؟ لديّ الفرنسية اليوم.'},
 {q:'Quand est-ce que tu as arabe ?',a:"J'ai arabe",f:"J'ai arabe demain.",img:'',vis:tday(2,'📗','arabe'),t:'demain',pool:["aujourd'hui",'demain','hier'],ar:'متى لديك العربية؟ لديّ العربية غدًا.'},
 {q:'Est-ce que tu as mathématiques demain ?',a:'',post:", j'ai mathématiques demain.",f:"Oui, j'ai mathématiques demain.",img:'',vis:tday(2,'➗','maths'),t:'Oui',pool:['Oui','Non'],ar:'هل لديك الرياضيات غدًا؟ نعم، لديّ الرياضيات غدًا.'},
 {q:"Est-ce que tu as dessin aujourd'hui ?",a:'',post:", j'ai dessin demain.",f:"Non, j'ai dessin demain.",img:'',vis:tday(2,'🎨','dessin'),t:'Non',pool:['Oui','Non'],ar:'هل لديك الرسم اليوم؟ لا، لديّ الرسم غدًا.'}],
 /* إتمام الجملة: المادة الدراسية ناقصة ويمثّلها رمز (جمل الحصص المسجّلة) */
 SFS:{
 arabe:{w:'arabe',s:"Avant, j'avais {}.",ar:'في السابق كانت لديّ العربية.',v:'📗'},
 maths:{w:'maths',s:"Maintenant, j'ai {}.",ar:'الآن لديّ الرياضيات.',v:'➗'},
 sport:{w:'sport',s:"Après, j'ai {}.",ar:'بعد ذلك لديّ الرياضة.',v:'⚽'},
 'français':{w:'français',s:'Tu as {}.',ar:'لديك الفرنسية.',v:'📕'},
 arabe2:{w:'arabe',s:'Nous avons {}.',ar:'لدينا العربية.',v:'📗'},
 'dictée':{w:'dictée',s:'Vous avez {}.',ar:'لديكم الإملاء.',v:'✍️'},
 sport2:{w:'sport',s:'Ils ont {}.',ar:'لديهم الرياضة.',v:'⚽'},
 lecture:{w:'lecture',s:'Elles ont {}.',ar:'لديهنّ القراءة.',v:'📖'},
 sport3:{w:'sport',s:"Aujourd'hui, j'ai {}.",ar:'اليوم لديّ الرياضة.',v:'⚽'}}
});
/* مفردات المراجعة الشاملة: تجمع كل الأقسام المبنية */
const SDS3=[SD3.cc,SD3.s2,SD3.s3];
const RV3={ALL:SDS3.flatMap(d=>d.ALL),SFW:SDS3.flatMap(d=>d.SFW),SENT:SDS3.flatMap(d=>d.SENT),DLG:SDS3.flatMap(d=>d.DLG)};
const WM3={};SDS3.forEach(d=>d.ALW.forEach(x=>WM3[x.w]=x));
const CWM=WM3;

/* ترجمة جمل الترتيب (المفتاح: الجملة كما تُنطق بدون النقطة) */
const SENTAR3={'Le directeur est dans la classe':'المدير في القسم.','Les élèves sont dans la cour':'التلاميذ في الساحة.','La trousse est dans la classe':'المقلمة في القسم.','La porte est dans le couloir':'الباب في الممر.','Le directeur est dans le couloir':'المدير في الممر.','Les escaliers sont ici':'الدرج هنا.',
 'La maîtresse fait la lecture':'المعلمة تقوم بالقراءة.','Les élèves font un dessin':'التلاميذ يرسمون.','Nous faisons de la lecture':'نحن نقرأ.','Je fais du dessin':'أنا أرسم.',"Vous faites de l'écriture":'أنتم تكتبون.','Ce sont des élèves':'هؤلاء تلاميذ.',
 'Hier c\'était lundi':'أمس كان الاثنين.',"Aujourd'hui c'est mardi":'اليوم هو الثلاثاء.',"Demain c'est mercredi":'غدًا هو الأربعاء.',"Avant j'avais arabe":'في السابق كانت لديّ العربية.',"Maintenant j'ai maths":'الآن لديّ الرياضيات.',"Après j'ai sport":'بعد ذلك لديّ الرياضة.','Tu as français':'لديك الفرنسية.','Nous avons arabe':'لدينا العربية.','Vous avez dictée':'لديكم الإملاء.','Ils ont sport':'لديهم الرياضة.','Elles ont lecture':'لديهنّ القراءة.',"Aujourd'hui j'ai sport":'اليوم لديّ الرياضة.'};
/* جمل إتمام إضافية للمراجعة: بحرف الجرّ (الكتاب ص7-8) + جمل الأقسام المبنية */
const RVS3=[{w:'classe',s:'Le maître est dans la {}.',ar:'المعلّم في القسم.'},{w:'porte',s:"L'élève est devant la {}.",ar:'التلميذ أمام الباب.'},{w:'cour',s:'Les élèves sont dans la {}.',ar:'التلاميذ في الساحة.'},{w:'couloir',s:'Le directeur est dans le {}.',ar:'المدير في الممر.'},{w:'directeur',s:'Le {} est dans la classe.',ar:'المدير في القسم.'},{w:'trousse',s:'La {} est dans la classe.',ar:'المقلمة في القسم.'},
 ...Object.entries(SD3.s2.SFS).map(([w,x])=>({w,s:x.s,ar:x.ar})),
 ...Object.values(SD3.s3.SFS).map(x=>({w:x.w,s:x.s,ar:x.ar,v:x.v}))];
const rvItem3=x=>({w:x.w,g:gen3(x.w),s:x.s,ar:x.ar,v:x.v});
/* جواب الحوار الكامل (يُنطق بصوت طفل) */
const dlgFull3=d=>d.f||`${d.a} ${d.t}.`;
const cph3=(c,v)=>c+v;
const stk=w=>`<img class="stk" alt="" src="assets/stickers/${recSlug(w)}.webp">`;
/* كلمة بحروف محايدة، وتُلوَّن المجموعة المستهدفة وحدها (اختياري) */
function kw(t,c,cf){
 const i=c?t.indexOf(c):-1,n=t.length;
 const h=i<0?`<b>${t}</b>`:`<b>${t.slice(0,i)}</b><b class="k">${c}</b><b>${t.slice(i+c.length)}</b>`;
 return `<span class="cx fr" style="--cf:${cf||(n<=4?13:n<=6?11:n<=8?9.4:8)}">${h}</span>`;
}
/* الكلمة مع أداة تعريفها فوقها (الكلمات المدرسية معرَّفة كما في الكتاب، وغيرها نكرة) */
const DEF3=new Set(['directeur','cour','porte','couloir','escaliers','sable','lecture','écriture','jaune','autruche','autocar','chameau','cadeau','bateau','eau']);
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
const IC3={cc:['📘','🖼️','💬','⭕','🔤','🎧','🧩','👀','✏️','📝','🔀','🃏'],get s2(){return this.cc},get s3(){return this.cc},rv:['🎧','👀','🃏','💬','🔑','📝','🧾']};
const SEC3=[
 {id:'cc',ar:'القسم الأول',fr:'cr · dr · fr · gr · tr',h:'cr · dr · fr · gr · tr',acts:ACT_CC,D:SD3.cc},
 {id:'s2',ar:'القسم الثاني',fr:'bl · cl · fl · gl · pl',h:'bl · cl · fl · gl · pl',acts:ACT_CC,D:SD3.s2},
 {id:'s3',ar:'القسم الثالث',fr:'au · eau',h:'au · eau',acts:ACT_CC,D:SD3.s3},
 {id:'s4',ar:'القسم الرابع',fr:'oi',h:'oi',soon:true,acts:[]},
 {id:'s5',ar:'القسم الخامس',fr:'ai · ei',h:'ai · ei',soon:true,acts:[]},
 {id:'rv',ar:'المراجعة الشاملة للمحطة 1',fr:'Révision',h:'Révision',acts:ACT_RV}];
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
 return {t:'choice',kind:'cpic',L:w,say:SPW3(w),cols:2,oh:31,
  card:`<div class="hint">اسمع ثم اختر الصورة</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(x=>({h:stk(x),ok:x===w}))};
}
function mkCRead(w,pool,hl){
 const o=picOpts(w,pool,4),c=hl?SYN3(w):'';
 return {t:'choice',kind:'cpic',L:w,cols:2,oh:31,
  card:`<div class="hint">اقرأ الكلمة ثم اختر صورتها</div><div class="cwr">${aw(w,c)}</div>`,
  opts:o.map(x=>({h:stk(x),ok:x===w}))};
}
function mkCFill(w,D){
 const c=SYN3(w),at=w.indexOf(c),pre=w.slice(0,at),post=w.slice(at+c.length),o=sh([c,...sh(D.CL.filter(x=>x!==c)).slice(0,2)]);
 return {t:'choice',kind:'cfill',L:w,say:SPW3(w),cols:o.length,oh:21,fill:`<b class="k">${c}</b>`,
  card:`<div class="cfp">${stk(w)}<span class="aw"><i class="art fr">${dart3(w)}</i><span class="cx fr" style="--cf:${w.length<=5?13:w.length<=7?11:9.4}">${pre?`<b>${pre}</b>`:''}<b class="q" id="bl">؟</b>${post?`<b>${post}</b>`:''}</span></span></div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(x=>({h:`<span class="cx fr" style="--cf:13"><b>${x}</b></span>`,ok:x===c}))};
}
function mkCSyl(c,D){
 if(D&&D.SYL){const l=sh(D.SYL[c]).slice(0,3),t=l[0];
  return {t:'choice',kind:'csyl',L:t,say:t,cols:3,oh:21,card:`<div class="hint">اسمع ثم اختر المقطع</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,opts:sh(l).map(x=>({h:kw(x,c,x.length>3?8.8:10.5),ok:x===t}))}}
 const vs=sh(CV3).slice(0,3),t=vs[0],o=sh(vs);
 return {t:'choice',kind:'csyl',L:c+t,say:cph3(c,t),cols:3,oh:21,
  card:`<div class="hint">اسمع ثم اختر المقطع</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:o.map(v=>({h:kw(c+v,c,10.5),ok:v===t}))};
}
function mkCBuild(w,D){
 const x=CWM[w],seq=x.s,dis=sh(D.ALW.filter(y=>y.s&&y.w!==w).flatMap(y=>y.s).filter(s=>!seq.includes(s)));
 return {t:'cbuild',w:x,L:w,opts:sh([...seq,...dis.slice(0,seq.length===2?2:1)])};
}
function mkCCircle(w){return {t:'ccircle',w:CWM[w],L:w}}
function mkCMem(ws,hl){
 const cards=ws.flatMap(w=>[{p:w,h:aw(w,hl?SYN3(w):'',7),say:SPW3(w)},{p:w,h:stk(w),say:SPW3(w)}]);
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
/* لكل كلمة جملة واحدة ثابتة (تطابق التسجيلات الصوتية) */
function sfItem(k,D){const x=D.SFS[k],w=x.w||k;return {k,w,g:gen3(w),s:x.s,ar:x.ar,v:x.v}}
function mkCSFill(it,pool){
 const ds=sh(pool.filter(x=>x!==it.w&&gen3(x)===it.g)).slice(0,2),o=sh([it.w,...ds]),[pre,post]=it.s.split('{}');
 const long=o.some(x=>x.length>7),ml=Math.max(...o.map(x=>x.length)),cf=long?7.2:ml>=7?6.4:ml>=5?8.4:9.6;
 return {t:'choice',kind:'csf',nav:true,arTr:it.ar,L:it.w,full:it.s.replace('{}',it.w),cols:long?1:3,oh:long?13:17,fill:`<b class="k">${it.w}</b>`,
  card:`<div class="cfp col">${it.v?`<span class="emo3 big">${it.v}</span>`:stk(it.w)}<div class="sfp fr">${pre}<b class="q" id="bl">؟</b>${post}</div><button class="ab2 sp fsp" id="fsp" hidden aria-label="sound">🔊</button></div>`,
  opts:o.map(x=>({h:kw(x,'',cf),ok:x===it.w}))};
}
function mkCDlg(d){
 const o=sh([d.t,...sh(d.pool.filter(k=>k!==d.t)).slice(0,2)]);
 return {t:'cdlg',d,L:d.t,opts:o.map(k=>({k,h:`<span class="fr dph">${k}</span>`,ok:k===d.t}))};
}
const pk3=(a,n)=>sh(a).slice(0,n);
const bw3=D=>D.ALW.filter(x=>x.s).map(x=>x.w);
const cw3=D=>D.CW.filter(x=>x.w!==x.c).map(x=>x.w);
/* أنشطة قسم المجموعات: تُبنى من بيانات القسم نفسها، فيعمل القسم 1 والقسم 2 بالمنطق ذاته */
function jbSec(D){return {
  learn:()=>D.CL.map((c,i)=>({t:'clearn',ci:i,L:c,D})),
  meet:()=>mkCMeet(D.ALL,true),
  dlg:()=>pk3(D.DLG,5).map(mkCDlg),
  circle:()=>pk3(cw3(D),8).map(mkCCircle),
  syl:()=>pk3(D.SYL?D.CL.concat(D.CL,D.CL,D.CL):D.CL.concat(D.CL),8).map(c=>mkCSyl(c,D)),
  hear:()=>pk3(D.ALL,8).map(w=>mkCHear(w,D.ALL)),
  build:()=>pk3(bw3(D),8).map(w=>mkCBuild(w,D)),
  read:()=>pk3(D.ALL,8).map(w=>mkCRead(w,D.ALL,true)),
  fill:()=>pk3(cw3(D),8).map(w=>mkCFill(w,D)),
  sfill:()=>pk3(D.SFT,8).map(w=>mkCSFill(sfItem(w,D),D.SFW)),
  sent:()=>pk3(D.SENT,4).map(mkCSent),
  mem:()=>{const a=sh(D.ALL);return [mkCMem(a.slice(0,3),true),mkCMem(a.slice(3,6),true)]}
 }}
const JB3={
 cc:jbSec(SD3.cc),
 s2:jbSec(SD3.s2),
 s3:jbSec(SD3.s3),
 rv:{
  hear:()=>pk3(RV3.ALL,6).map(w=>mkCHear(w,RV3.ALL)),
  read:()=>pk3(RV3.ALL,6).map(w=>mkCRead(w,RV3.ALL,false)),
  mem:()=>{const a=sh(RV3.ALL);return [mkCMem(a.slice(0,3),false),mkCMem(a.slice(3,6),false)]},
  dlg:()=>pk3(RV3.DLG,4).map(mkCDlg),
  out:()=>pk3(OUT3,6).map(mkCOut),
  sfill:()=>pk3(RVS3,6).map(x=>mkCSFill(rvItem3(x),RV3.SFW)),
  sent:()=>pk3(RV3.SENT,4).map(mkCSent)
 }};
/* اختبار القسم: يخلط أنواع الأسئلة من بيانات القسم نفسه؛ والمراجعة تخلط كل الأقسام */
function cBuildExam(i){
 const D=SEC3[i].D;
 if(D)return sh([...pk3(D.SYL?D.CL.concat(D.CL):D.CL,3).map(c=>mkCSyl(c,D)),...pk3(D.ALL,4).map(w=>mkCHear(w,D.ALL)),...pk3(D.ALL,4).map(w=>mkCRead(w,D.ALL,true)),...pk3(cw3(D),3).map(w=>mkCFill(w,D)),...pk3(D.SFT,2).map(w=>mkCSFill(sfItem(w,D),D.SFW)),...pk3(bw3(D),2).map(w=>mkCBuild(w,D)),...pk3(D.DLG,2).map(mkCDlg),...pk3(D.SENT,1).map(mkCSent)]);
 return sh([...pk3(RV3.ALL,3).map(w=>mkCHear(w,RV3.ALL)),...pk3(RV3.ALL,3).map(w=>mkCRead(w,RV3.ALL,false)),...pk3(OUT3,3).map(mkCOut),...pk3(RV3.DLG,2).map(mkCDlg),...pk3(RVS3,2).map(x=>mkCSFill(rvItem3(x),RV3.SFW)),...pk3(RV3.SENT,3).map(mkCSent)]);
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
, 2:{title:'Le cadeau perdu',who:'النعامة والجمل',ico:{a:'🐦',m:'🐪'},scenes:[
  {img:'autruche_triste',lines:[{v:'n',t:"Aujourd'hui, l'autruche est triste.",ar:'اليوم، النعامة حزينة.',d:2.5},{v:'a',t:"Hier, j'avais un cadeau. Maintenant, où est mon cadeau ?",ar:'أمس كانت لديّ هدية، فأين هديتي الآن؟',d:5.9}]},
  {img:'chameau_arrive',lines:[{v:'n',t:'Le chameau arrive.',ar:'يصل الجمل.',d:1.4},{v:'m',t:"Cherchons dans l'autocar jaune ! Après, nous chercherons près du bateau.",ar:'هيا نبحث في الحافلة الصفراء! وبعد ذلك سنبحث بالقرب من القارب.',d:4.0}]},
  {img:'autocar_vide',lines:[{v:'n',t:"Dans l'autocar, il n'y a pas de cadeau.",ar:'لا توجد أي هدية داخل الحافلة.',d:2.3},{v:'m',t:'Regarde ! De l\'eau ! Allons au bateau !',ar:'انظري! هناك ماء! هيا بنا إلى القارب!',d:2.8}]},
  {img:'bateau_cadeau',lines:[{v:'n',t:'Sur le bateau, il y a un cadeau !',ar:'فوق القارب توجد هدية!',d:2.4},{v:'a',t:'Mon cadeau !',tx:"Mon cadeau ! dit l'autruche.",ar:'وجدت هديتي!',d:1.1}]},
  {img:'cadeau_fete',lines:[{v:'a',t:'Merci, mon ami ! Ce cadeau est pour toi.',ar:'شكرًا لك يا صديقي! هذه الهدية لك.',d:2.8},{v:'n',t:'Le chameau est très content.',ar:'يفرح الجمل كثيرًا.',d:1.7},{v:'m',t:'Demain, nous avons une fête !',ar:'غدًا سنقيم حفلة!',d:2.1}]}]}
, 1:{title:'La cloche de la glace',scenes:[
  {img:'crabi_plage',lines:[{v:'n',t:'Crabi est sur la plage. Il fait un cercle dans le sable.',ar:'كرابي على الشاطئ. يرسم دائرة على الرمل.',d:4.6},{v:'c',t:"Oh, c'est un joli cercle !",ar:'يا لها من دائرة جميلة!',d:2.4}]},
  {img:'crabi_cloche',lines:[{v:'n',t:'Dring, dring ! Une cloche sonne.',ar:'دينغ دينغ! جرس يرنّ.',d:3.5},{v:'c',t:"Une cloche ? C'est la cloche de la glace !",ar:'جرس؟ إنه جرس بائع المثلجات!',d:2.8}]},
  {img:'crabi_cherche',lines:[{v:'n',t:"Crabi cherche. La glace n'est pas sur la table. Elle n'est pas dans le sable.",ar:'كرابي يبحث. المثلجات ليست على الطاولة. وليست في الرمل.',d:5.4},{v:'c',t:'Où est la glace ?',ar:'أين المثلجات؟',d:1.2}]},
  {img:'crabi_fleche',lines:[{v:'n',t:'Une flèche rouge est sur la place. Crabi suit la flèche.',ar:'سهم أحمر في الساحة. كرابي يتبع السهم.',d:4.4},{v:'c',t:"Une flèche ! C'est par là !",ar:'سهم! إنه من هنا!',d:1.9}]},
  {img:'crabi_glace',lines:[{v:'n',t:'Le marchand fait une glace pour Crabi. Crabi est content.',ar:'البائع يصنع مثلجات لكرابي. كرابي سعيد.',d:4.7},{v:'c',t:"Merci ! C'est une bonne glace !",ar:'شكراً! إنها مثلجات لذيذة!',d:2.8}]}]}
};
const SVP3={c:KID,a:'@aut:',m:'@cha:'};
const storyKey3=l=>(SVP3[l.v]||'')+l.t;
