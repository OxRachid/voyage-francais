'use strict';
const QA=location.hash==='#qa';
const $=s=>document.querySelector(s);
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const TM=ms=>QA?Math.min(ms,40):ms;
function fit(){document.documentElement.style.setProperty('--vh',(window.innerHeight/100)+'px')}
fit();addEventListener('resize',fit);addEventListener('orientationchange',fit);

