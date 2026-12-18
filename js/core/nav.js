'use strict';
/* ===== زر الرجوع في الهاتف ===== */
let ignorePop=false,inPop=false;
function navSync(){if(inPop)return;try{const home=document.body.classList.contains('home'),st=history.state;
 if(home){if(st&&st.r===1){ignorePop=true;history.back()}}
 else if(!(st&&st.r===1))history.pushState({r:1},'')}catch(e){}}
try{history.replaceState({r:0},'')}catch(e){}
window.addEventListener('popstate',()=>{
 if(ignorePop){ignorePop=false;return}
 inPop=true;
 try{const m=document.querySelector('.modal');
  if(m)m.remove();
  else if(!document.body.classList.contains('home')){const b=document.querySelector('#hd #qx,#hd #hb,#hd #hw');if(b)b.click()}}catch(e){}
 inPop=false;
 if(!document.body.classList.contains('home')){ignorePop=true;try{history.forward()}catch(e){ignorePop=false}}});
function hideFb(){const f=$('#fb');f.hidden=true;f.className='';f.innerHTML=''}
function toast(html,cls,ms){const f=$('#fb');f.className='toast '+(cls||'info');f.innerHTML=html;f.hidden=false;if(ms)later(()=>{if(!f.hidden&&f.className.indexOf('toast')>-1)hideFb()},ms)}
function shell(pill,inner,ar){
 document.body.classList.remove('home');const m=$('#main');m.className='';hideFb();envPg();
 const test=ctx&&ctx.mode==='exam';
 m.innerHTML=`<div class="slide"><span class="pill">${pill}</span>${inner}${(!test&&ar)?`<div class="trw"><button class="trb" id="trb">🌐 إظهار الترجمة</button></div>`:''}</div>`;
 puff(m);navSync();
 const b=$('#trb');if(b){let on=false;b.onclick=()=>{on=!on;b.classList.toggle('on',on);b.innerHTML=on?`🌐 ${ar}`:'🌐 إظهار الترجمة'}}
}
const SPB='<button class="ab2 sp" aria-label="sound">🔊</button>';
function wireAudio(txt){document.querySelectorAll('.card .sp').forEach(b=>b.onclick=()=>speak(txt))}
const Aa=L=>`<span class="aa fr"><b>${L}</b><i>${L.toLowerCase()}</i></span>`;

/* ===== زر الرجوع في تطبيق الأندرويد (Capacitor) ===== */
function appBack(){
 const m=document.querySelector('.modal');
 if(m){m.remove();return true}
 if(!document.body.classList.contains('home')){const b=document.querySelector('#hd #qx,#hd #hb,#hd #hw');if(b){b.click();return true}}
 return false}
try{const A=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
 if(A&&A.addListener)A.addListener('backButton',()=>{if(!appBack())A.exitApp()})}catch(e){}
