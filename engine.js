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
brdl:['Band Romanian deadlift','hinge','band','قف على الإلاستيك وامسك طرفيه.','bk'],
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
const SAFE={kn:'الركبة: قلّل المدى حتى تختفي الشكوى، ولا تدخل الركبة للداخل.',sh:'الكتف: قصّر المدى، ولا ترفع فوق مستوى الألم.',wr:'الرسغ: اسند على قبضتيك أو على مقبضين.',bk:'الظهر: احفظ استقامته، وتوقف إذا نزل الألم في الرجل.',fl:'يحتاج النزول إلى الأرض: اختر بديلاً واقفاً إذا كان ذلك صعباً.',bl:'التوازن: قف قرب حائط أو كرسي ثابت.'};
const EQ={db:'دمبل',band:'إلاستيك','':'وزن الجسم'};
// ladders: movement slot, equipment, steps from easy to hard as exercise:level
const lad=s=>s.split(' ').map(x=>{const[k,l]=x.split(':');return[k,+l]});
const L={
squat:{db:lad('sitst:0 sitst:1 squat:0 squat:1 squat:2'),band:lad('sitst:0 sitst:1 bsquat:0 bsquat:1 bsquat:2'),'':lad('sitst:0 sitst:1 sitst:2 reach:1 reach:2 split:1 split:2')},
lunge:{'':lad('split:0 lunge:0 split:1 lunge:1 split:2 lunge:2'),band:lad('bwalk:0 bwalk:1 bwalk:2')},
hinge:{db:lad('hinge:0 rdl:0 rdl:1 rdl:2'),band:lad('hinge:0 brdl:0 brdl:1 brdl:2'),'':lad('hinge:0 bridge:0 bridge:1 bridge:2 hinge:1')},
push:{db:lad('wall:0 fpress:0 fpress:1 fpress:2'),band:lad('wall:0 bpress:0 bpress:1 bpress:2'),'':lad('wall:0 wall:1 wall:2 push:0 push:1 push:2 close:1 close:2')},
vpush:{db:lad('press:0 press:1 press:2'),band:lad('bohp:0 bohp:1 bohp:2'),'':lad('wall:1 wall:2 close:0 pike:0 pike:1 pike:2')},
pull:{db:lad('row:0 row:1 row:2'),band:lad('brow:0 brow:1 brow:2'),'':lad('towel:0 towel:1 w:0 w:1 towel:2 w:2')},
pull2:{db:lad('pover:0 pover:1 pover:2'),band:lad('bapart:0 bapart:1 bapart:2'),'':lad('w:0 w:1 rplank:0 rplank:1 w:2 rplank:2')},
core:{'':lad('bug:0 bug:1 plank:0 plank:1 bug:2 plank:2')},
core2:{'':lad('bird:0 bird:1 side:0 side:1 bird:2 side:2')},
calf:{'':lad('calf:0 calf:1 calf:2')},
cardio:{'':lad('walk:0 walk:1 stepj:0 stepj:1 climber:0 climber:1 climber:2')},
bal:{'':lad('tandem:0 tandem:1 onel:0 onel:1 onel:2')}};
const SN={squat:'سكوات',lunge:'رجل واحدة',hinge:'ورك وخلف الفخذ',push:'دفع أمامي',vpush:'دفع للأعلى',pull:'سحب',pull2:'سحب وكتف خلفي',core:'جذع أمامي',core2:'جذع جانبي وثبات',calf:'سمانة',cardio:'قلب وتنفس',bal:'توازن'};
const FB={push:['calf','core'],vpush:['bal','calf'],pull:['pull2','core'],pull2:['pull','core'],squat:['hinge','calf'],lunge:['hinge','calf'],hinge:['calf','bal'],core:['bal','cardio'],core2:['cardio','bal'],calf:['bal','core'],cardio:['bal'],bal:['calf']};
const GR={'الدفع (صدر وكتف)':['push','vpush'],'السحب (ظهر)':['pull','pull2'],'الفخذ الأمامي':['squat','lunge'],'خلف الفخذ والأرداف':['hinge','lunge'],'الجذع':['core','core2']};
const PH=[
{n:'التأسيس',a:1,b:28,g:'إتقان الحركة وتثبيت العادة.',v:'مجموعتان إلى ثلاث لكل تمرين.',e:'اترك 3 تكرارات احتياطاً أو أكثر.',r:3,x:'تحسن سريع في التناسق والقوة، ومعظمه من تعلّم الجهاز العصبي للحركة.',p:'انتقل للأصعب بعد حصتين تصل فيهما أعلى العدد بتقنية سليمة.'},
{n:'البناء',a:29,b:56,g:'زيادة الحجم الأسبوعي للعضلات.',v:'كل المجموعات التي يسمح بها وقتك.',e:'اترك تكرارين احتياطاً.',r:2,x:'قوة أوضح، وبداية نمو عضلي عند من يأكل بروتيناً كافياً.',p:'زد تكراراً كل حصة، ثم ارفع الصعوبة.'},
{n:'التقوية',a:57,b:84,g:'مقاومة أعلى وعدد أقل، لتحويل البناء إلى قوة.',v:'نفس المجموعات، مع حركات أصعب.',e:'اترك تكراراً إلى تكرارين احتياطاً.',r:2,x:'أعلى مستوى قوة في البرنامج.',p:'الصعوبة قبل العدد.'},
{n:'القياس',a:85,b:90,g:'حمل أخف، ثم إعادة الاختبارات ومقارنتها باليوم الأول.',v:'مجموعة أقل لكل تمرين.',e:'سهل ونظيف.',r:3,x:'ترى الفرق بأرقام لا بإحساس.',p:'تختار هدف الجولة التالية.'}];
const phase=n=>n<29?0:n<57?1:n<85?2:3;

// ---------- readiness screen. Based on the ACSM logic: symptoms, known disease, current activity ----------
function gate(p){const c=p.cd||[],s=p.sx||[],ok=!!p.ok;
 if(p.age<16)return{stop:'هذا البرنامج لمن عمره 16 سنة أو أكثر. الأصغر يستفيد من اللعب والرياضة مع مدرّس أو مدرّب حاضر.'};
 if((p.rf||[]).length)return{stop:'ما وصفته يحتاج فحصاً قبل أي تمرين. إذا كان معه تنميل حول الشرج أو الأعضاء التناسلية، أو صعوبة في التبول، أو ضعف يزيد في الرجل، فهذه طوارئ: اذهب اليوم.'};
 if(c.includes('preg'))return{stop:'الحمل والأشهر الأولى بعد الولادة يحتاجان برنامجاً خاصاً. الحركة مفيدة غالباً، لكن اختاريها مع طبيبتك أو قابلتك.'};
 if(s.length&&!ok)return{stop:'هذه الأعراض قد تأتي من القلب أو الرئة. لا تبدأ قبل أن يفحصك طبيب. وإذا كان ألم الصدر أو ضيق النفس يحدث الآن، فاتصل بالطوارئ.',ask:1};
 if((c.includes('heart')||c.includes('meta'))&&!ok&&!p.act)return{stop:'عندك مرض معروف وأنت غير معتاد على التمرين. خذ موافقة طبيبك أولاً، ثم ارجع وابدأ بمستوى خفيف.',ask:1};
 if((c.includes('op')||c.includes('her')||c.includes('supv'))&&!ok)return{stop:'مع عملية حديثة أو كسر أو فتق أو توصية بالتمرين تحت إشراف، يقرر طبيبك متى تبدأ وما الذي تتجنبه.',ask:1};
 const cap=s.length||c.length||p.age>=65||p.age<18?1:0,w=[];if(cap&&(s.length||c.length))w.push('الشدة محدودة: اترك 3 تكرارات احتياطاً دائماً، وتوقف مع أي عرض جديد.');if(c.includes('meta'))w.push('مع أدوية السكري: قس السكر قبل الحصة وبعدها، وأبقِ سكراً سريعاً بقربك.');if(p.age<18)w.push('تحت 18: تمرّن بوجود شخص بالغ، وركّز على التقنية لا على الأوزان.');if(p.age>=65)w.push('فوق 65: يوجد تمرين توازن في كل حصة. تمرّن قرب حائط أو كرسي ثابت.');return{cap,warn:w}}

// ---------- building a session ----------
const avoid=p=>{const a=new Set(p.lim||[]);if((p.cd||[]).includes('her'))a.add('her');return a};
function ladder(slot,p){const a=avoid(p);if(a.has('her')&&/core/.test(slot))return null;const o=L[slot];if(!o)return null;
 for(const q of['db','band','']){if(!o[q]||(q&&!(p.eq||[]).includes(q)))continue;const s=o[q].filter(([k,l])=>!(M[k][4].split(' ').some(t=>a.has(t)))&&!(p.age>=65&&M[k][4].includes('bl')&&l>0));if(s.length)return{id:slot+':'+q,q,s}}return null}
const first=(n,p)=>{const i=[0,1,Math.floor(n*.4),Math.floor(n*.65)][p.exp||0];return Math.max(0,Math.min(n-1,p.age>=65?Math.min(i,1):i))};
function range(k,slot,p,ph){const e=E[k],hard=p.goal==='str',mus=p.goal==='mus',l=ph===2?1:0;
 if(slot==='cardio')return[20,40,1];if(slot==='bal')return e.s?[10,20,1]:[15,30,1];if(e.u)return e.s?[10,20,1]:[15,40,1];
 if(k==='towel')return[5,8];if(k==='walkout')return[4,7];if(k==='calf')return[10,15];if(e.alt)return[8,14];
 if(e.s||k==='bridge'&&0)return hard?[4,6]:l&&mus?[5,7]:[6,8];
 return hard?(l?[4,6]:[5,8]):mus?(l?[6,10]:[8,12]):l?[8,12]:[10,14]}
const sided=(k,l)=>!!(E[k].s||(E[k].sl&&l===2));
// which movements each day of the cycle trains, so that every main pattern comes at least twice a week
function cycle(p){const n=p.time>=30?6:p.time>=20?5:3,d=(p.d||[]).length||3,fit=p.goal==='fit'||p.goal==='fat';let A,B,C;
 if(n===3){A=['squat','push','pull'];B=d<4?['hinge','push','pull']:['hinge','vpush','core'];C=['cardio','core2','bal']}
 else if(n===5){A=['squat','push','pull','core','cardio'];B=['hinge','vpush','pull2','lunge',fit?'cardio':'core2'];C=['cardio','core2','calf','core','bal']}
 else{A=['squat','push','pull','calf','core','cardio'];B=['hinge','vpush','pull2','lunge','core2',fit?'cardio':'bal'];C=['cardio','core','calf','core2','bal','lunge']}
 return d<5?[A,B]:d===5?[A,B,C,A,B]:[A,B,C]}
const NM=['أ','ب','ج'],TL={squat:'الحصة أ: سكوات ودفع وسحب',hinge:'الحصة ب: ورك ودفع وثبات',cardio:'الحصة ج: لياقة وجذع وتوازن'};
function session(S,day,o={}){const p=S.p,cy=cycle(p),ix=(S.n||0)%cy.length,want=cy[ix],ph=phase(day),g=gate(p),used=new Set(),it=[],skip=new Set(o.skip||[]),pp={...p,lim:[...(p.lim||[]),...skip]};
 for(const w of want){let sl=null,ld=null;for(const c of[w,...(FB[w]||[])]){if(used.has(c))continue;const q=ladder(c,pp);if(q){sl=c;ld=q;break}}if(!ld)continue;used.add(sl);
  const st=S.s?.[ld.id],i=Math.max(0,Math.min(ld.s.length-1,st?st.i:first(ld.s.length,p))),[k,l]=ld.s[i],[lo,hi,sec]=range(k,sl,p,ph),sd=sided(k,l);let t=Math.max(lo,Math.min(hi,st?st.t:lo));
  if(o.light)t=Math.max(sec?10:3,Math.round(t*.75));const set=S.set||{},wk=sec?(sd?t*2+4:t):(sd?50:40)+(set.w||0),rs=(p.goal==='str'?30:20)+(set.r||0);
  it.push({slot:sl,id:ld.id,k,l,i,len:ld.s.length,lo,hi,t,sec:!!sec,sd,w:wk,rest:sec&&!sd?Math.max(rs,rs+40-wk>rs+15?rs+15:rs+40-wk):rs,txt:E[k].l[l],q:ld.q,sub:sl!==w})}
 const T=p.time*60,warm=T>=1800?150:T>=1200?90:60,cool=T>=1800?120:T>=1200?60:0,one=it.reduce((a,x)=>a+x.w+x.rest,0)||1;let R=Math.floor((T-warm-cool+45)/one);R=Math.max(2,Math.min(p.goal==='mus'?5:4,R));
 const why=[];if((p.exp||0)===0&&day<15&&R>2){R=2;why.push('أول أسبوعين بمجموعتين فقط، حتى يتعود جسمك.')}if(ph===3&&R>2){R--;why.push('مرحلة القياس: مجموعة أقل.')}if(o.light&&R>1){R--;why.push('حصة أخف: مجموعة أقل وعدد أقل.')}
 const rir=Math.max(PH[ph].r,g.cap?3:0)+(o.light?1:0);
 return{ix,name:NM[want[0]==='squat'?0:want[0]==='hinge'?1:2],title:TL[want[0]],it,R,warm,cool,rir,ph,why,sec:warm+cool+one*R-(it.at(-1)?.rest||0),light:!!o.light}}
const WU=['walk','hinge','chest','reach','onel'],CD=['walk','ham','hip','chest','calfw'],TAG={chest:'',ham:'fl',calfw:''};
const okv=(k,p)=>!(M[k]?.[4]??TAG[k]??'').split(' ').some(t=>avoid(p).has(t));
// flat list of timed parts for the player
function parts(s,p){const a=[],wu=(p.age>=65?['walk','hinge','tandem','chest','reach']:WU).filter(k=>okv(k,p)).slice(0,s.warm>=90?5:3),wt=Math.round(s.warm/wu.length);
 wu.forEach((k,i)=>a.push({ty:'warm',k,d:wt,i}));for(let r=1;r<=s.R;r++)s.it.forEach((x,j)=>{a.push({ty:'work',k:x.k,d:x.w,j,r});if(!(r===s.R&&j===s.it.length-1)){const nx=s.it[(j+1)%s.it.length];a.push({ty:'rest',k:nx.k,d:x.rest,j,r,nj:(j+1)%s.it.length})}});
 if(s.cool){const c=CD.filter(k=>okv(k,p)).slice(0,s.cool>=120?4:2);c.forEach(k=>a.push({ty:'cool',k,d:Math.round(s.cool/c.length)}))}return a}
// weekly hard sets for each muscle group with the current plan
function volume(S,day){const p=S.p,cy=cycle(p),d=(p.d||[]).length||3,o={};for(const g in GR)o[g]=0;for(let i=0;i<cy.length;i++){const s=session({...S,n:i},day);for(const x of s.it)for(const g in GR)if(GR[g].includes(x.slot))o[g]+=s.R*d/cy.length}for(const g in o)o[g]=Math.round(o[g]);return o}

// ---------- progress after a session: reps first, then a harder step; two poor sessions step back ----------
function progress(S,x,e,pain,light){S.s??={};const out=[];for(const v of x){const ld=ladder(v.slot,S.p),len=ld&&ld.id===v.id?ld.s.length:v.len,c=S.s[v.id]?{...S.s[v.id]}:{i:v.i,t:v.t,up:0,dn:0},r=v.r.filter(n=>n!=null&&n>=0);if(!r.length||light){S.s[v.id]=c;continue}
 const lowest=Math.min(...r),avg=r.reduce((a,b)=>a+b,0)/r.length,hold=pain||e>=5,nm=E[v.k].n,un=v.sec?' ثانية':'';c.i=v.i;
 if(lowest>=v.hi&&!hold){c.dn=0;c.up=(c.up||0)+1;if(c.up>=2||e<=1){if(c.i<len-1){c.i++;c.up=0;c.t=0;const[k,l]=ld?ld.s[c.i]:[v.k,v.l];out.push(['up',nm,k===v.k?E[k].l[l]:E[k].n+': '+E[k].l[l]])}else{c.t=v.q?v.lo:v.hi;c.up=0;out.push(['up',nm,v.q?'زد المقاومة قليلاً وارجع إلى '+v.lo:'أبطئ النزول إلى 4 ثوانٍ'])}}else{c.t=v.hi;out.push(['near',nm,'أعدها مرة أخرى بنفس الجودة ثم ترتفع الصعوبة'])}}
 else if(avg<v.lo*.8){c.up=0;c.dn=(c.dn||0)+1;if(c.dn>=2&&c.i>0){c.i--;c.dn=0;c.t=0;out.push(['down',nm,'خطوة أسهل حتى تكمل العدد بتقنية سليمة'])}else{c.t=v.lo;out.push(['same',nm,'نفس الهدف: '+v.lo+un])}}
 else{c.dn=0;c.up=0;const n=hold?v.t:Math.min(v.hi,(v.sec?v.t:Math.max(v.t,Math.floor(avg)))+(lowest>=v.t?(v.sec?5:1):0));c.t=n;out.push([n>v.t?'more':'same',nm,n>v.t?'الهدف القادم '+n+un:'نفس الهدف: '+n+un])}
 S.s[v.id]=c}return out}
// signs of poor recovery in the last four sessions: maximal effort, tired before starting, or falling well short of target
function fatigue(logs){const l=logs.filter(x=>x.v===2&&!x.lt).slice(-4);if(l.length<4)return 0;return l.filter(x=>x.e>=5||x.f||(x.x||[]).some(v=>v.r.length&&v.r.reduce((a,b)=>a+b,0)/v.r.length<v.t*.75)).length}
const back=(S,days)=>{if(days<14)return 0;for(const k in S.s||{}){S.s[k].i=Math.max(0,S.s[k].i-1);S.s[k].t=0;S.s[k].up=0}return 1};
window.P90E={E,M,CAT,SAFE,EQ,L,SN,GR,PH,phase,gate,ladder,cycle,session,parts,volume,progress,fatigue,back,sided,range};
}
