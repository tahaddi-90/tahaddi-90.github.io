// Two extra tabs for the page: Kegel training, and breathing work for the pelvic muscles. No camera.
{
const $=i=>document.getElementById(i),B=document.body;{const old=anat;anat=(cv,b,f)=>window.Anat?Anat.pelvis(cv,b,f):old(cv,b,f)}
// one step: [seconds, word, breath 0-1, floor -0.35..1, move 0-1, sound]
const IN=(t,m=0)=>[t,'شهيق، أرخِ',1,-.3,m,'in'],OUT=(t,m=0)=>[t,'زفير، بلا شد',0,0,m,'out'],PULL=(t,w='شد واسحب للأعلى',m=0)=>[t,w,0,1,m,'on'],REL=(t,w='أرخِ تماماً')=>[t,w,.5,0,0,'off'],EX=(t,m=0)=>[t,'زفير واسحب',0,.8,m,'on'];
const X={
long:{d:'lie',n:'الشد الطويل',f:'قوة وتحمّل',h:'اسحب العضلة للداخل والأعلى واثبت، مع تنفس عادي. ثم أرخِها بالكامل.',x:'حبس النفس، أو شد البطن والأرداف.',c:h=>[PULL(h,'شد واثبت'),REL(Math.max(4,h))],r:w=>w<3?8:10},
quick:{d:'lie',n:'الشد السريع',f:'سرعة وتحكم',h:'شدة قوية لثانية واحدة، ثم ارتخاء كامل قبل الشدة التالية.',x:'الشد التالي قبل اكتمال الارتخاء.',c:()=>[PULL(1,'شد'),REL(4,'أرخِ')],r:w=>w<3?8:10},
lift:{d:'lie',n:'المصعد',f:'تحكم في درجة الشد',h:'تخيّل مصعداً: ارفع العضلة طابقاً بعد طابق حتى الثالث، ثم انزل بنفس الهدوء.',x:'القفز للشد الكامل من أول مرة.',c:()=>[[2,'الطابق 1',.3,.33,0,'on'],[2,'الطابق 2',.3,.66,0,'on'],[2,'الطابق 3',.3,1,0,'on'],[2,'انزل للثاني',.4,.66,0,'off'],[2,'انزل للأول',.4,.33,0,'off'],REL(5)],r:w=>w<3?4:6},
exh:{d:'lie',n:'الشد مع الزفير',f:'ربط العضلة بالتنفس',h:'أرخِ مع الشهيق. ومع الزفير اسحب للأعلى بهدوء.',x:'العكس: الشد مع الشهيق.',c:()=>[IN(4),EX(5)],r:w=>w<3?6:8},
br:{n:'تنفس الحجاب الحاجز',d:'lie',f:'الحجاب الحاجز وقاع الحوض',h:'على ظهرك، يد على البطن. الشهيق من الأنف يرفع البطن وينزل قاع الحوض وحده. الزفير من الفم يعيده.',x:'رفع الصدر والكتفين بدل البطن.',c:()=>[IN(4),OUT(6)],r:()=>6},
open:{n:'الإرخاء الكامل',d:'child',f:'إطالة قاع الحوض',h:'مع الشهيق دع العضلة تنفتح وتنزل وحدها. مع الزفير أبقِها مرتخية. هنا لا شد ولا ضغط.',x:'الدفع للأسفل كأنك في الحمام. المطلوب إرخاء فقط.',c:()=>[[5,'شهيق، افتح بلا ضغط',1,-.35,0,'in'],[5,'زفير، ابقَ مرتخياً',0,-.2,0,'out']],r:()=>6},
low:{n:'سحب أسفل البطن',d:'lie',f:'قاع الحوض وعمق البطن',h:'مع الزفير اسحب قاع الحوض للأعلى وأسفل البطن للداخل بلطف، كأنك تغلق سحّاب بنطال.',x:'نفخ البطن أو رفع الظهر.',c:()=>[IN(4),EX(5)],r:()=>8},
tilt:{n:'ميلان الحوض',d:'tilt',f:'أسفل البطن وأسفل الظهر',h:'مع الزفير ألصق أسفل ظهرك بالأرض، ومع الشهيق عُد إلى الوضع العادي.',x:'رفع الورك عن الأرض.',c:()=>[IN(4),EX(4,1)],r:()=>8},
brg:{n:'جسر الورك مع النفس',d:'bridge',f:'الأرداف وقاع الحوض',h:'مع الزفير اسحب قاع الحوض وارفع الورك. مع الشهيق انزل وأرخِ.',x:'تقويس أسفل الظهر، أو حبس النفس في الأعلى.',c:()=>[IN(4),EX(5,1)],r:()=>8},
cat:{n:'القطة والبقرة مع النفس',d:'cat',f:'مرونة الظهر والحوض',h:'مع الشهيق أنزل البطن وارفع الرأس وافتح الحوض. مع الزفير قوّس الظهر واسحب.',x:'السرعة.',c:()=>[IN(4,1),EX(4,0)],r:()=>6},
fly:{n:'فتح الوركين جلوساً',d:'kfly',f:'الورك وداخل الفخذ وقاع الحوض',h:'اجلس ويداك خلفك وباطن القدمين متلاصقان. مع الشهيق افتح الركبتين وأرخِ. مع الزفير اجمعهما واسحب قاع الحوض.',x:'دفع الركبتين باليد أو النزول بقوة.',c:()=>[IN(4,1),EX(4,0)],r:()=>8},
wind:{n:'تدوير الوركين جلوساً',d:'kwind',f:'دوران الورك ومرونة الحوض',h:'اجلس ويداك خلفك والقدمان متباعدتان. أنزل الركبتين معاً لجهة، ثم للجهة الثانية، ببطء وبلا شد.',x:'السرعة، أو رفع اليدين عن الأرض.',c:()=>[[4,'زفير، للجهة الأولى',0,0,0,'out'],[4,'شهيق، للجهة الثانية',1,-.2,1,'in']],r:()=>8},
crab:{n:'جسر الجلوس',d:'kcrab',f:'الأرداف وقاع الحوض والكتف',h:'اجلس ويداك خلفك وقدماك على الأرض. مع الزفير اسحب قاع الحوض وارفع الورك. مع الشهيق اجلس وأرخِ.',x:'ألم في الرسغ أو الكتف؟ استبدله بجسر الورك على الظهر.',c:()=>[IN(4),EX(4,1)],r:()=>8}};
const KS=[['long','quick'],['lift','quick'],['exh','long']],HS=['br','open','low','tilt','brg','cat','fly','wind','crab'],CH=['br','fly','wind','crab','long','quick','open'];
// extra mannequin poses, same skeleton as the main exercises
const D=Demo.D,two=(p,x,y,z)=>({...p,hl:[x,y,z],hr:[x,y,-z]}),b0=D.bridge.P[0],belly={...b0,hr:[-.16,.27,-.05],hl:[.03,.04,.3]};
D.lie={yaw:.45,t:4,ep:[-.2,0,1],kp:[0,1,0],P:[belly,{...belly,hr:[-.16,.29,-.05]}]};
D.tilt={...D.bridge,box:null,P:[{...b0,M:[-.25,.17,0]},{...b0,H:[0,.15,0],M:[-.24,.09,0]}]};
const ch=two({H:[-.5,.3,0],S:[-.05,.2,0],hd:[.2,.12,0],fl:[-.7,.06,.13],fr:[-.7,.06,-.13]},.48,.04,.2);
D.child={yaw:.4,t:4,toe:'d',ep:[0,.3,1],kp:[1,.1,.3],P:[ch,{...ch,M:[-.27,.32,0]}]};
const sit=two({H:[-.1,.12,0],S:[-.27,.585,0]},-.42,.04,.24),wide={...sit,fl:[.44,.07,.27],fr:[.44,.07,-.27]};
D.kfly={yaw:.95,t:4,ep:[-1,0,.2],kp:[.1,1,.2],P:[{...sit,fl:[.38,.07,.045],fr:[.38,.07,-.045],kpl:[.1,1,.15],kpr:[.1,1,-.15]},{...sit,fl:[.38,.07,.045],fr:[.38,.07,-.045],kpl:[0,.12,1],kpr:[0,.12,-1]}]};
D.kwind={yaw:.95,t:4,ep:[-1,0,.2],kp:[0,1,0],P:[{...wide,hz:[0,-.10,.99],kpl:[.1,.45,-1],kpr:[.1,.1,-1]},{...wide,hz:[0,.10,.99],kpl:[.1,.1,1],kpr:[.1,.45,1]}]};
D.kcrab={yaw:.45,t:4,ep:[-1,0,.2],kp:[0,1,0],P:[two({H:[.02,.13,0],S:[-.20,.58,0],fl:[.47,.07,.13],fr:[.47,.07,-.13]},-.40,.04,.22),two({H:[.05,.47,0],S:[-.44,.565,0],hd:[-.67,.69,0],fl:[.47,.07,.13],fr:[.47,.07,-.13]},-.40,.04,.22)]};
// saved next to the challenge log, so the page's backup text covers it too
const LS='p90-data',all=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch{return{}}};
let S={hold:3,tot:0,sex:'m',voice:true,log:{},...(all().kg||{})};
const save=()=>{try{localStorage.setItem(LS,JSON.stringify({...all(),kg:S}));return true}catch{return false}};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),ago=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return iso(d)};
const today=()=>S.log[ago(0)]||{k:0,h:0},week=()=>Math.min(12,Math.floor(S.tot/21)+1),hold=w=>Math.min(10,S.hold+Math.floor((w-1)/2)),mm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const row=k=>{let n=0,i=S.log[ago(0)]?.[k]?0:1;while(S.log[ago(i)]?.[k]){n++;i++}return n},sum=k=>Object.values(S.log).reduce((a,v)=>a+(v[k]||0),0),days=k=>Object.values(S.log).filter(v=>v[k]).length;
const cyc=k=>X[k].c(hold(week())),reps=k=>X[k].r(week());
const build=ks=>{const a=[];for(const k of ks){a.push({k,s:[6,X[k].d?'خذ الوضعية':'استعد',.3,0,0,'off'],r:0});for(let i=1;i<=reps(k);i++)for(const s of cyc(k))a.push({k,s,r:i})}return a},secs=a=>a.reduce((x,v)=>x+v.s[0],0);

document.head.insertAdjacentHTML('beforeend',`<style>
#tabs{position:sticky;top:0;z-index:20;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:8px max(5vw,10px);background:var(--bg);border-bottom:1px solid var(--line)}
#tabs button{background:var(--soft);color:var(--ink);padding:6px 4px;font-size:15px}#tabs [aria-selected=true]{background:var(--red);color:#fff}
.kv h1{font-size:clamp(30px,5vw,46px)}.kv .hero .in{grid-template-columns:minmax(0,1fr)}.kv .big{unicode-bidi:isolate}
.kv .hero .row{margin-top:14px}.sess{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:16px;max-width:620px}
.hero .sess button{padding:10px 6px;line-height:1.4}.sess small{display:block;font-weight:400}.hero .sess .ok{background:#1b1210;color:#fff}
.pick{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 18px}.pick button{background:var(--bg);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--mut)}.pick [aria-pressed=true]{background:var(--red);color:#fff;box-shadow:none}
.kv .ex article{padding-bottom:6px}.duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.kv .ex canvas{height:200px}html .kv .ex canvas[data-pose],html #kpic #kpose,html #chp{background:radial-gradient(ellipse at 50% 45%,#143243,#07131b 75%)!important;border-radius:14px}.kv .ex .duo{grid-template-columns:1fr}.kv .ex .duo canvas[data-pose]{height:240px}.kv .ex .duo canvas[data-an]{height:150px}#kpic #kan{background:linear-gradient(#eef4f6,#d9e5e9)!important;border-radius:14px}#kpic{gap:6px}#chp{display:block;width:100%;height:300px;margin:12px 0 6px}.ch21{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;max-width:460px;margin:12px 0}.ch21 i{border-radius:8px;background:var(--bg);text-align:center;padding:6px 0;font-size:14px;font-style:normal}.ch21 .ok{background:var(--red);color:#fff}.ch21 .cur{outline:3px solid var(--ink);outline-offset:1px}.cue{text-align:center;font-weight:600;min-height:27px}.kv .ex button{margin-top:auto;align-self:start}
.kv ol,.kv ul{padding-inline-start:22px;margin:0 0 12px;max-width:65ch}.kv li{margin-bottom:6px}
.wks{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;max-width:620px}.wks div,.cal i{border-radius:8px;background:var(--bg);text-align:center;padding:5px 0;font-size:14px;font-style:normal}.wks b{display:block}.wks .ok,.cal .ok{background:var(--red);color:#fff}.wks .cur,.cal .cur{outline:3px solid var(--ink);outline-offset:1px}
.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;max-width:460px}.cal .half{background:light-dark(#f3a492,#7c3323);color:var(--ink)}
#kl{position:fixed;inset:0;z-index:60;background:#d0341a;color:#fff;display:flex;flex-direction:column;text-align:center}#kl[hidden]{display:none}
#kpic{flex:1;min-height:0;background:#fff;display:grid;grid-auto-rows:minmax(0,1fr)}#kpic canvas{width:100%;height:100%;display:block}#kpic canvas[hidden]{display:none}
#kl.rest{background:#1b1210}#kinfo{padding:10px 14px 0}#kword{font:800 clamp(26px,7vw,40px)/1.4 Alexandria,Tahoma,sans-serif}#ksec{font:800 64px/1.1 Alexandria,Tahoma,sans-serif;display:block}
#kbar{height:8px;background:rgba(255,255,255,.3);margin:10px 0 0}#kbar i{display:block;height:100%;width:0;background:#fff}
#kctl{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:12px}#kctl button{background:#fff;color:#1b1210}
@media(min-aspect-ratio:1/1){#kpic{grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}}
</style>`);
const v=document.createElement('div');v.id='vmain';[...B.children].filter(e=>!/SCRIPT|STYLE/.test(e.tagName)).forEach(e=>v.append(e));B.prepend(v);
const card=k=>{const e=X[k];return `<article><h3>${e.n}</h3><div class="${e.d?'duo':''}">${e.d?`<canvas data-pose="${k}" role="img" aria-label="نموذج متحرك: ${e.n}"></canvas>`:''}<canvas data-an="${k}" role="img" aria-label="رسم متحرك للحجاب الحاجز وقاع الحوض أثناء ${e.n}"></canvas></div><p class="cue" data-cue="${k}"></p><p><strong>يعمل على:</strong> ${e.f}.</p><p>${e.h}</p><p><strong>خطأ شائع:</strong> ${e.x}</p><p class="goal" data-goal="${k}"></p><button data-try="${k}">جرّبه وحده</button></article>`};
v.insertAdjacentHTML('afterend',`<div id="vkg" class="kv" hidden>
<header class="band hero"><div class="in"><div><h1 id="kt"></h1><p id="kp" style="font-size:19px;margin-top:8px"></p><div class="sess" id="ks"></div><p id="km" role="status" style="margin-top:12px;min-height:26px"></p></div></div></header>
<section class="band"><div class="in"><h2>تحدي الصباح: 21 يوماً</h2><p>حصة واحدة كل صباح: تنفس، حركات ورك جلوساً، جسر، ثم كيغل. اتبع المجسم والصوت خطوة بخطوة. تُحسب أيضاً حصة كيغل.</p><canvas id="chp" role="img" aria-label="مجسم شفاف يعمل حركات التحدي والحوض يضيء مع الشد"></canvas><p class="cue" id="chc"></p><div class="ch21" id="ch"></div><button id="cgo"></button><p id="cm" role="status" style="margin-top:12px;min-height:26px"></p><p class="mut">21 يوماً لبناء العادة. قوة العضلة تحتاج عادة من 3 إلى 6 أشهر. إذا فاتك يوم تكمل من مكانك.</p></div></section>
<section class="band soft"><div class="in"><h2>اضبط بدايتك</h2><p>شد مرة واحدة وعدّ وأنت تتنفس. اختر آخر ثانية بقي فيها الشد قوياً.</p><div class="pick" id="kh"></div>
<h3>كيف تجد العضلة</h3><div class="pick" id="kx"><button data-x="m">رجل</button><button data-x="f">امرأة</button></div><ol id="kfind"></ol><p>لا تتمرّن أثناء التبول. التخيّل يكفي.</p></div></section>
<section class="band"><div class="in"><h2>تمارين كيغل</h2><p>الحوض يضيء مع الشد ويهدأ مع الارتخاء. وفي الرسم تحته، الخط الأحمر هو قاع الحوض: يرتفع ثم ينزل.</p><div class="ex">${Object.keys(X).slice(0,4).map(card).join('')}</div></div></section>
<section class="band soft"><div class="in"><h2>متابعتك في كيغل</h2><div class="stat" id="kst"></div><p>كل 21 حصة تنقلك أسبوعاً. إذا فاتك يوم تكمل من مكانك.</p><div class="wks" id="kw"></div><p class="mut" style="margin-top:12px">الرقم هو ثواني الشد الطويل. الفرق يحتاج عادة عدة أسابيع، وأفضل نتيجة بعد 3 إلى 6 أشهر. أكثر من 3 حصص في اليوم يتعب العضلة ولا يسرّع النتيجة.</p></div></section>
<section class="band"><div class="in" data-warn></div></section></div>
<div id="vhw" class="kv" hidden>
<header class="band hero"><div class="in"><div><h1>الحوض والتنفس</h1><p style="font-size:19px;margin-top:8px" id="hp"></p><div class="row"><button id="hgo">ابدأ الحصة</button></div><p id="hm" role="status" style="margin-top:12px;min-height:26px"></p></div></div></header>
<section class="band soft"><div class="in"><h2>الفكرة في ثلاث كلمات</h2><p><strong>شهيق:</strong> الحجاب الحاجز ينزل، والبطن يرتفع، وقاع الحوض يرتخي وينزل وحده.</p><p><strong>زفير وسحب:</strong> الحجاب يصعد، وأنت تسحب قاع الحوض للداخل والأعلى بلطف.</p><p><strong>بلا ضغط:</strong> لا تدفع للأسفل أبداً ولا تحبس نفسك. العضلة القوية هي التي تعرف كيف ترتخي أيضاً.</p></div></section>
<section class="band"><div class="in"><h2>تمارين عضلات الحوض</h2><p>النموذج يريك الوضعية، والرسم تحته يريك ما يحدث في الداخل.</p><div class="ex">${HS.map(card).join('')}</div></div></section>
<section class="band soft"><div class="in"><h2>متابعتك في الحوض</h2><div class="stat" id="hst"></div><h3 style="margin-bottom:10px">آخر 28 يوماً</h3><div class="cal" id="hc"></div><p class="mut" style="margin-top:12px">الأحمر يوم أنجزت فيه حصة الحوض. حصة واحدة في اليوم تكفي.</p></div></section>
<section class="band"><div class="in" data-warn></div></section></div>
<div id="kl" role="dialog" aria-label="حصة موجّهة" hidden><div id="kpic"><canvas id="kpose" role="img" aria-label="الوضعية"></canvas><canvas id="kan" role="img" aria-label="حركة الحجاب الحاجز وقاع الحوض"></canvas></div><div id="kinfo"><div id="kname"></div><div id="kword"></div><span id="ksec"></span></div><div id="kbar"><i></i></div><div id="kctl"><button id="kpause">إيقاف مؤقت</button><button id="kskip">التمرين التالي</button><button id="kvoice"></button><button id="kclose">إنهاء</button></div></div>`);
v.insertAdjacentHTML('beforebegin','<div id="tabs" role="tablist" aria-label="أقسام الصفحة"><button role="tab" data-v="vmain">تحدي 90</button><button role="tab" data-v="vkg">كيغل</button><button role="tab" data-v="vhw">الحوض والتنفس</button></div>');
document.querySelectorAll('[data-warn]').forEach(e=>e.innerHTML=`<h2>متى تتوقف وتسأل طبيباً</h2><ul><li>ألم في الحوض، أو عند التبول أو الجماع. قد تكون العضلة مشدودة أصلاً، والشد يزيدها.</li><li>صعوبة في التبول، أو دم في البول.</li><li>بعد عملية في الحوض أو البروستاتا، أو مع قسطرة، أو في الحمل وبعد الولادة: ابدأ بموافقة الطبيب.</li></ul><p class="mut">تمارين عامة وليست علاجاً. طريقة كيغل مبنية على إرشادات <a style="color:inherit" href="https://www.niddk.nih.gov/health-information/urologic-diseases/kegel-exercises" target="_blank" rel="noopener">NIDDK</a> و<a style="color:inherit" href="https://gloshospitals.nhs.uk/your-visit/patient-information-leaflets/pelvic-floor-exercises-men" target="_blank" rel="noopener">NHS</a>.</p>`);

function ui(){const w=week(),t=today(),h=hold(w);
 $('kt').textContent=S.tot>=252?'أكملت خطة كيغل':'كيغل: الأسبوع '+w+' من 12';
 $('kp').textContent='3 حصص قصيرة في اليوم، بلا كاميرا. '+(w<5?'تمرّن مستلقياً والركبتان مثنيتان.':w<9?'تمرّن جالساً على كرسي.':'تمرّن واقفاً.');
 $('ks').innerHTML=KS.map((s,i)=>`<button data-s="${i}" class="${i<t.k?'ok':''}">حصة ${i+1}${i<t.k?' ✓':''}<small>${s.map(k=>X[k].n).join(' + ')}</small><small>${mm(secs(build(s)))}</small></button>`).join('');
 $('kh').innerHTML=[3,4,5,7].map(x=>`<button data-h="${x}" aria-pressed="${x===S.hold}">${x} ثوانٍ${x===3?' أو أقل':x===7?' أو أكثر':''}</button>`).join('');
 document.querySelectorAll('#kx button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.x===S.sex));
 $('kfind').innerHTML=['تخيّل أنك توقف البول وتمنع الغازات في نفس الوقت.',S.sex==='m'?'تشعر بشد ورفع للداخل، بين الخصيتين وفتحة الشرج.':'تشعرين بشد ورفع للداخل حول المهبل وفتحة الشرج.','البطن والفخذان والأرداف مرتاحة، والنفس مستمر.','بعد كل شدة ارتخاء كامل. الارتخاء نصف التمرين.'].map(x=>`<li>${x}</li>`).join('');
 const st=a=>a.map(([n,l])=>`<div><span class="big">${n}</span>${l}</div>`).join('');
 $('kst').innerHTML=st([[S.tot,'حصة'],[row('k'),'أيام متتالية'],[t.k+'/3','حصص اليوم']]);$('hst').innerHTML=st([[days('h'),'يوم منجز'],[row('h'),'أيام متتالية']]);
 $('kw').innerHTML=Array.from({length:12},(_,i)=>`<div class="${i+1<w||S.tot>=252?'ok':i+1===w?'cur':''}">${i+1}<b>${hold(i+1)} ث</b></div>`).join('');
 $('hc').innerHTML=Array.from({length:28},(_,i)=>{const d=ago(27-i);return `<i class="${S.log[d]?.h?'ok':''}${i===27?' cur':''}">${+d.slice(8)}</i>`}).join('');
 $('hp').textContent='حصة واحدة في اليوم، '+Math.round(secs(build(HS))/60)+' دقائق، بالتنفس والسحب والإرخاء. بلا كاميرا.';$('hgo').textContent=t.h?'أعد الحصة':'ابدأ الحصة';if(t.h&&!$('hm').textContent)$('hm').textContent='حصة اليوم منجزة.';
 {const n=Math.min(21,days('c')),d=n>=21;$('ch').innerHTML=Array.from({length:21},(_,i)=>`<i class="${i<n?'ok':i===n?'cur':''}">${i+1}</i>`).join('');$('cgo').textContent=(t.c?'أعد حصة اليوم':d?'أكملت التحدي، كرّر الحصة':'ابدأ اليوم '+(n+1))+'، '+Math.round(secs(build(CH))/60)+' دقائق'}
 document.querySelectorAll('[data-goal]').forEach(e=>{const k=e.dataset.goal;e.innerHTML=`<b>${reps(k)}</b> مرات${k==='long'?' × '+h+' ثوانٍ':''}`});$('kvoice').textContent=S.voice?'الصوت: نعم':'الصوت: لا'}

// cutaway of the trunk from the front: b breath in, f pelvic floor up or down
function anat(cv,b,f){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const r=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
 const g=cv.getContext('2d'),k=Math.min(w/250,h/262);g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.translate(w/2-125*k,h/2-131*k);g.scale(k,k);g.lineJoin=g.lineCap='round';
 const ink='#1b1210',e=b*9,P=(fn,fill,st,lw=2.5)=>{g.beginPath();fn();if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}};
 P(()=>{g.moveTo(50,6);g.bezierCurveTo(44,60,64-e,95,60-e,135);g.bezierCurveTo(56,165,42,185,44,256);g.lineTo(112,256);g.quadraticCurveTo(125,238,138,256);g.lineTo(206,256);g.bezierCurveTo(208,185,194,165,190+e,135);g.bezierCurveTo(186+e,95,206,60,200,6)},'#f3c3a4',ink);
 const dy=62+b*30; // diaphragm
 P(()=>{g.moveTo(72,100);g.bezierCurveTo(62,50,84,10,125,10);g.bezierCurveTo(166,10,188,50,178,100);g.quadraticCurveTo(125,2*dy-100,72,100)},b>.5?'#cfe6f2':'#e4eff4',ink,2);
 P(()=>{g.moveTo(72,100);g.quadraticCurveTo(125,2*dy-100,178,100)},null,ink,11);P(()=>{g.moveTo(72,100);g.quadraticCurveTo(125,2*dy-100,178,100)},null,'#ee5a3c',7);
 for(const s of[1,-1]){const x=v=>125+s*v;P(()=>{g.moveTo(x(72),150);g.bezierCurveTo(x(52),146,x(30),166,x(26),184);g.bezierCurveTo(x(34),196,x(36),208,x(32),222);g.bezierCurveTo(x(46),230,x(56),216,x(58),204);g.bezierCurveTo(x(76),190,x(82),165,x(72),150)},'#fff',ink)}
 P(()=>{g.moveTo(103,182);g.lineTo(147,182);g.lineTo(136,204);g.quadraticCurveTo(125,212,114,204);g.closePath()},'#fff',ink);
 const fy=222-f*30,on=Math.max(0,f),col=`rgb(${255-on*47},${154-on*102},${128-on*102})`,L=()=>{g.moveTo(90,220);g.quadraticCurveTo(125,2*fy-220,160,220)};P(L,null,ink,14+on*3);P(L,null,col,10+on*3);
 if(Math.abs(f)>.12){const u=f>0?-1:1,y=f>0?168:240;P(()=>{for(const x of[125]){g.moveTo(x,y-u*12);g.lineTo(x,y+u*10);g.moveTo(x-8,y+u*2);g.lineTo(x,y+u*10);g.lineTo(x+8,y+u*2)}},null,ink,8);P(()=>{const x=125;g.moveTo(x,y-u*12);g.lineTo(x,y+u*10);g.moveTo(x-8,y+u*2);g.lineTo(x,y+u*10);g.lineTo(x+8,y+u*2)},null,f>0?'#fff':'#ffd23c',4)}
 g.setTransform(1,0,0,1,0,0)}
const poseAt=(cv,k,m,b,f=0)=>{const key=X[k].d,d=D[key],q=/lie|child/.test(key)?b:m;Demo.draw(cv,key,Demo.at?Demo.at(key,q):d.t*(.12+.76*q)/2,{still:true,xr:.12+.88*Math.max(0,f),floor:[.05,.13,.17]})};
const ease=(c,s,dt,t)=>{const z=Math.min(1,dt*(t<2?9:s?3/Math.min(t,5)*1.6:3));return z};
const N={},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=(o,s,dt)=>{const z=ease(0,1,dt,s[0]);o.b+=(s[2]-o.b)*z;o.f+=(s[3]-o.f)*z;o.m+=(s[4]-o.m)*z};
let SHOW=null,run=null,ac,lock,last=0;
const beep=(f,n=.18)=>{try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.2,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+n);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+n)}catch{}};
function cue(){const q=run.a[run.i],s=q.s;$('kname').textContent=X[q.k].n+(q.r?'، '+q.r+' من '+reps(q.k):'');$('kword').textContent=s[1];$('kl').classList.toggle('rest',s[5]!=='on');$('kpose').hidden=!X[q.k].d;
 navigator.vibrate?.(s[5]==='on'?160:50);if(S.voice){beep({on:620,off:380,in:470,out:420}[s[5]]);if(s[0]>1&&!(run.i&&run.a[run.i-1].s[0]===1))try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(q.r?s[1]:X[q.k].n+'. '+s[1]);u.lang='ar';speechSynthesis.speak(u)}catch{}}}
function start(ks,kind){try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}
 const a=build(ks);run={a,i:0,e:0,all:0,T:secs(a),kind,p:false,o:{b:.3,f:0,m:0},from:document.activeElement};$('kl').hidden=false;B.style.overflow='hidden';$('kpause').textContent='إيقاف مؤقت';$('kskip').hidden=ks.length<2;$('kpause').focus();navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});cue()}
function end(ok){const r=run;if(!r)return;run=null;$('kl').hidden=true;B.style.overflow='';lock?.release?.().catch(()=>{});try{speechSynthesis.cancel()}catch{}
 const m=$(r.kind==='h'?'hm':r.kind==='c'?'cm':'km');if(ok){beep(880,.6);if(r.kind!=='try'){if(r.skip)m.textContent='تخطيت جزءاً، فلم تُحسب الحصة.';else{const w=week(),t={...today()};if(r.kind==='k'&&t.k>=3)m.textContent='أكملت 3 حصص اليوم، فلم تُحسب هذه.';else{if(r.kind!=='k')t[r.kind]=1;if(r.kind!=='h'&&t.k<3){t.k++;S.tot++}S.log[ago(0)]=t;m.textContent=!save()?'لم يتم الحفظ. تأكد من وجود مساحة في الهاتف.':week()>w?'أسبوع جديد. الخطة ارتفعت قليلاً.':'حُفظت الحصة.'}}}}
 ui();r.from?.focus?.({preventScroll:true})}
function frame(n){requestAnimationFrame(frame);const dt=Math.min(.25,(n-last)/1000);if(dt<.03)return;last=n;
 if(run){if(run.p)return;run.e+=dt;run.all+=dt;let q=run.a[run.i];if(run.e>=q.s[0]){run.e-=q.s[0];if(++run.i>=run.a.length)return end(true);q=run.a[run.i];cue()}
  go(run.o,q.s,dt);$('ksec').textContent=Math.max(1,Math.ceil(q.s[0]-run.e));$('kbar').firstChild.style.width=run.all/run.T*100+'%';anat($('kan'),run.o.b,run.o.f);if(X[q.k].d)poseAt($('kpose'),q.k,run.o.m,run.o.b,run.o.f);return}
 if($('vkg').hidden&&$('vhw').hidden)return;
 {const c=$('chp'),r=c.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight){const a=SHOW??=['fly','wind','crab'].flatMap(k=>[...X[k].c(),...X[k].c()].map(s=>[k,s])),o=N.chp??={b:.3,f:0,m:0,i:0,e:0};if(rm){o.i=a.length-1;o.f=.8;o.m=1}else{o.e+=dt;if(o.e>=a[o.i][1][0]){const k=a[o.i][0];o.e=0;o.i=(o.i+1)%a.length;if(a[o.i][0]!==k)o.m=a[o.i][1][4]}go(o,a[o.i][1],dt)}const[k,s]=a[o.i],t=X[k].n+': '+s[1];if($('chc').textContent!==t)$('chc').textContent=t;poseAt(c,k,o.m,o.b,o.f)}}
 document.querySelectorAll('canvas[data-an]').forEach(c=>{const r=c.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const k=c.dataset.an,o=N[k]??={b:.3,f:0,m:0,i:0,e:0},a=cyc(k);o.i%=a.length;
  if(rm){const s=a.find(x=>x[5]==='on')||a[0];[o.b,o.f,o.m]=[s[2],s[3],s[4]];o.i=a.indexOf(s)}else{o.e+=dt;if(o.e>=a[o.i][0]){o.e=0;o.i=(o.i+1)%a.length}go(o,a[o.i],dt)}
  anat(c,o.b,o.f);const q=document.querySelector(`[data-cue="${k}"]`);if(q.textContent!==a[o.i][1])q.textContent=a[o.i][1];const p=document.querySelector(`[data-pose="${k}"]`);if(p)poseAt(p,k,o.m,o.b,o.f)})}
requestAnimationFrame(frame);
const pause=p=>{if(run){run.p=p;$('kpause').textContent=p?'أكمل':'إيقاف مؤقت';if(p)try{speechSynthesis.cancel()}catch{}}};
$('kpause').onclick=()=>pause(!run.p);$('kclose').onclick=()=>end(false);
$('kskip').onclick=()=>{const k=run.a[run.i].k;let i=run.i;while(i<run.a.length&&run.a[i].k===k)i++;run.skip=true;if(i>=run.a.length)return end(true);run.i=i;run.e=0;run.all=secs(run.a.slice(0,i));pause(false);cue()};
$('kvoice').onclick=()=>{S.voice=!S.voice;save();if(!S.voice)try{speechSynthesis.cancel()}catch{}ui()};
addEventListener('keydown',e=>{if(e.key==='Escape')end(false)});document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true);else{if(run)navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});ui()}});
$('ks').onclick=e=>{const b=e.target.closest('button');if(b)start(KS[+b.dataset.s],'k')};$('hgo').onclick=()=>start(HS,'h');$('cgo').onclick=()=>start(CH,'c');
$('kh').onclick=e=>{const b=e.target.closest('button');if(b){S.hold=+b.dataset.h;save();ui()}};$('kx').onclick=e=>{const b=e.target.closest('button');if(b){S.sex=b.dataset.x;save();ui()}};
document.querySelectorAll('[data-try]').forEach(b=>b.onclick=()=>start([b.dataset.try],'try'));
const H={vkg:'#kegel',vhw:'#pelvis',vmain:''};
function view(id){for(const k in H)$(k).hidden=k!==id;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===id));scrollTo(0,0)}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){view(b.dataset.v);try{history.replaceState(null,'',H[b.dataset.v]||location.pathname+location.search)}catch{}}};
// restoring a backup keeps this log too
$('brest').onclick=()=>{try{const o=JSON.parse($('btext').value);if(!o.kg&&!/^\d{4}-\d\d-\d\d$/.test(o.plan?.main?.start))throw 0;localStorage.setItem(LS,JSON.stringify({plan:o.plan||{},log:o.log||{},body:o.body||{},kg:o.kg||S}));location.reload()}catch{$('bmsg').textContent='النص غير صحيح. الصق النسخة كاملة.'}};
ui();view(Object.keys(H).find(k=>H[k]&&H[k]===location.hash)||'vmain');
}
