'use strict';
/* ===================== حفظ التقدم ===================== */
const KEY='alphabet_francais_v1';
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1&&s.secs)return s}catch(e){}return {v:1,secs:{},weak:{}}}
let S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const tOpen=k=>!!(S.tu&&S.tu[k]);
const SS=id=>S.secs[id]||(S.secs[id]={acts:{},exam:null});
const AS=(sid,k)=>{const s=SS(sid);return s.acts[k]||(s.acts[k]={done:false,step:0,stars:0})};
const actsDone=sid=>ACTS.filter(a=>AS(sid,a.k).done).length;
const finOpen=()=>SECS.every((x,i)=>secDone(i))||tOpen('AF');
const finDone=()=>!!(S.final&&S.final.pass);
const secDone=i=>{const s=S.secs[SECS[i].id];return !!(s&&s.exam&&s.exam.pass)};
const unlocked=i=>i===0||secDone(i-1)||tOpen('A'+i);
const secStars=i=>{const n=ACTS.map(a=>AS(SECS[i].id,a.k).stars);return n.every(x=>x>0)?Math.max(1,Math.round(n.reduce((a,b)=>a+b,0)/n.length)):0};
const totalStars=()=>SECS.reduce((a,s)=>a+ACTS.reduce((b,x)=>b+AS(s.id,x.k).stars,0),0);
const trophies=()=>SECS.filter((s,i)=>secDone(i)).length;
function markWeak(L){S.weak[L]=Math.min(3,(S.weak[L]||0)+1);save()}
function markGood(L){if(S.weak[L]){S.weak[L]--;if(S.weak[L]<=0)delete S.weak[L];save()}}
const weakIn=si=>SECS.slice(0,si+1).flatMap(s=>s.L).filter(L=>S.weak[L]);


const PICOI={"fly1": "assets/pico/fly1.webp", "fly2": "assets/pico/fly2.webp", "fly3": "assets/pico/fly3.webp", "land": "assets/pico/land.webp", "stand": "assets/pico/stand.webp"};
const PARROT='<img class="pico" alt="" src="'+PICOI.stand+'">';
function islandSVG(c){return `<svg class="art" viewBox="0 0 160 110"><ellipse cx="80" cy="96" rx="74" ry="12" fill="#fff" opacity=".55"/><path d="M10 80C14 50 50 32 82 32C116 32 148 50 152 80C152 96 118 104 80 104C42 104 10 96 10 80Z" fill="${c.sand}"/><path d="M22 76C26 52 54 38 82 38C110 38 138 52 140 76C140 88 112 94 80 94C48 94 22 88 22 76Z" fill="${c.grass}"/><path d="M52 68C60 40 102 40 112 68Z" fill="${c.hill}"/><path d="M36 82Q40 62 34 44" stroke="${c.trunk}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M34 44C22 40 16 46 14 52C24 48 30 48 34 44ZM34 44C30 34 38 30 46 32C42 38 38 42 34 44ZM34 44C46 42 52 48 54 54C44 50 38 48 34 44Z" fill="${c.leaf}"/><path d="M126 82Q122 62 128 44" stroke="${c.trunk}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M128 44C140 40 146 46 148 52C138 48 132 48 128 44ZM128 44C132 34 124 30 116 32C120 38 124 42 128 44ZM128 44C116 42 110 48 108 54C118 50 124 48 128 44Z" fill="${c.leaf}"/><path d="M82 38V12" stroke="#495057" stroke-width="3" stroke-linecap="round"/><path d="M82 12L106 19L82 27Z" fill="${c.flag}"/></svg>`}
const ISL={open:{sand:'#ffe8a3',grass:'#69db7c',hill:'#40c057',trunk:'#8d5524',leaf:'#2f9e44',flag:'#e03131'},lock:{sand:'#f3d3d0',grass:'#d6a09b',hill:'#b8736d',trunk:'#8a5a55',leaf:'#a85d58',flag:'#c92a2a'},sons:{sand:'#ffe8a3',grass:'#b197fc',hill:'#845ef7',trunk:'#8d5524',leaf:'#7048e8',flag:'#e64980'},mini:{sand:'#f1f3f5',grass:'#dee2e6',hill:'#ced4da',trunk:'#adb5bd',leaf:'#adb5bd',flag:'#adb5bd'}};
/* الرحلات: كل رحلة تُفتح بإنهاء التي قبلها. لإضافة رحلة جديدة أضف عنصرًا هنا */
const JOURNEYS=[
 {id:'alpha',fr:'Alphabet Français',ar:'رحلة الحروف',built:true,total:()=>SECS.length+1,done:()=>SECS.filter((s,i)=>secDone(i)).length+(finDone()?1:0)},
 {id:'sons',fr:'Les Sons',ar:'رحلة الأصوات',built:true,total:()=>VOW.length+1,done:()=>VOW.filter((x,i)=>jsecDone(i)).length+(jfinDone()?1:0),sub:'a · o · i · u · e · é'},
 {id:'comp',fr:'Les Sons Composés',ar:'رحلة الأصوات المركبة',built:true,total:()=>SEC3.length,done:()=>SEC3.filter((s,i)=>cDone3(i)).length,sub:'gr · tr · pr · br · cr · dr · fr'},
 {id:'mots',fr:'Les Mots',ar:'رحلة الكلمات',built:false,total:()=>1,done:()=>0},
 {id:'phr',fr:'Les Phrases',ar:'رحلة الجمل',built:false,total:()=>1,done:()=>0}
];
const jDone=j=>JOURNEYS[j].built&&JOURNEYS[j].done()>=JOURNEYS[j].total();
const jOpen=j=>j===0||jDone(j-1)||tOpen('J'+j);

