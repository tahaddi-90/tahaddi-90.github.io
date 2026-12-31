// Exercise library and training engine for the 90-day challenge. No page code here, so it can be tested on its own.
{
const E=Plan.E;
Object.assign(E,{
wall:{n:'ضغط على الحائط',m:'الصدر، الكتف الأمامي، الترايسبس',h:'مِل بجسمك كقطعة واحدة حتى يقترب صدرك من الحائط، ثم ادفع.',x:'ثني الورك وترك البطن يتدلى.',l:['قريب من الحائط','خطوة أبعد عن الحائط','يدان على طاولة ثابتة'],y:'wall push up'},
sitst:{n:'جلوس ووقوف',m:'الفخذ، الأرداف',h:'ادفع الورك للخلف حتى تلمس الكرسي بهدوء، ثم قف بلا مساعدة اليدين.',x:'السقوط على الكرسي أو دخول الركبتين.',l:['كرسي عالٍ أو وسادة، واليد تساعد عند الحاجة','كرسي عادي بلا يدين','المس الكرسي فقط ولا تجلس'],y:'sit to stand exercise'},
rdl:{n:'رفعة رومانية بالدمبل',m:'خلف الفخذ، الأرداف، أسفل الظهر',h:'الوزنان قرب الرجلين. ادفع الورك للخلف والظهر مستقيم، ثم قف واعصر الأرداف.',x:'تقويس الظهر أو تحويلها إلى سكوات.',l:['وزن خفيف حتى الركبة','وزن متوسط حتى منتصف الساق','وزن أعلى، ونزول 3 ثوانٍ'],y:'dumbbell romanian deadlift'},
brdl:{n:'رفعة رومانية بالإلاستيك',m:'خلف الفخذ، الأرداف، أسفل الظهر',h:'قف على الإلاستيك، وادفع الورك للخلف والظهر مستقيم، ثم قف واعصر الأرداف.',x:'تقويس الظهر أو رفع الكتفين.',l:['إلاستيك خفيف','إلاستيك متوسط','إلاستيك قوي، ونزول 3 ثوانٍ'],y:'resistance band romanian deadlift'},
stepj:{n:'خطوة جانبية مع رفع الذراعين',alt:1,m:'القلب والتنفس، الكتف، الورك',h:'خطوة لليمين مع رفع الذراعين، ثم ارجع وبدّل. بلا قفز.',x:'حبس النفس أو النزول بقوة على القدم.',l:['خطوة هادئة','خطوة سريعة','قفز خفيف إذا كانت ركبتك مرتاحة'],y:'low impact step jacks'},
walk:{n:'مشي سريع في المكان',alt:1,m:'القلب والتنفس، الورك',h:'ارفع الركبة لمستوى مريح وحرّك الذراعين.',x:'الانحناء للأمام.',l:['إيقاع هادئ','إيقاع سريع','ركبة عالية وإيقاع سريع'],y:'marching in place'},
tandem:{n:'وقوف قدم أمام قدم',u:'ثانية',m:'التوازن، الكاحل',h:'كعب قدم أمام أصابع الأخرى، والنظر للأمام. قف قرب حائط.',x:'النظر للأسفل.',l:['مع لمس الحائط','بلا لمس','العينان مغمضتان قرب الحائط'],y:'tandem stance balance'},
onel:{n:'وقوف على رجل واحدة',s:1,u:'ثانية',m:'التوازن، الكاحل، جانب الأرداف',h:'ارفع قدماً عن الأرض والحوض مستوٍ. قف قرب حائط.',x:'ميلان الجذع أو قفل الركبة.',l:['مع لمس الحائط بإصبع','بلا لمس','حرّك رأسك يميناً ويساراً ببطء'],y:'single leg stance balance'},
hinge:{n:'الانحناء من الورك',m:'خلف الفخذ، الأرداف',h:'اليدان على الورك، ادفعه للخلف والظهر مستقيم، ثم قف.',x:'ثني الظهر بدل الورك.',l:['مدى قصير','مدى كامل','نزول 3 ثوانٍ'],y:'hip hinge drill'}});
E.close.m='الترايسبس، الصدر';
if(window.Demo){const D=Demo.D,st={H:[0,.94,0],S:[0,1.44,0],fl:[0,.07,.12],fr:[0,.07,-.12],hl:[.05,.9,.25],hr:[.05,.9,-.25]},two=(p,x,y,z)=>({...p,hl:[x,y,z],hr:[x,y,-z]}),ft={fl:[-.25,.07,.11],fr:[-.25,.07,-.11]};
const hg={H:[-.22,.86,0],S:[.2,1.14,0],fl:[0,.07,.12],fr:[0,.07,-.12]};
Object.assign(D,{
wall:{yaw:.35,t:3,ep:[-.2,-.5,1],kp:[1,0,0],P:[two({H:[-.04,.925,0],S:[.08,1.4,0],...ft},.62,1.32,.24),two({H:[.09,.9,0],S:[.31,1.34,0],...ft},.62,1.32,.24)]},
sitst:{yaw:.55,t:3.6,chair:[-.36,.44],ep:[0,-1,.4],kp:[1,0,.2],P:[two({...st,fl:[0,.07,.15],fr:[0,.07,-.15]},.34,1.2,.16),two({H:[-.33,.55,0],S:[-.08,1,0],fl:[0,.07,.15],fr:[0,.07,-.15]},.42,1.02,.16)]},
rdl:{yaw:.4,t:3.4,bell:'LR',ep:[-1,0,.3],kp:[1,0,0],P:[two(st,.1,.88,.2),two(hg,.17,.6,.18)]},
brdl:{yaw:.4,t:3.4,ep:[-1,0,.3],kp:[1,0,0],P:[two(st,.1,.88,.2),two(hg,.17,.6,.18)],band:[['hl','fl'],['hr','fr']]},
stepj:{yaw:1.1,t:2.4,seq:[0,1,0,2],ep:[0,-.4,1],P:[st,{...st,fr:[0,.07,-.46],hl:[0,1.92,.36],hr:[0,1.92,-.36]},{...st,fl:[0,.07,.46],hl:[0,1.92,.36],hr:[0,1.92,-.36]}]},
tandem:{yaw:.7,t:5,ep:[-1,0,.6],P:[0,.012].map(d=>({...st,H:[0,.93,d],S:[0,1.43,d],fl:[.15,.07,.015],fr:[-.15,.07,-.015],hl:[.03,.98,.42],hr:[.03,.98,-.42]}))},
onel:{yaw:.7,t:5,ep:[-1,0,.6],kp:[1,.1,0],P:[0,.012].map(d=>({...st,H:[0,.94,-.05+d],S:[0,1.44,-.04+d],fl:[-.02,.42,.13],hl:[.03,1,.42],hr:[.03,1,-.42]}))}});
Object.assign(Demo.A,{wall:'pec tri|dA abs',sitst:'quad glu|ham ere',rdl:'ham glu|ere fore',brdl:'ham glu|ere fore',stepj:'gmed dL|calf quad',tandem:'calf tib|gmed abs',onel:'gmed calf|tib ob abs'})}
// English name, category, equipment, start position, joints it loads: kn knee, sh shoulder, wr wrist, bk back, fl needs the floor, bl balance
const M={
wall:['Wall push-up','push','حائط','واقف على بعد ذراع من الحائط، واليدان بمستوى الصدر.','sh'],
push:['Push-up','push','','منبطح على اليدين، اليدان أوسع من الكتفين قليلاً، والجسم خط واحد.','sh wr fl'],
close:['Close-grip push-up','push','','وضع الضغط، واليدان تحت الكتفين مباشرة.','sh wr fl'],
pike:['Pike push-up','push','','يدان وقدمان على الأرض، والورك مرفوع كحرف V مقلوب.','sh wr fl bk'],
fpress:['Dumbbell floor press','push','db','على ظهرك، الركبتان مثنيتان، والدمبلان فوق الصدر.','sh fl'],
press:['Single-arm overhead press','push','db','واقف، والدمبل عند الكتف، والبطن مشدود.','sh'],
tri:['Overhead triceps extension','push','db','واقف، والدمبل خلف الرأس بكلتا اليدين.','sh'],
bpress:['Band chest press','push','band','واقف، والإلاستيك خلف لوحي الكتف.','sh'],
bohp:['Band overhead press','push','band','قف على الإلاستيك، والمقبضان عند الكتفين.','sh'],
btri:['Band triceps extension','push','band','واقف، ويد خلف الظهر تثبّت الإلاستيك.','sh'],
w:['Prone W raise','pull','','على بطنك، والذراعان على شكل W.','fl'],
towel:['Isometric towel pull-apart','pull','منشفة','واقف، والمنشفة ممدودة أمام الصدر.',''],
row:['Single-arm dumbbell row','pull','db','يد على كرسي ثابت، والظهر مستقيم وموازٍ للأرض تقريباً.',''],
pover:['Dumbbell floor pullover','pull','db','على ظهرك، والدمبل فوق الصدر بكلتا اليدين.','sh fl'],
curl:['Dumbbell curl','pull','db','واقف، والذراع ممدودة بجانب الجسم.',''],
brow:['Seated band row','pull','band','جالس، والإلاستيك حول القدمين، والركبتان مثنيتان قليلاً.','bk fl'],
bapart:['Band pull-apart','pull','band','واقف، والذراعان ممدودتان أمام الصدر.',''],
bcurl:['Band curl','pull','band','قف على الإلاستيك، والكوعان بجانب الجسم.',''],
sitst:['Sit-to-stand','squat','كرسي','واقف أمام كرسي ثابت، والقدمان بعرض الورك.',''],
reach:['Squat to overhead reach','squat','','القدمان بعرض الكتفين، والأصابع للخارج قليلاً.','kn'],
squat:['Goblet squat','squat','db','الدمبل عمودي عند الصدر، والقدمان بعرض الكتفين.','kn'],
bsquat:['Band squat','squat','band','قف على الإلاستيك، والمقبضان عند الكتفين.','kn'],
hinge:['Hip hinge','hinge','','واقف، والركبتان مثنيتان قليلاً، واليدان على الورك.',''],
bridge:['Glute bridge','hinge','','على ظهرك، والركبتان مثنيتان، والقدمان بعرض الورك.','fl'],
rdl:['Dumbbell Romanian deadlift','hinge','db','واقف، ودمبل في كل يد أمام الفخذ.','bk'],
brdl:['Band Romanian deadlift','hinge','band','قف على الإلاستيك وأمسك طرفيه.','bk'],
bkick:['Band glute kickback','hinge','band','واقف قرب حائط، والإلاستيك حول الكاحلين.','bl'],
rplank:['Reverse plank','hinge','','جالس، واليدان خلفك، والرجلان أمامك.','sh wr fl'],
lunge:['Reverse lunge','lunge','','واقف، والقدمان بعرض الورك.','kn bl'],
split:['Split squat','lunge','','قدم أمام وقدم خلف بخطوة واسعة.','kn bl'],
bwalk:['Lateral band walk','lunge','band','نصف سكوات، والإلاستيك حول الكاحلين.','kn'],
calf:['Calf raise','full','','واقف قرب حائط.','bl'],
plank:['Forearm plank','core','','على الساعدين وأصابع القدم.','sh fl'],
side:['Side plank','core','','على جنبك، والكوع تحت الكتف.','sh fl'],
bug:['Dead bug','core','','على ظهرك، والذراعان للأعلى، والركبتان 90 درجة.','fl'],
bird:['Bird dog','stab','','على اليدين والركبتين، والظهر مستوٍ.','wr kn fl'],
march:['Farmer march','core','db','واقف، ودمبل في كل يد.',''],
onel:['Single-leg stance','stab','','واقف قرب حائط.',''],
tandem:['Tandem stance','stab','','واقف قرب حائط.',''],
cat:['Cat-cow','mob','','على اليدين والركبتين.','wr kn fl'],
hip:['Half-kneeling hip flexor stretch','mob','','نصف جثو، ووسادة تحت الركبة.','kn fl'],
thor:['Open book rotation','mob','','على جنبك، والركبتان مثنيتان.','fl'],
walk:['Marching in place','cardio','','واقف.',''],
stepj:['Step jack','cardio','','واقف، والقدمان متقاربتان.',''],
climber:['Mountain climber','cardio','','وضع الضغط.','sh wr fl'],
walkout:['Inchworm walkout','full','','واقف، والقدمان بعرض الورك.','sh wr bk'],
thr:['Dumbbell thruster','full','db','الدمبلان عند الكتفين.','kn sh'],
bthr:['Band thruster','full','band','قف على الإلاستيك، والمقبضان عند الكتفين.','kn sh']};
const CAT={push:'دفع (Push)',pull:'سحب (Pull)',squat:'سكوات (Squat)',hinge:'ورك (Hinge)',lunge:'طعن (Lunge)',core:'جذع (Core)',stab:'ثبات وتوازن (Stability)',mob:'حركة (Mobility)',cardio:'قلب وتنفس (Cardio)',full:'الجسم كله (Full body)'};
const SAFE={kn:'الركبة: قلّل المدى حتى تختفي الشكوى، ولا تدخل الركبة للداخل.',sh:'الكتف: قصّر المدى، ولا ترفع فوق مستوى الألم.',wr:'الرسغ: استند على قبضتيك أو على مقبضين.',bk:'الظهر: احفظ استقامته، وتوقف إذا نزل الألم في الرجل.',fl:'يتطلب النزول إلى الأرض: اختر بديلاً واقفاً إذا كان ذلك صعباً.',bl:'التوازن: قف قرب حائط أو كرسي ثابت.'};
const EQ={db:'دمبل',band:'إلاستيك','':'وزن الجسم'};
// ladders: movement slot, equipment, steps from easy to hard as exercise:level
const lad=s=>s.split(' ').map(x=>{const[k,l]=x.split(':');return[k,+l]});
const md=p=>p.mode||((p.eq||[]).includes('db')?'db':(p.eq||[]).includes('band')?'band':'fun');
const L={
squat:{db:lad('squat:0 squat:1 squat:2'),band:lad('bsquat:0 bsquat:1 bsquat:2'),'':lad('sitst:0 sitst:1 sitst:2 reach:1 reach:2 split:1 split:2')},
lunge:{'':lad('split:0 lunge:0 split:1 lunge:1 split:2 lunge:2'),band:lad('bwalk:0 bkick:0 bwalk:1 bkick:1 bwalk:2 bkick:2')},
hinge:{db:lad('rdl:0 rdl:1 rdl:2'),band:lad('brdl:0 brdl:1 brdl:2'),'':lad('hinge:0 bridge:0 bridge:1 bridge:2 hinge:1')},
push:{db:lad('fpress:0 fpress:1 fpress:2'),band:lad('bpress:0 bpress:1 bpress:2'),'':lad('wall:0 wall:1 wall:2 push:0 push:1 push:2 close:1 close:2')},
vpush:{db:lad('press:0 press:1 press:2'),band:lad('bohp:0 bohp:1 bohp:2'),'':lad('wall:1 wall:2 close:0 pike:0 pike:1 pike:2')},
pull:{db:lad('row:0 row:1 row:2'),band:lad('brow:0 brow:1 brow:2'),'':lad('towel:0 towel:1 w:0 w:1 towel:2 w:2')},
pull2:{db:lad('pover:0 pover:1 pover:2'),band:lad('bapart:0 bapart:1 bapart:2'),'':lad('w:0 w:1 rplank:0 rplank:1 w:2 rplank:2')},
bi:{db:lad('curl:0 curl:1 curl:2'),band:lad('bcurl:0 bcurl:1 bcurl:2')},
tri:{db:lad('tri:0 tri:1 tri:2'),band:lad('btri:0 btri:1 btri:2')},
full:{db:lad('thr:0 thr:1 thr:2'),band:lad('bthr:0 bthr:1 bthr:2')},
core:{'':lad('bug:0 bug:1 plank:0 plank:1 bug:2 plank:2')},
core2:{'':lad('bird:0 bird:1 side:0 side:1 bird:2 side:2')},
calf:{'':lad('calf:0 calf:1 calf:2')},
cardio:{'':lad('walk:0 walk:1 stepj:0 stepj:1 climber:0 climber:1 climber:2')},
bal:{'':lad('tandem:0 tandem:1 onel:0 onel:1 onel:2')}};
const SN={squat:'سكوات',lunge:'رجل واحدة',hinge:'ورك وخلف الفخذ',push:'دفع أمامي',vpush:'دفع للأعلى',pull:'سحب',pull2:'سحب وكتف خلفي',core:'جذع أمامي',core2:'جذع جانبي وثبات',calf:'سمانة',cardio:'قلب وتنفس',bi:'بايسبس',tri:'ترايسبس',full:'الجسم كله',bal:'توازن'};
const FB={push:['calf','core'],vpush:['bal','calf'],pull:['pull2','core'],pull2:['pull','core'],squat:['hinge','calf'],lunge:['hinge','calf'],hinge:['calf','bal'],core:['bal','cardio'],core2:['cardio','bal'],calf:['bal','core'],cardio:['bal'],bi:['core','calf'],tri:['core2','calf'],full:['cardio','calf'],bal:['calf']};
const GR={'الدفع (صدر وكتف)':['push','vpush'],'السحب (ظهر)':['pull','pull2'],'الفخذ الأمامي':['squat','lunge'],'خلف الفخذ والأرداف':['hinge','lunge'],'الجذع':['core','core2']};
const PH=[
{n:'التكيف والأساس',en:'Adaptation & Foundation',a:1,b:30,g:'إتقان الحركات، وتعويد العضلات والأوتار على الحمل، وتثبيت العادة.',v:'من مجموعتين إلى أربع لكل تمرين حسب مستواك، والأسبوع الرابع أخف.',e:'تترك 3 تكرارات احتياطاً أو أكثر في أغلب الأسابيع.',q:'تقنية، تحمل عضلي، ثبات الجذع',x:'تحسن سريع في التناسق والقوة، ومعظمه من تعلّم الجهاز العصبي للحركة.',p:'تنتقل إلى الأصعب بعد حصتين تصل فيهما أعلى العدد بتقنية سليمة.'},
{n:'التطوير والحمل المتدرج',en:'Development & Progressive Overload',a:31,b:60,g:'رفع الحجم الأسبوعي خطوة بعد خطوة لبناء العضلات والقوة.',v:'أعلى حجم في البرنامج في أسبوع الذروة، ثم أسبوع أخف.',e:'تترك تكرارين احتياطاً تقريباً، وأقل في أسبوع الذروة.',q:'قوة، بناء عضلي، تحمل',x:'قوة أوضح، وبداية نمو عضلي عند من يأكل بروتيناً كافياً.',p:'زد تكراراً كل حصة، ثم ارفع الصعوبة.'},
{n:'الأداء والتثبيت',en:'Performance & Consolidation',a:61,b:90,g:'حركات أصعب وعدد أقل لتحويل البناء إلى قوة، ثم تثبيت النتيجة وقياسها.',v:'مجموعات أقل من ذروة المرحلة الثانية، مع مقاومة أعلى، ثم أسبوع خفيف قبل الاختبار الأخير.',e:'الأعلى في البرنامج: تكرار إلى تكرارين احتياطاً.',q:'قوة قصوى، سرعة أداء، لياقة',x:'أعلى مستوى قوة في البرنامج، وأرقام تقارنها باليوم الأول.',p:'الصعوبة قبل العدد.'}];
PH.forEach((p,i)=>{p.k=i;p.dl=0});
// longer challenges are made of the same 30-day waves. k: kind of wave, dl: one level up in sets, work time and effort
const V2=[{v:'الحجم يرتفع أسبوعاً بعد أسبوع، والأسبوع الرابع أخف.',e:'تترك 3 تكرارات احتياطاً تقريباً.',q:'تحمل عضلي، ثبات، تقنية',x:'قاعدة أقوى تتحمل الحمل القادم.',p:'تنتقل إلى الأصعب بعد حصتين تصل فيهما أعلى العدد بتقنية سليمة.'},
{v:'أعلى حجم في هذه الموجة في أسبوع الذروة، ثم أسبوع أخف.',e:'تترك تكرارين احتياطاً تقريباً، وأقل في أسبوع الذروة.',q:'قوة، بناء عضلي، تحمل',x:'تقدم أبطأ من البداية، وهذا طبيعي بعد أشهر من التدريب.',p:'زد تكراراً كل حصة، ثم ارفع الصعوبة.'},
{v:'مجموعات أقل من موجة الحجم، مع مقاومة أعلى.',e:'تكرار إلى تكرارين احتياطاً.',q:'قوة، سرعة أداء، لياقة',x:'حركات أصعب بنفس التقنية.',p:'الصعوبة قبل العدد.'}];
const BL=[null,[[0,1,'العودة والبناء','Re-entry & Build','ترجع إلى الحمل بسرعة، وتكمل من المستوى الذي وصلت إليه.'],[0,2,'قوة الأساس','Strength Base','تثبيت حركات أصعب من التي أنهيت بها التحدي السابق.'],[1,0,'رفع القدرة','Work Capacity','مجموعات ووقت عمل أعلى من قبل، بشدة متوسطة.'],[1,1,'الحمل المتدرج','Progressive Overload','رفع الحجم الأسبوعي لبناء العضلات.'],[1,2,'القوة','Strength','تحويل البناء إلى قوة بمقاومة أعلى وعدد أقل.'],[1,2,'الأداء والتثبيت','Performance & Consolidation','تثبيت النتيجة وقياسها في اليوم 180.']],
[[1,0,'قاعدة جديدة','New Base','تجهيز الجسم لأطول تحدٍ.'],[1,1,'بناء 1','Build 1','رفع الحجم خطوة بعد خطوة.'],[1,2,'قوة 1','Strength 1','مقاومة أعلى وعدد أقل، ثم قياس في اليوم 90.'],[1,0,'رفع القدرة','Work Capacity','تحمل أعلى وراحة للمفاصل من المقاومة العالية.'],[1,1,'بناء 2','Build 2','موجة حجم ثانية بحركات أصعب.'],[1,2,'قوة 2','Strength 2','قوة أعلى من الموجة الأولى، ثم قياس في اليوم 180.'],[1,1,'بناء 3','Build 3','آخر موجة حجم في التحدي.'],[1,2,'قوة 3','Strength 3','أصعب حركات وصلت إليها.'],[1,2,'الأداء والتثبيت','Performance & Consolidation','تثبيت النتيجة وقياسها في اليوم 270.']]];
const P0=PH.slice(),CKS=[[1,30,60,90],[1,60,120,180],[1,90,180,270]];let CK=CKS[0];
const use=s=>{CK=CKS[s]||CKS[0];PH.splice(0,PH.length,...(BL[s]?BL[s].map(([dl,k,n,en,g],i)=>({...V2[k],n,en,g,k,dl,a:i*30+1,b:i*30+30})):P0));return{n:PH.length*30,ck:CK}};
const phase=n=>Math.max(0,Math.min(PH.length-1,Math.floor((n-1)/30)));
// weeks inside a phase: 1 entry, 2 build, 3 peak, 4 lighter; the last two days are for tests. Sets per exercise and reps kept in reserve, for each level
const WKN=['دخول','زيادة','ذروة','تخفيف واختبار'],LV=[
{f:3,s:[[2,2,3,2],[2,3,3,2],[3,3,3,2]],r:[[4,3,3,4],[3,3,2,4],[3,2,2,4]]},
{f:4,s:[[2,3,4,2],[3,4,4,2],[3,4,3,2]],r:[[3,3,2,4],[3,2,2,4],[2,2,1,3]]},
{f:5,s:[[3,3,4,2],[3,4,5,3],[4,4,4,2]],r:[[3,2,2,4],[2,2,1,3],[2,1,1,3]]}],TP=[[2,1,1],[2,0,1],[2,0,1]];
const REC=['يوم راحة بين كل حصتين إن أمكن، ونوم 7 ساعات أو أكثر.','لا تكرر نفس العضلات في يومين متتاليين، ونوم 7 ساعات أو أكثر.','أكثر أسبوع يحتاج إلى نوم وأكل كافيين. إذا طلب التطبيق التخفيف، خفف.','امشِ وتحرك بلطف، ونم جيداً، وادخل الاختبار مرتاحاً.'];
const PO=['نفس التمارين، وتبدأ من عدد مريح.','زد تكراراً واحداً أو مجموعة عندما يسمح أداؤك.','أعلى عدد مجموعات في المرحلة، ووقت عمل أطول 5 ثوانٍ.','لا زيادة: مجموعات أقل بنفس التقنية.'];
const QL=[['التقنية وثبات المفاصل','التحمل العضلي','التحمل العضلي والثبات','الاستشفاء والقياس'],['القوة وبناء العضلات','بناء العضلات','بناء العضلات والتحمل','الاستشفاء والقياس'],['القوة','القوة وسرعة الأداء','القوة واللياقة','الاستشفاء والقياس']];

// ---------- readiness screen. Based on the ACSM logic: symptoms, known disease, current activity ----------
function gate(p){const c=p.cd||[],s=p.sx||[],ok=!!p.ok;
 if(p.age<16)return{stop:'هذا البرنامج لمن عمره 16 سنة أو أكثر. الأصغر يستفيد من اللعب والرياضة مع مدرّس أو مدرّب حاضر.'};
 if((p.rf||[]).length)return{stop:'ما وصفته يحتاج إلى فحص قبل أي تمرين. إذا كان معه تنميل حول الشرج أو الأعضاء التناسلية، أو صعوبة في التبول، أو ضعف يزيد في الرجل، فهذه طوارئ: اذهب اليوم.'};
 if(c.includes('preg'))return{stop:'الحمل والأشهر الأولى بعد الولادة يحتاجان إلى برنامج خاص. الحركة مفيدة غالباً، لكن اختاريها مع طبيبتك أو قابلتك.'};
 if(s.length&&!ok)return{stop:'هذه الأعراض قد تأتي من القلب أو الرئة. لا تبدأ قبل أن يفحصك طبيب. وإذا كان ألم الصدر أو ضيق النفس يحدث الآن، فاتصل بالطوارئ.',ask:1};
 if((c.includes('heart')||c.includes('meta'))&&!ok&&!p.act)return{stop:'عندك مرض معروف وأنت غير معتاد على التمرين. خذ موافقة طبيبك أولاً، ثم ارجع وابدأ بمستوى خفيف.',ask:1};
 if(c.includes('bpu')&&!ok)return{stop:'ضغطك غير مضبوط. خذ موعداً مع طبيبك أولاً، وابدأ عندما ينزل ويوافق.',ask:1};
 if(c.includes('osf')&&!ok)return{stop:'مع كسر سابق بسبب هشاشة العظام، يختار لك الطبيب أو المعالج الحركات الآمنة أولاً.',ask:1};
 if((c.includes('op')||c.includes('her')||c.includes('supv'))&&!ok)return{stop:'مع عملية حديثة أو كسر أو فتق أو توصية بالتمرين تحت إشراف، يقرر طبيبك متى تبدأ وما الذي تتجنبه.',ask:1};
 const hc=c.some(k=>!['as','ar','pf','os'].includes(k)),cap=s.length||hc||p.age>=65||p.age<18?1:0,w=[];if(cap&&(s.length||hc))w.push('الشدة محدودة: اترك 3 تكرارات احتياطاً دائماً، وتوقف مع أي عرض جديد.');if(c.includes('meta'))w.push('مع أدوية السكري: قِس السكر قبل الحصة وبعدها، وأبقِ سكراً سريعاً بقربك.');if(p.age<18)w.push('تحت 18: تمرّن بوجود شخص بالغ، وركّز على التقنية لا على الأوزان.');if(p.age>=65)w.push('فوق 65: يوجد تمرين توازن في كل حصة. تمرّن قرب حائط أو كرسي ثابت.');for(const k of c)if(HL[k==='bpu'?'bp':k])w.push(HL[k==='bpu'?'bp':k].w);return{cap,warn:w}}

// ---------- age groups ----------
// r extra rest in seconds, s most sets and m least reps in reserve for beginner, intermediate, advanced, lo fewest target reps, up full sessions before a harder step, no exercises left out (name:step means that step only)
const AGE=[
{a:16,b:17,n:'16 إلى 17 سنة',t:'تقنية أولاً، وعدد أعلى بمقاومة أخف.',r:0,s:[2,3,4],m:[3,3,3],lo:8,up:2,no:''},
{a:18,b:39,n:'18 إلى 39 سنة',t:'الجرعة الكاملة لمستواك.',r:0,s:[9,9,9],m:[0,0,0],lo:0,up:2,no:''},
{a:40,b:54,n:'40 إلى 54 سنة',t:'راحة أطول قليلاً، ولا تصل إلى الإجهاد الكامل.',r:5,s:[3,4,4],m:[3,2,2],lo:6,up:2,no:'climber:2'},
{a:55,b:64,n:'55 إلى 64 سنة',t:'راحة أطول، وتدرج أهدأ، وتوازن في الإحماء، وبلا حركات سريعة على اليدين.',r:10,s:[3,3,4],m:[3,3,2],lo:8,up:3,no:'climber pike:2 walkout'},
{a:65,b:74,n:'65 إلى 74 سنة',t:'مجموعات أقل، وراحة أطول، وتوازن في كل حصة، وتدرج أهدأ.',r:15,s:[2,3,3],m:[3,3,3],lo:8,up:3,no:'climber pike walkout push:2 close:2 plank:2 side:2'},
{a:75,b:120,n:'75 سنة أو أكثر',t:'أخف جرعة، وأطول راحة، وتوازن في كل حصة. المبتدئ يتمرن واقفاً أو على كرسي.',r:25,s:[2,2,3],m:[3,3,3],lo:8,up:3,no:'climber pike walkout push:1 push:2 close plank:1 plank:2 side:1 side:2 rplank thr:2 bthr:2'}];
// health: same fields as the age groups; wu extra warm-up seconds, n what changes, w what to watch
const HL={
bp:{r:10,m:3,no:'climber pike plank:2 side:2 towel:1 towel:2',n:'ضغط مرتفع: راحة أطول، وبلا ثبات طويل ولا رأس للأسفل',w:'مع الضغط المرتفع: لا تحبس نفسك أبداً، وازفر مع الجهد. إذا كان قياسك وأنت مرتاح 180/110 أو أعلى، فلا تتمرن واتصل بطبيبك.'},
as:{r:10,wu:60,no:'climber',n:'ربو: إحماء أطول وبداية هادئة',w:'مع الربو: أبقِ البخاخ بقربك، وابدأ بهدوء. توقف إذا سمعت صفيراً أو ضاق نفسك.'},
os:{r:5,m:2,lo:8,up:3,bal:1,no:'climber walkout cat thor ham fold rdl:2 brdl:2 thr:2 bthr:2 pover:2',n:'هشاشة عظام: مقاومة وتوازن، وبلا انحناء عميق للظهر',w:'مع هشاشة العظام: اثنِ الورك وظهرك مستقيم، ولا تلفّ ظهرك بسرعة أو تحت وزن.'},
ar:{r:5,wu:30,lo:8,up:3,no:'climber squat:2 bsquat:2 lunge:2 split:2 reach:2 push:2 close',n:'خشونة مفاصل: تدرج أهدأ وبلا أعمق مدى',w:'مع خشونة المفاصل: ألم خفيف يزول خلال يوم مقبول. إذا زاد أو تورم المفصل، فخفف الحصة القادمة.'},
pf:{no:'climber plank:2 side:2 thr:2 bthr:2 pike',n:'قاع الحوض: بلا ضغط قوي على البطن',w:'مع تسرب البول أو ثقل الحوض: ازفر مع الجهد، وخفف إذا زاد العرض. قسم «كيغل» يساعدك، ومعالج مختص بقاع الحوض أفضل.'}};
HL.osf={...HL.os,m:3,no:HL.os.no+' bug:2 rdl:1 brdl:1'};
const OB={r:5,no:'climber pike lunge:2 split:2',n:'وزن أعلى: بلا حركات تضغط على المفاصل'};
const hl=p=>[...(p.cd||[]).map(k=>HL[k==='bpu'?'bp':k]).filter(Boolean),...(p.age>=18&&p.bmi>=30?[OB]:[])];
const ag=p=>AGE.find(g=>(p.age||30)<=g.b)||AGE[1];
// age group and health together: the most careful value wins
const body=p=>{const a=ag(p),h=hl(p);return{...a,r:Math.min(30,a.r+Math.max(0,...h.map(x=>x.r||0))),m:a.m.map(v=>Math.max(v,...h.map(x=>x.m||0))),lo:Math.max(a.lo,...h.map(x=>x.lo||0)),up:Math.max(a.up,...h.map(x=>x.up||0)),wu:Math.max(0,...h.map(x=>x.wu||0)),bal:p.age>=55||p.sex==='f'&&p.age>=50||h.some(x=>x.bal),no:[a.no,...h.map(x=>x.no)].join(' ')}};
const out=(p,k,l)=>{const n=body(p).no.split(' ');return n.includes(k)||n.includes(k+':'+l)||p.age>=75&&lvl(p)===0&&!!M[k]?.[4].includes('fl')};
const about=p=>[p.sex==='f'&&p.age>=50&&p.age<55?'توازن في الإحماء':'',...hl(p).map(x=>x.n)].filter(Boolean);

// ---------- periodisation ----------
// work and rest seconds in the three phases for each level. Load rises in waves: entry, build, peak, lighter week, tests on days 1, 30, 60 and 90
const IV=[[[30,30],[35,25],[40,20]],[[35,25],[40,20],[45,15]],[[40,20],[45,15],[50,10]]],lvl=p=>Math.max(0,(p.exp||0)-1);
function step(p,day){const L0=lvl(p),ph=phase(day),{k,dl}=PH[ph],L=Math.min(2,L0+dl),b=IV[L][k],dd=day-PH[ph].a,wk=Math.min(4,Math.floor(dd/7)+1),g=gate(p),slow=p.goal==='str'||p.age>=65||g.cap,G=body(p);return{ph,wk,no:ph*4+wk,w:b[0]+(wk===3?5:0),r:(slow?Math.max(30,b[1]):b[1])+G.r,cap:G.s[L],sets:Math.min(G.s[L],LV[L].s[k][wk-1]+(dl&&L0===2&&wk<3?1:0)),rir:Math.max(G.m[L],LV[L].r[k][wk-1]),tempo:TP[k],tt:CK.includes(PH[ph].b),tp:wk===4,pk:wk===3,test:dd>=28}}
const weekOf=no=>{const ph=Math.floor((no-1)/4),w=(no-1)%4,a=PH[ph].a+w*7,t=w<3||CK.includes(PH[ph].b);return{ph,w,a,b:w===3?PH[ph].b:a+6,name:t?WKN[w]:'تخفيف',goal:PH[ph].g,rec:t?REC[w]:'امشِ وتحرك بلطف، ونم جيداً، وادخل المرحلة القادمة مرتاحاً.',po:PO[w],ql:t?QL[PH[ph].k][w]:'الاستشفاء'}};
// what each day is for: training, tests, active rest or full rest. The last rest day before a session week restarts is a full rest
function kind(p,day,wd){const d=(p.d||[]);if(CK.includes(day))return d.includes(wd)?'tt':'test';if(d.includes(wd))return'tr';const off=[0,1,2,3,4,5,6].filter(x=>!d.includes(x)),full=off.includes(5)?5:off.at(-1);return wd===full?'full':'act'}
// ---------- building a session ----------
const avoid=p=>{const a=new Set(p.lim||[]);if((p.cd||[]).includes('her'))a.add('her');return a};
function ladder(slot,p){const a=avoid(p);if(a.has('her')&&/core/.test(slot))return null;const o=L[slot];if(!o)return null;
 for(const q of md(p)==='fun'?['']:[md(p),'']){if(!o[q])continue;const s=o[q].filter(([k,l])=>!(M[k][4].split(' ').some(t=>a.has(t)))&&!(p.age>=65&&M[k][4].includes('bl')&&l>0)&&!out(p,k,l));if(s.length)return{id:slot+':'+q,q,s}}return null}
const first=(n,p,sl)=>{let i=[0,1,Math.floor(n*.4),Math.floor(n*.65)][p.exp||0];if(p.sex==='f'&&(sl==='push'||sl==='vpush')||p.age>=18&&p.bmi>=30&&/push|lunge/.test(sl||''))i=Math.max(0,i-1);return Math.max(0,Math.min(n-1,p.age>=75?i-1:p.age>=65&&i>1?i-(p.exp===3?0:1):i))};
function range(k,slot,p,ph){const e=E[k],hard=p.goal==='str',mus=p.goal==='mus',l=ph===2?1:0;
 if(slot==='cardio')return[20,40,1];if(slot==='bal')return e.s?[10,20,1]:[15,30,1];if(e.u)return e.s?[10,20,1]:[15,40,1];
 if(k==='towel')return[5,8];if(k==='walkout')return[4,7];if(k==='calf')return[10,15];if(e.alt)return[8,14];
 if(e.s||k==='bridge'&&0)return hard?[4,6]:l&&mus?[5,7]:[6,8];
 return hard?(l?[4,6]:[5,8]):mus?(l?[6,10]:[8,12]):l?[8,12]:[10,14]}
const aged=(p,k,sl,x)=>{const m=body(p).lo;return x[2]||k==='towel'||k==='walkout'||x[0]>=m?x:[m,Math.max(x[1],m+2)]};
const sided=(k,l)=>!!(E[k].s||(E[k].sl&&l===2));
// which movements each day of the cycle trains, so that every main pattern comes at least twice a week
function cycle(p){const n=p.time>=30?6:p.time>=20?5:3,d=(p.d||[]).length||3,fit=p.goal==='fit'||p.goal==='fat';let A,B,C;
 if(n===3){A=['squat','push','pull'];B=d<4?['hinge','push','pull']:['hinge','vpush','core'];C=['cardio','core2','bal']}
 else if(n===5){A=['squat','push','pull','core','cardio'];B=['hinge','vpush','pull2','lunge',fit?'cardio':'core2'];C=['cardio','core2','calf','core','bal']}
 else{A=['squat','push','pull','calf','core','cardio'];B=['hinge','vpush','pull2','lunge','core2',fit?'cardio':'bal'];C=['cardio','core','calf','core2','bal','lunge']}
 if(md(p)!=='fun'){if(n===3)C=['full','core2','bal'];else if(n===5){A=['squat','push','pull','core',fit?'full':'bi'];B=['hinge','vpush','pull2','lunge',fit?'cardio':'tri'];C=['full','core2','bi','tri','core']}else{A=['squat','push','pull','bi','core',fit?'full':'calf'];B=['hinge','vpush','pull2','lunge','tri',fit?'cardio':'core2'];C=['full','bi','tri','core','core2','bal']}}
 const eq=md(p)!=='fun';
 if(p.sex==='f'){A=['squat','push','pull','lunge',fit?'cardio':'core'];B=['hinge','vpush','pull2','squat',fit?'cardio':'core2'];C=[eq?'full':'cardio','lunge','hinge','core','pull'];
  if(n===3){A=['squat','push','pull'];B=d<4?['hinge','push','pull']:['hinge','vpush','core'];C=[eq?'full':'cardio','lunge','core2']}
  if(n===6){A=['squat','push','pull','lunge','core',fit?'cardio':eq?'bi':'calf'];B=['hinge','vpush','pull2','squat','core2',fit?'cardio':eq?'tri':'bal'];C=[eq?'full':'cardio','lunge','hinge','push','pull','core']}}
 else if(p.sex==='m'){A=['squat','push','pull','vpush','core'];B=['hinge','push','pull2','lunge',fit?'cardio':eq?'tri':'core2'];C=[eq?'full':'cardio','vpush','pull',eq?'bi':'squat','core'];
  if(n===3){A=['squat','push','pull'];B=d<4?['hinge','push','pull']:['hinge','vpush','core'];C=[eq?'full':'cardio','push','pull']}
  if(n===6){A=['squat','push','pull','vpush','core',fit?(eq?'full':'cardio'):eq?'bi':'calf'];B=['hinge','push','pull2','lunge','core2',fit?'cardio':eq?'tri':'vpush'];C=[eq?'full':'cardio','push','pull','vpush',eq?'bi':'squat','core']}}
 return d<5?[A,B]:d===5?[A,B,C,A,B]:[A,B,C]}
const TS2={m:{squat:'الحصة أ: صدر وظهر وفخذ',hinge:'الحصة ب: خلف الفخذ وصدر وظهر',cardio:'الحصة ج: لياقة والجزء العلوي',full:'الحصة ج: الجسم كله والجزء العلوي'},f:{squat:'الحصة أ: فخذ وأرداف مع دفع وسحب',hinge:'الحصة ب: أرداف وخلف الفخذ وكتف',cardio:'الحصة ج: لياقة وأرداف وجذع',full:'الحصة ج: الجسم كله وأرداف وجذع'}};
const NM=['أ','ب','ج'],TL={squat:'الحصة أ: سكوات ودفع وسحب',hinge:'الحصة ب: ورك ودفع وثبات',cardio:'الحصة ج: لياقة وجذع وتوازن',full:'الحصة ج: الجسم كله وجذع وثبات'};
function session(S,day,o={}){const p=S.p,cy=cycle(p),ix=(S.n||0)%cy.length,want=cy[ix],ph=phase(day),g=gate(p),used=new Set(),sp=step(p,day),it=[],skip=new Set(o.skip||[]),pp={...p,lim:[...(p.lim||[]),...skip]};
 for(const w of want){let sl=null,ld=null;for(const c of[w,...(FB[w]||[])]){if(used.has(c))continue;const q=ladder(c,pp);if(q){sl=c;ld=q;break}}if(!ld)continue;used.add(sl);
  const st=S.s?.[ld.id],i=Math.max(0,Math.min(ld.s.length-1,st?st.i:first(ld.s.length,p,sl))),[k,l]=ld.s[i],[lo0,hi0,sec]=aged(p,k,sl,range(k,sl,p,PH[ph].k)),sd=sided(k,l),set=S.set||{},ww=Math.max(15,sp.w+(set.w||0)),eff=sd?Math.max(15,Math.round(ww*2/15)*5):ww,hi=sl==='cardio'?eff:Math.min(hi0,sec?eff:Math.max(4,Math.floor(eff/((sp.tempo[0]+sp.tempo[1]+sp.tempo[2])*.95)))),lo=sl==='cardio'?eff-10:Math.min(lo0,Math.max(3,hi-(sec?5:2)));let t=sl==='cardio'?eff:Math.max(lo,Math.min(hi,st?st.t:lo));
  if(o.light)t=Math.max(sec?10:3,Math.round(t*.75));const wk=sd?eff*2+4:ww,rs=Math.max(5,sp.r+(set.r||0));
  it.push({slot:sl,id:ld.id,k,l,i,len:ld.s.length,lo,hi,t,sec:!!sec,sd,w:wk,eff,rest:rs,txt:E[k].l[l],q:ld.q,sub:sl!==w})}
 const T=p.time*60,warm=(T>=1800?150:T>=1200?90:60)+body(p).wu,cool=T>=1800?120:T>=1200?60:0,one=it.reduce((a,x)=>a+x.w+x.rest,0)||1;let R=Math.floor((T-warm-cool+45)/(63*(it.length||1)));while(R>2&&warm+cool+one*R>T*1.35)R--;R=Math.max(2,Math.min(sp.sets,sp.pk&&R<sp.cap&&warm+cool+one*(R+1)<=T*1.35?R+1:R));
 const why=[];if(sp.tp)why.push('أسبوع خفيف: مجموعات أقل بنفس التقنية، ليتعافى جسمك'+(sp.tt?' قبل الاختبار.':' قبل المرحلة القادمة.'));if(sp.pk)why.push('أسبوع الذروة: أعلى حجم في هذه المرحلة.');if(o.light&&R>1){R--;why.push('حصة أخف: مجموعة أقل وعدد أقل.')}
 const rir=Math.max(sp.rir,g.cap?3:0)+(o.light?1:0);
 return{ix,name:NM[want[0]==='squat'?0:want[0]==='hinge'?1:2],title:(TS2[p.sex]||TL)[want[0]],it,R,warm,cool,rir,ph,why,sp,sec:warm+cool+one*R-(it.at(-1)?.rest||0),light:!!o.light}}
const WU=['walk','hinge','chest','reach','onel'],CD=['walk','ham','hip','chest','calfw'],TAG={chest:'',ham:'fl',calfw:''};
const okv=(k,p)=>!out(p,k,0)&&!(M[k]?.[4]??TAG[k]??'').split(' ').some(t=>avoid(p).has(t));
// flat list of timed parts for the player
function parts(s,p){const a=[],wu=(body(p).bal?['walk','hinge','tandem','chest','reach']:WU).filter(k=>okv(k,p)).slice(0,s.warm>=90?5:3),wt=Math.round(s.warm/wu.length);
 wu.forEach((k,i)=>a.push({ty:'warm',k,d:wt,i}));for(let r=1;r<=s.R;r++)s.it.forEach((x,j)=>{a.push({ty:'work',k:x.k,d:x.w,j,r});if(!(r===s.R&&j===s.it.length-1)){const nx=s.it[(j+1)%s.it.length];a.push({ty:'rest',k:nx.k,d:x.rest,j,r,nj:(j+1)%s.it.length})}});
 if(s.cool){const c=CD.filter(k=>okv(k,p)).slice(0,s.cool>=120?4:2);c.forEach(k=>a.push({ty:'cool',k,d:Math.round(s.cool/c.length)}))}return a}
// weekly hard sets for each muscle group with the current plan
function volume(S,day){const p=S.p,cy=cycle(p),d=(p.d||[]).length||3,o={};for(const g in GR)o[g]=0;for(let i=0;i<cy.length;i++){const s=session({...S,n:i},day);for(const x of s.it)for(const g in GR)if(GR[g].includes(x.slot))o[g]+=s.R*d/cy.length}for(const g in o)o[g]=Math.round(o[g]);return o}

// ---------- progress after a session: reps first, then a harder step; two poor sessions step back ----------
function progress(S,x,e,pain,light){S.s??={};const out=[];for(const v of x){const ld=ladder(v.slot,S.p),len=ld&&ld.id===v.id?ld.s.length:v.len,c=S.s[v.id]?{...S.s[v.id]}:{i:v.i,t:v.t,up:0,dn:0},r=v.r.filter(n=>n!=null&&n>=0);if(!r.length||light){S.s[v.id]=c;continue}
 const lowest=Math.min(...r),avg=r.reduce((a,b)=>a+b,0)/r.length,tq=v.tc?.q,bad=tq!=null&&tq<60&&(v.tc.h?v.tc.h.g+v.tc.h.b>=15:v.tc.c+v.tc.b>=5),hold=pain||e>=5||bad,nm=E[v.k].n,un=v.sec?' ثانية':'';c.i=v.i;
 if(lowest>=v.hi&&!hold){c.dn=0;c.up=(c.up||0)+1;if(c.up>=body(S.p).up||e<=1&&body(S.p).up<3){if(c.i<len-1){c.i++;c.up=0;c.t=0;const[k,l]=ld?ld.s[c.i]:[v.k,v.l];out.push(['up',nm,k===v.k?E[k].l[l]:E[k].n+': '+E[k].l[l]])}else{c.t=v.q?v.lo:v.hi;c.up=0;out.push(['up',nm,v.q?'زد المقاومة قليلاً وارجع إلى '+v.lo:'أبطئ النزول إلى 4 ثوانٍ'])}}else{c.t=v.hi;out.push(['near',nm,'أعدها مرة أخرى بنفس الجودة ثم ترتفع الصعوبة'])}}
 else if(avg<v.lo*.8){c.up=0;c.dn=(c.dn||0)+1;if(c.dn>=2&&c.i>0){c.i--;c.dn=0;c.t=0;out.push(['down',nm,'خطوة أسهل حتى تكمل العدد بتقنية سليمة'])}else{c.t=v.lo;out.push(['same',nm,'نفس الهدف: '+v.lo+un])}}
 else{c.dn=0;c.up=0;const n=hold?v.t:Math.min(v.hi,(v.sec?v.t:Math.max(v.t,Math.floor(avg)))+(lowest>=v.t?(v.sec?5:1):0));c.t=n;if(bad)out.push(['near',nm,'ثبّت التقنية أولاً، '+tq+'% صحيحة. نفس الهدف: '+n+un]);else out.push([n>v.t?'more':'same',nm,n>v.t?'الهدف القادم '+n+un:'نفس الهدف: '+n+un])}
 S.s[v.id]=c}return out}
// signs of poor recovery in the last four sessions: maximal effort, tired before starting, or falling well short of target
function fatigue(logs){const l=logs.filter(x=>x.v===2&&!x.lt).slice(-4);if(l.length<4)return 0;return l.filter(x=>x.e>=5||x.f||(x.x||[]).some(v=>v.r.length&&v.r.reduce((a,b)=>a+b,0)/v.r.length<v.t*.75)).length}
const back=(S,days)=>{if(days<14)return 0;for(const k in S.s||{}){S.s[k].i=Math.max(0,S.s[k].i-1);S.s[k].t=0;S.s[k].up=0}return 1};
window.P90E={PH3:1,AGE,HL,ag,body,about,out,aged,use,LV,weekOf,kind,TP,WKN,md,step,lvl,E,M,CAT,SAFE,EQ,L,SN,GR,PH,phase,gate,ladder,cycle,session,parts,volume,progress,fatigue,back,sided,range};
}
