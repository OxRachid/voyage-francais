'use strict';
/* ===================== عناصر مشتركة ===================== */
let ctx=null;
let curEnv=null;
const ETHEME={nature:{ea:'#9bd58a',eb:'#eaf6e3',eb2:'#f4faf0',ed:'#3b8a35',d:['🌿','🍃','🌼','🌳','🦋','🌸']},desert:{ea:'#f0b95a',eb:'#fdf0d3',eb2:'#fff7e6',ed:'#a8650b',d:['🌵','🐪','☀️','🏜️','🦂','🌴']},beach:{ea:'#6cc9da',eb:'#e2f4f8',eb2:'#f0fafc',ed:'#1b7a92',d:['🐚','🌊','🦀','🐠','⭐','🪸']}};
let decoEnv=null;
function envPg(){const b=document.body;
 if(curEnv&&typeof PGTINT!=='undefined')b.style.setProperty('--pg',PGTINT[curEnv]);else b.style.removeProperty('--pg');
 const t=curEnv&&ETHEME[curEnv];
 if(t){['ea','eb','eb2','ed'].forEach(k=>b.style.setProperty('--'+k,t[k]));b.classList.add('envt');
  if(decoEnv!==curEnv){decoEnv=curEnv;const E=$('#edeco');if(E){const d=t.d,P=[];let sd=7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
   for(let r=0;r<9;r++)for(let c=0;c<5;c++){const x=c*22-4+(r%2?11:0)+rnd()*7,y=r*12.5-2+rnd()*6;P.push([x,y,4.6+rnd()*3.2,Math.round(rnd()*50-25)])}
   E.innerHTML=P.map((p,k)=>`<i style="left:${p[0].toFixed(1)}%;top:${p[1].toFixed(1)}%;--z:${p[2].toFixed(1)};--r:${p[3]}deg">${d[(k*5+((k/5)|0))%d.length]}</i>`).join('')}}}
 else b.classList.remove('envt')}
function view(cls,html){document.body.classList.remove('home');clearT();hideFb();envPg();const m=$('#main');m.className=cls||'';m.innerHTML=html;m.scrollTop=0;puff(m);if(!/wmhost/.test(html))navSync()}

