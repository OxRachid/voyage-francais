'use strict';
/* ===== نافذة نبذة الرحلة وتعليمات المرافق (تُفتح بالضغط على بطاقة العنوان) ===== */
const INFO={
nature:{e:'🌿',t:'Alphabet Français',sub:'تعرّف على الحروف',
 intro:'في هذه الرحلة يتعرّف الطفل على حروف الأبجدية الفرنسية، واحدًا بعد الآخر: يرى شكل الحرف، ويسمع صوته، ويربطه بكلمة مألوفة تبدأ به. تتكوّن الرحلة من تسعة أقسام، وفي كل قسم ثمانية أنشطة قصيرة يليها اختبار صغير، فيتقدّم الطفل بخطوات صغيرة وثابتة.',
 tips:['<b>اجعل الجلسة قصيرة.</b> (10-20) دقيقة من التركيز أنفع من ساعة من التعب.','<b>اسمع معه ثم اطلب منه التكرار.</b> دعه يردّد الصوت بصوت عالٍ قبل أن يجيب.','<b>امدح الجهد لا النتيجة فقط.</b> الخطأ فرصة جديدة للمحاولة، فلا تُظهر انزعاجًا ولا تُصحّح بقسوة.','<b>أعد النشاط متى شئت.</b> التكرار الخفيف هو ما يرسّخ الحرف في الذاكرة.','*<b>أفضل طريقة للإتقان:</b> كرّر القسم الواحد خمسة أيام متتالية، بنشاطين أو ثلاثة كل يوم، قبل الانتقال إلى القسم التالي.']},
beach:{e:'🐚',t:'Les Sons',sub:'من الحروف إلى المقاطع',
 intro:'بعد معرفة الحروف، ينتقل الطفل إلى القراءة الحقيقية: يجمع الحرف الصامت مع الصوت ليكوّن مقطعًا مثل «ba» و«bo»، ثم يقرأ كلمات قصيرة. تتكوّن الرحلة من ستة أصوات، ولكل صوت تسعة أنشطة تقوده من الاستماع إلى القراءة.',
 tips:['<b>اجعل الجلسة قصيرة.</b> (10-20) دقيقة من التركيز أنفع من ساعة من التعب.','<b>ابدأ بالاستماع.</b> دعه يسمع المقطع أولًا، ثم يربطه بشكله المكتوب.','<b>اقرأ مقطعًا مقطعًا.</b> الكلمات المخترعة تُنطق بالمقاطع، فلا تستعجله في القراءة المتصلة.','<b>صحّح بهدوء.</b> أعد النطق الصحيح بصوت واضح ليسمعه، دون توبيخ ولا مقارنة بغيره.','*<b>أفضل طريقة للإتقان:</b> كرّر الصوت الواحد خمسة أيام متتالية، بنشاطين أو ثلاثة كل يوم، قبل الانتقال إلى الصوت التالي.']}};
function showInfo(env){const d=INFO[env],t=ETHEME[env];if(!d||!t)return;
 document.querySelector('.modal')?.remove();
 const m=document.createElement('div');m.className='modal imodal';
 m.innerHTML=`<div class="mbox ibox" style="--ea:${t.ea};--eb:${t.eb};--ed:${t.ed}"><div class="top" data-e="${d.e}"><h3 class="fr">${d.t}</h3><small>${d.sub}</small></div><div class="scr"><p class="intro">${d.intro}</p><h4>تعليمات للمرافق</h4><ol>${d.tips.map(x=>x[0]==='*'?`<li class="star">${x.slice(1)}</li>`:`<li>${x}</li>`).join('')}</ol><button class="snd" id="isn">🔊 الصوت متوقف؟ أعد تهيئته</button><pre class="slog" id="isl" hidden></pre></div><div class="ft"><button class="btn" id="icl">فهمت</button></div></div>`;
 document.body.appendChild(m);m.querySelector('#isn').onclick=()=>{audioReset('manual');const l=m.querySelector('#isl');l.hidden=false;l.textContent='تمت إعادة التهيئة ✓  '+audioStatus()+'\n'+ALOG.slice(-5).join('\n');setTimeout(()=>speak('Avion'),250)};
 m.querySelector('#icl').onclick=()=>{sTap();m.remove()};m.onclick=e=>{if(e.target===m)m.remove()}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tbn[data-info]');if(b){sTap();showInfo(b.dataset.info)}});
