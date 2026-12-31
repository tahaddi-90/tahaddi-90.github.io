// Movement analysis: turns body landmarks into repetitions, checks each one against rules made for that exercise, and says what could not be checked.
// No page code in the first part, so it can be tested on its own.
{
const D2=57.29578,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),med=a=>{const b=a.filter(x=>x!=null&&isFinite(x)).sort((x,y)=>x-y);return b.length?b[b.length>>1]:null},pct=(a,q)=>{const b=a.filter(x=>x!=null&&isFinite(x)).sort((x,y)=>x-y);return b.length?b[Math.round((b.length-1)*q)]:null};
const ang=(a,b,c)=>{let d=0,p=0,q=0;for(let i=0;i<a.length;i++){const u=a[i]-b[i],v=c[i]-b[i];d+=u*v;p+=u*u;q+=v*v}return p&&q?Math.acos(clamp(d/Math.sqrt(p*q),-1,1))*D2:null};
// ---------- what each exercise is judged on ----------
// v: best view, s side, f front, a any. sig: the measure that makes a repetition, from a (start) to b (full). full: share of that range needed at beginner, intermediate, advanced.
// ck: checks. must: without these the repetition is not called correct. na: what a camera cannot see in this exercise.
const sq={v:'s',sig:'kn',a:170,b:80,full:[.62,.72,.80],ck:['rom','lean','heel','valgus','hipfirst','bal','fast'],one:['lean','valgus'],lean:[60,56,52],fast:.7};
const push={v:'s',sig:'ch',full:[.48,.64,.76],ck:['sag','pike','rom','lock','flare','fast'],must:['sag'],fast:.6};
const curl={v:'s',sig:'el',a:155,b:60,full:[.62,.70,.76],ck:['rom','lock','drift','swing','fast'],must:['drift'],fast:.7};
const hng={v:'s',sig:'hp',a:170,b:95,full:[.50,.62,.70],ck:['rom','squatty','bal','fast'],must:['squatty'],na:['back'],fast:.8};
const F={
squat:sq,bsquat:sq,reach:sq,sitst:{...sq,full:[.55,.60,.66],ck:['rom','lean','valgus','bal','fast'],fast:.8},
thr:{...sq,ck:['rom','lean','heel','valgus','press','fast']},bthr:{...sq,ck:['rom','lean','heel','valgus','press','fast']},
lunge:{v:'s',sig:'kn2',a:170,b:92,full:[.55,.66,.76],ck:['rom','tilt','knin','step','fast'],one:['tilt','knin'],tilt:[28,24,20],fast:.7},
split:{v:'s',sig:'kn2',a:165,b:92,full:[.55,.66,.76],ck:['rom','tilt','knin','step','fast'],one:['tilt','knin'],tilt:[26,22,18],fast:.7},
hinge:{...hng,step:{0:.34}},rdl:{...hng,step:{0:.45}},brdl:{...hng,step:{0:.45}},
bridge:{v:'s',sig:'hpb',a:125,b:170,full:[.55,.66,.72],ck:['rom','arch','fast'],must:['rom'],fast:.5},
bkick:{v:'s',sig:'gap',a:.12,b:.5,full:[.5,.6,.7],ck:['rom','leanin','fast'],must:['leanin'],na:['back'],lean:[24,20,16],fast:.5},
calf:{v:'s',sig:'rise',a:0,b:.24,full:[.45,.55,.65],ck:['rom','bent','fast'],must:['bent'],fast:.4,adapt:1,sm:.17},
push,close:{...push,ck:['sag','pike','rom','lock','tuck','fast']},
wall:{v:'s',sig:'chx',full:[.38,.50,.60],ck:['line','rom','lock','fast'],must:['line'],fast:.6},
pike:{v:'s',sig:'ch',full:[.40,.52,.62],ck:['hiplow','rom','lock','fast'],must:['hiplow'],fast:.6},
press:{v:'a',sig:'up',a:.15,b:1.08,full:[.56,.64,.72],ck:['rom','back','fast'],up:1,fast:.5},
bohp:{v:'a',sig:'up',a:.15,b:1.08,full:[.56,.64,.72],ck:['rom','back','sym','fast'],up:1,fast:.4},
bpress:{v:'s',sig:'el',a:95,b:158,full:[.62,.70,.78],ck:['rom','swing','fast'],up:1,must:['swing'],fast:.4},
fpress:{v:'s',sig:'ch',full:[.72,.80,.85],ck:['rom','deep','fast'],up:1,fast:.4},
tri:{v:'s',sig:'el',a:160,b:75,full:[.55,.64,.72],ck:['rom','lock','drift','fast'],must:['drift'],fast:.55},
btri:{v:'s',sig:'up',a:1.05,b:.2,full:[.55,.64,.72],ck:['rom','lock','drift','fast'],must:['drift'],fast:.7},
curl:{...curl,sig:'el1'},bcurl:curl,
row:{v:'s',sig:'el1',a:160,b:88,full:[.52,.62,.70],ck:['rom','lock','upright','twist','fast'],must:['twist'],na:['back'],fast:.6},
brow:{v:'s',sig:'el',a:160,b:85,full:[.52,.62,.70],ck:['rom','lock','swing','fast'],must:['swing'],na:['back'],fast:.6},
pover:{v:'s',sig:'sa',a:85,b:165,full:[.48,.58,.66],ck:['rom','fast'],na:['back'],fast:.8},
bapart:{v:'f',sig:'hands',a:1,b:3.6,full:[.55,.65,.74],ck:['rom','elbent','shrug','sym','fast'],must:['elbent'],fast:.5},
w:{v:'s',sig:'wx',a:.85,b:.15,full:[.45,.55,.62],ck:['rom','chest','fast'],must:['chest'],fast:.5},
bwalk:{v:'f',sig:'feet',a:1.5,b:3,full:[.45,.55,.65],ck:['rom','close','tall','tiltf','fast'],must:['tall'],fast:.3,sm:.14},
bug:{v:'s',alt:1,sig:'hpx',a:95,b:165,full:[.5,.62,.72],ck:['rom','fast'],na:['back'],fast:.8},
bird:{v:'s',alt:1,sig:'hpx',a:95,b:168,full:[.55,.66,.74],ck:['rom','high','fast'],must:['high'],fast:.7},
march:{v:'a',alt:1,sig:'lift',a:.05,b:.95,full:[.45,.55,.65],ck:['rom','tiltf','leanin','fast'],one:['tiltf','leanin'],lean:[18,15,12],fast:.35},
walkout:{v:'s',sig:'reachx',a:.32,b:.78,full:[.62,.70,.78],step:{0:.5},ck:['rom','sagend','fast'],must:['rom'],fast:.45,sm:.16},
// held positions: time in good position is counted, not repetitions
plank:{v:'s',hold:1,ck:['sag','pike','elbow'],must:['sag']},rplank:{v:'s',hold:1,ck:['sag','pike'],must:['sag']},side:{v:'a',hold:1,ck:['sag','pike'],must:['sag']},climber:{v:'s',hold:1,ck:['sag','pike'],must:['pike']},
onel:{v:'f',hold:1,ck:['foot','tiltf','sway'],must:['foot']},tandem:{v:'a',hold:1,ck:['tiltf','sway'],one:['tiltf','sway']},hip:{v:'s',hold:1,ck:['tilt'],must:['tilt'],tilt:[20,17,14]},
walk:{v:'a',hold:1,ck:['tiltf','leanin'],one:['tiltf','leanin'],lean:[20,17,14]},stepj:{v:'f',hold:1,ck:['tiltf'],must:['tiltf']},
// rehabilitation and neck moves, used from their own pages
slr:{v:'s',sig:'hp',a:172,b:128,full:[.55,.66,.76],ck:['rom','kneeb','fast'],must:['kneeb'],fast:.7},laq:{v:'s',sig:'kn',a:95,b:168,full:[.62,.74,.84],up:1,ck:['rom','back','fast'],fast:.6},abd:{v:'a',sig:'gap',a:.08,b:.62,full:[.5,.6,.7],ck:['rom','fast'],fast:.6},heel:{v:'s',sig:'rise',a:0,b:.24,full:[.45,.55,.65],ck:['rom','bent','fast'],must:['bent'],fast:.4,adapt:1,sm:.17},
nrot:{v:'f',alt:1,sig:'nr',a:.02,b:.42,full:[.45,.55,.65],ck:['rom','fast'],fast:.7,sm:.12},nlat:{v:'f',alt:1,sig:'nl',a:4,b:38,full:[.45,.55,.65],ck:['rom','shrug','fast'],must:['shrug'],fast:.7,sm:.12},
// a camera cannot judge these: the pull is a still effort, or the movement is inside the spine
towel:{no:'شدّ ثابت: الكاميرا لا ترى قوة الشد.'},cat:{no:'الحركة داخل العمود الفقري، ونقاط الجسم لا تكشفها بدقة.'},thor:{no:'دوران الصدر على الأرض يغطي نصف الجسم عن الكاميرا.'}};
// s: on screen, w: why, h: how, x: clearer wording when it comes back. p: priority, lower first. j: body part to colour
const T={
sag:{p:1,j:'hip',s:'ارفع وركك قليلاً',n:'هبوط الورك',w:'هبوط الورك يحمّل أسفل الظهر بدل البطن.',h:'اعصر الأرداف واسحب السرة للداخل، حتى يصبح الكتف والورك والكعب على خط واحد.',x:'أنقص المدى، أو انزل على الركبتين، ولا تكمل التكرار إلا والورك في الخط.'},
valgus:{p:1,j:'knee',s:'ركبتاك باتجاه أصابعك',n:'دخول الركبتين للداخل',w:'دخول الركبة يزيد الحمل على جانبها ويضعف الدفع.',h:'ادفع الركبتين للخارج فوق الإصبع الثاني طوال النزول والصعود.',x:'انزل أقل، وأبطئ، وفكر أنك تفرّق الأرض بقدميك.'},
knin:{p:1,j:'knee',s:'ركبتك فوق قدمك',n:'دخول الركبة الأمامية',w:'الركبة خارج خط القدم تفقد ثباتها.',h:'وجّه الركبة الأمامية نحو الإصبع الثاني.',x:'استند بيدك على حائط، وانزل نصف المدى حتى تثبت الركبة.'},
back:{p:1,j:'torso',s:'لا تمل للخلف، شد بطنك',n:'الميل للخلف',w:'الميل للخلف ينقل الدفع من الكتف إلى أسفل الظهر.',h:'اعصر الأرداف والبطن قبل كل دفعة، وابقِ الأضلاع للأسفل.',x:'خفف الوزن، أو ادفع وأنت جالس.'},
swing:{p:2,j:'torso',s:'ثبّت جذعك',n:'تأرجح الجذع',w:'التأرجح يأخذ العمل من العضلة ويحمّل الظهر.',h:'شد البطن، وحرّك الذراع فقط.',x:'خفف المقاومة، أو قف وظهرك على حائط.'},
twist:{p:2,j:'torso',s:'ثبّت ظهرك ولا تدوّره',n:'حركة الجذع مع السحب',w:'تحريك الجذع يسرق العمل من الظهر العلوي.',h:'ابقِ الصدر موازياً للأرض، واسحب الكوع نحو الورك.',x:'خفف الوزن، وتوقف ثانية في الأعلى دون أن يرتفع صدرك.'},
lean:{p:2,j:'torso',s:'ارفع صدرك',n:'ميل الجذع كثيراً للأمام',w:'الميل الزائد ينقل الحمل من الفخذ إلى أسفل الظهر.',h:'ابدأ النزول بالركبتين والورك معاً، وصدرك للأعلى.',x:'امسك الوزن أمام صدرك، وانزل إلى كرسي حتى تتعود.'},
tilt:{p:2,j:'torso',s:'جذعك مستقيم',n:'ميل الجذع',w:'ميل الجذع يبعد الحمل عن الفخذ والأرداف.',h:'انزل عمودياً كأن حبلاً يشد رأسك للأعلى.',x:'اسند يدك على كرسي، وانظر أمامك.'},
leanin:{p:2,j:'torso',s:'جذعك مستقيم',n:'ميل الجذع للأمام',w:'الميل يعوّض عن حركة الورك أو البطن.',h:'قف طويلاً، وشد البطن قبل الحركة.',x:'صغّر الحركة، وامسك حائطاً حتى يثبت جذعك.'},
tiltf:{p:2,j:'torso',s:'لا تمل لجهة',n:'ميل الجذع لجهة',w:'الميل يعني أن جانب الورك لا يثبّت الحوض.',h:'شد البطن، وابقِ الكتفين بمستوى واحد.',x:'أبطئ الحركة، أو المس حائطاً بإصبع.'},
heel:{p:2,j:'foot',s:'ثبّت كعبيك على الأرض',n:'ارتفاع الكعبين',w:'رفع الكعب ينقل الحمل إلى الركبة ويقلل الثبات.',h:'وزّع وزنك على القدم كلها، واضغط بالكعب.',x:'وسّع وقفتك ووجّه الأصابع للخارج قليلاً، أو انزل أقل.'},
hipfirst:{p:3,j:'hip',s:'ارفع الصدر والورك معاً',n:'صعود الورك قبل الصدر',w:'صعود الورك أولاً يترك الحمل على الظهر.',h:'ادفع الأرض، وابدأ الصعود بصدرك.',x:'توقف ثانية في الأسفل، ثم اصعد ببطء وصدرك مرفوع.'},
squatty:{p:2,j:'knee',s:'ادفع الورك للخلف، لا الركبة',n:'ثني الركبة كثيراً',w:'ثني الركبة يحوّل الحركة إلى سكوات ويترك خلف الفخذ.',h:'ثبّت الركبة على ثني خفيف، وادفع الورك نحو حائط خلفك.',x:'قف أمام حائط بمسافة شبر، والمسه بوركك في كل تكرار.'},
pike:{p:2,j:'hip',s:'أنزل وركك قليلاً',n:'ارتفاع الورك',w:'رفع الورك يخفف العمل عن البطن والصدر.',h:'أنزل الورك حتى يصبح على خط الكتف والكعب.',x:'صوّر نفسك من الجانب: يجب ألا يظهر مثلث عند الورك.'},
hiplow:{p:2,j:'hip',s:'ارفع وركك أعلى',n:'الورك نازل',w:'نزول الورك يحوّله إلى ضغط عادي ويترك الكتف.',h:'قرّب قدميك من يديك، وارفع الورك كحرف V مقلوب.',x:'ارفع قدميك أو قرّبهما أكثر، وانزل برأسك أمام يديك.'},
line:{p:2,j:'hip',s:'جسمك خط واحد',n:'ثني الورك',w:'ثني الورك يخفف العمل عن الصدر والبطن.',h:'شد البطن والأرداف، وتحرك كقطعة واحدة.',x:'اقترب من الحائط خطوة، وثبّت الورك أولاً.'},
flare:{p:3,j:'elbow',s:'قرّب كوعيك من جسمك',n:'فتح الكوعين',w:'الكوع المفتوح يضغط على مقدمة الكتف.',h:'اجعل الكوع بزاوية 45 درجة تقريباً مع الجسم.',x:'لفّ يديك للخارج قليلاً، وفكر أنك تشد الأرض نحو قدميك.'},
tuck:{p:3,j:'elbow',s:'ألصق كوعيك بجسمك',n:'تباعد الكوعين',w:'تباعد الكوع يحوّل العمل من الترايسبس إلى الصدر.',h:'وجّه الكوعين للخلف نحو القدمين.',x:'ضع يديك تحت كتفيك مباشرة، وانزل أبطأ.'},
drift:{p:2,j:'elbow',s:'ثبّت كوعك',n:'حركة الكوع',w:'الكوع المتحرك يسمح للكتف بأخذ العمل.',h:'ثبّت العضد مكانه، وحرّك الساعد فقط.',x:'خفف الوزن، وتخيل أن كوعك مسمّر في مكانه.'},
arch:{p:2,j:'hip',s:'لا تقوّس ظهرك في الأعلى',n:'رفع زائد في الأعلى',w:'الرفع الزائد يأتي من أسفل الظهر لا من الأرداف.',h:'توقف عندما يصبح الكتف والورك والركبة على خط واحد.',x:'اسحب الحوض للداخل قبل الرفع، واعصر الأرداف ثانية.'},
chest:{p:3,j:'torso',s:'صدرك قريب من الأرض',n:'رفع الجذع عالياً',w:'الرفع العالي يضغط أسفل الظهر.',h:'ارفع الصدر سنتيمترات فقط، واسحب الكوعين.',x:'أبقِ أضلاعك على الأرض، وحرّك الذراعين فقط.'},
upright:{p:3,j:'torso',s:'انحنِ من الورك أكثر',n:'وقوف عالٍ أثناء السحب',w:'كلما وقفت أكثر، قلّ عمل الظهر.',h:'ادفع الورك للخلف حتى يقترب الجذع من موازاة الأرض.',x:'استند بيدك على كرسي أخفض.'},
rom:{p:4,j:'main',s:'أكمل المدى',n:'مدى ناقص',w:'المدى الناقص يترك جزءاً من العضلة بلا عمل.',h:'أبطئ، وأكمل الحركة إلى آخر مدى مريح.',x:'خفف المقاومة أو اختر خطوة أسهل، وأكمل المدى كله.'},
deep:{p:5,j:'elbow',s:'انزل حتى يلمس الكوع الأرض',n:'نزول ناقص',w:'النزول الناقص يقلل عمل الصدر.',h:'انزل بهدوء حتى يلمس الكوعان الأرض.',x:'خفف الوزن، وعدّ ثانيتين في النزول.'},
lock:{p:5,j:'main',s:'ارجع إلى البداية كاملاً',n:'رجوع ناقص',w:'الرجوع الناقص يقصّر الحركة.',h:'مدّ المفصل حتى نهايته المريحة قبل التكرار التالي.',x:'توقف نصف ثانية في البداية بين كل تكرارين.'},
step:{p:4,j:'foot',s:'وسّع خطوتك',n:'خطوة قصيرة',w:'الخطوة القصيرة تدفع الركبة للأمام وتقلل الثبات.',h:'خذ خطوة أطول حتى تنزل عمودياً بين القدمين.',x:'علّم مكان القدمين على الأرض، وارجع إلى نفس المكان.'},
press:{p:4,j:'elbow',s:'أكمل الدفع فوق رأسك',n:'دفع ناقص للأعلى',w:'الدفع الناقص يترك الكتف بلا مدى كامل.',h:'قف كاملاً، ثم مدّ الذراعين بجانب الأذنين.',x:'افصل الحركتين: قف أولاً، ثم ادفع.'},
sym:{p:4,j:'elbow',s:'ساوِ بين الذراعين',n:'فرق بين الذراعين',w:'الفرق يعني أن جهة تعمل أكثر من الأخرى.',h:'اتبع سرعة الذراع الأضعف.',x:'خفف المقاومة، وتوقف لحظة في الأعلى حتى تتساوى الذراعان.'},
elbent:{p:3,j:'elbow',s:'ذراعاك ممدودتان',n:'ثني الكوعين',w:'ثني الكوع ينقل العمل من خلف الكتف إلى الذراع.',h:'ابقِ الذراعين ممدودتين، وافتح من الكتف.',x:'أرخِ الإلاستيك قليلاً، وافتح أبطأ.'},
shrug:{p:4,j:'torso',s:'أنزل كتفيك',n:'رفع الكتفين',w:'رفع الكتف يشد الرقبة.',h:'أبعد الكتفين عن الأذنين قبل الفتح.',x:'خذ زفيراً، وأنزل الكتفين، ثم افتح.'},
close:{p:4,j:'foot',s:'لا تضم قدميك',n:'ضم القدمين',w:'ضم القدمين يرخي الإلاستيك ويوقف عمل جانب الورك.',h:'أبقِ مسافة بعرض الورك بين القدمين دائماً.',x:'خطوات أصغر، والإلاستيك مشدود طوال الوقت.'},
tall:{p:3,j:'knee',s:'انزل نصف سكوات',n:'وقوف مستقيم',w:'الوقوف المستقيم يقلل عمل الأرداف.',h:'اثنِ الركبتين قليلاً وابقَ في هذا الارتفاع.',x:'تخيل سقفاً منخفضاً فوق رأسك طوال المجموعة.'},
bent:{p:3,j:'knee',s:'ركبتاك مستقيمتان',n:'ثني الركبة',w:'ثني الركبة يخفف العمل عن السمانة.',h:'ثبّت الركبتين، وارفع من الكاحل فقط.',x:'استند على حائط، واصعد أبطأ.'},
kneeb:{p:2,j:'knee',s:'أبقِ ركبتك مفرودة',n:'انثناء الركبة',w:'ثني الركبة يخفف العمل عن الفخذ الأمامي.',h:'شد الفخذ أولاً حتى تستقيم الركبة، ثم ارفع.',x:'ارفع أقل، واثبت ثانية والركبة مفرودة.'},
high:{p:3,j:'foot',s:'رجلك بمستوى الورك',n:'رفع الرجل عالياً',w:'الرفع العالي يقوّس أسفل الظهر.',h:'مدّ الكعب للخلف، لا للأعلى.',x:'مرّر أصابع القدم قريبة من الأرض وأنت تمدّها.'},
sagend:{p:2,j:'hip',s:'ارفع وركك في البلانك',n:'هبوط الورك في البلانك',w:'هبوط الورك يحمّل أسفل الظهر.',h:'اعصر الأرداف قبل أن تبعد يديك.',x:'امشِ نصف المسافة فقط حتى يثبت الورك.'},
elbow:{p:4,j:'elbow',s:'كوعك تحت كتفك',n:'الكوع بعيد عن الكتف',w:'الكوع البعيد يزيد الحمل على الكتف.',h:'ضع الكوعين تحت الكتفين مباشرة.',x:'انزل على الركبتين، ورتّب الكوعين، ثم ارفع.'},
foot:{p:2,j:'foot',s:'ارفع قدمك',n:'لمس الأرض بالقدم',w:'لمس الأرض يعني أن التوازن انقطع.',h:'انظر إلى نقطة ثابتة، وارفع القدم من جديد.',x:'المس الحائط بإصبع واحد.'},
sway:{p:3,j:'hip',s:'ثبّت جسمك',n:'تأرجح',w:'التأرجح الكبير يقلل فائدة تمرين التوازن.',h:'اضغط الأرض بالقدم كلها، وشد البطن.',x:'المس الحائط بإصبع، ثم ارفعه ثواني قليلة.'},
bal:{p:3,j:'foot',s:'ثبّت قدميك',n:'فقدان التوازن',w:'تحريك القدمين يعني أن الحمل ليس فوق منتصف القدم.',h:'وزّع وزنك على القدم كلها، وانظر أمامك.',x:'أبطئ النزول، أو قف قرب حائط.'},
fast:{p:6,j:'main',s:'أبطئ النزول',n:'سرعة زائدة',w:'السرعة تقلل وقت عمل العضلة والتحكم.',h:'انزل في ثانيتين، واصعد في ثانية.',x:'عدّ بصوتك: واحد، اثنان، في كل نزول.'}};
const ROM={slr:'ارفع رجلك أعلى قليلاً',laq:'افرد ركبتك أكثر',abd:'ارفع رجلك أكثر',heel:'اصعد أعلى على أصابعك',nrot:'لفّ رأسك أبعد، بلا ألم',nlat:'قرّب أذنك من كتفك أكثر',kn:'انزل أكثر',kn2:'انزل أكثر',hp:'ادفع الورك للخلف أكثر',bridge:'ارفع الورك أكثر',push:'قرّب صدرك من الأرض',close:'قرّب صدرك من الأرض',wall:'قرّب صدرك من الحائط',pike:'انزل برأسك أكثر',press:'مدّ ذراعك للنهاية',bohp:'مدّ ذراعيك للنهاية',bpress:'مدّ ذراعيك للنهاية',fpress:'مدّ ذراعيك للنهاية',tri:'اثنِ الكوع أكثر',btri:'اثنِ الكوع أكثر',curl:'ارفع يدك حتى الكتف',bcurl:'ارفع يديك حتى الكتف',row:'اسحب الكوع أعلى',brow:'اسحب الكوعين أكثر',w:'اسحب الكوعين أكثر',pover:'أنزل الوزن خلف رأسك أكثر',bapart:'افتح ذراعيك أكثر',calf:'اصعد أعلى على أصابعك',bkick:'ادفع رجلك للخلف أكثر',bwalk:'خطوة أوسع',bug:'مدّ رجلك أكثر',bird:'مدّ رجلك أكثر',march:'ارفع ركبتك أكثر',walkout:'امشِ بيديك أبعد'};
const FAST={slr:'أنزل رجلك ببطء',laq:'أنزل قدمك ببطء',abd:'أنزل رجلك ببطء',heel:'انزل ببطء',nrot:'حرّك رأسك أبطأ',nlat:'حرّك رأسك أبطأ',press:'أنزل الوزن ببطء',bohp:'ارجع ببطء',bridge:'انزل ببطء',calf:'انزل ببطء',curl:'أنزل الوزن ببطء',bcurl:'ارجع ببطء',row:'أنزل الوزن ببطء',brow:'ارجع ببطء',bapart:'ارجع ببطء',bwalk:'خطوة أهدأ',march:'أبطأ',bug:'أبطأ',bird:'أبطأ',bkick:'ارجع ببطء',w:'ارجع ببطء',tri:'أبطأ',btri:'أبطأ',pover:'أبطأ',walkout:'امشِ أبطأ'};
const NA={back:'استدارة الظهر: نقاط الجسم لا تكشفها. راقبها بمرآة أو بتصوير جانبي.'},GOOD=['تقنية ممتازة!','تكرار مثالي!','تحكم رائع!','أكمل هكذا!'];
const txt=(c,k,rep)=>{const t=T[c],f=F[k]||{};return{...t,s:c==='rom'?ROM[k]||ROM[f.sig]||t.s:c==='fast'?FAST[k]||t.s:t.s,h:rep>1&&t.x?t.x:t.h}};

// ---------- one camera frame: landmarks to measures ----------
// p: 33 image points {x,y,visibility} in 0..1, w: the same in metres, asp: picture width / height
const L=(l,r)=>[l,r],IX={sh:L(11,12),el:L(13,14),wr:L(15,16),hp:L(23,24),kn:L(25,26),an:L(27,28),he:L(29,30),to:L(31,32),ea:L(7,8)};
function measure(p,w,asp){const P=i=>[p[i].x*asp,p[i].y],W=i=>[w[i].x,w[i].y,w[i].z],V=i=>p[i].visibility??1,inn=i=>p[i].x>-.02&&p[i].x<1.02&&p[i].y>-.02&&p[i].y<1.02,vis=i=>inn(i)?V(i):Math.min(V(i),.2);
 const m={vis:{}},mid=(q,k)=>[0,1,2].slice(0,q(0).length).map(a=>(q(IX[k][0])[a]+q(IX[k][1])[a])/2);for(const k in IX)m.vis[k]=IX[k].map(vis);
 // 0 facing the camera, 90 from the side
 const lr=[0,1,2].map(a=>(w[12][['x','y','z'][a]]-w[11][['x','y','z'][a]])+(w[24][['x','y','z'][a]]-w[23][['x','y','z'][a]]));m.view=Math.atan2(Math.abs(lr[2]),Math.hypot(lr[0],lr[1]))*D2;
 const sd=['sh','hp','kn'].map(k=>m.vis[k]).reduce((a,v)=>[a[0]+v[0],a[1]+v[1]],[0,0]);const n=m.near=sd[1]>sd[0]?1:0,side=m.view>48;
 const A=(a,b,c)=>[0,1].map(i=>{const q=[a,b,c].map(k=>IX[k][i]);const v=Math.min(...q.map(vis));return v<.4?null:side?ang(...q.map(P)):ang(...q.map(W))});
 m.hpa=[0,1].map(i=>{const q=['sh','hp','kn'].map(k=>IX[k][i]);return side?ang(...q.map(P)):ang(...q.map(W))});m.kn=A('hp','kn','an');m.el=A('sh','el','wr');m.hp=A('sh','hp','kn');m.sa=A('hp','sh','el');m.side=side;
 const sh=mid(P,'sh'),hp=mid(P,'hp'),an=mid(P,'an'),S=i=>P(IX.sh[i]),H=i=>P(IX.hp[i]),K=i=>P(IX.kn[i]),N=i=>P(IX.an[i]),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 m.tor=dist(sh,hp)||1e-3;m.leg=(dist(H(n),K(n))+dist(K(n),N(n)))||1e-3;m.sh=sh;m.hip=hp;m.ank=an;
 // trunk against the vertical, in the picture
 m.tr=Math.atan2(Math.abs(sh[0]-hp[0]),hp[1]-sh[1])*D2;m.trs=Math.atan2(sh[0]-hp[0],hp[1]-sh[1])*D2;
 // which way the person faces, from the feet or the nose
 const fd=P(IX.to[n])[0]-P(IX.he[n])[0],nz=P(0)[0]-(P(7)[0]+P(8)[0])/2;m.face=Math.abs(fd)>.02?Math.sign(fd):Math.sign(nz)||1;
 // hip against the line shoulder to ankle (or knee when the knees are down): plus is above
 const end=(m.kn[n]??180)<135?K(n):N(n),a=S(n),h=H(n),dx=end[0]-a[0],dy=end[1]-a[1],ln=Math.hypot(dx,dy)||1e-3,tt=((h[0]-a[0])*dx+(h[1]-a[1])*dy)/ln/ln,fx=a[0]+dx*tt,fy=a[1]+dy*tt;m.dev=(Math.abs(dx)>.5*Math.abs(dy)?fy-h[1]:(h[0]-fx)*m.face)/ln;m.flat=Math.abs(dx)/ln;
 const kd=K(n),ad=[kd[0]-a[0],kd[1]-a[1]],al=Math.hypot(...ad)||1e-3,t2=((h[0]-a[0])*ad[0]+(h[1]-a[1])*ad[1])/al/al;m.dev2=(a[1]+ad[1]*t2-h[1])/al;
 m.vis.leg=Math.min(m.vis.kn[n],m.vis.an[n]);
 const fw=Math.abs(N(0)[0]-N(1)[0]),kw=Math.abs(K(0)[0]-K(1)[0]),hw=dist(H(0),H(1)),sw=dist(S(0),S(1))||1e-3;m.fw=fw/m.leg;m.kr=fw>.05*m.leg?kw/fw:null;m.feet=fw/(hw||1e-3);m.hands=dist(P(15),P(16))/sw;m.gap=dist(N(0),N(1))/m.leg;m.sw=sw/m.tor;
 // knee inside the line hip to ankle, each leg, share of the shank
 m.kin=[0,1].map(i=>{const q=(K(i)[1]-H(i)[1])/((N(i)[1]-H(i)[1])||1e-3),x=H(i)[0]+(N(i)[0]-H(i)[0])*q,c=hp[0],o=Math.sign(N(i)[0]-c)||1;return(x-K(i)[0])*o/(dist(K(i),N(i))||1e-3)});
 const sk=dist(K(n),N(n))||1e-3;m.rise=(P(IX.to[n])[1]-P(IX.he[n])[1])/sk;m.lift=[0,1].map(i=>{const v=(K(i)[1]-H(i)[1])/(dist(H(i),K(i))||1e-3);return side?1-v:1-(w[IX.kn[i]].y-w[IX.hp[i]].y)/Math.hypot(...[0,1,2].map(a=>W(IX.kn[i])[a]-W(IX.hp[i])[a]))});
 m.fy=Math.abs(N(0)[1]-N(1)[1])/m.leg;const body=dist(P(0),an);m.reachx=Math.abs(P(IX.wr[n])[0]-N(n)[0])/((m.tor+m.leg)*1.2);m.ear=(sh[1]-(P(7)[1]+P(8)[1])/2)/m.tor;
 m.low=P(IX.wr[n])[1]>N(n)[1]-.16*m.leg;const wr=P(IX.wr[n]),sn=S(n),ax=[sn[0]-h[0],sn[1]-h[1]],aL=Math.hypot(...ax)||1e-3;m.dy=Math.abs(wr[1]-sn[1]);m.dx=Math.abs(wr[0]-sn[0]);m.wx=((wr[0]-sn[0])*ax[0]+(wr[1]-sn[1])*ax[1])/aL/aL;m.hpb=m.hpa[n]==null?null:m.dev2>0?360-m.hpa[n]:m.hpa[n];{const i=(m.hpa[0]??0)+(ang(H(0),K(0),N(0))??0)>=(m.hpa[1]??0)+(ang(H(1),K(1),N(1))??0)?0:1,e=N(i),q=S(i),b=H(i),X=e[0]-q[0],Y=e[1]-q[1],l=Math.hypot(X,Y)||1e-3,u=((b[0]-q[0])*X+(b[1]-q[1])*Y)/l/l;m.devL=(q[1]+Y*u-b[1])/l;m.flatL=Math.abs(X)/l}{const el=P(7),er=P(8),a=Math.atan2(er[1]-el[1],er[0]-el[0]),b=Math.atan2(S(1)[1]-S(0)[1],S(1)[0]-S(0)[0]);let d=(a-b)*D2;while(d>180)d-=360;while(d<-180)d+=360;m.nls=d;m.nl=Math.abs(d);const sw=dist(S(0),S(1))||1e-3;m.nrs=(P(0)[0]-(el[0]+er[0])/2)/(sw*.42);m.nr=Math.abs(m.nrs)}m.up=[15,16].map(i=>((P(11)[1]+P(12)[1])/2-P(i)[1])/m.tor);m.sw2=dist(S(0),S(1))/m.tor;if(m.view<52&&m.sw2<.3&&hw/m.tor<.26){m.view=65;m.side=true}m.elx=Math.abs(P(IX.el[n])[0]-S(n)[0])/(dist(S(n),P(IX.el[n]))||1e-3);m.wup=P(IX.wr[n])[1]<P(0)[1];m.ay=[N(0)[1],N(1)[1]];m.anx=[N(0),N(1)];m.legh=[0,1].map(i=>(H(i)[1]-N(i)[1])/m.leg);
 const xs=[],ys=[];for(let i=0;i<33;i++)if(V(i)>.5){xs.push(p[i].x*asp);ys.push(p[i].y)}m.box=xs.length?[Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]:[0,0];return m}

// ---------- can the camera judge this exercise now ----------
const NEED={nr:['sh','ea'],nl:['sh','ea'],up:['sh','wr','hp'],ch:['sh','wr'],chx:['sh','wr'],hpb:['sh','hp','kn'],wx:['sh','wr','hp'],kn:['hp','kn','an'],kn2:['hp','kn','an'],hp:['sh','hp','kn'],hpx:['sh','hp','kn'],el:['sh','el','wr'],el1:['sh','el','wr'],sa:['hp','sh','el'],gap:['hp','kn','an'],rise:['kn','he','to'],hands:['sh','wr'],feet:['hp','an'],lift:['hp','kn'],reachx:['sh','wr','an']};
function need(k){const f=F[k],s=new Set(f.sig?NEED[f.sig]:['sh','hp']);if(f.hold||/sag|line|pike/.test(f.ck.join()))for(const x of['sh','hp','kn'])s.add(x);if(/lean|tilt|swing|twist|back/.test(f.ck.join()))for(const x of['sh','hp'])s.add(x);if(k==='onel')s.add('an');return[...s]}
const PART={sh:'كتفيك',el:'كوعك',wr:'يديك',hp:'وركك',kn:'ركبتيك',an:'قدميك',he:'قدميك',to:'قدميك'};
function ready(k,m,light){const f=F[k];if(!f||f.no)return{ok:0,na:1,t:f?.no||'هذا التمرين بلا تقييم بالكاميرا.'};if(light!=null&&light<38)return{ok:0,t:'الإضاءة ضعيفة. أشعل ضوءاً أمامك.'};if(!m)return{ok:0,t:'لا أرى جسمك. ابتعد حتى يظهر كاملاً.'};
 const bad=need(k).find(x=>f.v==='f'?Math.min(...m.vis[x])<.5:m.vis[x][m.near]<.5);if(bad)return{ok:0,t:'أظهر '+PART[bad]+' في الصورة.'};if(Math.max(...m.box)<.22&&m.tor+m.leg<.24)return{ok:0,t:'أنت بعيد. اقترب قليلاً من الهاتف.'};
 if(f.v==='s'&&m.view<42)return{ok:1,part:1,t:'قف جانبياً للكاميرا لتقييم أدق.'};if(f.v==='f'&&m.view>48)return{ok:1,part:1,t:'واجه الكاميرا لتقييم أدق.'};return{ok:1,t:''}}

// ---------- the coach for one set ----------
class Form{
 constructor(k,o={}){this.k=k;this.f=F[k];this.lv=o.lv||0;this.l=o.l||0;this.full=this.f.step?.[this.l]??this.f.full?.[this.lv];this.R=[];this.fr=[];this.all=0;this.seenN=0;this.st=0;this.p=null;this.er={};this.hold={g:0,b:0,u:0};this.cur='';this.v=[];this.last=null;this.log=[]}
 get no(){return!this.f||!!this.f.no}
 // main measure as a share of the range
 val(m){const f=this.f,s=f.sig,n=m.near;if((s==='hands'||s==='feet')&&m.view>54)return null;const two=a=>{const b=a.filter(x=>x!=null);return b.length?b.reduce((x,y)=>x+y)/b.length:null};let v;
  if(s==='kn'||s==='hp'||s==='sa'||s==='el')v=m.side?m[s][n]??null:two(m[s]);else if(s==='kn2')v=two(m.kn);
  else if(s==='el1'){this.arm??=[[],[]];m.el.forEach((x,i)=>x!=null&&this.arm[i].push(x));const r=this.arm.map(a=>a.length>5?pct(a,.95)-pct(a,.05):0);if(this.sideI==null&&Math.max(...r)>35)this.sideI=r[1]>r[0]?1:0;if(this.sideI==null){(this.wait??=[]).push(m);if(this.wait.length>150)this.wait.shift();return null}v=m.el[this.sideI]??null}
  else if(s==='ch'||s==='chx'){v=null;if(Math.min(m.vis.sh[n],m.vis.wr[n])>.4){const q=s==='ch'?m.dy:m.dx;this.dq=(this.dq||[]).concat(q).slice(-4);const g=med(this.dq);this.D=Math.max((this.D||m.tor*.95)*.9995,g);v=f.up?1-(1-q/this.D)/.345:(1-q/this.D)/.345}return v==null?null:v}else if(s==='up'){v=Math.min(m.vis.sh[n],Math.max(...m.vis.wr))>.4?this.k==='bohp'?m.side?m.up[n]:(m.up[0]+m.up[1])/2:Math.max(...m.up):null}else if(s==='hpx')v=Math.max(...m.hpa);else if(s==='lift'){const b=m.lift.filter(x=>x!=null);v=b.length?Math.max(...b):null}else if(s==='rise'){v=m.vis.he[n]>.4&&m.vis.to[n]>.4?m.rise:null}else if(s==='reachx')v=m.vis.wr[n]>.3?m.low&&m.view>54?m.reachx:f.a:null;else v=need(this.k).every(x=>Math.min(...m.vis[x])>.3||m.vis[x][n]>.5)?m[s]:null;
  if(v==null)return null;if(f.adapt){this.b0=this.b0==null?v:v<this.b0?v:this.b0+(v-this.b0)*.002;v-=this.b0}return(v-f.a)/(f.b-f.a)}
 push(m,t){this.all++;if(!m){this.miss(t);return null}this.v.push(m.view);if(this.v.length>90)this.v.shift();m.t=t;if(this.f.hold)return this.still(m,t);const w0=this.sideI==null,raw=this.val(m);if(w0&&this.sideI!=null&&this.wait){const w=this.wait;this.wait=null;this.missN=this.missR=0;let q=null;for(const x of w)q=this.push(x,x.t)||q;return this.push(m,t)||q}if(raw==null){this.miss(t);return null}this.seenN++;
  const dt=this.t!=null?Math.min(.3,t-this.t):.07;this.t=t;{const h=this.hr=(this.hr||[]).concat(clamp(raw,-.7,1.8)).slice(-3);if(h.length>2)this.nz=(this.nz??.04)*.94+.06*Math.min(.4,Math.abs(h[0]-2*h[1]+h[2])/1.96)}const h3=this.h3=(this.h3||[]).concat(clamp(raw,-.7,1.8)).slice(this.f.sm?-5:-3),q=h3.length<3?h3[h3.length-1]:med(h3);this.p=this.p==null?q:this.p+(q-this.p)*(1-Math.exp(-dt/(this.f.sm||.09)));m.p=this.p;this.fr.push(m);if(this.fr.length>400)this.fr.shift();return this.step(m,t)}
 miss(t){this.gapT=t;this.missN=(this.missN||0)+1;if(this.st)this.missR=(this.missR||0)+1}
 // a repetition is a swing away from where the set began and back again. dir -1 when the person starts at the far end, such as arms already up
 step(m,t){const S=this,f0=S.f;if(S.dir==null){S.ini=(S.ini||[]).concat(S.p);if(S.ini.length<4)return null;S.dir=med(S.ini)>.62?-1:1;S.lo=S.p*S.dir;S.i0=0;S.t0=t;S.st=0}const x=S.p*S.dir;
  if(!S.st){if(x<=S.lo+.02){S.lo=Math.min(S.lo,x);S.t0=t;S.i0=S.fr.length-1}else if(x>S.lo+.05&&x<S.lo+.12&&S.slow!==1){S.slow=1}S.min=Math.max(.22,(f0.sm?2.4:3.2)*(S.nz||0));if(x>S.lo+S.min){S.st=1;S.hi=x;S.th=t;S.missR=0}else S.lo+=(x-S.lo)*(t-S.t0>2?.03:0);return null}
  if(x>S.hi){S.hi=x;S.th=t}const am=S.hi-S.lo;
  if(x<S.hi-.12)S.turn=1;
  // back near the start, or a new swing began before getting there
  if(x<S.lo+Math.max(.12,.28*am)){return S.end(t,x)}
  if(S.turn){S.vl=Math.min(S.vl??9,x);if(x>S.vl+Math.max(.25,.35*am)){const r=S.end(S.t,S.vl);S.st=1;S.lo=S.vl0;S.hi=x;S.th=t;S.i0=S.fr.length-1;S.t0=t;S.vl=null;S.turn=0;return r}}return null}
 end(t,x){const S=this,f=S.f,fr=S.fr.slice(Math.max(0,S.i0>S.fr.length?0:S.fr.findIndex(q=>q.t>=S.t0-.05))),am=S.hi-S.lo,r={t0:S.t0,t1:t,tm:S.th,d:t-S.t0,am};S.vl0=x;const p=fr.map(q=>q.p),far=Math.max(...p),nr=Math.min(...p);r.far=far;r.nr=nr;{const X=fr.map(q=>[q.t,(q.p*S.dir-S.lo)/am]),cr=(a,b,l)=>{for(let i=a;i!==b;i+=Math.sign(b-a)){const u=X[i],w=X[i+Math.sign(b-a)];if(w&&u[1]>=l&&w[1]<l)return u[0]+(w[0]-u[0])*(u[1]-l)/(u[1]-w[1])}return null},pk=X.reduce((b,q,i)=>q[1]>X[b][1]?i:b,0),n=X.length;let i1=-1,i2=-1;for(let i=0;i<n;i++)if(X[i][1]>=.8){if(i1<0)i1=i;i2=i}if(i1>0){const a=cr(i1,0,.8),b=cr(i1,0,.3);if(a!=null&&b!=null)r.go=(a-b)/.5}if(i2>=0){const a=cr(i2,n-1,.8),b=cr(i2,n-1,.3);if(a!=null&&b!=null)r.ba=(b-a)/.5}}S.st=0;S.turn=0;S.vl=null;S.lo=x;S.i0=S.fr.length-1;const t00=S.t0;S.t0=t;
  if(r.d<.4||am<Math.max(.2,S.min))return null;const G0=S.R.filter(q=>q.c==='c'||q.c==='b');if(G0.length>1&&am<.3*med(G0.map(q=>q.am)))return null;const seen=fr.length/Math.max(1,fr.length+(S.missR||0));S.missR=0;
  // less than half of the needed range: started but not a repetition
  if((S.dir>0?far:1-nr)<S.full*.55&&am<S.full*.62){r.c='i';r.e=['rom']}
  else if(seen<.6||fr.length<5){r.c='u';r.e=[];r.why='vis'}
  else{const c=S.judge(fr,r);r.ck=c;r.e=Object.keys(c).filter(k=>c[k]===false).sort((a,b)=>T[a].p-T[b].p);const must=['rom',...(f.must||[])].every(k=>c[k]!=null),one=!f.one||f.one.some(k=>c[k]!=null);r.c=r.e.length?'b':must&&one?'c':'u';if(r.c==='u')r.why='view'}
  r.view=med(fr.map(q=>q.view));S.fr=S.fr.slice(-3);S.R.push(r);S.last=r;for(const e of r.e)S.er[e]=(S.er[e]||0)+1;return r}
 judge(fr,r){const S=this,f=S.f,lv=S.lv,c={},view=med(fr.map(q=>q.view)),side=view>48,front=view<38,G=k=>fr.map(k),hi=f=>pct(G(f),.92),lo=f=>pct(G(f),.08),tf=fr.reduce((b,q)=>q.p>b.p?q:b),n=med(G(q=>q.near)),I=i=>q=>q[i][n],ends=fr.filter(q=>q.p>.7*r.far),at=k=>med(ends.map(k)),st=fr.slice(0,Math.max(3,fr.length>>3));
  for(const k of f.ck){let ok=null,v=null;switch(k){
   case'rom':v=r.far;ok=v>=S.full-.05;if(S.k==='fpress'&&side&&ok){const e=at(q=>q.el[q.near]);if(e!=null&&e<[120,128,134][lv])ok=false}break;
   case'deep':v=r.nr;ok=S.dir<0||S.R.length?v<=.28:null;break;
   case'lock':v=r.nr;ok=v<=[.34,.28,.24][lv];break;
   case'fast':{const lowers=!f.up&&/^(kn|kn2|hp|el|sa|ch|chx)$/.test(f.sig)&&!/curl|row|bridge|^w$/.test(S.k),x=lowers===(S.dir>0)?r.go:r.ba;v=x;ok=x==null?null:x>=f.fast*[.62,.72,.8][lv]*clamp(r.am,.5,1);break}
   case'lean':if(side){v=hi(q=>q.tr);ok=v<=f.lean[lv]}break;
   case'leanin':if(side){v=hi(q=>q.tr);ok=v<=f.lean[lv]}break;
   case'tilt':if(side){v=hi(q=>q.tr);ok=v<=f.tilt[lv]}break;
   case'tiltf':if(view<48){v=hi(q=>q.tr);ok=v<=[17,14,12][lv]}break;
   case'back':if(side){v=hi(q=>-q.trs*q.face);ok=v<=[17,14,12][lv]}break;
   case'swing':case'twist':if(side){v=pct(G(q=>q.trs),.95)-pct(G(q=>q.trs),.05);ok=v<=(k==='twist'?[22,19,16]:[17,14,12])[lv]}break;
   case'upright':if(side){v=med(G(q=>q.tr));ok=v>=[32,38,42][lv]}break;
   case'chest':if(side){v=90-lo(q=>q.tr>90?180-q.tr:q.tr);ok=v<=[30,27,24][lv]}break;
   case'heel':if(side&&med(G(q=>Math.min(q.vis.he[q.near],q.vis.to[q.near])))>.6){v=at(q=>q.rise)-med(st.map(q=>q.rise));ok=v<=[.24,.21,.19][lv]}break;
   case'valgus':if(front&&med(G(q=>Math.min(...q.vis.kn,...q.vis.an)))>.6){v=at(q=>q.kr);ok=v==null?null:v>=[.80,.84,.88][lv]}break;
   case'knin':if(front&&med(G(q=>Math.min(...q.vis.kn,...q.vis.an)))>.6){v=Math.max(at(q=>q.kin[0]),at(q=>q.kin[1]));ok=v<=[.30,.26,.23][lv]}break;
   case'hipfirst':if(side){const up=fr.filter(q=>q.t>r.tm&&q.p<r.far*.72&&q.p>r.far*.4);if(up.length>1){v=Math.max(...up.map(q=>q.tr))-at(q=>q.tr);ok=v<=[17,14,12][lv]}}break;
   case'bal':{const a=fr.map(q=>q.anx[n]),x=a.map(q=>q[0]),y=a.map(q=>q[1]),T0=med(G(q=>q.tor));v=Math.hypot(pct(x,.95)-pct(x,.05),pct(y,.95)-pct(y,.05))/T0;ok=v<=[.42,.36,.32][lv];break}
   case'squatty':if(side){v=at(q=>q.kn[n]);ok=v==null?null:v>=[112,116,120][lv]}break;
   case'sag':if(side||S.k==='side'){v=med(G(q=>q.flat))>.6?pct(G(q=>q.dev),.2):null;ok=v==null?null:v>=-[.085,.07,.06][lv]}break;
   case'pike':if(side){v=med(G(q=>q.flat))>.6?pct(G(q=>q.dev),.8):null;ok=v==null?null:v<=[.13,.115,.10][lv]}break;
   case'line':if(side){v=pct(G(q=>Math.abs(q.dev)),.8);ok=v<=[.12,.10,.085][lv]}break;
   case'hiplow':if(view>22){v=med(G(q=>q.hpa[n]));ok=v==null?null:v<=[138,132,128][lv]}break;
   case'sagend':if(side){v=med(ends.map(q=>q.dev));ok=v>=-[.085,.07,.06][lv]}break;
   case'arch':if(side){v=at(q=>q.hpb);ok=v<=[211,208,205][lv]}break;
   case'flare':case'tuck':if(view<62&&view>12){v=at(q=>Math.max(...q.sa.map(x=>x??0)));ok=v<=(k==='tuck'?[68,62,56]:[88,82,78])[lv]}break;
   case'drift':if(side){const g=G(q=>q.sa[S.sideI??n]);v=pct(g,.92)-pct(g,.08);ok=g.filter(x=>x!=null).length<4?null:v<=[48,43,39][lv]}break;
   case'sym':if(front){const g=ends.map(q=>q.el[0]!=null&&q.el[1]!=null?Math.abs(q.el[0]-q.el[1]):null);v=med(g);ok=v==null?null:v<=[36,32,28][lv]}break;
   case'press':{const g=G(q=>Math.max(...q.el.map((x,i)=>q.wup&&x!=null?x:0)));v=Math.max(...g);ok=v>=[135,142,148][lv];break}
   case'elbent':if(view<48){v=at(q=>Math.min(...q.el.map(x=>x??180)));ok=v>=[100,107,114][lv]}break;
   case'shrug':if(front){v=1-at(q=>q.ear)/(med(st.map(q=>q.ear))||1);ok=v<=[.30,.26,.22][lv]}break;
   case'close':if(front){v=Math.min(...G(q=>q.feet));ok=v>=[.9,1,1.1][lv]}break;
   case'tall':{v=med(G(q=>med(q.kn)));ok=v==null?null:v<=[170,167,164][lv];break}
   case'bent':if(side){v=lo(q=>q.kn[n]);ok=v==null?null:v>=[146,150,153][lv]}break;
   case'kneeb':if(side){v=lo(q=>q.kn[n]);ok=v==null?null:v>=[148,152,156][lv]}break;
   case'high':if(view>62){v=Math.max(...ends.map(q=>Math.max(...q.legh)));ok=v<=[.25,.21,.18][lv]}break;
   case'step':if(side){v=at(q=>q.gap);ok=v>=[.52,.58,.62][lv]}break}
   if(!S.R.length&&(k==='lock'||k==='fast'))ok=null;c[k]=ok;(r.m??={})[k]=v==null?null:Math.round(v*100)/100}return c}
 // held positions: seconds in good form, seconds out of it, seconds nobody could judge
 still(m,t){if(this.k==='climber'){m.dev=m.devL;m.flat=m.flatL}const S=this,f=S.f,lv=S.lv,n=m.near,dt=S.t!=null?Math.min(.4,t-S.t):0;S.t=t;S.fr.push(m);if(S.fr.length>40)S.fr.shift();const w=S.fr.filter(q=>q.t>t-.7),G=k=>med(w.map(k)),view=G(q=>q.view),side=view>48,flat=G(q=>q.flat)>.6,c={};
  if(!need(S.k).every(x=>m.vis[x][n]>.45)){S.hold.u+=dt;return null}S.seenN++;
  for(const k of f.ck){let ok=null;if(k==='sag'&&(side||S.k==='side')&&flat)ok=G(q=>q.dev)>=-[.085,.07,.06][lv];else if(k==='pike'&&(side||S.k==='side')&&flat)ok=G(q=>q.dev)<=(S.k==='climber'?[.17,.15,.13]:[.13,.115,.10])[lv];else if(k==='elbow'&&side)ok=G(q=>q.elx)<=[.72,.66,.6][lv];
   else if(k==='tilt'&&side)ok=G(q=>q.tr)<=f.tilt[lv];else if(k==='leanin'&&side)ok=G(q=>q.tr)<=f.lean[lv];else if(k==='tiltf'&&view<48)ok=G(q=>q.tr)<=[15,12,10][lv];else if(k==='foot')ok=G(q=>q.fy)>=.07;
   else if(k==='sway'){const x=S.fr.map(q=>(q.hip[0]-q.anx[S.k==='onel'?(q.ay[1]>q.ay[0]?1:0):0][0])/q.tor);ok=S.fr.length<20?null:pct(x,.95)-pct(x,.05)<=[.42,.36,.31][lv]}c[k]=ok}
  const e=f.ck.filter(k=>c[k]===false).sort((a,b)=>T[a].p-T[b].p),must=(f.must||[]).every(k=>c[k]!=null)&&(!f.one||f.one.some(k=>c[k]!=null));S.ckS=c;
  if(e.length){S.hold.b+=dt;for(const k of e)S.er[k]=(S.er[k]||0)+dt;S.bad=S.bad?.k===e[0]?S.bad:{k:e[0],t};if(t-S.bad.t>1&&(S.sayT==null||t-S.sayT>4)){S.sayT=t;return{hold:1,c:'b',e}}}
  else{S.bad=null;if(must){S.hold.g+=dt;if(S.sayT!=null&&t-S.sayT>1.5&&S.fixed!==S.sayT){S.fixed=S.sayT;return{hold:1,c:'c',e:[],fix:1}}}else S.hold.u+=dt}return null}
 sum(){const R=this.R,n=x=>R.filter(r=>r.c===x).length,c=n('c'),b=n('b'),i=n('i'),u=n('u'),h=this.hold,o={k:this.k,lv:this.lv,c,b,i,u,done:c+b+u,er:{},view:Math.round(med(this.v)??0)};
  if(this.f.hold){o.h={g:Math.round(h.g),b:Math.round(h.b),u:Math.round(h.u)};o.q=h.g+h.b>=4?Math.round(100*h.g/(h.g+h.b)):null;for(const k in this.er)if(this.er[k]>=1)o.er[k]=Math.round(this.er[k])}
  else{o.q=c+b?Math.round(100*c/(c+b)):null;o.er={...this.er};const g=R.filter(r=>r.c==='c'||r.c==='b');if(g.length){o.rom=Math.round(100*clamp(med(g.map(r=>r.far)),0,1.2));o.tm=Math.round(10*med(g.map(r=>r.d)))/10;if(g.length>2){const m=g.reduce((s,r)=>s+r.am,0)/g.length,q=g.reduce((s,r)=>s+r.d,0)/g.length;o.cs=Math.round(100*clamp(1-Math.sqrt(g.reduce((s,r)=>s+(r.am-m)**2,0)/g.length)/m-.5*Math.sqrt(g.reduce((s,r)=>s+(r.d-q)**2,0)/g.length)/q))}}}
  // checks that never got an answer in this set
  const ck={};for(const r of R)for(const k in r.ck||{})if(r.ck[k]!=null)ck[k]=1;if(this.f.hold)for(const k in this.ckS||{})if(this.ckS[k]!=null)ck[k]=1;o.miss=R.length||this.f.hold&&this.seenN?this.f.ck.filter(k=>!ck[k]&&k!=='fast'&&k!=='deep'):[];return o}
}
// ---------- words for the rest between sets ----------
const merge=a=>{a=a.filter(Boolean);if(!a.length)return null;const o={k:a[0].k,lv:a[0].lv,c:0,b:0,i:0,u:0,done:0,er:{},miss:[...new Set(a.flatMap(x=>x.miss||[]))].filter(k=>a.every(x=>(x.miss||[]).includes(k)))};for(const x of a){for(const k of['c','b','i','u','done'])o[k]+=x[k]||0;for(const k in x.er)o.er[k]=(o.er[k]||0)+x.er[k];if(x.h){o.h??={g:0,b:0,u:0};for(const k in o.h)o.h[k]+=x.h[k]}}const w=(k)=>{const g=a.filter(x=>x[k]!=null);return g.length?Math.round(10*g.reduce((s,x)=>s+x[k],0)/g.length)/10:null};o.rom=w('rom');o.tm=w('tm');o.cs=w('cs');o.q=o.h?(o.h.g+o.h.b>=4?Math.round(100*o.h.g/(o.h.g+o.h.b)):null):o.c+o.b?Math.round(100*o.c/(o.c+o.b)):null;return o};
const top=(s,n=3)=>Object.entries(s.er).filter(([k])=>k!=='rom'||s.h||s.er.rom>s.i||s.i).sort((a,b)=>b[1]/Math.sqrt(T[b[0]].p)-a[1]/Math.sqrt(T[a[0]].p)).slice(0,n);
// against the set before: what got better, what stayed
function versus(s,p){if(!p)return null;const o={fix:[],same:[],dq:s.q!=null&&p.q!=null?s.q-p.q:null},N=x=>x.h?Math.max(1,x.h.g+x.h.b):Math.max(1,x.c+x.b+x.i);if((s.h?s.h.g+s.h.b:s.c+s.b)<2)return null;for(const k in p.er){const a=p.er[k]/N(p),b=(s.er[k]||0)/N(s);if((s.miss||[]).includes(k))continue;if(a>=.15&&b<=a*.5)o.fix.push(k);else if(b>=.15)o.same.push(k)}return o}
const api={F,T,NA,GOOD,txt,measure,ready,need,Form,merge,top,versus,med};if(typeof window!=='undefined')window.P90V=api;if(typeof module!=='undefined')module.exports=api;
}
// ---------- camera, live drawing and reports (browser only) ----------
if(typeof window!=='undefined'){
const A=window.P90V,{F,T,NA,txt,top,versus}=A,$=i=>document.getElementById(i),n0=k=>window.P90E?.E[k]?.n||window.P90F?.X[k]?.n||k;
let lm=null,mode='',busy=null,ms=0,slow=0,ts=0;
// the model runs inside the phone. No picture leaves the device
async function load(){if(lm)return lm;if(mode==='off')return null;return busy??=(async()=>{try{const B='vendor/pose/',q=await fetch(B+'vision_bundle.mjs');if(!q.ok)throw Error('pose '+q.status);const u=URL.createObjectURL(new Blob([await q.text()],{type:'text/javascript'})),V=await import(u);URL.revokeObjectURL(u);
 const abs=x=>new URL(B+x,document.baseURI).href,fs={wasmLoaderPath:abs('vision_wasm_internal.js'),wasmBinaryPath:abs('vision_wasm_internal.wasm')},mk=(d,o={})=>V.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:abs('pose.task'),delegate:d},runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,minTrackingConfidence:.5,...o});A.make=async o=>{try{if(A.cpu)throw 0;return await mk('GPU',o)}catch{return mk('CPU',o)}};
 try{if(A.cpu)throw 0;lm=await mk('GPU');mode='gpu'}catch{lm=await mk('CPU');mode='cpu'}return lm}catch(e){mode='off';console.warn('pose off',e);return null}finally{busy=null}})()}
// one look at the camera. null: nobody seen, undefined: not possible now
function look(v){if(!lm||!v.videoWidth)return undefined;const t=performance.now();ts=Math.max(ts+1,Math.round(t));let r;try{r=lm.detectForVideo(v,ts)}catch(e){console.warn('pose',e);const g=mode==='gpu';try{lm.close()}catch{}lm=null;mode=g?'':'off';if(g){A.cpu=1;load()}return undefined}
 const d=performance.now()-t;ms=ms?ms*.9+d*.1:d;slow=ms>420?slow+1:0;if(slow>8){const g=mode==='gpu';slow=ms=0;try{lm.close()}catch{}lm=null;mode=g?'':'off';if(g){A.cpu=1;load()}}const p=r.landmarks?.[0],w=r.worldLandmarks?.[0];A.last=p||null;A.world=w||null;return p&&w?A.measure(p,w,v.videoWidth/v.videoHeight):null}
const BN=[[11,13,'elbow'],[13,15,'elbow'],[12,14,'elbow'],[14,16,'elbow'],[11,12,'torso'],[11,23,'torso'],[12,24,'torso'],[23,24,'hip'],[23,25,'hip'],[24,26,'hip'],[25,27,'knee'],[26,28,'knee'],[27,29,'foot'],[29,31,'foot'],[27,31,'foot'],[28,30,'foot'],[30,32,'foot'],[28,32,'foot']];
const MAIN={nr:'torso',nl:'torso',kn:'knee',kn2:'knee',hp:'hip',hpb:'hip',hpx:'hip',lift:'hip',el:'elbow',el1:'elbow',ch:'elbow',chx:'elbow',up:'elbow',wx:'elbow',sa:'elbow',hands:'elbow',rise:'foot',gap:'foot',feet:'foot',reachx:'elbow'};
function draw(c,v,p,k,err){const w=c.clientWidth,h=c.clientHeight,r=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);if(!p||!v.videoWidth)return;const z=Math.min(w/v.videoWidth,h/v.videoHeight),W=v.videoWidth*z,H=v.videoHeight*z,X=i=>(w-W)/2+p[i].x*W,Y=i=>(h-H)/2+p[i].y*H,j=err?(T[err].j==='main'?MAIN[F[k]?.sig]:T[err].j):'';
 const sz=Math.max(.35,Math.min(1,Math.hypot(X(11)-X(27),Y(11)-Y(27))/230));g.lineCap='round';for(const pass of[0,1])for(const[a,b,s]of BN){if(Math.min(p[a].visibility??1,p[b].visibility??1)<.5)continue;const bad=s===j;g.strokeStyle=pass?bad?'#ff5a3d':'rgba(255,255,255,.92)':'rgba(8,24,30,.55)';g.lineWidth=((bad?6:3.5)+(pass?0:3))*sz;g.beginPath();g.moveTo(X(a),Y(a));g.lineTo(X(b),Y(b));g.stroke()}
 for(let i=11;i<29;i++){if(i>16&&i<23||(p[i].visibility??1)<.5)continue;g.fillStyle='#fff';g.beginPath();g.arc(X(i),Y(i),4.5*sz,0,7);g.fill()}}
const cnt=(v,h)=>h?v+' ث':v===1?'مرة':v===2?'مرتان':v<11?v+' مرات':v+' مرة',qc=q=>q==null?'':q>=80?'g':q>=60?'m':'r';
// which view to use next time, when something could not be seen
function unseen(s){const k=s.k,f=F[k],m=(s.miss||[]).filter(x=>T[x]&&x!=='rom'&&x!=='lock'&&x!=='hipfirst'),o=[];if(m.length){const face=m.filter(x=>/^(valgus|knin|sym|shrug|close|tiltf|flare|tuck)$/.test(x)),sd=m.filter(x=>!face.includes(x)),nm=a=>a.map(x=>T[x].n).join('، ');if(face.length)o.push('من هذه الزاوية لا أستطيع فحص: '+nm(face)+'. لفحصها، واجه الكاميرا في مجموعة قادمة.');if(sd.length)o.push('من هذه الزاوية لا أستطيع فحص: '+nm(sd)+'. لفحصها، قف جانبياً للكاميرا.')}for(const x of f.na||[])o.push(NA[x]);return o}
// the report shown while resting. p: the set before, hist: sessions in a row with the same main mistake
function report(s,p,o={}){const f=F[s.k],lv=s.lv||0,vs=versus(s,p),N=[1,2,3][lv],e=top(s,N),all=s.c+s.b+s.i+s.u;let h=`<div class="frt"><strong>${n0(s.k)}</strong><span>${o.set?'المجموعة '+o.set:''}${o.sd?'، الجهتان':''}</span></div>`;
 const box=(v,t,c='')=>`<span class="${c}"><b>${v}</b>${t}</span>`;h+='<div class="frn">'+(s.h?box(s.h.g+s.h.b+s.h.u,'ثانية')+box(s.h.g,'صحيحة','g')+box(s.h.b,'تحتاج إلى تصحيح','r')+(s.h.u?box(s.h.u,'لم تُقيَّم'):''):box(s.done,'مكتمل')+box(s.c,'صحيح','g')+box(s.b,'خطأ','r')+box(s.i,'ناقص','m')+(s.u?box(s.u,'لم يُقيَّم'):''))+'</div>';
 if(s.q!=null)h+=`<div class="frq ${qc(s.q)}"><b>${s.q}%</b><div>جودة التقنية<i><u style="width:${s.q}%"></u></i>${vs?.dq?`<small>${vs.dq>0?'أعلى بـ '+vs.dq:'أقل بـ '+-vs.dq} نقطة من المجموعة السابقة</small>`:''}</div></div>`;
 else if(!all&&!s.h||s.u&&!s.c&&!s.b||s.h&&s.q==null)h+=`<p class="frm">لم أستطع تقييم هذه المجموعة. ${/^el1$/.test(f.sig)?'اجعل الذراع العاملة جهة الكاميرا، وأظهر جسمك كاملاً، على بعد مترين إلى ثلاثة.':(f.v==='s'?'ضع الهاتف على جانبك، وعلى بعد مترين إلى ثلاثة، وأظهر جسمك كاملاً.':f.v==='f'?'واجه الكاميرا، وعلى بعد مترين إلى ثلاثة، وأظهر جسمك كاملاً.':'ابتعد مترين إلى ثلاثة، وأظهر جسمك كاملاً.')}</p>`;
 if(vs?.fix.length)h+=`<p class="frg">تحسّن واضح: ${vs.fix.map(k=>T[k].n).join('، ')} أقل من المجموعة السابقة. أحسنت.</p>`;
 if(e.length)h+='<ol class="fre">'+e.map(([k,v])=>{const rep=vs?.same.includes(k)||o.old?.includes(k)?2:1,t=txt(k,s.k,rep);return `<li><strong>${t.n}</strong> <span>${cnt(v,s.h)}</span><p>${t.w}</p><p><b>${rep>1?'تكرر الخطأ، جرّب هذا:':'الحل:'}</b> ${t.h}</p></li>`}).join('')+'</ol>';else if(s.q!=null&&(s.c||s.h?.g))h+=`<p class="frg">${s.q>=90?'تقنية ممتازة في كل ما استطعت فحصه.':'لا خطأ متكرر. حافظ على نفس الإيقاع.'}</p>`;
 if(!s.h&&lv&&s.rom!=null)h+=`<p class="frm">المدى ${Math.min(100,s.rom)}%${s.tm?'، ومدة التكرار '+s.tm+' ثانية':''}${lv>1&&s.cs!=null?'، والثبات بين التكرارات '+s.cs+'%':''}.</p>`;
 for(const x of unseen(s))h+=`<p class="frm">${x}</p>`;return h}
// one spoken line for the rest
function speak(s,p){const e=top(s,1)[0],vs=versus(s,p);if(s.q==null)return'';return(s.h?s.h.g<5?'ثبات قصير. ':`ثبات صحيح ${Math.min(60,Math.floor(s.h.g/5)*5)} ثانية. `:`${s.done===1?'تكرار واحد':s.done===2?'تكراران':s.done+(s.done<11?' تكرارات':' تكراراً')}. ${s.c?s.c===s.done?'كلها صحيحة':'الصحيح منها '+s.c:'ولا واحد صحيح'}. `)+(vs?.fix.length?'تحسّنت. ':'')+(e?'ركّز: '+txt(e[0],s.k,1).s+'. ':'تقنية ممتازة. ')}
const focus=(s,old)=>{const e=s&&top(s,1)[0];return e?'ركّز: '+txt(e[0],s.k,1).s+(old?'. '+T[e[0]].x:''):''};
// small record for the diary
const pack=(a)=>{const s=A.merge(a);if(!s)return null;const o={c:s.c,b:s.b,i:s.i,u:s.u,q:s.q,er:s.er,s:a.filter(Boolean).map(x=>x.q)};if(s.h)o.h=s.h;for(const k of['rom','tm','cs'])if(s[k]!=null)o[k]=s[k];return o.c+o.b+o.i+o.u||o.h&&o.h.g+o.h.b?o:null};
// ---------- progress over days, weeks and phases ----------
const items=L=>L.flatMap(l=>(l.x||[]).filter(x=>x.tc).map(x=>({...x.tc,k:x.k,day:l.day}))),avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null;
const qOf=I=>{let g=0,t=0;for(const x of I){if(x.h){g+=x.h.g/4;t+=(x.h.g+x.h.b)/4}else{g+=x.c;t+=x.c+x.b}}return t>=3?Math.round(100*g/t):null};
const errs=I=>{const o={};for(const x of I)for(const k in x.er){const w=x.h?x.er[k]/4:x.er[k];(o[k]??={v:0,ex:{}}).v+=w;o[k].ex[x.k]=(o[k].ex[x.k]||0)+w}return Object.entries(o).filter(([k,z])=>z.v>=1&&T[k]).sort((a,b)=>b[1].v-a[1].v)},rate=(I,k)=>{let e=0,t=0;for(const x of I){const w=x.h?4:1;e+=(x.er[k]||0)/w;t+=x.h?(x.h.g+x.h.b)/4:x.c+x.b+x.i}return t?e/t:0};
function session(l){const I=items([l]);if(!I.length)return'';const q=qOf(I),e=errs(I).slice(0,3),s=I.reduce((a,x)=>({c:a.c+x.c,b:a.b+x.b,i:a.i+x.i,u:a.u+x.u}),{c:0,b:0,i:0,u:0});return `<div class="frs"><h3>تقرير التقنية</h3>${s.c+s.b+s.i+s.u?`<div class="frn lt"><span><b>${s.c+s.b+s.u}</b>مكتمل</span><span class="g"><b>${s.c}</b>صحيح</span><span class="r"><b>${s.b}</b>خطأ</span><span class="m"><b>${s.i}</b>ناقص</span>${s.u?`<span><b>${s.u}</b>لم يُقيَّم</span>`:''}</div>`:''}${q!=null?`<div class="frq lt ${qc(q)}"><b>${q}%</b><div>جودة التقنية في الحصة<i><u style="width:${q}%"></u></i></div></div>`:''}<ul class="frx">${I.map(x=>`<li><span>${n0(x.k)}</span><b class="${qc(x.q)}">${x.q==null?'لم يُقيَّم':x.q+'%'}</b></li>`).join('')}</ul>${e.length?'<h3>صحّح في الحصة القادمة</h3><ol class="fre lt">'+e.map(([k,z])=>{const x=Object.entries(z.ex).sort((a,b)=>b[1]-a[1])[0][0],t=txt(k,x,1);return `<li><strong>${t.n}</strong> <span>${n0(x)}</span><p>${t.w}</p><p><b>الحل:</b> ${t.h}</p></li>`}).join('')+'</ol>':q!=null?'<p>لا خطأ متكرر اليوم.</p>':''}</div>`}
function progress(L,n,lv){const X=window.P90E,I=items(L);if(!I.length)return `<div class="t9c" id="frp"><h2>التقنية</h2><p>ابدأ حصة مع الكاميرا. هنا ترى جودة حركتك، وأخطاءك المتكررة، وهل تتحسن من أسبوع إلى أسبوع.</p></div>`;
 const wk=[];for(let no=1;no<=X.PH.length*4;no++){const w=X.weekOf(no);if(w.a>n)break;const z=I.filter(x=>x.day>=w.a&&x.day<=w.b);wk.push({no,w,q:qOf(z),z})}
 const have=wk.filter(w=>w.q!=null),now=have.at(-1),pr=have.at(-2),shown=have.slice(-8),rec=items(L.filter(l=>(l.x||[]).some(x=>x.tc)).slice(-4)),old=items(L.filter(l=>(l.x||[]).some(x=>x.tc)).slice(-8,-4)),E=errs(rec).slice(0,4);
 let h='<div class="t9c" id="frp"><h2>التقنية</h2>';if(now)h+=`<div class="frq lt ${qc(now.q)}"><b>${now.q}%</b><div>جودة التقنية، الأسبوع ${now.no}<i><u style="width:${now.q}%"></u></i>${pr?`<small>${now.q===pr.q?'مثل الأسبوع '+pr.no:now.q>pr.q?'أعلى بـ '+(now.q-pr.q)+' نقطة من الأسبوع '+pr.no:'أقل بـ '+(pr.q-now.q)+' نقطة من الأسبوع '+pr.no}</small>`:''}</div></div>`;
 if(shown.length>1)h+=`<h3>كل أسبوع</h3><div class="frw" role="img" aria-label="${shown.map(w=>'الأسبوع '+w.no+': '+w.q+'%').join('، ')}">${shown.map(w=>`<span><b>${w.q}%</b><i class="${qc(w.q)}" style="height:${Math.max(4,w.q*.8)}px"></i>${w.no}</span>`).join('')}</div>`;
 if(E.length)h+='<h3>أخطاء تتكرر في آخر 4 حصص</h3><ol class="fre lt">'+E.map(([k,z])=>{const x=Object.entries(z.ex).sort((a,b)=>b[1]-a[1])[0][0],a=rate(rec,k),b=old.length?rate(old,k):null,t=txt(k,x,b!=null&&a>=b*.9?2:1);return `<li><strong>${t.n}</strong> <span>${n0(x)}</span>${b!=null&&b>.02?`<p class="${a<b*.7?'gt':''}">${a<b*.7?'يتحسن: أصبح أقل من ذي قبل.':a>b*1.3?'زاد عن الحصص السابقة.':'ما زال بنفس المعدل.'}</p>`:''}<p>${t.h}</p></li>`}).join('')+'</ol>';
 const ks=[...new Set(I.map(x=>x.k))].map(k=>{const z=I.filter(x=>x.k===k&&x.q!=null);return{k,z}}).filter(x=>x.z.length>1);if(ks.length)h+='<h3>كل تمرين: أول مرة، ثم آخر مرة</h3><ul class="frx">'+ks.map(({k,z})=>{const a=z[0],b=z.at(-1),r=a.rom!=null&&b.rom!=null?`<small>المدى ${Math.min(100,a.rom)}% ثم ${Math.min(100,b.rom)}%${a.cs!=null&&b.cs!=null?'، الثبات '+a.cs+'% ثم '+b.cs+'%':''}</small>`:'';return `<li><span>${n0(k)}${r}</span><b class="${qc(b.q)}">${a.q}% ثم ${b.q}%</b></li>`}).join('')+'</ul>';
 // end of each phase
 for(let p=0;p<X.PH.length;p++){const P=X.PH[p],z=I.filter(x=>x.day>=P.a&&x.day<=P.b);if(n<=P.b||!z.length)continue;const d=[...new Set(z.map(x=>x.day))],m=Math.ceil(d.length/2),a=z.filter(x=>d.indexOf(x.day)<m),b=z.filter(x=>d.indexOf(x.day)>=m),q=qOf(z),qa=qOf(a),qb=qOf(b),ea=errs(a),fx=ea.filter(([k])=>rate(b,k)<rate(a,k)*.5)[0],nx=errs(b)[0];h+=`<h3>تقييم المرحلة ${p+1}: ${P.n||''}</h3><p>${q==null?'التكرارات المقيّمة قليلة، فلا حكم على هذه المرحلة.':`جودة التقنية ${q}%${qa!=null&&qb!=null&&d.length>1?`: ${qa}% في نصفها الأول، و${qb}% في نصفها الثاني`:''}.${b.length&&fx?' أفضل تصحيح: '+T[fx[0]].n+'.':''}${nx?' الأولوية في المرحلة التالية: '+T[nx[0]].n+'.':''}`}</p>`}
 return h+'<p class="mut">الأرقام تقدير من الكاميرا، وليست قياساً طبياً. ما لم تره الكاميرا بوضوح لا يدخل في النسبة.</p></div>'}
Object.assign(A,{load,look,draw,report,speak,focus,pack,items,qOf,session,progress});Object.defineProperties(A,{mode:{get:()=>mode,configurable:true},ms:{get:()=>ms,configurable:true}});
document.head.insertAdjacentHTML('beforeend',`<style>#lsk{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#lsk.m{transform:scaleX(-1)}#lfx{position:absolute;top:8px;left:8px;right:8px;margin:0 auto;width:fit-content;max-width:calc(100% - 16px);padding:8px 16px;border-radius:14px;background:rgba(10,28,35,.86);color:#fff;font-weight:700;font-size:clamp(18px,5vw,26px);line-height:1.35;text-align:center}#lfx:empty{display:none}#lfx.r{background:#cf3a22}#lfx.g{background:#14724f}#lq{position:absolute;bottom:10px;left:10px;background:rgba(10,28,35,.86);border-radius:14px;padding:6px 10px;display:grid;grid-template-columns:repeat(3,auto);gap:0 12px;text-align:center;font-size:15px;line-height:1.3}#lq:empty{display:none}#lq b{display:block;font:800 22px/1.2 Alexandria,Tahoma,sans-serif}#lq .g b{color:#6fe0b0}#lq .r b{color:#ff9a86}#lq .m b{color:#ffd27a}#lq p{grid-column:1/-1;margin:2px 0 0;font-weight:700}
#lrp{position:absolute;inset:0;overflow-y:auto;background:#090a0d;color:#fff;padding:10px 16px 16px;font-size:16px;line-height:1.5}#lrp[hidden]{display:none}.frt{display:flex;justify-content:space-between;gap:10px;font-size:18px}.frn{display:grid;grid-template-columns:repeat(auto-fit,minmax(62px,1fr));gap:6px;margin:8px 0}.frn span{background:#21242b;border-radius:12px;padding:6px 4px;text-align:center;font-size:14px;line-height:1.3}.frn b{display:block;font:800 26px/1.15 Alexandria,Tahoma,sans-serif}.frn .g b{color:#6fe0b0}.frn .r b{color:#ff9a86}.frn .m b{color:#ffd27a}.frq{display:flex;gap:14px;align-items:center;margin:10px 0}.frq>b{font:800 34px/1 Alexandria,Tahoma,sans-serif}.frq>div{flex:1;font-weight:600}.frq i{display:block;height:9px;border-radius:5px;background:#2b4a55;overflow:hidden;margin:4px 0}.frq u{display:block;height:100%;background:#6fe0b0}.frq.m u{background:#ffd27a}.frq.r u{background:#ff7a62}.frq small{font-weight:400;font-size:14px}.frg{background:#14543d;border-radius:12px;padding:8px 12px;margin:8px 0}.frm{max-width:none!important;margin:8px 0;color:#c9dade;font-size:15px}.fre{margin:8px 0;padding:0;list-style:none;display:grid;gap:8px}.fre li{background:#21242b;border-radius:12px;padding:8px 12px;border:0}.fre span{color:#ffb7a8;font-weight:600}.fre p{margin:2px 0 0}
.gt{color:#6fe0b0;font-weight:700}.frx b.g{color:#6fe0b0}.frx b.r{color:#ff9a86}.frx b.m{color:#ffd27a}.frx{list-style:none;margin:8px 0;padding:0}.frx li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid #2b4a55}.frx small{display:block;color:#b9ccd3}.frx b{white-space:nowrap}.frw{display:flex;gap:8px;align-items:flex-end;height:128px}.frw span{flex:1;text-align:center;font-size:14px;display:flex;flex-direction:column;justify-content:flex-end}.frw i{display:block;border-radius:6px 6px 0 0;background:#6fe0b0;margin:3px 0}.frw i.m{background:#ffd27a}.frw i.r{background:#ff7a62}
html #live #lname{color:#fff}html #live.v2.rp #ltip{display:none}html #live.v2.rp #lcnt{font-size:20px;gap:8px;white-space:nowrap}html #live.v2.rp #lcnt button{width:48px;min-height:48px!important}html #live.v2.rp #lbar{gap:6px;padding:8px 12px}html #live.v2.rp #lbar button:not(#lplay){grid-column:span 2!important;min-height:48px!important;font-size:15px}html #live.v2.rp #lbar #lplay{min-height:50px!important}
@media(max-aspect-ratio:1/1){#live.v2.rp:not(.nc){grid-template:auto minmax(150px,2.4fr) auto auto/minmax(0,.8fr) minmax(0,1.2fr)!important}}html .lt.frn span,html .lt.fre li{background:var(--s2)}html .lt.frn b{color:var(--ttl)}html .lt.fre span{color:var(--c-train)}html .lt.frn .g b,html .frx b.g,html .gt{color:var(--good)}html .lt.frn .r b,html .frx b.r{color:var(--dng)}html .lt.frn .m b,html .frx b.m{color:var(--c-body)}html .lt.frq i{background:var(--trk)}html .lt.frq u,html .frw i{background:var(--good)}html .lt.frq.m u,html .frw i.m{background:var(--c-body)}html .lt.frq.r u,html .frw i.r{background:var(--dng)}html .frx li{border-color:var(--line)}html .frx small{color:var(--mut)}</style>`);
}
