// Knee section and the full daily back session. Uses the figure, the guided player and the data of flex.js (window.P90F).
{
const F=window.P90F,{X,S,save,mm,secs,card,stat,cal,cnt,row,nums,start,ago}=F,D=Demo.D,$=i=>document.getElementById(i);
const up={S:[-.25,.12,0],H:[.25,.1,0],hd:[-.5,.14,0]},rest={hl:[.1,.05,.32],hr:[.1,.05,-.32]},bent={fl:[.67,.06,.13]},chair={H:[0,.53,.17],S:[-.04,1.03,.17],fl:[.43,.07,.29],hl:[.24,.66,.32],hr:[.24,.66,.02]},sd={H:[.1,.16,0],S:[-.39,.2,0],hd:[-.62,.21,0],hz:[0,-1,0],sz:[0,-1,0],fl:[.27,.07,-.33],hl:[-.62,.07,.2],hr:[-.12,.05,.33]};
const wood=[.55,.6,.62],soft=[.36,.52,.58];
Object.assign(D,{
qset:{yaw:.4,t:4,kp:[-.3,1,0],ep:[-1,0,.2],P:[.75,.79].map(x=>({H:[-.1,.11,0],S:[-.27,.58,0],fl:[.36,.07,.13],fr:[x,.06,-.11],hl:[-.42,.05,.24],hr:[-.42,.05,-.24]}))},
slr:{yaw:.35,t:4,kp:[-.3,1,0],ep:[0,.3,1],P:[{...up,...rest,...bent,fr:[1.11,.07,-.12]},{...up,...rest,...bent,fr:[1.04,.42,-.12]}]},
laq:{yaw:.55,t:4,kp:[1,.4,0],ep:[-1,0,.2],chair:[-.02,.44],P:[{...chair,fr:[.43,.07,.05]},{...chair,fr:[.85,.45,.05]}]},
abd:{yaw:.15,t:4,kp:[1,0,0],ep:[0,.2,1],P:[{...sd,fr:[.97,.24,.02]},{...sd,fr:[.91,.57,.02]}]},
saq:{yaw:.35,t:4,kp:[-.3,1,0],ep:[0,.3,1],rods:[[[.64,.1,-.34],[.64,.1,.02],.095,soft]],P:[{...up,...rest,...bent,fr:[1.06,.06,-.12]},{...up,...rest,...bent,fr:[1.08,.37,-.12]}]},
hams:{yaw:.35,t:4,kp:[-.3,1,0],ep:[0,-.3,1],band:[['hl','fr'],['hr','fr']],P:[.45,.9].map((y,i)=>({...up,fl:[1.11,.07,.12],fr:[i?.55:.98,y,-.1],hl:[.12,.36,.1],hr:[.12,.36,-.2]}))},
sol:{yaw:.25,t:4,kp:[1,0,0],P:[0,.1].map(d=>({H:[-.1+d*.5,.9-d,0],S:[.08+d*.5,1.36-d,0],fl:[.25,.07,.12],fr:[-.33,.07,-.12],hl:[.6,1.3,.2],hr:[.6,1.3,-.2]}))},
heel:{yaw:.4,t:3,ep:[-1,-.4,.2],rods:[[[.42,.93,-.42],[.42,.93,.42],.03,wood],[[.42,0,-.38],[.42,.93,-.38],.018,wood],[[.42,0,.38],[.42,.93,.38],.018,wood]],P:[0,.11].map(y=>({H:[0,.95+y,0],S:[0,1.45+y,0],fl:[0,.07+y,.12],fr:[0,.07+y,-.12],hl:[.4,1,.2],hr:[.4,1,-.2],toe:1}))},
dkn:{yaw:.35,t:4,kp:[-1,.5,0],ep:[0,.3,1],P:[{...up,...rest,fl:[.67,.06,.13],fr:[.67,.06,-.13]},{...up,fl:[.36,.38,.12],fr:[.36,.38,-.12],hl:[.1,.43,.2],hr:[.1,.43,-.2]}]},
pir:{yaw:.7,t:4,kp:[-.2,1.4,.6],ep:[0,.3,1],P:[{...up,...rest,fl:[.62,.06,.1],fr:[.5,.52,.12]},{...up,fl:[.62,.06,.1],fr:[.42,.54,.2],hl:[.12,.48,.02],hr:[.14,.42,-.14]}]},
aham:{yaw:.35,t:4,kp:[-.3,1,0],ep:[0,.3,1],P:[{...up,fl:[1.11,.07,.12],fr:[.68,.52,-.12],hl:[.2,.42,.02],hr:[.2,.42,-.24]},{...up,fl:[1.11,.07,.12],fr:[.46,.93,-.12],hl:[.2,.42,.02],hr:[.2,.42,-.24]}]},
crun:{yaw:.4,t:4,kp:[0,1,0],ep:[.2,-.4,1],P:[{...up,fl:[.67,.06,.13],fr:[.67,.06,-.13],hl:[-.14,.27,-.12],hr:[-.14,.29,.12]},{...up,S:[-.235,.19,0],hd:[-.46,.33,0],fl:[.67,.06,.13],fr:[.67,.06,-.13],hl:[-.1,.33,-.12],hr:[-.1,.35,.12]}]}});
const mn=a=>{const m=Math.round(secs(a)/60);return m+(m>2&&m<11?' دقائق':' دقيقة')};
D.bdog={...D.bird,seq:null,t:4,P:D.bird.P.slice(0,2)};
{const T={H:[.2,.17,0],S:[-.3,.23,0],hd:[-.55,.2,0],hz:[0,-1,0],fr:[.62,.28,.42],fl:[.62,.08,.42],hl:[-.3,.05,.55]};D.thor={...D.thor,kp:[-1,0,0],bx:null,box:null,P:[{...T,sz:[0,-1,0],hr:[-.3,.2,.6]},{...T,sz:[0,-1,.2],hr:[-.3,.98,-.1]},{...T,sz:[0,-.5,.86],hr:[-.35,.18,-.68]}]}}
Object.assign(Demo.A,{bdog:Demo.A.bird,qset:'quad|',slr:'quad flex|abs',laq:'quad|',abd:'gmed|glu',saq:'quad|',hams:'ham|calf',sol:'calf|',heel:'calf|tib',dkn:'glu ere|',pir:'glu gmed|',aham:'ham|quad flex',crun:'abs|ob'});
// s one side at a time, t [word, seconds, word, seconds, count when tried alone], o held seconds
Object.assign(X,{
qset:{n:'شد الفخذ والرجل ممدودة',s:1,t:['شد الفخذ واثبت',5,'أرخِ',2,5],m:'الفخذ الأمامي بلا حركة في الركبة',h:'اجلس ورجلك ممدودة. اضغط خلف الركبة نحو الأرض حتى يشتد الفخذ.',x:'حبس النفس أو شد الأرداف بدل الفخذ.'},
slr:{n:'رفع الرجل مستقيمة',s:1,t:['شد الفخذ وارفع',3,'انزل ببطء',3,5],m:'الفخذ الأمامي ومقدمة الورك',h:'على ظهرك، الرجل الأخرى مثنية. ارفع الرجل المستقيمة نحو 30 سم فقط.',x:'انثناء الركبة أثناء الرفع، أو تقويس الظهر.'},
laq:{n:'فرد الركبة جالساً',s:1,t:['افرد الركبة',3,'انزل ببطء',3,5],m:'الفخذ الأمامي',h:'على كرسي والفخذ مسنود. افرد ركبتك قدر ما تستطيع بلا ألم، ثم انزل بتحكم.',x:'رمي الرجل بسرعة أو الميل للخلف.'},
abd:{n:'رفع الرجل على الجنب',s:1,t:['ارفع الرجل',3,'انزل ببطء',3,5],m:'جانب الورك الذي يثبّت الركبة',h:'على جنبك، السفلى مثنية والعليا مستقيمة. ارفع العليا وأصابع القدم للأمام.',x:'دوران الحوض للخلف.'},
saq:{n:'فرد الركبة فوق وسادة',s:1,t:['افرد الركبة',3,'انزل ببطء',3,5],m:'الفخذ الأمامي في آخر الفرد',h:'منشفة ملفوفة تحت الركبة. ارفع القدم حتى تستقيم الرجل، والفخذ يبقى على الوسادة.',x:'رفع الفخذ عن الوسادة. أضف وزناً على الكاحل فقط عندما يصبح سهلاً.'},
hams:{n:'خلف الفخذ بحزام',s:1,o:30,m:'خلف الفخذ',h:'على ظهرك، حزام أو منشفة حول القدم. اسحب الرجل حتى تشعر بشد خفيف.',x:'الشد حتى الألم. تنميل في الرجل؟ أنزلها.'},
sol:{n:'السمانة العميقة على الحائط',s:1,o:30,m:'أسفل السمانة',h:'رجل للخلف. اثنِ الركبتين قليلاً والكعب يبقى على الأرض، ومِل نحو الحائط.',x:'ارتفاع الكعب الخلفي.'},
heel:{n:'رفع الكعبين مع سند',t:['ارفع الكعبين',2,'انزل ببطء',3,8],m:'السمانة',h:'أمسك طاولة ثابتة. اصعد على أصابعك ثم انزل ببطء.',x:'الاتكاء بكل وزنك على اليدين.'},
dkn:{n:'الركبتان إلى الصدر',o:30,m:'أسفل الظهر والأرداف',h:'على ظهرك، ارفع ركبة ثم الأخرى واحضنهما بلطف. أنزلهما واحدة واحدة.',x:'السحب بقوة، أو رفع الرأس.'},
pir:{n:'إطالة عمق الأرداف',s:1,o:30,m:'الأرداف العميقة',h:'على ظهرك، ضع القدم فوق الركبة الأخرى، ثم قرّب الركبة نحو الكتف المقابل.',x:'لف أسفل الظهر، أو الضغط على ركبة تؤلمك.'},
aham:{n:'فرد الركبة على الظهر',s:1,t:['افرد الركبة واثبت',5,'اثنِ',3,5],m:'خلف الفخذ',h:'الفخذ عمودي ويداك خلفه. افرد الركبة ببطء، والرجل الأخرى على الأرض.',x:'ارتفاع أسفل الظهر. تنميل في الرجل؟ توقف.'},
bdog:{n:'الطائر والكلب بالتكرار',t:['مدّ ذراعاً والرجل المعاكسة',4,'ارجع',3,6],m:'عضلات الظهر العميقة والأرداف',h:'الذقن للداخل قليلاً، والحوض ثابت. بدّل الجهة كل مرة.',x:'تقويس الظهر أو دوران الجذع.'},
crun:{n:'رفع الكتفين والذراعان متقاطعتان',t:['زفير، ارفع الكتفين',3,'انزل ببطء',3,8],m:'عضلات البطن',h:'على ظهرك والركبتان مثنيتان. ارفع الرأس والكتفين فقط، وأسفل الظهر على الأرض.',x:'دفع الذقن للأمام أو الجلوس الكامل.'}});
const KA=['qset','slr','saq','laq','abd','bridge','heel','hams','sol'],KC=['qset','slr','abd','hams'],BA=['child','dkn','pir','aham','bridge','abd','bdog','crun'],BX=['child','dkn','crun'];
S.kn={s:'b',n:1,...(S.kn||{})};S.kp=S.kp||[];S.bn={d:null,n:1,...(S.bn||{})};
const seq=(ks,n,sides)=>{const a=[];for(const k of ks){const e=X[k],p=e.p||k,zs=e.s?sides:[null],one=e.o||k==='child';for(let i=1;i<=n;i++){for(const z of zs){const f=z?z==='r':false,b={k,p,flip:f},nm=e.n+(z?z==='r'?'، اليمنى':'، اليسرى':''),q=n>1?'، مجموعة '+i+' من '+n:'';
 a.push({...b,n:nm+q,w:z&&zs.length>1&&z!==zs[0]?'بدّل الرجل':i>1?'ارتح قليلاً':'خذ الوضعية',t:i>1&&z===zs[0]?15:7,m:0});
 if(one)a.push({...b,n:nm,w:'اثبت وتنفس ببطء',t:30,m:1,on:1});
 else for(let r=1;r<=10;r++){const c=nm+'، '+r+' من 10',g=k==='bdog'?{flip:r%2===0}:{};a.push({...b,...g,n:c,w:e.t[0],t:Math.min(5,e.t[1]),m:1,on:1},{...b,...g,n:c,w:e.t[2],t:Math.min(3,e.t[3]),m:0})}}}}return a};
let kb=null,bb=null;
const sec=(x,s)=>`<section class="band${s?' soft':''}"><div class="in">${x}</div></section>`,msg=i=>`<p id="${i}" role="status" style="margin-top:12px;min-height:26px"></p>`,opt=(a,v)=>a.map(([k,t])=>`<button data-o="${k}" aria-pressed="${String(k)===String(v)}">${t}</button>`).join('');
$('vkn').innerHTML=`<header class="band hero"><div class="in"><div><h1>الركبة</h1><p style="font-size:19px;margin-top:8px">تقوية الفخذ والورك والسمانة حول الركبة، بلا قفز وبلا سكوات عميق.</p><p style="margin-top:14px;font-weight:600">ألم ركبتك الآن من 0 إلى 10</p><div class="num" id="k0"></div><div id="kgo2"></div>${msg('knm')}<div id="k1w" hidden><p style="font-weight:600">والألم بعد الحصة؟</p><div class="num" id="k1"></div></div></div></div></header>
<section class="band soft why"><div class="in"><p style="margin:0"><strong>الهدف:</strong> ركبة أثبت وألم أقل في المشي والدرج. <span class="lvl m">دليل متوسط</span></p><a href="#" data-ed="6">لماذا؟ وماذا أتوقع؟</a></div></section>
${sec(`<h2>اضبط حصتك</h2><h3>أي ركبة؟</h3><div class="pick" id="ks0"></div><h3>كم مجموعة لكل تمرين؟</h3><div class="pick" id="kn0"></div><p>كل مجموعة 10 تكرارات، والإطالة 30 ثانية. ابدأ بمجموعة واحدة، ثم زد إلى 2 و3 عندما تصبح سهلة. بعدها أضف وزناً خفيفاً على الكاحل، نصف كيلو إلى كيلو.</p><p class="mut">إذا أعطاك المعالج أرقاماً مختلفة فاتبع أرقامه.</p><div class="row"><button id="kpl"></button></div>`)}
${sec(`<div class="alert"><h2>لا تتمرّن واطلب طبيباً اليوم إذا</h2><ul><li>لا تستطيع الوقوف على رجلك أو تحريك الركبة.</li><li>الركبة متورمة جداً أو تغيّر شكلها، أو الألم شديد بعد سقطة أو التواء.</li><li>الركبة حمراء وساخنة مع حرارة أو قشعريرة.</li><li>السمانة متورمة ومؤلمة ودافئة في رجل واحدة. قد تكون جلطة.</li></ul></div><p style="margin-top:16px">احجز موعداً أيضاً إذا كانت الركبة تعلق أو تخونك أثناء المشي، أو استمر الألم عدة أسابيع. وبعد عملية في الركبة اتبع برنامج جرّاحك فقط.</p>`,1)}
${sec(`<h2>قاعدة الألم</h2><p><strong>كمّل:</strong> ألم حتى 3 من 10 ويرجع كما كان قبل الغد.</p><p><strong>خفف:</strong> ألم 4 إلى 6. يعطيك التطبيق حصة خفيفة من 4 تمارين.</p><p><strong>توقف:</strong> ألم 7 أو أكثر، أو تورم يزيد بعد الحصة.</p>`)}
${sec(`<h2>تمارين الركبة</h2><div class="ex">${KA.map(card).join('')}</div>`,1)}
${sec(`<h2>متابعة ركبتك</h2><div class="stat" id="kns"></div><div class="cal" id="knc"></div><h3 style="margin-top:20px">الألم قبل كل حصة، آخر 14 مرة</h3><div class="bars" id="knb"></div><p class="mut" id="knn" style="margin-top:10px"></p>`)}
${sec(`<h2>ماذا تتوقع</h2><p>قيّم نفسك بعد 6 إلى 12 أسبوعاً، لا بعد أيام. مع خشونة الركبة قد يزيد الألم قليلاً في البداية، والانتظام هو ما ينفع المفصل.</p><p>التحسن في الدراسات موجود في المتوسط، لكنه ليس كبيراً عند كل الناس. الورك مهم مثل الفخذ، خصوصاً مع ألم مقدمة الركبة.</p><p class="mut">المصدر: ${P90.rf('pfp kcoch koa knhs')}. هذه الصفحة لا تشخّص ولا تغني عن المعالج.</p>`,1)}`;
const bs=[...document.querySelectorAll('#vbk section')].find(s=>s.querySelector('h2')?.textContent==='تمارين الظهر');
bs.insertAdjacentHTML('beforebegin',`<section class="band soft" id="bday"><div class="in"><h2>حصة الظهر الكاملة</h2><p>8 تمارين إطالة وتقوية للظهر والورك والبطن، لمن ألمه خفيف. مع ألم 4 أو أكثر ارجع إلى حصة التهدئة في أعلى الصفحة.</p><h3>هل عندك انزلاق أو ألم ينزل في الرجل؟</h3><div class="pick" id="bd0"></div><p id="bdn" class="mut"></p><h3>كم مجموعة؟</h3><div class="pick" id="bn0"></div><h3>ألم ظهرك أو رجلك الآن من 0 إلى 10</h3><div class="num" id="b0"></div><div id="bgo2"></div>${msg('bdm')}<div id="b1w" hidden><p style="font-weight:600">والألم بعد الحصة؟</p><div class="num" id="b1"></div></div></div></section>`);
bs.querySelector('.ex').insertAdjacentHTML('beforeend',['dkn','pir','aham','abd','bdog','crun'].map(card).join(''));
document.head.insertAdjacentHTML('beforeend','<style>#bday .num button{box-shadow:inset 0 0 0 1px var(--mut)}#vkn h3{margin-top:14px}</style>');
const hv=()=>S.plan?.fl?.includes('hv')?'<p style="font-weight:600">ذكرت مرضاً في القلب أو الرئة أو ضغطاً أو حملاً. اسأل طبيبك قبل أول حصة، ولا تحبس نفسك.</p>':'';
function draw(){const K=S.kn,sides=K.s==='b'?['r','l']:[K.s],calm=kb>3,ks=calm?KC:KA,ka=seq(ks,calm?1:+K.n,sides);
 $('ks0').innerHTML=opt([['r','اليمنى'],['l','اليسرى'],['b','الاثنتان']],K.s);$('kn0').innerHTML=opt([[1,'مجموعة'],[2,'مجموعتان'],[3,'3 مجموعات']],K.n);nums('k0',kb);nums('k1',null);
 $('kgo2').innerHTML=kb===null?'<p>اختر رقم الألم لتظهر حصتك.</p>':kb>6?'<p style="font-weight:600">لا تتمرّن اليوم. ارفع رجلك وارتح، واقرأ علامات الخطر بالأسفل. إذا لم يهدأ الألم فاسأل طبيبك.</p>':`${hv()}<div class="row"><button id="kst0">ابدأ ${calm?'الحصة الخفيفة':'الحصة'}، ${mn(ka)}</button></div><p style="margin-top:10px">${ks.map(k=>X[k].n).join('، ')}</p>`;
 if($('kst0'))$('kst0').onclick=()=>{$('k1w').hidden=true;start(ka,'kn')};
 $('kns').innerHTML=stat([[cnt('n'),'حصة'],[row('n'),'أيام متتالية']]);$('knc').innerHTML=cal('n');const q=S.kp.slice(-14);$('knb').innerHTML=q.map(v=>`<i style="height:${v[0]*10}%">${v[0]}</i>`).join('');$('knn').textContent=q.length?'إذا بقي الألم نفسه بعد 6 أسابيع من الانتظام، راجع معالجاً.':'يظهر الألم هنا بعد أول حصة.';
 const p=S.plan,h=p?.k?.includes('knee');$('kpl').textContent=h?'أخرج الركبة من خطتي اليومية':'أضف الركبة إلى خطتي اليومية';
 const G=S.bn,dd=G.d??(p?.fl?.includes('bk')?'1':null),bl=BA.filter(k=>!(dd==='1'&&BX.includes(k))&&!(S.her&&k==='crun')),ba=seq(bl,+G.n,['r','l']);
 $('bd0').innerHTML=opt([['1','نعم'],['0','لا']],dd);$('bdn').textContent=dd==='1'?'أخرجنا وضعية الطفل والركبتين إلى الصدر ورفع الكتفين، لأنها تثني الظهر.':S.her?'أخرجنا رفع الكتفين بسبب الفتق.':'';$('bn0').innerHTML=opt([[1,'مجموعة'],[2,'مجموعتان'],[3,'3 مجموعات']],G.n);nums('b0',bb);nums('b1',null);
 $('bgo2').innerHTML=dd===null?'<p>أجب عن سؤال الانزلاق أولاً.</p>':bb===null?'<p>اختر رقم الألم لتظهر حصتك.</p>':bb>6?'<p style="font-weight:600">لا تتمرّن اليوم. اقرأ علامات الطوارئ في هذه الصفحة وتواصل مع طبيبك.</p>':bb>3?'<p style="font-weight:600">اليوم للتهدئة فقط. ارجع إلى أعلى الصفحة واختر رقم الألم لتبدأ حصة التهدئة.</p>':`${hv()}<div class="row"><button id="bst0">ابدأ الحصة، ${mn(ba)}</button></div><p style="margin-top:10px">${bl.map(k=>X[k].n).join('، ')}</p>`;
 if($('bst0'))$('bst0').onclick=()=>{$('b1w').hidden=true;start(ba,'bf')}}
const pick=(i,f)=>$(i).addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(b.dataset)});
pick('ks0',d=>{S.kn.s=d.o;save();draw()});pick('kn0',d=>{S.kn.n=+d.o;save();draw()});pick('k0',d=>{kb=+d.n;$('knm').textContent='';draw()});pick('bd0',d=>{S.bn.d=d.o;save();draw()});pick('bn0',d=>{S.bn.n=+d.o;save();draw()});pick('b0',d=>{bb=+d.n;$('bdm').textContent='';draw()});
pick('k1',d=>{const n=+d.n;S.kp.at(-1)[1]=n;save();$('knm').textContent=n>kb+1?'زاد الألم. في المرة القادمة قلّل المجموعات، وإذا تكرر توقف واسأل معالجك.':'حُفظ. راقب ركبتك حتى الغد: لا تورم ولا ألم أكثر من المعتاد.';kb=null;$('k1w').hidden=true;draw()});
pick('b1',d=>{const n=+d.n;S.pain.at(-1)[1]=n;save();$('bdm').textContent=n>bb+1?'زاد الألم. غداً ابقَ في التهدئة، وإذا تكرر توقف واسأل معالجك.':'حُفظ. راقب ظهرك حتى الغد.';bb=null;$('b1w').hidden=true;draw()});
const done=(r,k,list,v,m,w)=>{if(r.skip){$(m).textContent='تخطيت جزءاً، فلم تُحسب الحصة.';return}const t={...(S.log[ago(0)]||{})};t[k]=(t[k]||0)+1;S.log[ago(0)]=t;list.push([v,null]);$(m).textContent=save()?'حُفظت الحصة.':'لم يتم الحفظ. تأكد من وجود مساحة في الهاتف.';$(w).hidden=false;draw()};
F.on.kn=r=>done(r,'n',S.kp,kb,'knm','k1w');F.on.bf=r=>done(r,'r',S.pain,bb,'bdm','b1w');
$('kpl').onclick=()=>{const p=S.plan;if(!p){P90.open('vpl');return}p.k=p.k.includes('knee')?p.k.filter(k=>k!=='knee'):[...p.k,'knee'];save();draw();$('knm').textContent=p.k.includes('knee')?'أضيفت الركبة إلى خطتك وجدولك.':'أُخرجت الركبة من خطتك.'};
document.querySelectorAll('#vkn [data-one],#bs [data-one]').forEach(b=>b.onclick=()=>start(F.build([b.dataset.one],30),'try'));bs.querySelectorAll('[data-one]').forEach(b=>b.onclick=()=>start(F.build([b.dataset.one],20),'try'));
addEventListener('p90view',draw);draw();if(F.h0==='#knee')P90.open('vkn');
}
