'use strict';
const JGO=[()=>map(),()=>smap(),()=>cmap()];
function world(){
 curEnv=null;ctx=null;S.fx=S.fx||{};
 const PANO_W=3836,PANO_H=1344,Z=1.45,PS=124;
 const BUILT=JOURNEYS.filter(x=>x.built).length;
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(const j of [1,2])if(j<JOURNEYS.filter(x=>x.built).length&&jOpen(j)&&!S.fx['f'+j]&&(JOURNEYS[j].done()>0||rm)){S.fx['f'+j]=1;save()}
 /* hold = رقم الرحلة التي تنتظر مشهد طيران الببغاء إليها (0 = لا شيء) */
 let hold=[1,2].find(j=>jOpen(j)&&!S.fx['f'+j])||0;
 const started=Object.keys(S.secs).length>0||JOURNEYS[1].done()>0;
 view('','<div class="wmhost" id="wmh"></div>');document.body.classList.add('home');navSync();
 $('#hd').innerHTML='';
 const host=$('#wmh');host.style.cssText='position:absolute;inset:0';
 const R=host.attachShadow({mode:'open'});
 const q=s=>R.querySelector(s),qa=s=>R.querySelectorAll(s);
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const open=j=>j<BUILT&&jOpen(j)&&!(hold&&j===hold);
 const curOf=()=>{let c=0;for(let j=0;j<BUILT;j++)if(open(j))c=j;return c};
 const stOf=i=>i>=BUILT?'soon':!open(i)?'lock':jDone(i)?'done':i===curOf()?'next':'open';
 const blobs=[[2,22,52],[38,6,50],[56,30,50],[0,52,46],[30,46,56],[60,58,44],[18,30,46]];
 const fogH=()=>'';
 R.innerHTML=`<style>${WM_CSS}</style>
 <div class="pw" id="pw"><div class="pwm" id="pm"><img class="pbg" alt="" src="${WM_PANO}"></div></div>
 <div class="fx" id="fx"><div id="f_sun" class="sunl"></div><div id="f_cl" class="cl"></div><div id="f_fly" class="fly"></div><div id="f_bird" class="birds"></div><div id="f_heat" class="heat"></div><div id="f_dust" class="dust"></div><div id="f_night" class="night"></div><div id="f_haze" class="haze"></div><div id="f_rain" class="rain"></div><div id="f_ff" class="ff"></div><div id="f_cold" class="cold"></div><div id="f_snow" class="snow"></div><div id="f_fog" class="fog2"><b style="left:-30%;top:10%"></b><b style="left:30%;top:45%;animation-delay:-6s"></b><b style="left:-10%;top:70%;animation-delay:-11s"></b></div></div>
 <div class="hud" id="hud"></div>`;
 const pw=q('#pw'),pm=q('#pm');
 const setK=()=>{host.style.setProperty('--k',(host.clientHeight*Z/PANO_H).toFixed(4));host.style.setProperty('--u',(host.clientHeight/PANO_H).toFixed(4))};setK();
 const K=()=>host.clientHeight*Z/PANO_H;
 const pos=(el,x,top,w,h)=>{el.style.left=`calc(var(--k)*${x}px)`;el.style.top=`calc(var(--k)*${top}px)`;el.style.width=`calc(var(--k)*${w}px)`;if(h)el.style.height=`calc(var(--k)*${h}px)`};
 R.querySelector('.pbg').replaceWith(PANO_EL);
 /* البوابات */
 WM_GATES.forEach((g,i)=>{g.h=g.w*g.ratio;
  const b=document.createElement('button');b.id='g'+i;b.style.setProperty('--sh',Math.round(g.w*.30));pos(b,g.x-g.w/2,g.f-g.h*.93,g.w,g.h);
  b.innerHTML=`<span class="gs"></span><img alt="" src="${WM_G[g.k]}"><span class="lab"></span>`;b.querySelector('img').replaceWith(GATE_EL[g.k]);
  b.onclick=()=>{ac();if(skip)skip();const st=stOf(i);
   if(st==='soon'){sSoft();toast('رحلة جديدة قادمة قريبًا ✨','info',1800);return}
   if(st==='lock'){sSoft();teacherGate('J'+i,world,`🔒 أنهِ ${JOURNEYS[i-1].ar} واجتز اختباراتها لتفتح ${JOURNEYS[i].ar}`);return}
   sTap();JGO[i]()};
  pm.appendChild(b)});
 for(let i=0;i<14;i++){const e=document.createElement('i');e.className='gl at';e.style.cssText=`left:calc(var(--k)*${rnd(1060,1330)}px);top:calc(var(--k)*${rnd(360,880)}px);width:calc(var(--k)*14px);height:calc(var(--k)*14px);border-radius:50%;background:#fff;box-shadow:0 0 calc(var(--k)*14px) calc(var(--k)*5px) rgba(255,255,255,.9);animation:tw ${rnd(2,4)}s ease-in-out ${rnd(0,3)}s infinite;z-index:2`;pm.appendChild(e)}
 const pk=document.createElement('button');pk.className='pk';pk.setAttribute('aria-label','Pico');pk.innerHTML='<span class="bub" id="bub"></span><img id="pimg" alt="" src="'+PICOI.stand+'">';pm.appendChild(pk);
 const bub=q('#bub'),pimg=q('#pimg');
 pk.onclick=()=>{ac();sTap();pk.classList.remove('hop');void pk.offsetWidth;pk.classList.add('hop');speak('Bonjour !')};
 const labHTML=(g,i)=>{const st=stOf(i),J=JOURNEYS[i];
  if(st==='soon')return '<b>قريباً</b><small>رحلة جديدة</small>';
  const d=J.done(),t=J.total();
  return `<b>${J.fr}</b><small>${J.ar}${st==='done'?' · ✅ مكتملة':st==='lock'?'':` · <span class="pg">${d}/${t} مراحل</span>`}</small>`};
 const msg=()=>{const c=curOf(),J=JOURNEYS[c],d=J.done();return !started||d===0?'هيا لنبدأ!':d>=J.total()?'🎉 أحسنت!':'واصل رحلتك!'};
 const refresh=(first)=>{
  WM_GATES.forEach((g,i)=>{const b=q('#g'+i),st=stOf(i);
   b.className='gate '+(st==='lock'||st==='soon'?'lock':st==='next'?'next':st==='done'?'done':'');
   b.querySelector('.lab').innerHTML=labHTML(g,i);
   const fg=b.querySelector('.fogs');
   if(st==='lock'||st==='soon'){if(!fg)b.insertAdjacentHTML('beforeend',fogH(st==='soon'?'thick':'')+(st==='lock'?WM_LOCK:''))}
   else if(fg){if(first)b.querySelectorAll('.fogs,.lockb').forEach(e=>e.remove());else{b.classList.add('unlock');setTimeout(()=>{if(host.isConnected&&stOf(i)!=='lock')b.querySelectorAll('.fogs,.lockb').forEach(e=>e.remove())},6600)}}
   const sp=b.querySelector('.flag');
   if(st==='done'&&!sp){b.insertAdjacentHTML('beforeend',WM_FLAG);const f=b.querySelector('.flag');f.style.setProperty('--fl',(g.ax*100-3.6).toFixed(1)+'%');f.style.setProperty('--ft',((g.ay+.03)*100-40/g.ratio).toFixed(1)+'%')}
   if(st!=='done'&&sp)sp.remove();
   const sk=b.querySelector('.sparks');
   if(st==='done'&&!sk){let h='';for(let n=0;n<14;n++){const a=n/14*6.283+Math.random()*.5,rx=46+Math.random()*10,ry=38+Math.random()*14;h+=`<i style="left:${(50+Math.cos(a)*rx).toFixed(1)}%;top:${(48+Math.sin(a)*ry).toFixed(1)}%;--z:${(20+Math.random()*16).toFixed(0)};animation-delay:${(-Math.random()*3.2).toFixed(2)}s;animation-duration:${(2.6+Math.random()*1.8).toFixed(1)}s"></i>`}b.insertAdjacentHTML('beforeend','<span class="sparks">'+h+'</span>')}
   if(st!=='done'&&sk)sk.remove()});
  q('#hud').innerHTML=`<span>⭐ ${totalStars()}</span><span>🏆 ${trophies()}/9</span>`};
 const labBox=i=>{const l=q('#g'+i+' .lab').getBoundingClientRect(),m=pm.getBoundingClientRect(),k=K();return{l:(l.left-m.left)/k,t:(l.top-m.top)/k}};
 const picoAt=i=>{const lb=labBox(i);return{x:lb.l-PS*.06,y:lb.t+4-PS*.93}};
 const placePico=i=>{const p=picoAt(i);pos(pk,p.x,p.y,PS,PS);pk.style.transform=''};
 const scrollFor=i=>{const g=WM_GATES[i],k=K();return{x:Math.max(0,Math.min(pw.scrollWidth-pw.clientWidth,g.x*k-pw.clientWidth*.56)),y:Math.max(0,Math.min(pw.scrollHeight-pw.clientHeight,(g.f-g.h*.45)*k-pw.clientHeight/2))}};
 const focus=i=>{const s=scrollFor(i);pw.scrollLeft=s.x;pw.scrollTop=s.y};
 /* الطقس */
 const fill=(id,n,fn)=>{const e=q(id);for(let i=0;i<n;i++){const c=document.createElement('i');fn(c,i);e.appendChild(c)}};
 fill('#f_fly',3,c=>{c.textContent='🦋';c.style.left=rnd(5,85)+'%';c.style.top=rnd(35,80)+'%';c.style.animationDelay=-rnd(0,12)+'s';c.style.animationDuration=rnd(10,18)+'s'});
 fill('#f_bird',2,c=>{c.textContent='🕊️';c.style.top=rnd(6,26)+'%';c.style.animationDuration=rnd(20,34)+'s';c.style.animationDelay=-rnd(0,28)+'s'});
 fill('#f_dust',12,c=>{c.style.top=rnd(35,95)+'%';c.style.animationDuration=rnd(4,9)+'s';c.style.animationDelay=-rnd(0,9)+'s'});
 fill('#f_rain',8,c=>{c.style.left=rnd(-5,100)+'%';c.style.animationDuration=rnd(.9,1.5)+'s';c.style.animationDelay=-rnd(0,1.5)+'s'});
 fill('#f_night',8,c=>{c.style.left=rnd(2,96)+'%';c.style.top=rnd(2,48)+'%';c.style.animationDelay=-rnd(0,3)+'s';c.style.transform='scale('+rnd(.6,1.3)+')'});
 fill('#f_ff',7,c=>{c.style.left=rnd(3,95)+'%';c.style.top=rnd(25,92)+'%';c.style.animationDelay=-rnd(0,6)+'s';c.style.animationDuration=rnd(4,8)+'s'});
 fill('#f_snow',24,c=>{const s=rnd(3,7);c.style.width=c.style.height=s+'px';c.style.left=rnd(0,100)+'%';c.style.animationDuration=rnd(7,15)+'s';c.style.animationDelay=-rnd(0,15)+'s'});
 (()=>{const e=q('#f_cl');for(let i=0;i<5;i++){const b=document.createElement('b');b.style.cssText=`top:${rnd(2,22)}%;width:${rnd(26,42)}%;animation-duration:${rnd(70,120)}s;animation-delay:${-rnd(0,100)}s`;e.appendChild(b)}})();
 const CX=[378,994,1610,2226,2842,3458],sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const L={night:q('#f_night'),sun:q('#f_sun'),cl:q('#f_cl'),fly:q('#f_fly'),bird:q('#f_bird'),heat:q('#f_heat'),dust:q('#f_dust'),haze:q('#f_haze'),rain:q('#f_rain'),ff:q('#f_ff'),cold:q('#f_cold'),snow:q('#f_snow'),fog:q('#f_fog')};
 let raf=0;
 const wx=()=>{raf=0;if(!host.isConnected)return;const X=(pw.scrollLeft+pw.clientWidth/2)/K(),w=CX.map(c=>sm(1-Math.abs(X-c)/640)),[n,b,d,f,s,e]=w;
  L.sun.style.opacity=Math.min(1,n*.9+b+d*.9);L.cl.style.opacity=Math.min(1,n*.9+b*.7+d*.5+f*.3);L.fly.style.opacity=n;L.bird.style.opacity=b;
  L.heat.style.opacity=d;L.dust.style.opacity=d*.9;L.night.style.opacity=f;L.haze.style.opacity=f*.7;L.rain.style.opacity=f*.7;L.ff.style.opacity=f;
  L.cold.style.opacity=s*.9;L.snow.style.opacity=Math.min(1,s+e*.5);L.fog.style.opacity=Math.min(1,e*.95+s*.2);
  for(const k in L){const v=parseFloat(L[k].style.opacity)||0;L[k].classList.toggle('off',v<.02)}};
 pw.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(wx)},{passive:true});
 /* توفير الطاقة: نجمّد حركة الطقس الزخرفية بعد 15 ثانية دون لمس، وتعود فور اللمس */
 let idleT=null;const wake=()=>{host.classList.remove('idle');clearTimeout(idleT);idleT=setTimeout(()=>{if(host.isConnected)host.classList.add('idle')},15000)};
 ['pointerdown','touchstart','wheel'].forEach(ev=>host.addEventListener(ev,wake,{passive:true}));pw.addEventListener('scroll',wake,{passive:true});wake();
 /* بدء */
 let flying=false,skip=null,at=curOf();
 refresh(true);placePico(at);bub.textContent=msg();focus(at);wx();
 let lw=host.clientWidth,lh=host.clientHeight;window.onresize=()=>{if(!host.isConnected)return;const w=host.clientWidth,h=host.clientHeight;if(w===lw&&Math.abs(h-lh)<lh*.18)return;const k0=K(),cx=(pw.scrollLeft+pw.clientWidth/2)/k0,cy=(pw.scrollTop+pw.clientHeight/2)/k0;lw=w;lh=h;setK();const k1=K();pw.scrollLeft=cx*k1-pw.clientWidth/2;pw.scrollTop=cy*k1-pw.clientHeight/2;if(!flying)placePico(at);wx()};
 if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('far',!e.isIntersecting)),{root:pw,rootMargin:'200px'});R.querySelectorAll('.gate').forEach(g=>io.observe(g))}let touched=false;pw.addEventListener('touchstart',()=>{touched=true},{passive:true});pw.addEventListener('wheel',()=>{touched=true},{passive:true});const again=()=>{if(host.isConnected&&!flying){placePico(at);if(!touched)focus(at);wx()}};
 const firstVisit=!(PANO_EL.complete&&PANO_EL.naturalWidth);if(firstVisit){host.style.opacity='0';host.style.transition='none'}
 const reveal=()=>{if(!host.isConnected)return;placePico(at);if(!touched)focus(at);wx();if(firstVisit){void host.offsetWidth;host.style.transition='opacity .3s';requestAnimationFrame(()=>{host.style.opacity='1'})}};
 R.querySelectorAll('img').forEach(im=>{im.addEventListener('load',again)});setTimeout(again,150);
 Promise.all([...R.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve())).then(()=>requestAnimationFrame(reveal));setTimeout(()=>{if(host.style.opacity==='0')reveal()},1500);
 /* مشهد الطيران لمرة واحدة */
 if(hold){
  const H=hold;S.fx['f'+H]=1;save();at=H-1;placePico(H-1);focus(H-1);bub.textContent='🎉 أحسنت!';
  const tm=[];let done=false,rid=0;flying=true;
  const finish=()=>{if(done)return;done=true;tm.forEach(clearTimeout);cancelAnimationFrame(rid);skip=null;if(!host.isConnected)return;
   hold=0;refresh();at=curOf();placePico(at);pk.style.transform='';focus(at);wx();pimg.src=PICOI.land;bub.style.opacity=1;bub.textContent=msg();pk.classList.add('hop');
   setTimeout(()=>{if(host.isConnected)pimg.src=PICOI.stand},520);flying=false};
  skip=finish;
  tm.push(setTimeout(()=>{if(done)return;hold=0;refresh();},900));       // يزول القفل والضباب بنعومة
  tm.push(setTimeout(()=>{if(done||!host.isConnected)return;
   const a=picoAt(H-1),b=picoAt(H),dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),dur=Math.max(2600,Math.min(4400,dist*2.6)),arc=Math.max(110,dist*.12),dir=dx<0?-1:1,seq=['fly1','fly2','fly3','fly2'];
   const S0={x:pw.scrollLeft,y:pw.scrollTop},S1=scrollFor(H);let t0=0,last='';bub.style.opacity=0;
   const step=ts=>{if(done||!host.isConnected)return;if(!t0)t0=ts;const u=Math.min(1,(ts-t0)/dur),ee=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
    const x=dx*ee,y=dy*ee-Math.sin(Math.PI*ee)*arc;pk.style.transform=`translate3d(calc(var(--k)*${x}px),calc(var(--k)*${y}px),0) scale(${1+Math.sin(Math.PI*ee)*.12}) scaleX(${dir})`;
    const nm=u>.93?'land':seq[Math.floor((ts-t0)/105)%4];if(nm!==last){last=nm;pimg.src=PICOI[nm]}
    pw.scrollLeft=S0.x+(S1.x-S0.x)*ee;pw.scrollTop=S0.y+(S1.y-S0.y)*ee;
    if(u<1)rid=requestAnimationFrame(step);else{finish();jPlay(H)}};
   rid=requestAnimationFrame(step)},1700));
 }
}
function soon(){
 ctx=null;hdMap();const C=[['#ffe3e3','#e03131'],['#d0ebff','#1971c2'],['#d3f9d8','#2f9e44'],['#fff3bf','#e67700'],['#f3d9fa','#ae3ec9'],['#c5f6fa','#0c8599']];
 view('center',`<div class="res"><div class="cc0" style="width:calc(var(--s)*28);height:calc(var(--s)*28)">${PARROT}</div><h2 class="fr">Les Sons</h2><p>رحلة الأصوات</p>
  <div class="sons">${['a','o','i','u','e','é'].map((c,i)=>`<i style="--b:${C[i][0]};--c:${C[i][1]}">${c}</i>`).join('')}</div>
  <p>أحسنت على إنهاء رحلة الحروف! هذه الرحلة قيد التحضير وستبدأ قريبًا.</p>
  <button class="btn go" id="b1">العودة إلى الخريطة</button></div>`);
 $('#b1').onclick=()=>{sTap();world()};
}
