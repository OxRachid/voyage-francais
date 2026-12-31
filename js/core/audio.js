'use strict';
/* ===================== الصوت ===================== */
let AC=null;
function ac(){try{if(AC&&AC.state==='closed')AC=null;if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running'){const r=AC.resume();if(r&&r.catch)r.catch(()=>{})}}catch(e){}return AC}
function tone(f,t0,d,type,v){try{const a=ac(),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(a.destination);const s=a.currentTime+t0;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.18,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+d);o.start(s);o.stop(s+d+.05)}catch(e){}}
/* نغمة فوز مبهجة: سلّم صاعد ثم شرارة عالية */
const sOk=()=>{[523,659,784,1047,1319].forEach((f,i)=>{tone(f,i*.07,.26,'triangle',.2);tone(f*2,i*.07+.01,.16,'sine',.05)});tone(1568,.42,.32,'triangle',.14)};
const sSoft=()=>{tone(392,0,.18,'sine',.14);tone(330,.14,.25,'sine',.12)};
const sTap=()=>tone(700,0,.07,'sine',.15);
function sweep(f1,f2,d,type,v){try{const a=ac(),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.connect(g);g.connect(a.destination);const t=a.currentTime;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.1,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d+.05)}catch(e){}}
const sCatch=()=>[784,988,1319].forEach((f,i)=>tone(f,i*.06,.16,'triangle',.2));
const sBoop=()=>sweep(330,200,.22,'sine',.13);
const sWhoosh=()=>sweep(300,1100,.3,'sawtooth',.045);
const sPop=()=>{tone(1100,0,.06,'square',.07);sweep(900,1700,.12,'sine',.14)};
const sMiss=()=>sweep(500,220,.25,'triangle',.09);
const sPair=()=>{tone(660,0,.14,'sine',.18);tone(880,.12,.26,'sine',.18)};
const sWin=()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,i*.12,.3,'triangle',.2));
let FRV=null,vReady=false,noFr=false;
function lv(){try{const vs=speechSynthesis.getVoices();if(!vs.length)return;vReady=true;
 FRV=vs.find(v=>/^fr[-_]fr/i.test(v.lang))||vs.find(v=>/^fr/i.test(v.lang))||null;noFr=!FRV;const n=$('#vn');if(n)n.hidden=!noFr}catch(e){}}
if('speechSynthesis' in window){lv();speechSynthesis.onvoiceschanged=lv}
/* ===== أصوات حقيقية مسجّلة (assets/audio) — وإن لم يوجد الملف نرجع لصوت الجهاز ===== */
const REC=new Set('a alibi ami apres_j_ai_sport aujourd_hui_c_est_mardi aujourd_hui_j_ai_sport aujourd_hui_l_autruche_est_triste aut_hier_j_avais_un_cadeau_maintenant_ou_est_mon_cadeau aut_merci_mon_ami_ce_cadeau_est_pour_toi aut_mon_cadeau autocar autruche avant_j_avais_arabe avion ba baba ballon bateau be bebe beu bi bla ble bli blo blu bo bra bras bre bri bro brosse bru bu c_est_un_cercle c_est_une_flamme c_est_une_plume c_est_une_regle cadeau cafe ce ce_sont_des_eleves cela cercle ceu cha_cherchons_dans_l_autocar_jaune_apres_nous_chercherons_pres_du_bateau cha_demain_nous_avons_une_fete cha_regarde_de_l_eau_allons_au_bateau chameau chat ci cinema cla classe cle cli clo cloche clu co coco cola couloir cour cra crabe crabi_cherche crabi_cherche_la_glace_n_est_pas_sur_la_table_elle_n_est_pas_dans_le_sable crabi_est_content crabi_est_dans_la_classe crabi_est_sur_la_plage_il_fait_un_cercle_dans_le_sable crabi_est_un_crabe crayon cre cri cro cru cu da dada dans dans_l_autocar_il_n_y_a_pas_de_cadeau dauphin de demain_c_est_mercredi demi derriere dessin deu devant devenu di directeur do dodo domino double_ve dra dragon drapeau dre dri dring_dring_une_cloche_sonne dro dru du e eau ecriture effe elephant elle elles_ont_lecture emme enf_a_l_ecole_je_fais_de_l_ecriture enf_dans_la_cour_non_dans_le_couloir_non enf_j_ai_arabe_demain enf_j_ai_francais_aujourd_hui enf_l_eleve_est_devant_la_porte enf_la_maitresse_est_dans_la_classe enf_la_maitresse_fait_la_lecture enf_le_directeur_est_dans_la_classe enf_le_directeur_est_dans_le_couloir enf_les_eleves_font_un_dessin enf_les_eleves_sont_dans_la_classe enf_les_eleves_sont_dans_la_cour enf_merci_c_est_une_bonne_glace enf_merci_directeur enf_non_j_ai_dessin_demain enf_oh_c_est_un_joli_cercle enf_oh_non_ou_est_la_trousse enf_ou_est_la_glace enf_oui_j_ai_mathematiques_demain enf_une_cloche_c_est_la_cloche_de_la_glace enf_une_fleche_c_est_par_la enne epi erre escaliers esse est est_ce_que_tu_as_dessin_aujourd_hui est_ce_que_tu_as_mathematiques_demain et eu fa fe feu fi fla flamme fle fleche fli flo flu fo fra fraise fre fri fro fromage fru fu ga gateau ge geu gi gla glace gle gli glo glu go gra gre grenade gri gro gru grue gu hache he hibou hier_c_etait_lundi ho hu i i_grec ici il_est_dans_la_cour_il_a_une_trousse ile ils_ont_sport ixe ja jambe jaune je je_fais_du_dessin je_vois_un_crayon je_vois_un_directeur je_vois_un_dragon je_vois_un_portable je_vois_un_prince je_vois_un_train je_vois_une_brosse je_vois_une_fraise je_vois_une_grue je_vois_une_porte jeu ji jo ju judo ka karate ke keu ki kiwi ko ku l_eau l_eleve_est_devant_la_porte la la_bas la_classe_est_ici la_cloche_est_dans_la_cour la_cour_est_ici la_fleche_est_devant_la_porte la_glace_est_sur_la_table la_grenade_est_ici la_porte_est_dans_le_couloir la_prune_est_ici la_table_est_dans_la_classe la_trousse_est_dans_la_classe la_trousse_est_ici lama lavabo le le_bras_est_ici le_chameau_arrive le_chameau_est_tres_content le_couloir_est_ici le_crabe_est_ici le_directeur_est_dans_la_classe le_directeur_est_dans_le_couloir le_directeur_est_devant_la_porte_il_a_la_trousse le_directeur_est_sur_la_place le_drapeau_est_ici le_fromage_est_ici le_maitre_est_dans_la_classe le_marchand_fait_une_glace_pour_crabi_crabi_est_content le_sable_est_sur_la_plage lecture les_eleves_sont_dans_la_cour les_eleves_sont_sur_la_plage les_escaliers_sont_ici leu li lo loto lu lune ma maintenant_j_ai_maths maison majuscule mama me menu meu mi midi mini minuscule mo moto mu na nana ne neu nez ni no nous_avons_arabe nous_faisons_de_la_lecture nu o oie opera orange ou ou_est_l_eleve ou_est_la_maitresse ou_est_le_directeur ou_sont_les_eleves pa papa pe pedalo peu pi pla place plage ple pli plo plu plume po pomme portable porte pra pre pri prince pro pru prune pu puma qu_est_ce_que_tu_fais_a_l_ecole quand_est_ce_que_tu_as_arabe quand_est_ce_que_tu_as_francais quatre que_fait_la_maitresse que_font_les_eleves ra re regle reu ri ro robot ru sa sable salami se seu si so sofa soleil sont su sumo sur_le_bateau_il_y_a_un_cadeau ta table tata taxi te tele tenu teu the ti tipi to tortue tra train tre tri tro trousse tru tu tu_as_francais tuba tutu u une_fleche_rouge_est_sur_la_place_crabi_suit_la_fleche usine va ve velo venu veu vi vo vous_avez_dictee vous_faites_de_l_ecriture vu wagon we wi wo xi xylophone ya ye yo yoyo za ze zebre zebu zede zeu zi zo zu'.split(' '));
/* نصوص تُكتب بإملاء خاص لتنطقها محركات الجهاز، وملفها المسجّل باسم المقطع الأصلي */
/* جملتان من الحوار مسجّلتان بصوت الطفل وتُستعملان أيضًا في ترتيب الجمل */
const AUA={koh:'co',kau:'ko',lot:'lo',faux:'fo',zue:'zu',oui:'wi',ksi:'xi',la_maitresse_fait_la_lecture:'enf_la_maitresse_fait_la_lecture',les_eleves_font_un_dessin:'enf_les_eleves_font_un_dessin',
 /* au / eau تُنطق «o»: نعيد استعمال تسجيلات المقاطع المسجّلة */
 au:'o',bau:'bo',beau:'bo',cau:'co',ceau:'co',dau:'do',deau:'do',fau:'fo',feau:'fo',gau:'go',geau:'go',lau:'lo',leau:'lo',mau:'mo',meau:'mo',pau:'po',peau:'po',rau:'ro',reau:'ro',sau:'so',seau:'so',tau:'to',teau:'to'};
function recSlug(t){return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'')}
/* النص ← قائمة ملفات (مقطع واحد أو عدة مقاطع مفصولة بـ |). إن نقص ملف واحد نرجع للنطق الآلي للكلمة كلها */
/* '@kid:نص' = تسجيل بصوت طفل (ملف يبدأ بـ enf_)، وإن غاب يُنطق النص بصوت الجهاز */
const KID='@kid:',noKid=x=>String(x).replace(/^@(kid|aut|cha):/,'');
/* '@aut:' صوت النعامة (aut_) و'@cha:' صوت الجمل (cha_) في قصة القسم 3 */
const VPX={'@kid:':'enf_','@aut:':'aut_','@cha:':'cha_'};
function recParts(t){const ks=[];for(const p of String(t).split('|')){const px=p.slice(0,5),pf=VPX[px];let k=pf?pf+recSlug(noKid(p)):recSlug(p);k=AUA[k]||k;if(!REC.has(k))return null;ks.push(k)}return ks.length?ks:null}
/* ===== سجلّ تشخيص صغير + إعادة تهيئة ذاتية للصوت ===== */
const ALOG=[];let failN=0,lastRst=0;
function alog(m){try{ALOG.push(new Date().toTimeString().slice(0,8)+' '+m);if(ALOG.length>40)ALOG.shift()}catch(e){}}
function audioStatus(){return ['ctx='+(AC?AC.state:'none'),'tts='+(window.AndroidTTS?'native':('speechSynthesis' in window?'web':'none')),'buf='+(bufBad?'off':(BUFN+' cached')),'fails='+failN].join(' · ')}
function audioReset(why){
 alog('reset '+(why||''));lastRst=Date.now();failN=0;
 try{stopRec()}catch(e){}RA=RB=null;BUF.clear();BUFN=0;
 try{if(AC){const c=AC;AC=null;c.close&&c.close().catch(()=>{})}}catch(e){}
 try{if(window.AndroidTTS){AndroidTTS.stop();if(AndroidTTS.reset)AndroidTTS.reset()}else if('speechSynthesis' in window){speechSynthesis.cancel();speechSynthesis.resume()}}catch(e){}
 ac()}
function recFailed(){failN++;if(failN>=2&&Date.now()-lastRst>20000)audioReset('auto')}
/* ===== تشغيل عبر Web Audio (الأدق توقيتاً، ولا يستهلك عناصر وسائط، ونفس المسار الذي تعمل به النغمات) ===== */
const BUF=new Map();let BUFN=0,bufBad=false,bufOK=false,bufErr=0,SRC=[];
function loadBuf(k){let p=BUF.get(k);if(p)return p;
 const ctx=ac();if(!ctx)return Promise.reject(new Error('noctx'));
 p=fetch('assets/audio/'+k+'.mp3').then(r=>{if(!r.ok)throw new Error('http'+r.status);return r.arrayBuffer()})
  .then(ab=>new Promise((res,rej)=>{const r=ctx.decodeAudioData(ab,res,rej);if(r&&r.catch)r.catch(rej)}))
  .then(b=>{BUFN++;return b});
 BUF.set(k,p);p.catch(()=>BUF.delete(k));return p}
function stopBuf(){for(const x of SRC){try{x.onended=null;x.stop()}catch(e){}}SRC=[]}
function playBuf(ks,t,tok,elementPath){
 const ctx=ac();if(!ctx)return false;
 const go=()=>Promise.all(ks.map(loadBuf)).then(bs=>{
  if(tok!==spTok)return;
  if(ctx!==AC||ctx.state!=='running')throw new Error('ctx '+ctx.state);
  stopBuf();let at=ctx.currentTime+.02;
  for(const b of bs){const x=ctx.createBufferSource();x.buffer=b;x.connect(ctx.destination);x.start(at);at+=b.duration;SRC.push(x)}
  bufOK=true;bufErr=0;failN=0;alog('buf '+t)});
 const run=ctx.state==='running'?go():Promise.resolve(ctx.resume()).catch(()=>{}).then(go);
 run.catch(e=>{if(tok!==spTok)return;alog('buf fail '+t+' '+(e&&e.message));if(!bufOK&&++bufErr>=2)bufBad=true;elementPath()});
 return true}
let RA=null,RB=null,wd=null;
function stopRec(){clearTimeout(wd);stopBuf();for(const e of [RA,RB]){try{if(e){e.onplaying=e.onended=e.onerror=null;e.pause()}}catch(x){}}}
function mkAud(){const a=new Audio();a.preload='auto';return a}
function playEl(ks,t,tok,fallback){
 try{stopRec();if(!RA)RA=mkAud();if(!RB)RB=mkAud();
  let i=0,done=false,cur=RA,nxt=RB;
  const src=k=>'assets/audio/'+k+'.mp3';
  /* أي فشل (خطأ، رفض تشغيل، أو صمت أكثر من 1.5 ث) ← نعيد بناء العنصرين ونرجع لصوت الجهاز */
  const fail=()=>{if(done||tok!==spTok)return;done=true;clearTimeout(wd);stopRec();RA=RB=null;alog('el fail '+t);recFailed();fallback()};
  const prep=(el,k)=>{el.onerror=fail;el.src=src(k)};
  const play=()=>{if(tok!==spTok)return;clearTimeout(wd);wd=setTimeout(fail,1500);
   cur.onplaying=()=>{clearTimeout(wd);failN=0};
   cur.onended=()=>{if(tok!==spTok)return;if(i+1>=ks.length){done=true;return}i++;const o=cur;cur=nxt;nxt=o;play();if(i+1<ks.length)prep(nxt,ks[i+1])};
   const p=cur.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='AbortError')return;fail()})};
  alog('el '+t);prep(cur,ks[0]);if(ks.length>1)prep(nxt,ks[1]);play();return true}catch(e){return false}}
function playRec(t,tok,fallback){
 const ks=recParts(t);if(!ks)return false;
 stopRec();
 if(!bufBad&&window.fetch&&(window.AudioContext||window.webkitAudioContext)&&playBuf(ks,t,tok,()=>{if(!playEl(ks,t,tok,fallback))fallback()}))return true;
 return playEl(ks,t,tok,fallback)}

let spTok=0,curU=null,lastT='',lastAt=0;
function speak(t,slow){
 const nat=window.AndroidTTS;
 if(!t)return;
 const now=Date.now();if(t===lastT&&now-lastAt<400)return;lastT=t;lastAt=now;
 const tok=++spTok;
 try{if(nat)nat.stop();else if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
 if(playRec(t,tok,()=>ttsSpeak(t,slow,tok)))return;
 stopRec();ttsSpeak(t,slow,tok)}
function ttsSpeak(t,slow,tok){
 const nat=window.AndroidTTS;
 if(!nat&&(!('speechSynthesis' in window)||(vReady&&noFr)))return;
 if(nat){try{String(t).split('|').forEach((x,i)=>nat.speak(noKid(x),slow?.5:.85,i===0))}catch(e){}return}
 const go=()=>{if(tok!==spTok)return;try{speechSynthesis.resume();String(t).split('|').forEach(x=>{const u=new SpeechSynthesisUtterance(noKid(x));u.lang='fr-FR';if(FRV)u.voice=FRV;u.rate=slow?.5:.85;curU=u;speechSynthesis.speak(u)})}catch(e){}};
 try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(go,220)}else setTimeout(go,80)}catch(e){}
}
let gameStop=null;
let timers=[];
function later(fn,ms){const t=setTimeout(fn,TM(ms));timers.push(t);return t}
function clearT(){if(gameStop){const f=gameStop;gameStop=null;f()}timers.forEach(clearTimeout);timers=[];spTok++;stopRec();try{if(window.AndroidTTS)AndroidTTS.stop();else speechSynthesis.cancel()}catch(e){}}
function confetti(n){const em=['🎉','⭐','✨','🎈','🌟','🏆'];for(let i=0;i<(n||20);i++){const s=document.createElement('span');s.className='conf';s.textContent=pick(em);s.style.left=Math.random()*95+'vw';s.style.animationDelay=(Math.random()*.5)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),2600)}}
function shake(el){if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}


document.addEventListener('visibilitychange',()=>{if(!document.hidden){ac();spTok++;stopRec()}});
