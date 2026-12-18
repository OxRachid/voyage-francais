'use strict';
/* ===================== الصوت ===================== */
let AC=null;
function ac(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,t0,d,type,v){try{const a=ac(),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(a.destination);const s=a.currentTime+t0;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.18,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+d);o.start(s);o.stop(s+d+.05)}catch(e){}}
const sOk=()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.22,'triangle',.2));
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
let spTok=0,curU=null,lastT='',lastAt=0;
function speak(t,slow){
 const nat=window.AndroidTTS;
 if(!t||(!nat&&(!('speechSynthesis' in window)||(vReady&&noFr))))return;
 const now=Date.now();if(t===lastT&&now-lastAt<400)return;lastT=t;lastAt=now;
 const tok=++spTok;
 if(nat){try{String(t).split('|').forEach((x,i)=>nat.speak(x,slow?.5:.85,i===0))}catch(e){}return}
 const go=()=>{if(tok!==spTok)return;try{String(t).split('|').forEach(x=>{const u=new SpeechSynthesisUtterance(x);u.lang='fr-FR';if(FRV)u.voice=FRV;u.rate=slow?.5:.85;curU=u;speechSynthesis.speak(u)})}catch(e){}};
 try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(go,220)}else setTimeout(go,80)}catch(e){}
}
let gameStop=null;
let timers=[];
function later(fn,ms){const t=setTimeout(fn,TM(ms));timers.push(t);return t}
function clearT(){if(gameStop){const f=gameStop;gameStop=null;f()}timers.forEach(clearTimeout);timers=[];spTok++;try{if(window.AndroidTTS)AndroidTTS.stop();else speechSynthesis.cancel()}catch(e){}}
function confetti(n){const em=['🎉','⭐','✨','🎈','🌟','🏆'];for(let i=0;i<(n||20);i++){const s=document.createElement('span');s.className='conf';s.textContent=pick(em);s.style.left=Math.random()*95+'vw';s.style.animationDelay=(Math.random()*.5)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),2600)}}
function shake(el){if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}

