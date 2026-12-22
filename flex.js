// Plan quiz, stretching, deep breathing and back care. Uses the mannequin and styles already on the page.
{
const $=i=>document.getElementById(i),B=document.body,D=Demo.D,LS='p90-data',pad=n=>String(n).padStart(2,'0');
const all=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch{return{}}};
let S={sec:30,min:5,log:{},reach:{},calm:[],pain:[],bs:0,her:false,plan:null,...(all().fx||{})};
const save=()=>{try{localStorage.setItem(LS,JSON.stringify({...all(),fx:S}));return true}catch{return false}};
const ago=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())},day=()=>S.log[ago(0)]||{},mm=s=>Math.floor(s/60)+':'+pad(Math.round(s%60));
const st={H:[0,.94,0],S:[0,1.44,0],fl:[0,.07,.12],fr:[0,.07,-.12],hl:[.05,.9,.25],hr:[.05,.9,-.25]},two=(p,x,y,z)=>({...p,hl:[x,y,z],hr:[x,y,-z]}),up={S:[-.25,.12,0],H:[.25,.1,0],hd:[-.5,.14,0]},pr={H:[-.2,.1,0],fl:[-1.07,.07,.12],fr:[-1.07,.07,-.12]},sit={H:[-.1,.12,0],fl:[.3,.08,.05],fr:[.3,.08,-.05]};
Object.assign(D,{
neck:{yaw:1.2,t:4,P:[st,{...st,hd:[0,1.69,-.14]}]},
chest:{yaw:1,t:4,ep:[-.3,-1,.2],P:[two(st,.4,1.35,.3),two(st,-.2,1.42,.66)]},
quad:{yaw:.3,t:4,kp:[.4,-1,0],P:[{...st,hl:[.4,1.3,.25]},{...st,hl:[.4,1.3,.25],fr:[-.3,.82,-.12],hr:[-.3,.88,-.18]}]},
calfw:{yaw:.25,t:4,kp:[1,0,0],P:[.0,.12].map(d=>two({H:[-.12+d,.92,0],S:[.08+d,1.38,0],fl:[.25,.07,.12],fr:[-.52,.07,-.12]},.6,1.35,.2))},
ham:{yaw:.35,t:4,kp:[-.3,1,0],ep:[0,.3,1],P:[{...up,fl:[.67,.06,.13],fr:[.67,.06,-.13],hl:[.1,.05,.32],hr:[.1,.05,-.32]},{...up,fl:[.67,.06,.13],fr:[.5,.93,-.1],hl:[.2,.45,.02],hr:[.2,.45,-.2]}]},
knee:{yaw:.35,t:4,kp:[-1,.5,0],ep:[0,.3,1],P:[{...up,fl:[1.13,.07,.12],fr:[.67,.06,-.13],hl:[.1,.05,.32],hr:[.1,.05,-.32]},{...up,fl:[1.13,.07,.12],fr:[.36,.38,-.1],hl:[.08,.42,-.02],hr:[.08,.42,-.2]}]},
fly:{yaw:.9,t:4,kp:[.3,.15,1],ep:[-.2,-.3,1],P:[two({...sit,S:[-.12,.62,0]},.28,.12,.07),two({...sit,S:[.03,.59,0]},.28,.12,.07)]},
prop:{yaw:.4,t:4,ep:[-1,-.2,.2],kp:[0,-1,0],toe:'d',P:[two({...pr,S:[.3,.13,0],hd:[.54,.15,0]},.5,.04,.24),two({...pr,S:[.27,.32,0],hd:[.42,.55,0]},.5,.04,.2)]},
hinge:{yaw:.25,t:4,kp:[1,0,0],ep:[-1,0,.6],P:[two(st,.03,.98,.2),two({H:[-.2,.88,0],S:[.17,1.22,0],fl:[0,.07,.12],fr:[0,.07,-.12]},-.12,.92,.2)]},
walk:{...D.march,bell:null,box:null}});
// t: h held stretch, r slow repetitions [word, seconds, word, seconds, count], g continuous movement in seconds
const X={
neck:{n:'إمالة الرقبة',s:1,m:'جانب الرقبة وأعلى الكتف',h:'قرّب الأذن من الكتف، والكتف الآخر نازل.',x:'رفع الكتف أو شد الرأس باليد بقوة.'},
chest:{n:'فتح الصدر',m:'الصدر والكتف الأمامي',h:'افتح ذراعيك للخلف بمستوى الكتف، وارفع صدرك.',x:'تقويس أسفل الظهر.'},
cat:{n:'القطة والبقرة',t:['شهيق، أنزل البطن',3,'زفير، قوّس الظهر',3,6],inv:1,m:'مفاصل الظهر كلها',h:'حركة هادئة بين التقوس والانخفاض مع نفسك.',x:'السرعة أو الوصول للألم.'},
thor:{n:'دوران الصدر',s:1,m:'أعلى الظهر والصدر',h:'على جنبك، افتح ذراعك للجهة الأخرى وعينك تتبعها.',x:'دوران الركبتين مع الصدر.',f:1},
hip:{n:'فتح الورك',s:1,m:'مقدمة الورك',h:'نصف جثو، ومنشفة تحت الركبة. ادفع الورك للأمام بلطف.',x:'تقويس أسفل الظهر.'},
quad:{n:'الفخذ الأمامي واقفاً',s:1,m:'الفخذ الأمامي',h:'اليد على حائط، والأخرى تمسك القدم خلفك. الركبتان متجاورتان.',x:'سحب القدم بقوة إذا كانت الركبة تؤلمك.'},
ham:{n:'خلف الفخذ على الظهر',s:1,m:'خلف الفخذ',h:'على ظهرك، ارفع رجلاً وامسك خلف الفخذ. الركبة مثنية قليلاً.',x:'رفع أسفل الظهر عن الأرض. تنميل في الرجل؟ أنزلها.'},
calfw:{n:'السمانة على الحائط',s:1,m:'السمانة ووتر الكعب',h:'رجل للخلف وكعبها على الأرض، ومِل نحو الحائط.',x:'رفع الكعب الخلفي.'},
fly:{n:'الفراشة',m:'داخل الفخذ والحوض',h:'باطن القدمين معاً، والظهر طويل، ومِل قليلاً من الورك.',x:'الضغط على الركبتين باليد.'},
knee:{n:'الركبة إلى الصدر',s:1,m:'الأرداف وأسفل الظهر',h:'على ظهرك، قرّب ركبة واحدة بيديك، والأخرى ممدودة.',x:'رفع الرأس والكتفين.'},
child:{n:'وضعية الطفل',m:'الظهر والورك',h:'اجلس على كعبيك ومدّ ذراعيك للأمام، وتنفس في ظهرك.',x:'حبس النفس.'},
b90:{n:'نفس عميق على الظهر',p:'lie',t:['شهيق من الأنف',4,'زفير بطيء',6,6],m:'إرخاء عضلات الظهر',h:'الركبتان مثنيتان، ويد على البطن. دع ظهرك يثقل على الأرض.',x:'رفع الصدر بدل البطن.'},
prop:{n:'الاستناد على الكوعين',t:['ارتفع وارخِ ظهرك',12,'انزل وارتح',5,4],m:'بسط أسفل الظهر',h:'على بطنك، ارتفع على الساعدين والحوض على الأرض.',x:'الاستمرار إذا نزل الألم أكثر في الرجل. إذا رجع نحو الظهر فهذه علامة جيدة.'},
tilt:{n:'ميلان الحوض الخفيف',t:['زفير، ألصق الظهر',4,'شهيق، ارخِ',4,8],m:'أسفل البطن والظهر',h:'حركة صغيرة جداً: أسفل ظهرك يلمس الأرض ثم يرجع.',x:'الدفع بالرجلين.'},
bird:{n:'الطائر والكلب',g:40,m:'عضلات الظهر العميقة',h:'مدّ ذراعاً والرجل المعاكسة، والظهر ثابت كالطاولة.',x:'تقويس الظهر أو ميلان الحوض.'},
bug:{n:'الحشرة الميتة',g:40,m:'عمق البطن',h:'على ظهرك، أنزل ذراعاً والرجل المعاكسة ببطء مع الزفير.',x:'ابتعاد أسفل الظهر عن الأرض.'},
bridge:{n:'جسر الورك',t:['زفير، ارفع الورك',5,'شهيق، انزل',4,8],m:'الأرداف التي تحمي الظهر',h:'ادفع بالكعبين حتى يستقيم الجسم من الكتف للركبة.',x:'المبالغة في الارتفاع.'},
side:{n:'بلانك جانبي',s:1,o:15,m:'جانب الجذع',h:'ابدأ والركبتان على الأرض، ثم الرجلان ممدودتان عندما يسهل.',x:'هبوط الورك أو حبس النفس.'},
hinge:{n:'الانحناء الصحيح',t:['ادفع الورك للخلف',3,'قف واعصر الأرداف',3,8],m:'تعلّم رفع الأشياء بأمان',h:'اليدان على الورك، والظهر مستقيم، والحركة من الورك فقط.',x:'تدوير الظهر.'},
walk:{n:'مشي هادئ',g:60,m:'الظهر والدورة الدموية',h:'في المكان أو في البيت. المشي اليومي من أفضل ما تفعله لظهرك.',x:'الجلوس الطويل بعده.'}};
const FL={'الجسم كله':['cat','neck','chest','hip','quad','ham','fly','child'],'الرجلان والورك':['hip','quad','ham','calfw','fly','knee'],'الظهر والكتف':['cat','neck','chest','thor','knee','child']},BENDS=['child','knee','cat','thor'];
const BK=[['تهدئة',['b90','prop','tilt','walk']],['ثبات',['b90','bird','bridge','prop','ham']],['تقوية',['bird','bug','bridge','side','hinge','hip','ham']]],HER=['prop','bug','side'];
// breathing: [word, seconds, lung level]
const BR={
slow:{n:'النفس البطيء العميق',c:[['شهيق من الأنف',4,1],['زفير بطيء',6,0]],g:'الهدوء العام',h:'6 أنفاس في الدقيقة. البطن يرتفع أولاً، والكتفان ساكنان.'},
sigh:{n:'التنهيدة المزدوجة',c:[['شهيق عميق',3,.8],['شهيق صغير فوقه',1.5,1],['زفير طويل من الفم',7,0]],g:'تخفيف التوتر',h:'شهيقان متتاليان من الأنف، ثم زفير طويل من الفم.'},
box:{n:'نفس الصندوق',c:[['شهيق',4,1],['احبس بلطف',4,1],['زفير',4,0],['انتظر',4,0]],g:'التركيز قبل عمل مهم',h:'أربع خطوات متساوية، كل خطوة 4 ثوانٍ.',o:1},
sleep:{n:'نفس النوم 4-7-8',c:[['شهيق من الأنف',4,1],['احبس بلطف',7,1],['زفير من الفم',8,0]],g:'قبل النوم',h:'4 دورات فقط وأنت مستلقٍ. قصّر الأعداد إذا أتعبتك.',o:1,r:4}};
const fl=()=>S.plan?.fl||[],flexOf=k=>{const a=FL[k].filter(x=>!(fl().includes('bk')&&BENDS.includes(x)));return fl().includes('bk')&&a.length<4?[...a,'hip','ham','calfw'].filter((v,i,b)=>b.indexOf(v)===i):a};
const stage=()=>Math.min(2,Math.floor(S.bs/14)),bkOf=s=>BK[s][1].filter(x=>!(S.her&&HER.includes(x)));
const build=(ks,sec)=>{const a=[];for(const k of ks){const e=X[k],b={k,n:e.n,p:e.p||k};a.push({...b,w:'خذ الوضعية',t:6,m:0});
 if(e.g)a.push({...b,w:'تحرك ببطء وتنفس',t:e.g,free:1,on:1});
 else if(e.t)for(let i=1;i<=e.t[4];i++){const c=b.n+'، '+i+' من '+e.t[4];a.push({...b,n:c,w:e.t[0],t:e.t[1],m:e.inv?1:1,on:1},{...b,n:c,w:e.t[2],t:e.t[3],m:0})}
 else for(const z of e.s?[0,1]:[0]){if(z)a.push({...b,w:'بدّل الجهة',t:5,m:0,flip:1});a.push({...b,n:b.n+(e.s?z?'، الجهة الثانية':'، الجهة الأولى':''),w:'اثبت وتنفس ببطء',t:e.o||sec,m:1,flip:z,on:1})}}return a};
const breath=k=>{const e=BR[k],c=e.c.reduce((x,v)=>x+v[1],0),r=e.r||Math.round(S.min*60/c),a=[{n:e.n,w:'اجلس مرتاحاً',t:4,l:0}];for(let i=1;i<=r;i++)for(const v of e.c)a.push({n:e.n+'، '+i+' من '+r,w:v[0],t:v[1],l:v[2],on:v[2]>.5});return a};
const secs=a=>a.reduce((x,v)=>x+v.t,0);

document.head.insertAdjacentHTML('beforeend',`<style>
#tabs{grid-template-columns:repeat(7,minmax(0,1fr))}@media(max-width:640px){#tabs{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;padding:6px 10px}#tabs button{min-height:40px;font-size:14px;padding:4px 2px}}
.qb{display:grid;gap:10px;max-width:560px;margin-top:16px}.qb button{text-align:start;padding:14px 18px;background:#fff;color:#1b1210}.qb [aria-pressed=true]{background:#1b1210;color:#fff}.qp{height:8px;border-radius:4px;background:rgba(255,255,255,.3);max-width:560px;margin-bottom:18px}.qp i{display:block;height:100%;border-radius:4px;background:#fff}
.todo{display:grid;gap:10px;max-width:640px}.todo button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;text-align:start;background:var(--soft);color:var(--ink);padding:14px 18px}.todo small{grid-column:1;font-weight:400}.todo b{grid-row:1/3;grid-column:2;align-self:center}.todo .ok{background:var(--red);color:#fff}
.num{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:4px;max-width:560px;margin:8px 0 14px}.num button{padding:0;background:#fff;color:#1b1210}.num [aria-pressed=true]{background:#1b1210;color:#fff}
.bars{display:flex;align-items:flex-end;gap:5px;height:130px;max-width:560px;border-bottom:2px solid var(--line)}.bars i{flex:1;max-width:34px;background:var(--red);color:#fff;border-radius:6px 6px 0 0;font-style:normal;font-size:13px;text-align:center;min-height:22px}
.alert{border:3px solid var(--red);border-radius:12px;padding:16px;max-width:680px}.kv .flip{transform:scaleX(-1)}.kv input[type=number]{max-width:130px}
#fl{position:fixed;inset:0;z-index:60;background:#1b1210;color:#fff;display:flex;flex-direction:column;text-align:center}#fl[hidden]{display:none}#fl.on{background:#d0341a}#fl canvas{flex:1;min-height:0;width:100%;background:#fff}#fl canvas[hidden]{display:none}#fl canvas.flip{transform:scaleX(-1)}
#fw{font:800 clamp(25px,7vw,40px)/1.4 Alexandria,Tahoma,sans-serif}#fs{font:800 64px/1.1 Alexandria,Tahoma,sans-serif;display:block}#fb{height:8px;background:rgba(255,255,255,.3);margin-top:10px}#fb i{display:block;height:100%;width:0;background:#fff}#fc{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:12px}#fc button{background:#fff;color:#1b1210}
</style>`);
const card=k=>{const e=X[k];return `<article><h3>${e.n}</h3><canvas data-fx="${k}" role="img" aria-label="نموذج متحرك: ${e.n}"></canvas><p><strong>يعمل على:</strong> ${e.m}.</p><p>${e.h}</p><p><strong>انتبه:</strong> ${e.x}</p><button data-one="${k}">جرّبه وحده</button></article>`};
const hero=(t,p,x)=>`<header class="band hero"><div class="in"><div><h1>${t}</h1><p style="font-size:19px;margin-top:8px">${p}</p>${x}</div></div></header>`,sec=(x,s)=>`<section class="band${s?' soft':''}"><div class="in">${x}</div></section>`,msg=i=>`<p id="${i}" role="status" style="margin-top:12px;min-height:26px"></p>`;
$('vhw').insertAdjacentHTML('afterend',`<div id="vpl" class="kv" hidden><header class="band hero"><div class="in"><div id="qz"></div></div></header><section class="band" id="td" hidden><div class="in"><h2>خطتك اليوم</h2><p id="tn"></p><div class="todo" id="tl"></div><div id="tw" style="margin-top:20px"></div></div></section></div>
<div id="vst" class="kv" hidden>${hero('المرونة','إطالات هادئة مع النفس، بلا كاميرا. الأفضل والجسم دافئ، بعد التمرين مثلاً.',`<div class="sess" id="sf"></div>${msg('sm')}`)}
${sec(`<h2>مدة الثبات</h2><div class="pick" id="ss"></div><p>توقف عند شد خفيف، لا عند الألم. وكل زفير يسمح لك بمسافة أصغر من الإصبع.</p><p id="sn" class="mut"></p>`,1)}
${sec(`<h2>تمارين المرونة</h2><div class="ex">${['neck','chest','cat','thor','hip','quad','ham','calfw','fly','knee','child'].map(card).join('')}</div>`)}
${sec(`<h2>متابعتك في المرونة</h2><div class="stat" id="sst"></div><div class="cal" id="scal"></div><h3 style="margin-top:24px">اختبار الوصول، مرة في الأسبوع</h3><p>اجلس ورجلاك ممدودتان، ومِل للأمام بهدوء. كم سنتيمتراً تجاوزت أصابعك القدمين؟ اكتب رقماً سالباً إذا لم تصل. لا تعمل الاختبار مع ألم الظهر أو الانزلاق.</p><div class="row"><input type="number" id="ri" aria-label="المسافة بالسنتيمتر" min="-60" max="40"><button id="rb">احفظ القياس</button></div><p id="rt" role="status" style="margin-top:10px"></p>`,1)}</div>
<div id="vbr" class="kv" hidden>${hero('النفس العميق','اتبع حركة الرئتين على الشاشة. خمس دقائق في اليوم بداية جيدة.',`<p style="margin-top:14px;font-weight:600">توترك الآن من 0 إلى 10</p><div class="num" id="c0"></div><div class="sess" id="bf" style="grid-template-columns:repeat(2,minmax(0,1fr))"></div>${msg('bm')}<div id="c1w" hidden><p style="font-weight:600">وتوترك بعد الحصة؟</p><div class="num" id="c1"></div></div>`)}
${sec(`<h2>مدة الحصة</h2><div class="pick" id="bt"></div><h2>كيف يساعدك على الاسترخاء</h2><p><strong>الزفير الطويل</strong> يبطئ القلب قليلاً ويرسل للجسم إشارة هدوء.</p><p><strong>النفس من البطن</strong> يستعمل الحجاب الحاجز بدل عضلات الرقبة، فيخف شد الكتفين.</p><p><strong>الانتظام</strong> أهم من الطول. دقائق كل يوم أفضل من حصة طويلة مرة في الأسبوع.</p>`,1)}
${sec(`<h2>طرق التنفس</h2><div class="ex">${Object.keys(BR).map(k=>`<article><h3>${BR[k].n}</h3><canvas data-br="${k}" role="img" aria-label="رئتان تتحركان مع ${BR[k].n}"></canvas><p class="cue" data-bc="${k}"></p><p><strong>يفيد في:</strong> ${BR[k].g}.</p><p>${BR[k].h}</p></article>`).join('')}</div>`)}
${sec(`<h2>متابعتك في التنفس</h2><div class="stat" id="bst"></div><div class="cal" id="bcal"></div>`,1)}
${sec(`<h2>للسلامة</h2><ul><li>إذا دخت أو تنمّلت أصابعك، ارجع لتنفسك العادي.</li><li>لا تتمرّن على التنفس في الماء أو أثناء القيادة.</li><li>مع الحمل أو مرض القلب أو الرئة أو الضغط: بلا حبس نفس، واسأل طبيبك.</li></ul>`)}</div>
<div id="vbk" class="kv" hidden>${hero('الظهر والانزلاق','مرونة وتقوية هادئة لأسفل الظهر، على 3 مراحل.',`<p style="margin-top:14px;font-weight:600">ألم ظهرك أو رجلك الآن من 0 إلى 10</p><div class="num" id="p0"></div><div id="bgo"></div>${msg('km2')}<div id="p1w" hidden><p style="font-weight:600">والألم بعد الحصة؟</p><div class="num" id="pz1"></div></div>`)}
${sec(`<div class="alert"><h2>اذهب للطوارئ فوراً إذا ظهر</h2><ul><li>تنميل حول الشرج أو الأعضاء التناسلية.</li><li>عدم القدرة على التبول، أو فقدان التحكم في البول أو البراز.</li><li>فقدان الإحساس أو ضعف يزيد في رجل أو في الرجلين.</li><li>ألم ظهر بعد حادث قوي.</li></ul></div><p style="margin-top:16px">لا تتدرّب من هنا قبل أن يفحصك طبيب أو معالج إذا كان الانزلاق جديداً، أو بعد عملية في الظهر.</p>`)}
${sec(`<h2>قاعدة الألم</h2><p><strong>كمّل:</strong> ألم خفيف حتى 3 من 10، ويرجع كما كان قبل الغد.</p><p><strong>خفف:</strong> ألم 4 إلى 6. ارجع لمرحلة التهدئة.</p><p><strong>توقف:</strong> ألم 7 أو أكثر، أو ألم أو تنميل ينزل أكثر في الرجل.</p><h3>هل عندك فتق في البطن أو السرّة؟</h3><div class="pick" id="hr"><button data-q="1">نعم</button><button data-q="0">لا</button></div><p id="hn" class="mut"></p>`,1)}
${sec(`<h2>تمارين الظهر</h2><div class="ex">${['b90','prop','tilt','walk','bird','bridge','bug','side','hinge'].map(card).join('')}</div>`)}
${sec(`<h2>متابعة ظهرك</h2><div class="stat" id="kst2"></div><h3>الألم قبل كل حصة، آخر 14 مرة</h3><div class="bars" id="pb"></div><p class="mut" id="pn" style="margin-top:10px"></p>`,1)}
${sec(`<h2>في يومك</h2><p>امشِ كل يوم، وقسّم المشي على فترات قصيرة. قم من الكرسي كل نصف ساعة.</p><p>ارفع الأشياء قريبة من جسمك، والحركة من الورك والركبتين. وأجّل مع الألم الانحناء ولمس القدمين والجلوس من الرقود.</p><p class="mut">التمرين يقوي الظهر ويخفف الألم عند كثير من الناس، ولا يضمن رجوع الغضروف لمكانه. هذه الصفحة لا تغني عن المعالج. المراجع: <a style="color:inherit" href="https://www.nhs.uk/conditions/slipped-disc/" target="_blank" rel="noopener">NHS</a> و<a style="color:inherit" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11985520" target="_blank" rel="noopener">مراجعة 2025</a>.</p>`)}</div>
<div id="fl" role="dialog" aria-label="حصة موجّهة" hidden><canvas id="f1c" role="img" aria-label="النموذج المتحرك"></canvas><canvas id="f2c" role="img" aria-label="حركة الرئتين"></canvas><div style="padding:10px 14px 0"><div id="fn"></div><div id="fw"></div><span id="fs"></span></div><div id="fb"><i></i></div><div id="fc"><button id="fp">إيقاف مؤقت</button><button id="fk">التالي</button><button id="fe">إنهاء</button></div></div>`);
$('tabs').innerHTML=[['vpl','خطتي'],['vmain','تحدي 90'],['vkg','كيغل'],['vhw','الحوض'],['vst','المرونة'],['vbr','التنفس'],['vbk','الظهر']].map(v=>`<button role="tab" data-v="${v[0]}">${v[1]}</button>`).join('');

// one-minute quiz
const Q=[['g','ما أهم هدف لك الآن؟',[['main','قوة ولياقة وشكل الجسم'],['kegel','تحكم وصحة الحوض'],['flex','مرونة أفضل'],['breath','استرخاء ونوم'],['back','ظهر أقوى وألم أقل']]],
['age','كم عمرك؟',[['1','18 إلى 30'],['2','31 إلى 45'],['3','46 إلى 60'],['4','أكثر من 60']]],
['act','كم مرة تتمرّن في الأسبوع؟',[['0','نادراً'],['1','مرة أو مرتين'],['2','3 مرات أو أكثر']]],
['str','كيف توترك هذه الأيام؟',[['0','هادئ'],['1','متوسط'],['2','مرتفع أو نومي متقطع']]],
['min','كم دقيقة تقدر تعطي كل يوم؟',[['10','10 دقائق'],['20','20 دقيقة'],['30','30 دقيقة']]],
['fl','هل عندك شيء من هذا؟ اختر كل ما ينطبق.',[['bk','ألم ظهر أو انزلاق غضروفي'],['her','فتق في البطن أو السرّة'],['kn','إصابة ركبة'],['pel','ألم في الحوض أو مشكلة في البول'],['hv','مرض قلب أو رئة أو ضغط، أو حمل']]]];
const T={main:['تحدي 90','vmain',10],kegel:['كيغل، 3 حصص قصيرة','vkg',6],hawd:['الحوض والتنفس','vhw',7],flex:['المرونة','vst',6],breath:['النفس العميق','vbr',5],back:['الظهر','vbk',5]};
const PR={main:['main','flex','breath','back','kegel'],kegel:['kegel','hawd','breath','flex','main'],flex:['flex','breath','back','main','kegel'],breath:['breath','flex','hawd','main','kegel'],back:['back','breath','flex','kegel','hawd']};
let qi=-1,A={fl:[]};
const plan=a=>{const f=a.fl,no=new Set();if(f.includes('bk')||f.includes('her')||f.includes('kn'))no.add('main');if(f.includes('bk')||f.includes('her'))no.add('hawd');if(f.includes('pel')){no.add('kegel');no.add('hawd')}if(f.includes('hv'))['main','kegel','hawd','flex','back'].forEach(x=>no.add(x));
 let o=[...PR[a.g]];if(f.includes('bk'))o=['back',...o];if(a.str==='2')o.splice(1,0,'breath');o=[...new Set(o)].filter(k=>!no.has(k)&&(k!=='back'||a.g==='back'||f.includes('bk')||+a.age>2));
 const r=[];let t=0;for(const k of o)if(!r.length||t+T[k][2]<=+a.min+2){r.push(k);t+=T[k][2]}return r.length?r:['breath']};
function quiz(){const p=S.plan;$('td').hidden=!p||qi>=0;
 if(qi<0){$('qz').innerHTML=p?`<h1>خطتي</h1><p style="font-size:19px;margin-top:8px">مبنية على إجاباتك. غيّرها متى شئت.</p><div class="row" style="margin-top:14px"><button id="qs">أعد الأسئلة</button></div>`:`<h1>خطتك في دقيقة</h1><p style="font-size:19px;margin-top:8px">6 أسئلة، ثم خطة يومية تناسبك من كل خانات الموقع. مجاناً وبلا تسجيل، وإجاباتك تبقى على جهازك.</p><div class="row" style="margin-top:14px"><button id="qs">ابدأ الأسئلة</button></div>`;$('qs').onclick=()=>{qi=0;A={fl:[]};quiz()};if(p)todo();return}
 const q=Q[qi],m=q[0]==='fl';$('qz').innerHTML=`<div class="qp"><i style="width:${(qi+1)/Q.length*100}%"></i></div><h1 style="font-size:28px" tabindex="-1" id="qh">${q[1]}</h1><div class="qb">${q[2].map(v=>`<button data-a="${v[0]}"${m?` aria-pressed="${A.fl.includes(v[0])}"`:''}>${v[1]}</button>`).join('')}</div><div class="row" style="margin-top:16px"><button class="gh" id="qk">رجوع</button>${m?'<button id="qd">اعرض خطتي</button>':''}</div>`;$('qh').focus({preventScroll:true});
 $('qk').onclick=()=>{qi--;quiz()};if(m)$('qd').onclick=()=>{S.plan={...A,k:plan(A)};if(A.fl.includes('her'))S.her=true;if(A.age==='4'&&S.sec<45)S.sec=45;save();qi=-1;if(!all().plan?.main?.start)document.querySelector(`[data-lv="${A.act==='2'?1:0}"]`)?.click();ui();quiz();scrollTo(0,0)};
 $('qz').querySelector('.qb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.a;if(m){A.fl=A.fl.includes(v)?A.fl.filter(x=>x!==v):[...A.fl,v];b.setAttribute('aria-pressed',A.fl.includes(v))}else{A[q[0]]=v;qi++;quiz()}}}
const state=k=>{const o=all(),t=ago(0),g=o.kg?.log?.[t]||{};if(k==='main'){const s=o.plan?.main?.start;if(!s)return'';const n=Math.round((new Date(t+'T12:00')-new Date(s+'T12:00'))/864e5)+1;return o.log?.['d'+pad(n)]?.done?'✓':''}return k==='kegel'?g.k>=3?'✓':(g.k||0)+'/3':k==='hawd'?g.h?'✓':'':day()[{flex:'f',breath:'b',back:'r'}[k]]?'✓':''};
function todo(){const p=S.plan,f=p.fl,w=[];$('tn').textContent=p.k.reduce((a,k)=>a+T[k][2],0)+' دقيقة تقريباً في اليوم، ويمكنك تقسيمها.';
 $('tl').innerHTML=p.k.map(k=>{const s=state(k);return `<button data-go="${T[k][1]}" class="${s==='✓'?'ok':''}"><span>${T[k][0]}</span><small>${T[k][2]} دقائق، ${{main:'بداية اليوم أو بعد العمل',kegel:'صباحاً وظهراً ومساءً',hawd:'في وقت هادئ',flex:'بعد التمرين والجسم دافئ',breath:'قبل النوم',back:'بعد ساعة على الأقل من الاستيقاظ'}[k]}</small><b>${s||'ابدأ'}</b></button>`}).join('');
 if(f.includes('hv'))w.push('بسبب القلب أو الرئة أو الضغط أو الحمل، الخطة نفس هادئ فقط وبلا حبس. اسأل طبيبك قبل أي تمرين آخر.');else{if(f.includes('bk')||f.includes('her')||f.includes('kn'))w.push('تحدي 90 ليس في خطتك الآن، لأن فيه بلانك وضغطاً وسكوات. اعرض تمارينه على طبيبك أو معالجك أولاً.');if(f.includes('her'))w.push('مع الفتق: لا تحبس نفسك ولا تجهد بطنك. انتفاخ مؤلم أو لا يرجع مع قيء يحتاج الطوارئ.');if(f.includes('pel'))w.push('كيغل والحوض خارج خطتك حتى يعرف الطبيب سبب الألم أو مشكلة البول.');if(f.includes('kn'))w.push('مع الركبة: اترك أي إطالة تؤلمها، خصوصاً الفخذ الأمامي وفتح الورك.')}if(p.age==='4'&&p.act==='0')w.push('ابدأ بنصف المدة أول أسبوعين، وقرب حائط أو كرسي ثابت.');
 $('tw').innerHTML=w.length?`<div class="alert"><h3>انتبه</h3>${w.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
$('tl').onclick=e=>{const b=e.target.closest('button');if(b)view(b.dataset.go)};

let c0=null,p0=null;
const nums=(i,v)=>$(i).innerHTML=Array.from({length:11},(_,n)=>`<button data-n="${n}" aria-pressed="${n===v}">${n}</button>`).join(''),row=k=>{let n=0,i=S.log[ago(0)]?.[k]?0:1;while(S.log[ago(i)]?.[k]){n++;i++}return n},cnt=k=>Object.values(S.log).reduce((a,v)=>a+(v[k]||0),0),stat=a=>a.map(([n,l])=>`<div><span class="big">${n}</span>${l}</div>`).join(''),cal=k=>Array.from({length:28},(_,i)=>{const d=ago(27-i);return `<i class="${S.log[d]?.[k]?'ok':''}${i===27?' cur':''}">${+d.slice(8)}</i>`}).join('');
function ui(){const f=fl();
 $('sf').innerHTML=Object.keys(FL).map(k=>`<button data-f="${k}">${k}<small>${mm(secs(build(flexOf(k),S.sec)))}</small></button>`).join('');$('ss').innerHTML=[20,30,45].map(x=>`<button data-s="${x}" aria-pressed="${x===S.sec}">${x} ثانية</button>`).join('');$('sn').textContent=f.includes('bk')?'لأنك اخترت ألم الظهر، أخرجنا من الحصص الإطالات التي تثني الظهر أو تلفّه.':'';
 $('sst').innerHTML=stat([[cnt('f'),'حصة'],[row('f'),'أيام متتالية']]);$('scal').innerHTML=cal('f');const r=Object.keys(S.reach).sort();$('rt').textContent=r.length>1?`أول قياس ${S.reach[r[0]]} سم، وآخر قياس ${S.reach[r.at(-1)]} سم.`:r.length?`أول قياس: ${S.reach[r[0]]} سم. أعد الاختبار بعد أسبوع.`:'';
 $('bt').innerHTML=[2,5,10].map(x=>`<button data-m="${x}" aria-pressed="${x===S.min}">${x===2?'دقيقتان':x===5?'5 دقائق':'10 دقائق'}</button>`).join('');$('bf').innerHTML=Object.keys(BR).filter(k=>!(BR[k].o&&f.includes('hv'))).map(k=>`<button data-b="${k}">${BR[k].n}<small>${BR[k].g}، ${mm(secs(breath(k)))}</small></button>`).join('');nums('c0',c0);nums('c1',null);
 const c=S.calm,av=c.length?(c.reduce((a,v)=>a+v[0]-v[1],0)/c.length).toFixed(1):'–';$('bst').innerHTML=stat([[cnt('b'),'حصة'],[row('b'),'أيام متتالية'],[av,'متوسط انخفاض التوتر']]);$('bcal').innerHTML=cal('b');
 nums('p0',p0);nums('pz1',null);document.querySelectorAll('#hr button').forEach(b=>b.setAttribute('aria-pressed',!!+b.dataset.q===S.her));$('hn').textContent=S.her?'أخرجنا الاستناد على البطن والحشرة الميتة والبلانك الجانبي. اسأل طبيبك قبل أي تقوية، ولا تحبس نفسك أبداً.':'';
 const s=p0>3?0:stage();$('bgo').innerHTML=p0===null?'<p>اختر رقم الألم لتظهر حصتك.</p>':p0>6?'<p style="font-weight:600">لا تتمرّن اليوم. ارتح في وضع مريح وامشِ قليلاً إذا استطعت، وتواصل مع طبيبك. إذا رأيت علامة من علامات الطوارئ بالأسفل فاذهب فوراً.</p>':`<div class="row"><button id="bs2">ابدأ: مرحلة ${BK[s][0]}، ${mm(secs(build(bkOf(s),20)))}</button></div><p style="margin-top:10px">${bkOf(s).map(k=>X[k].n).join('، ')}</p>`;if($('bs2'))$('bs2').onclick=()=>{$('p1w').hidden=true;start(build(bkOf(s),20),'r')};
 $('kst2').innerHTML=stat([[cnt('r'),'حصة'],[row('r'),'أيام متتالية'],[BK[stage()][0],'مرحلتك']]);const q=S.pain.slice(-14);$('pb').innerHTML=q.map(v=>`<i style="height:${v[0]*10}%">${v[0]}</i>`).join('');$('pn').textContent=q.length?'كل 14 حصة تنقلك مرحلة، والألم 4 أو أكثر يرجعك للتهدئة في ذلك اليوم.':'يظهر الألم هنا بعد أول حصة.'}

function lungs(cv,l){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const r=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
 const g=cv.getContext('2d'),k=Math.min(w/250,h/230);g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.translate(w/2,h/2-108*k);g.scale(k,k);g.lineJoin=g.lineCap='round';const ink='#1b1210',z=.74+.26*l,P=(f,c,s,n=3)=>{g.beginPath();f();if(c){g.fillStyle=c;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=n;g.stroke()}};
 P(()=>g.arc(0,112,72+l*32,0,7),l>.5?'#fbe4de':'#fdf1ed');
 for(const s of[1,-1])P(()=>{const x=v=>s*v*z,y=v=>58+v*z;g.moveTo(x(12),y(20));g.bezierCurveTo(x(14),y(-22),x(48),y(-22),x(68),y(34));g.bezierCurveTo(x(82),y(76),x(84),y(112),x(72),y(118));g.bezierCurveTo(x(50),y(108),x(28),y(104),x(14),y(96));g.closePath()},`rgb(${243-l*36},${195+l*35},${180+l*62})`,ink);
 P(()=>{g.moveTo(0,4);g.lineTo(0,62);g.moveTo(-22*z,86);g.lineTo(0,62);g.lineTo(22*z,86)},null,ink,13);P(()=>{g.moveTo(0,4);g.lineTo(0,62);g.moveTo(-22*z,86);g.lineTo(0,62);g.lineTo(22*z,86)},null,'#fff',8);
 const d=172+l*22,c=()=>{g.moveTo(-88,196);g.quadraticCurveTo(0,2*d-212,88,196)};P(c,null,ink,12);P(c,null,'#ee5a3c',8)}
const pose=(cv,k,m,free,t)=>Demo.draw(cv,k,free?t:D[k].t*(.12+.76*m)/2,{still:true}),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let run=null,ac,lock,last=0;const beep=(f,n=.18)=>{try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.16,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+n);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+n)}catch{}},hush=()=>{try{speechSynthesis.cancel()}catch{}};
function cue(){const s=run.a[run.i],v=all().kg?.voice!==false;$('fn').textContent=s.n;$('fw').textContent=s.w;$('fl').classList.toggle('on',!!s.on);$('f1c').hidden=!s.p;$('f2c').hidden=s.l===undefined;$('f1c').classList.toggle('flip',!!s.flip);navigator.vibrate?.(s.on?140:50);if(v){beep(s.on?560:400);if(s.t>=3){hush();try{const u=new SpeechSynthesisUtterance(s.w);u.lang='ar';speechSynthesis.speak(u)}catch{}}}}
function start(a,kind){try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}run={a,i:0,e:0,all:0,T:secs(a),kind,m:0,l:0,c:0,from:document.activeElement};$('fl').hidden=false;B.style.overflow='hidden';$('fp').textContent='إيقاف مؤقت';$('fk').hidden=!a[0].p||kind==='try';$('fp').focus();navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});cue()}
function end(ok){const r=run;if(!r)return;run=null;$('fl').hidden=true;B.style.overflow='';hush();lock?.release?.().catch(()=>{});const m=$({f:'sm',b:'bm',r:'km2'}[r.kind]);if(ok)beep(820,.6);
 if(ok&&m){if(r.skip)m.textContent='تخطيت جزءاً، فلم تُحسب الحصة.';else{const t={...day()};if(r.kind==='r'){if(!t.r)S.bs++;S.pain.push([p0,null])}t[r.kind]=(t[r.kind]||0)+1;S.log[ago(0)]=t;m.textContent=save()?'حُفظت الحصة.':'لم يتم الحفظ. افتح الصفحة في نافذة عادية.';if(r.kind==='b'&&c0!==null)$('c1w').hidden=false;if(r.kind==='r')$('p1w').hidden=false}}ui();r.from?.focus?.({preventScroll:true})}
function frame(n){requestAnimationFrame(frame);const dt=Math.min(.25,(n-last)/1000);if(dt<.03)return;last=n;
 if(run){if(run.p)return;run.e+=dt;run.all+=dt;run.c+=dt;let s=run.a[run.i];if(run.e>=s.t){run.e-=s.t;if(++run.i>=run.a.length)return end(true);s=run.a[run.i];cue()}
  $('fs').textContent=Math.max(1,Math.ceil(s.t-run.e));$('fb').firstChild.style.width=run.all/run.T*100+'%';if(s.p){run.m+=((s.m||0)-run.m)*Math.min(1,dt*2);pose($('f1c'),s.p,run.m,s.free,run.c)}if(s.l!==undefined){const q=run.a[run.i-1]?.l??0,u=Math.min(1,run.e/s.t);lungs($('f2c'),q+(s.l-q)*(.5-.5*Math.cos(Math.PI*u)))}return}
 const vis=c=>{const r=c.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight},t=n/1000;
 document.querySelectorAll('canvas[data-fx]').forEach(c=>{if(!vis(c))return;const e=X[c.dataset.fx],u=t%7;pose(c,e.p||c.dataset.fx,rm?1:u<2?u/2:u<5?1:(7-u)/2,e.g||e.f,rm?0:t)});
 document.querySelectorAll('canvas[data-br]').forEach(c=>{if(!vis(c))return;const v=BR[c.dataset.br].c,T=v.reduce((a,x)=>a+x[1],0);let u=rm?0:t%T,i=0;while(u>=v[i][1])u-=v[i++][1];const q=v[(i+v.length-1)%v.length][2];lungs(c,rm?1:q+(v[i][2]-q)*(.5-.5*Math.cos(Math.PI*u/v[i][1])));const z=document.querySelector(`[data-bc="${c.dataset.br}"]`);if(z.textContent!==v[i][0])z.textContent=v[i][0]})}
requestAnimationFrame(frame);
const pause=p=>{if(run){run.p=p;$('fp').textContent=p?'أكمل':'إيقاف مؤقت';if(p)hush()}};
$('fp').onclick=()=>pause(!run.p);$('fe').onclick=()=>end(false);$('fk').onclick=()=>{const k=run.a[run.i].k;let i=run.i;while(i<run.a.length&&run.a[i].k===k)i++;run.skip=true;if(i>=run.a.length)return end(true);run.i=i;run.e=0;run.all=secs(run.a.slice(0,i));pause(false);cue()};
addEventListener('keydown',e=>{if(e.key==='Escape')end(false)});document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true);else if(run)navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});else ui()});
const on=(i,f)=>$(i).onclick=e=>{const b=e.target.closest('button');if(b)f(b.dataset)};
on('sf',d=>start(build(flexOf(d.f),S.sec),'f'));on('ss',d=>{S.sec=+d.s;save();ui()});on('bt',d=>{S.min=+d.m;save();ui()});on('bf',d=>{$('c1w').hidden=true;start(breath(d.b),'b')});on('c0',d=>{c0=+d.n;ui()});on('c1',d=>{S.calm.push([c0,+d.n]);save();$('bm').textContent='حُفظ: من '+c0+' إلى '+d.n+'.';c0=null;$('c1w').hidden=true;ui()});
on('p0',d=>{p0=+d.n;$('km2').textContent='';ui()});on('pz1',d=>{const n=+d.n;S.pain.at(-1)[1]=n;save();$('km2').textContent=n>p0+1?'زاد الألم. غداً ابقَ في التهدئة، وإذا تكرر توقف واسأل معالجك.':'حُفظ. راقب ظهرك حتى الغد.';p0=null;$('p1w').hidden=true;ui()});on('hr',d=>{S.her=!!+d.q;save();ui()});
$('rb').onclick=()=>{const v=$('ri').value;if(v===''||!isFinite(v)){$('rt').textContent='اكتب رقماً أولاً.';return}S.reach[ago(0)]=+v;save();ui()};document.querySelectorAll('[data-one]').forEach(b=>b.onclick=()=>start(build([b.dataset.one],20),'try'));
const H={vpl:'#plan',vmain:'#90',vkg:'#kegel',vhw:'#pelvis',vst:'#stretch',vbr:'#breath',vbk:'#back'};
function view(id){if(id!=='vmain'&&$('play').textContent==='إيقاف مؤقت')$('play').click();for(const k in H)$(k).hidden=k!==id;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===id));if(id==='vpl')quiz();else ui();scrollTo(0,0);try{history.replaceState(null,'',H[id])}catch{}}
on('tabs',d=>view(d.v));
$('brest').onclick=()=>{try{const o=JSON.parse($('btext').value);if(!o.kg&&!o.fx&&!o.plan?.main?.start)throw 0;localStorage.setItem(LS,JSON.stringify({...all(),...o}));location.reload()}catch{$('bmsg').textContent='النص غير صحيح. الصق النسخة كاملة.'}};
ui();view(Object.keys(H).find(k=>H[k]===location.hash)||'vpl');
}
