'use strict';
/* ---- كلمات بسيطة ---- */
const VS={};['a','o','i','u','é'].forEach(v=>VS[v]={c:'',cs:'',v,t:v,ph:VINTRO[v]});
const SX=q=>SYM[q]||VS[q];
const WREAL='pa-pa ma-ma ta-ta na-na da-da ba-ba la-ma mo-to lo-to do-do co-co co-la so-fa la-va-bo mi-di ki-wi mi-ni ti-pi sa-la-mi do-mi-no ta-xi a-mi i-ci é-pi a-li-bi o-pé-ra ju-do tu-ba pu-ma tu-tu su-mo me-nu de-mi ve-nu te-nu ce-la de-ve-nu bé-bé vé-lo ca-fé té-lé pé-da-lo ci-né-ma ka-ra-té zé-bu';
const WORDS=WREAL.split(' ').map(x=>{const s=x.split('-');return {w:s.join(''),s}}).filter(o=>o.s.every(q=>SX(q))).map(o=>({...o,vi:Math.max(...o.s.map(q=>VOW.findIndex(z=>z.v===SX(q).v)))}));
const WM={};WORDS.forEach(w=>WM[w.w]=w);
function cw(x,big){const ch=String(x).split('').map(c=>`<b class="${/[aeiouéèêàâîôûù]/i.test(c)?'v':'c'}">${c}</b>`).join('');const n=String(x).length;return `<span class="cw fr" style="--cf:${big?(n<=4?13:n<=5?11:n<=6?9.5:8):(n<=4?10.2:n<=5?8.8:n<=6?7.6:6.4)}">${ch}</span>`}

const FIXS=w=>w.replace(/([aeiouéy])s(?=[aeiouéy])/g,'$1ss');
const WSP={aca:'a|ka',ugu:'u|ju',jucu:'ju|su',kuci:'ku|si'};
const wsay=w=>{if(!w.ps)return w.w;if(WSP[w.w])return WSP[w.w];const sl=w.s||(WM[w.w]&&WM[w.w].s);if(sl&&sl.length>1)return sl.map(t=>(SX(t)||{}).ph||t).join('|');return FIXS(w.w)};
const CSOK=['b','c','d','f','g','j','k','l','m','n','p','r','s','t','v','z'];
const BLW=/^(cac|kak|pip|pop|pup|ziz|pét|pet|put|cul|cuc|con|bit)/;
function genPseudo(vi,c,pat){
 const v=VOW[vi].v,nf=VOW.slice(0,vi+1).map(x=>x.v).filter(x=>x!=='e');
 c=c||pick(CSOK.filter(x=>SYM[x+v]));
 const own=SYM[c+v];if(!own)return null;let sy2;
 if(c==='w'||c==='y'){if(v==='e')return null;sy2=[own,own]}
 else{
  const pats=v==='e'?['M']:['S','S','V','M','M','R'];pat=pat||pick(pats);
  const cs2=CSOK.filter(x=>x!==c&&nf.some(w=>SYM[x+w]));if(!cs2.length)return null;
  const c2=pick(cs2),w2=pick(nf.filter(w=>SYM[c2+w])),o2=SYM[c2+w2];
  if(pat==='S'&&v!=='e')sy2=[own,own];
  else if(pat==='V'&&VS[v])sy2=[VS[v],own];
  else if(pat==='R'&&v!=='e')sy2=[o2,own];
  else sy2=[own,o2];
 }
 const w=sy2.map(s=>s.t).join('');if(BLW.test(w))return null;
 const o={w,s:sy2.map(s=>s.t),vi,ps:1,cov:c};WM[w]=WM[w]||o;return o;
}
function wordsFor(vi,n){
 const out=sh(WORDS.filter(w=>w.vi===vi)).slice(0,Math.min(3,n));let g=0;
 while(out.length<n&&g++<120){const w=genPseudo(vi);if(w&&!out.some(o=>o.w===w.w)&&!WORDS.some(o=>o.w===w.w))out.push(w)}
 return sh(out);
}
function wDistract(w,vl,n){
 const syls=w.s.map(SX),key=a=>a.map(s=>s.ph).join('|'),seen=new Set([key(syls)]),pool=vl.flatMap(v=>SYL[v]);
 const same=s=>s.cs?pool.filter(x=>x.v===s.v&&x.c!==s.c&&x.c!=='h'):[];
 const singles=[],alls=[];
 syls.forEach((s,i)=>{const sm=same(s),cf=sm.filter(x=>(CC[s.c]||[]).includes(x.c));[...sh(cf),...sh(sm).slice(0,4)].forEach(x=>{const a=syls.slice();a[i]=x;singles.push(a)})});
 for(let r=0;r<6;r++){const m={};alls.push(syls.map(s=>{if(!s.cs)return s;const sm=same(s);return m[s.t]||(m[s.t]=sm.length?pick(sm):s)}))}
 const out=[],take=L=>{for(const a of L){const k=key(a);if(!seen.has(k)){seen.add(k);{const ww=a.map(s=>s.t).join('');WM[ww]=WM[ww]||{w:ww,s:a.map(s=>s.t)};out.push(ww)}return true}}return false};
 take(sh(singles));take(sh(alls));let g=0;while(out.length<n&&g++<20){take(sh(singles))||take(sh(alls))}
 return out.slice(0,n);
}
function mkWHear(w,vi){
 const ds=wDistract(w,vis(vi),3),opts=sh([w.w,...ds]);
 return {t:'choice',kind:'whear',L:w.w,say:wsay(w),cols:2,oh:22,
  card:`<div class="hint">اسمع ثم اختر الكلمة التي سمعتها</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:opts.map(x=>({h:`${cw(x)}`,ok:x===w.w})),ans:`${cw(w.w)}`,sayAns:wsay(w)};
}
function mkWMiss(w,vi){
 const idx=w.s.map((q,i)=>i).filter(i=>SX(w.s[i]).cs),k=pick(idx),m=SX(w.s[k]),vl=vis(vi);
 const opts=sh([m,...synDistract(m,3,vl)]);
 return {t:'choice',kind:'wmiss',L:w.w,say:wsay(w),cols:2,oh:17,fill:sy(m,false),
  card:`<div class="hint">اسمع الكلمة ثم أكمل المقطع الناقص</div><div class="wrow fr">${w.s.map((q,i)=>i===k?`<span class="wsy q" id="bl">؟</span>`:`<span class="wsy">${sy(SX(q),false)}</span>`).join('')}</div><div class="inl"><span class="em">🎧</span>${SPB}</div>`,
  opts:opts.map(x=>({h:`<span class="lt3 fr sy3">${sy(x,false)}</span>`,ok:x===m})),ans:`${cw(w.w)}`,sayAns:wsay(w)};
}
function mkWBuild(w,vi){
 const seq=w.s.map(SX),vl=vis(vi),ds=[];
 for(const s of sh(vl.flatMap(v=>SYL[v]).filter(x=>x.c!=='h'&&seq.some(q=>q.v===x.v)))){if(ds.length>=2)break;if(!seq.some(q=>q.ph===s.ph)&&!ds.some(q=>q.ph===s.ph))ds.push(s)}
 return {t:'strain',seq,opts:sh([...seq,...ds]),L:w.w,word:wsay(w),tx:'استمع إلى الكلمة ثم رتّب مقاطعها'};
}
function mkSLink(vi,kind){
 const vl=kind==='mix'?vis(vi):[VOW[vi].v],base=sh(vl.flatMap(v=>SYL[v]).filter(s=>s.c!=='h')),out=[base[0]];
 const cf=base.filter(x=>x.v===out[0].v&&(CC[out[0].c]||[]).includes(x.c)&&x.ph!==out[0].ph);if(cf.length)out.push(cf[0]);
 for(const s of base){if(out.length>=4)break;if(!out.some(o=>o.ph===s.ph))out.push(s)}
 return {t:'slink',L:out[0].t,tx:'اضغط 🔊 ثم اضغط على المقطع الذي سمعته',items:out.map(s=>({id:s.t,h:sy(s,false),say:s.ph}))};
}
function mkWLink(vi){
 const ws=wordsFor(vi,4);
 return {t:'slink',L:ws[0].w,tx:'اضغط 🔊 ثم اضغط على الكلمة التي سمعتها',items:ws.map(w=>({id:w.w,h:`${cw(w.w)}`,say:wsay(w)}))};
}
function mkReadGen(vi,T,all){
 const V=all?VOW.map(x=>x.v):[VOW[vi].v],nf=(all?VOW:VOW.slice(0,vi+1)).map(x=>x.v).filter(x=>x!=='e'),seen=new Set(),ws=[];
 const CL=['b','c','d','f','g','j','k','l','m','n','p','r','s','t','v','w','y','z'];
 const oth=ex=>{const cs=CSOK.filter(x=>x!==ex&&nf.some(w=>SYM[x+w]));const c2=pick(cs),w2=pick(nf.filter(w=>SYM[c2+w]));return SYM[c2+w2]};
 const mk=(c,pos)=>{const v=pick(V.filter(x=>SYM[c+x]));if(!v)return null;const own=SYM[c+v];let sy;
  if(c==='w'||c==='y'){if(pos!=='dbl'||v==='e')return null;sy=[own,own]}
  else if(pos==='start')sy=[own,oth(c)];
  else if(pos==='end'){if(v==='e')return null;sy=[oth(c),own]}
  else if(pos==='vcv'){if(v==='e')return null;const vv=pick(nf.filter(x=>VS[x]));if(!vv)return null;sy=[VS[vv],own]}
  else{if(v==='e'&&false)return null;sy=[own,own]}
  const w=sy.map(q=>q.t).join('');if(w.length>4||BLW.test(w)||seen.has(w)||WORDS.some(o=>o.w===w))return null;
  seen.add(w);const o={w,s:sy.map(q=>q.t),vi,ps:1,cov:c,pos};WM[w]=WM[w]||o;return o};
 const POS=['vcv','end','start','dbl'],cons=CL.filter(c=>V.some(v=>SYM[c+v]));
 let pass=0,guard=0;
 const nreal=Math.min(6,Math.round(T/12));
 while(ws.length<T-nreal&&guard++<40){
  sh(cons.slice()).forEach((c,ci)=>{if(ws.length>=T-nreal)return;const start=(ci+pass)%POS.length;for(let t=0;t<POS.length;t++){const pos=POS[(start+t)%POS.length];for(let k=0;k<12;k++){const w=mk(c,pos);if(w){ws.push(w);return}}}});
  pass++;
 }
 const real=sh(WORDS.filter(w=>(all||w.vi===vi)&&w.w.length<=4)).slice(0,nreal).map(w=>({...w,cov:w.w[0]}));
 const all2=sh(ws).concat(real);
 const order=sh([...new Set(all2.map(w=>w.cov))]),ix=c=>order.indexOf(c);
 all2.sort((a,b)=>ix(a.cov)-ix(b.cov)||Math.random()-.5);
 const pages=[];for(let i=0;i<all2.length;i+=8)pages.push(all2.slice(i,i+8));
 return {t:'sread',vi,L:V[0],pages};
}
function mkSRead(vi,big){return mkReadGen(vi,big?80:24,false)}
function mkWMem(vi){const ws=wordsFor(vi,3);const cards=ws.flatMap(w=>[{p:w.w,h:cw(w.w),say:wsay(w)},{p:w.w,h:'<span class="spk">🔊</span>',say:wsay(w)}]);return {t:'smem',kind:'snd',wm:1,Ss:ws.map(w=>w.w),cards,task:'اقلب بطاقتين: الكلمة مع صوتها',L:ws[0].w}}
function wRounds(vi,types,ws){return types.map((ty,k)=>{const w=ws[k%ws.length];return ty==='whear'?mkWHear(w,vi):ty==='wmiss'?mkWMiss(w,vi):ty==='wlink'?mkWLink(vi):ty==='wmem'?mkWMem(vi):mkWBuild(w.s.length===2?w:(ws.find(x=>x.s.length===2)||w),vi)})}
const JB={
 learn:vi=>{const d=deck(vi),pages=Math.ceil(d.length/6),per=Math.ceil(d.length/pages),r=[{t:'slearn',kind:'intro',vi}];for(let p=0;p<pages;p++)r.push({t:'slearn',kind:'page',vi,list:d.slice(p*per,(p+1)*per)});return r},
 build:vi=>sh(deck(vi).filter(s=>s.c!=='h')).slice(0,8).map(mkSBuild),
 hear:vi=>{const vl=vis(vi);return sh(deck(vi)).slice(0,8).map((s,k)=>mkSHear(s,vl,k%3===2))},
 hunt:vi=>sh(deck(vi).filter(s=>s.c!=='h')).slice(0,6).map(s=>({t:'shunt',s,vl:vis(vi),L:s.t})),
 train:vi=>[0,1,2,3,4].map(()=>mkSTrain(vi,false)),
 link:vi=>[mkSLink(vi,'own'),mkSLink(vi,'own'),mkSLink(vi,'mix')],
 words:vi=>[...wRounds(vi,['whear','wmiss','wbuild','wlink','wmem','whear','wmiss','wbuild','wlink','whear'],wordsFor(vi,10))],
 read:vi=>[mkSRead(vi,true)],
 mem:vi=>{const sp=new Set(),d=sh(deck(vi).filter(s=>s.c!=='h')).filter(s=>!sp.has(s.ph)&&sp.add(s.ph));return [{t:'smem',kind:'snd',Ss:d.slice(0,3)},{t:'smem',kind:'case',Ss:d.slice(3,6)},mkWMem(vi),mkWMem(vi)]}
};

