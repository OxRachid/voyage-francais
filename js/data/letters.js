'use strict';
/* ===================== بيانات الحروف ===================== */
/* الحرف، اسمه (للعرض)، اسمه (للنطق)، الكلمة، الصورة، الترجمة، الصوت الأول، الصوت بالعربية، ملاحظة */
const RAW=[
['A','a','a','Avion','@avion','طائرة','a','آ',''],
['B','bé','bé','Ballon','@ballon','كرة','b','بـ',''],
['C','cé','cé','Chat','@chat','قط','ch','شـ','في كلمة Chat نكتب C مع h فنسمع صوت «ش»'],
['D','dé','dé','Dauphin','@dauphin','دلفين','d','د',''],
['E','eu','eu','Éléphant','@elephant','فيل','é','إي','تبدأ الكلمة بحرف É (هو حرف E وفوقه علامة)'],
['F','effe','effe','Fromage','@fromage','جبن','f','ف',''],
['G','gé','gé','Gâteau','🎂','كعكة','g','ڭ',''],
['H','ache','hache','Hibou','@hibou','بومة','—','صامت','في كلمة Hibou لا يُنطق حرف H: نسمع «إيبو»'],
['I','i','i','Île','@ile','جزيرة','î','إي','تبدأ الكلمة بحرف Î (هو حرف I وفوقه علامة)'],
['J','ji','ji','Jambe','@jambe','ساق','j','ج',''],
['K','ka','ka','Kiwi','@kiwi','كيوي','k','ك',''],
['L','elle','elle','Lune','🌙','قمر','l','ل',''],
['M','emme','emme','Maison','@maison','منزل','m','م',''],
['N','enne','enne','Nez','@nez','أنف','n','ن',''],
['O','o','eau','Orange','@orange','برتقالة','o','أو',''],
['P','pé','pé','Pomme','@pomme','تفاحة','p','پ',''],
['Q','ku','ku','Quatre','@quatre','أربعة','qu','ك','في كلمة Quatre نكتب Qu فنسمع صوت «ك»'],
['R','erre','erre','Robot','@robot','روبوت','r','ر',''],
['S','esse','esse','Soleil','@soleil','شمس','s','س',''],
['T','té','thé','Tortue','@tortue','سلحفاة','t','ت',''],
['U','u','u','Usine','@usine','مصنع','u','ü','صوت u: اضمم شفتيك وانطق «ي»'],
['V','vé','vé','Vélo','@velo','دراجة','v','ڤ',''],
['W','double vé','double vé','Wagon','@wagon','عربة قطار','v','ڤ','في كلمة Wagon نكتب W لكن نسمع صوت «ڤ»'],
['X','ixe','ixe','Xylophone','@xylo','إكسيليفون','ks','كس',''],
['Y','i grec','i grec','Yoyo','@yoyo','يويو','y','ي',''],
['Z','zède','zède','Zèbre','@zebre','حمار وحشي','z','ز','']
];
const D={};RAW.forEach(r=>{D[r[0]]={L:r[0],l:r[0].toLowerCase(),nm:r[1],sp:r[2],w:r[3],em:r[4],ar:r[5],snd:r[6],sa:r[7],note:r[8]}});
const ALL=RAW.map(r=>r[0]);
const SECS=['ABC','DEF','GHI','JKL','MNO','PQR','STU','VWX','YZ'].map((id,i)=>({id,i,L:id.split(''),
 ar:['القسم الأول','القسم الثاني','القسم الثالث','القسم الرابع','القسم الخامس','القسم السادس','القسم السابع','القسم الثامن','القسم التاسع'][i]}));
const CONF={A:['H','R'],B:['D','P','R'],C:['G','O'],D:['B','P','O'],E:['F','B'],F:['E','P'],G:['C','Q'],H:['N','A'],I:['L','J'],J:['I','L'],K:['X','H'],L:['I','T'],M:['N','W'],N:['M','H'],O:['Q','C','D'],P:['B','D','R'],Q:['O','G'],R:['B','P'],S:['Z','C'],T:['L','F'],U:['V','W'],V:['U','W','Y'],W:['M','V'],X:['K','Y'],Y:['V','X'],Z:['S','N']};
const CONFL={A:['O','E'],B:['D','P','H'],C:['E','O'],D:['B','Q','A'],E:['C','O'],F:['T'],G:['Q','Y'],H:['N','B'],I:['J','L'],J:['I'],K:['H'],L:['I','T'],M:['N','W'],N:['M','U','H'],O:['A','C'],P:['Q','B'],Q:['P','G','D'],R:['N'],S:['Z'],T:['F','L'],U:['N','V'],V:['U','Y'],W:['M','V'],X:['K'],Y:['V','G'],Z:['S']};
const ACTS=[
{k:'learn',n:'تعرّف على الحروف',fr:'Découvrir les lettres',pill:'تعرّف · Découvrir'},
{k:'hunt',n:'صائد الحروف',fr:'Chasse aux lettres',pill:'صائد الحروف · Chasse'},
{k:'case',n:'الكبير والصغير',fr:'Majuscule et minuscule',pill:'الكبير والصغير · A a'},
{k:'hear',n:'استمع واختر',fr:'Écoute et choisis',pill:'استمع واختر · Écoute'},
{k:'pic',n:'الصورة والحرف',fr:'Image et lettre',pill:'الصورة والحرف · Image'},
{k:'cloze',n:'أكمل الكلمة',fr:'Complète le mot',pill:'أكمل الكلمة · Complète'},
{k:'write',n:'اكتب بإصبعك',fr:'Écris avec ton doigt',pill:'اكتب بإصبعك · Écris'},
{k:'mem',n:'لعبة الذاكرة',fr:'Jeu de mémoire',pill:'الذاكرة · Mémoire'}
];
const PILLX='اختبار الإتقان · Test';
const PRAISE=['Bravo !','Super !','Génial !','Très bien !','Excellent !'];
const IC=['📘','🔍','🔠','🎧','🖼️','🧩','✍️','🃏'];

/* رسومات SVG أصلية للكلمات التي ليس لها رمز تعبيري واضح */
const SV=b=>`<svg viewBox="0 0 64 64">${b}</svg>`;
const SVGI={
 quatre:SV('<rect x="4" y="4" width="56" height="56" rx="14" fill="#4263eb"/><text x="32" y="38" font-size="32" font-weight="900" fill="#fff" text-anchor="middle" font-family="Cairo,Arial,sans-serif">4</text><circle cx="15" cy="50" r="3.6" fill="#ffd43b"/><circle cx="26" cy="50" r="3.6" fill="#ffd43b"/><circle cx="38" cy="50" r="3.6" fill="#ffd43b"/><circle cx="49" cy="50" r="3.6" fill="#ffd43b"/>'),
 xylo:SV('<rect x="3" y="17" width="58" height="4" rx="2" fill="#8d5524"/><rect x="3" y="43" width="58" height="4" rx="2" fill="#8d5524"/><rect x="6" y="8" width="9" height="48" rx="3" fill="#e03131"/><rect x="17" y="11" width="9" height="42" rx="3" fill="#f76707"/><rect x="28" y="14" width="9" height="36" rx="3" fill="#fcc419"/><rect x="39" y="17" width="9" height="30" rx="3" fill="#40c057"/><rect x="50" y="20" width="9" height="24" rx="3" fill="#339af0"/><circle cx="12" cy="30" r="1.6" fill="#fff"/><circle cx="23" cy="30" r="1.6" fill="#fff"/><circle cx="34" cy="30" r="1.6" fill="#fff"/><circle cx="45" cy="30" r="1.6" fill="#fff"/><circle cx="55" cy="30" r="1.6" fill="#fff"/>'),
 yoyo:SV('<path d="M32 1V28" stroke="#868e96" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="2" r="2.6" fill="#495057"/><circle cx="32" cy="44" r="19" fill="#e03131"/><circle cx="32" cy="44" r="12" fill="#ffd43b"/><circle cx="32" cy="44" r="5" fill="#e03131"/><path d="M17 38C21 30 43 30 47 38" stroke="#fff" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>')
};
/* صور الكلمات (رسوم معتمدة) */
SVGI.avion='<img alt="" src="assets/stickers/avion.webp">';
SVGI.ballon='<img alt="" src="assets/stickers/ballon.webp">';
SVGI.chat='<img alt="" src="assets/stickers/chat.webp">';
SVGI.dauphin='<img alt="" src="assets/stickers/dauphin.webp">';
SVGI.elephant='<img alt="" src="assets/stickers/elephant.webp">';
SVGI.fromage='<img alt="" src="assets/stickers/fromage.webp">';
SVGI.hibou='<img alt="" src="assets/stickers/hibou.webp">';
SVGI.ile='<img alt="" src="assets/stickers/ile.webp">';
SVGI.jambe='<img alt="" src="assets/stickers/jambe.webp">';
SVGI.kiwi='<img alt="" src="assets/stickers/kiwi.webp">';
SVGI.maison='<img alt="" src="assets/stickers/maison.webp">';
SVGI.nez='<img alt="" src="assets/stickers/nez.webp">';
SVGI.orange='<img alt="" src="assets/stickers/orange.webp">';
SVGI.pomme='<img alt="" src="assets/stickers/pomme.webp">';
SVGI.quatre='<img alt="" src="assets/stickers/quatre.webp">';
SVGI.robot='<img alt="" src="assets/stickers/robot.webp">';
SVGI.soleil='<img alt="" src="assets/stickers/soleil.webp">';
SVGI.tortue='<img alt="" src="assets/stickers/tortue.webp">';
SVGI.usine='<img alt="" src="assets/stickers/usine.webp">';
SVGI.velo='<img alt="" src="assets/stickers/velo.webp">';
SVGI.wagon='<img alt="" src="assets/stickers/wagon.webp">';
SVGI.xylo='<img alt="" src="assets/stickers/xylo.webp">';
SVGI.yoyo='<img alt="" src="assets/stickers/yoyo.webp">';
SVGI.zebre='<img alt="" src="assets/stickers/zebre.webp">';
const img=L=>{const e=D[L].em;return e[0]==='@'?SVGI[e.slice(1)]:e};
const hlw=L=>{const w=D[L].w;return `<span class="hl">${w[0]}</span>${w.slice(1)}`};
const ld=(x,up)=>up?x:x.toLowerCase();
