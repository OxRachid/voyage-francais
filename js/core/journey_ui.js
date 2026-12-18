'use strict';
function jFooter(j,items,reset){
 const a=items.filter(x=>x.show);
 const has=reset&&(j===0?(Object.keys(S.secs).length>0||!!S.final):(Object.keys(J2().secs).length>0||!!J2().final));
 $('#main').insertAdjacentHTML('beforeend',`${a.length?`<div class="tbw">${a.map((x,i)=>`<button class="tb" data-ti="${i}">🔒 ${x.label}</button>`).join('')}</div>`:''}${has?`<div class="rsw"><button class="rs" id="rsj">↺ ابدأ هذه الرحلة من جديد</button></div>`:''}${DEV&&(j===0||j===1)?`<div class="rsw"><button class="rs" id="devf" style="border-style:dashed">🧪 [اختبار] أنهِ كل شيء في هذه الرحلة</button>${S.devbak&&S.devbak['j'+j]?`<button class="rs" id="devu" style="border-style:dashed;margin-top:6px">↩ [اختبار] تراجع عن الإنهاء</button>`:''}</div>`:''}`);
 const df=$('#devf');if(df)df.onclick=()=>{sTap();devFinish(j);j===0?map():smap()};
 const du=$('#devu');if(du)du.onclick=()=>{sTap();devUndo(j);j===0?map():smap()};
 document.querySelectorAll('.tb').forEach(b=>b.onclick=()=>{const x=a[+b.dataset.ti];sTap();if(S.tu)delete S.tu[x.k];save();sSoft();x.then()});
 const r=$('#rsj');if(r)r.onclick=()=>{sTap();askReset(j)};
}
function stDot(i){return secDone(i)?'✅':(!unlocked(i)?'🔒':'')}
function hdMap(){$('#hd').innerHTML=`<button class="x" id="hw" aria-label="الخريطة الكبرى">🏝️</button><div class="stats"><span>⭐ ${totalStars()}</span><span>🏆 ${trophies()}/9</span></div>`;$('#hw').onclick=()=>{sTap();world()}}
const JVOICE={};/* صوت اختياري لكل رحلة: JVOICE[1]='data:audio/mpeg;base64,...' */
const STAMP='<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#fff"/><circle cx="32" cy="32" r="28" fill="none" stroke="#ffd43b" stroke-width="4" stroke-dasharray="4 3"/><circle cx="32" cy="32" r="22.5" fill="#ffc929" stroke="#e67700" stroke-width="2.4"/><path d="M32 14.5l5.2 11 12 1.5-8.9 8.2 2.4 11.9L32 40.8 21.3 47.1l2.4-11.9-8.9-8.2 12-1.5z" fill="#fff" stroke="#e67700" stroke-width="1.8" stroke-linejoin="round"/></svg>';
function jPlay(j){try{const s=JVOICE[j];if(s){const a=new Audio(s);a.play().catch(()=>{})}}catch(e){}}
