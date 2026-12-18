'use strict';
/* ===================== بناء الجولات ===================== */
function others(L,up,n,pool,hard){
 const cf=(up?CONF[L]:CONFL[L])||[];
 const c1=sh(cf).slice(0,hard?2:1);
 const pl=sh((pool||[]).filter(x=>x!==L&&!c1.includes(x)));
 const rest=sh(ALL.filter(x=>x!==L));
 return [...c1,...pl,...rest].filter((x,i,a)=>a.indexOf(x)===i).slice(0,n);
}
function pad3(sec){const out=sec.L.slice();const prev=SECS.slice(0,sec.i).flatMap(s=>s.L).reverse();let k=0;while(out.length<3&&k<prev.length)out.push(prev[k++]);while(out.length<3)out.push(pick(ALL.filter(x=>!out.includes(x))));return out}
function cyc(arr,n){const o=[];for(let i=0;i<n;i++)o.push(arr[i%arr.length]);return sh(o)}

function mkHear(L,up,n,cols,pool,hard,six){
 const opts=sh([L,...others(L,up,n-1,pool,hard)]),sty=sh([0,1,2,3,4,5]);
 return {t:'choice',kind:'hear',pill:null,L,say:D[L].sp,cols,oh:six?23:26,
  card:`<div class="hint">اسمع ثم اختر الحرف الذي سمعته</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:opts.map((x,k)=>({h:`<span class="lt3 fr stl${sty[k]%6}">${ld(x,up)}</span>`,ok:x===L,say:D[x].sp})),
  ans:Aa(L),sayAns:D[L].sp};
}
function mkCase(L,dir,pool){
 const toSmall=dir==='toSmall',opts=sh([L,...others(L,!toSmall,2,pool,true)]);
 return {t:'choice',kind:'case',L,say:D[L].sp,cols:3,oh:24,
  card:`<div class="hint">${toSmall?'اختر الحرف الصغير المطابق لهذا الحرف الكبير':'اختر الحرف الكبير المطابق لهذا الحرف الصغير'}</div><div class="inl"><div class="LL fr">${toSmall?L:D[L].l}</div>${SPB}</div>`,
  opts:opts.map(x=>({h:`<span class="lt3 fr">${toSmall?D[x].l:x}</span>`,ok:x===L,say:D[x].sp})),
  ans:`<span class="fr">${toSmall?L+' = '+D[L].l:D[L].l+' = '+L}</span>`,sayAns:D[L].sp};
}
function mkPic(L,up,n,caps,pool){
 const wrong=sh(others(L,up,n-1,pool,false));
 const opts=sh([L,...wrong]);
 return {t:'choice',kind:'pic',L,say:D[L].sp,cols:2,oh:caps?31:29,
  card:`<div class="hint">استمع إلى الحرف ثم اختر الصورة التي يبدأ اسمها به</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:opts.map(x=>({h:`<span class="oe">${img(x)}</span>${caps?`<small class="fr">${D[x].w}</small>`:''}`,ok:x===L,say:D[x].w})),
  ans:`${Aa(L)} <span class="fr">= ${D[L].w}</span>`,sayAns:D[L].w};
}
function mkPic2let(L,up,n,pool){
 const opts=sh([L,...others(L,up,n-1,pool,true)]);
 return {t:'choice',kind:'p2l',L,say:D[L].w,cols:2,oh:24,
  card:`<div class="hint">بأي حرف يبدأ اسم هذه الصورة؟</div><div class="inl"><div class="em">${img(L)}</div>${SPB}</div>`,
  opts:opts.map(x=>({h:`<span class="lt3 fr">${ld(x,up)}</span>`,ok:x===L})),
  ans:`<span class="fr">${D[L].w} ←</span> ${Aa(L)}`,sayAns:D[L].w};
}
function mkHearPic(L,pool){
 const opts=sh([L,...others(L,true,3,pool,false)]);
 return {t:'choice',kind:'hp',L,say:D[L].w,cols:2,oh:30,
  card:`<div class="hint">اسمع الكلمة ثم اختر صورتها</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:opts.map(x=>({h:`<span class="oe">${img(x)}</span>`,ok:x===L})),
  ans:`<span class="fr">${D[L].w}</span>`,sayAns:D[L].w};
}
function mkCloze(L,up,nopt,secLs){
 const it=D[L],w=up?it.w.toUpperCase():it.w.toLowerCase(),acc=(L==='E'||L==='I');
 let ls=[L,...secLs.filter(x=>x!==L)].slice(0,nopt);
 if(ls.length<nopt)ls.push(...others(L,up,nopt+2,[],false).filter(x=>!ls.includes(x)&&x!=='E'&&x!=='I').slice(0,nopt-ls.length));
 ls=sh(ls);
 const lab=x=>x===L&&acc?w[0]:ld(x,up);
 return {t:'choice',kind:'cloze',L,say:it.w,cols:nopt===4?2:3,oh:nopt===4?17:22,blank:w[0],rest:w.slice(1),arTr:it.ar,
  card:`<div class="em">${img(L)}</div><div class="inl"><div class="word fr"><span class="blank" id="bl">&nbsp;</span>${w.slice(1)}</div>${SPB}</div>`,
  opts:ls.map(x=>({h:`<span class="lt3 fr">${lab(x)}</span>`,ok:x===L,say:D[x].sp})),
  ans:`<span class="fr">${w}</span>`,sayAns:it.w};
}

const BUILD={
 learn:s=>s.L.map((L,k)=>({t:'learn',L,idx:k,n:s.L.length})),
 hunt:s=>s.L.map((L,k)=>({t:'hunt',L,up:k%2===0})),
 case:s=>{const l=s.L,l2=l[2]||l[1];return [mkCase(l[0],'toSmall',l),mkCase(l[1],'toBig',l),mkCase(l2,'toSmall',l),mkCase(l[0],'toBig',l),{t:'match',Ls:pad3(s)}]},
 hear:s=>cyc(s.L,6).map((L,k)=>mkHear(L,k%2===0,6,3,s.L,true,true)),
 pic:s=>cyc(s.L,6).map((L,k)=>mkPic(L,k%2===0,4,true,s.L)),
 cloze:s=>{const p=pad3(s);return [0,1,2,3,4,5].map(k=>{const L=s.L[k%s.L.length];return k<3?mkCloze(L,true,3,p):mkCloze(L,false,4,p)})},
 write:s=>s.L.flatMap(L=>[{t:'trace',L,g:L},{t:'trace',L,g:L.toLowerCase()}]),
 mem:s=>[{t:'mem',kind:'case',Ls:pad3(s)},{t:'mem',kind:'pic',Ls:pad3(s)}]
};

