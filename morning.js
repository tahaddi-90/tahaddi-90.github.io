// Morning session: eight home moves, other ones every day, in three levels, played with the guided player of flex.js.
{
const F=P90F,{S,save,ago,start,secs,cal,stat,cnt,row}=F,D=Demo.D,$=i=>document.getElementById(i);
const st={H:[0,.94,0],S:[0,1.44,0]},wood=[.55,.6,.62];
Object.assign(D,{
hknee:{...D.march,bell:null,t:1.6},
jack:{yaw:1.35,t:1.6,kp:[1,0,0],ep:[.1,0,1],P:[{...st,fl:[0,.07,.1],fr:[0,.07,-.1],hl:[.04,.9,.26],hr:[.04,.9,-.26]},{H:[0,.86,0],S:[0,1.36,0],fl:[0,.07,.42],fr:[0,.07,-.42],hl:[.02,1.86,.22],hr:[.02,1.86,-.22]}]},
dip:{yaw:.45,t:2.6,kp:[0,1,0],ep:[-1,.1,0],rods:[[[-.26,.4,-.34],[-.26,.4,.34],.05,wood],[[-.26,0,-.3],[-.26,.4,-.3],.018,wood],[[-.26,0,.3],[-.26,.4,.3],.018,wood]],P:[.52,.3].map(y=>({H:[.02,y,0],S:[-.08,y+.49,0],fl:[.72,.07,.12],fr:[.72,.07,-.12],hl:[-.24,.46,.2],hr:[-.24,.46,-.2]}))},
sq2:{...D.reach,t:2.6},pu2:{...D.push,t:2.6},mc2:{...D.climber,t:1.6},cr2:{...D.crun,t:2.4}});
for(const[a,b]of[['hknee','march'],['sq2','reach'],['pu2','push'],['mc2','climber'],['cr2','crun']])Demo.A[a]=Demo.A[b];Demo.A.jack='gmed calf|dA quad';Demo.A.dip='tri|dA pec';
// picture, name, how, beginner / middle / advanced amount, easier way, what to leave out when this place hurts, {o: held in seconds, g: moving in seconds, s: each side}
const G={
go:[['hknee','رفع الركبتين','ارفع ركبتك إلى مستوى الورك، والظهر مستقيم.',[10,20,30],'ارفعها أقل وببطء.','hv'],
['jack','تمرين القفز','افتح رجليك وارفع ذراعيك، ثم ارجع بخفة على أصابعك.',[15,30,50],'خطوة جانبية بلا قفز.','kn bk hv her'],
['stepj','خطوة جانبية مع رفع الذراعين','خطوة للجانب مع رفع الذراعين، ثم بدّل الجهة.',[30,45,60],'ارفع ذراعيك إلى مستوى الكتف فقط.','hv',{g:1}],
['m_jab','لكمات في الهواء','يداك قرب وجهك، ولفّ الورك مع كل لكمة.',[20,35,50],'لكمات أبطأ وأقصر.','sh hv',{g:1}],
['r_a','رفع الركبة السريع','ركبة عالية مع الذراع المعاكسة، وهبوط خفيف.',[15,25,40],'امشِ في مكانك برفع أقل.','kn hv',{g:1}],
['a_shuf','تنقل جانبي','مركز منخفض، خطوتان يميناً وخطوتان يساراً.',[20,30,45],'خطوات أصغر وأبطأ.','kn hv',{g:1}]],
leg:[['sq2','القرفصاء','ادفع الورك للخلف والركبتان باتجاه الأصابع، ثم قف.',[15,30,60],'انزل حتى تلمس كرسياً.','kn'],
['lunge','طعن للخلف','خطوة للخلف وانزل بتحكم، والجذع مستقيم.',[6,10,16],'انزل نصف المسافة وأمسك كرسياً.','kn',{s:1}],
['split','سبليت سكوات','قدم أمامك وقدم خلفك، وانزل مستقيماً.',[6,10,15],'أمسك كرسياً ثابتاً.','kn',{s:1}],
['k_horse','وقفة الحصان','القدمان واسعتان والركبتان باتجاه الأصابع. اثبت.',[15,30,45],'انزل أقل.','kn',{o:1}]],
hip:[['bridge','جسر الورك','ادفع بكعبيك وارفع وركك، واعصر الأرداف فوق.',[10,20,30],'ارفع نصف المسافة.','fl'],
['calf','رفع الكعبين','اصعد على أصابعك وانزل ببطء.',[12,25,40],'أمسك حائطاً.','ank'],
['bird','الطائر والكلب','مدّ يداً ورجلاً متعاكستين، والظهر ثابت.',[20,30,45],'حرّك الرجل فقط.','wr',{g:1}],
['k_side','رفع الرجل جانباً','ارفع ببطء والجذع ثابت، وأمسك حائطاً.',[8,12,18],'ارفع أقل.','hip',{s:1}]],
push:[['pu2','تمرين الضغط','الجسم خط واحد، والكوعان بزاوية 45 درجة.',[8,20,50],'اسند يديك على حائط أو طاولة ثابتة.','sh wr her fl'],
['dip','ضغط الذراع الخلفية','يداك على كرسي ثابت خلفك. انزل حتى يقترب الكوع من 90 درجة.',[8,15,30],'قرّب قدميك واثنِ ركبتيك أكثر.','sh wr'],
['ck_kp','ضغط على الركبتين','خط واحد من الرأس إلى الركبتين.',[8,16,30],'اسند يديك على طاولة ثابتة.','sh wr kn'],
['pike','ضغط الكتف V','الورك عالٍ، وانزل برأسك بين يديك ببطء.',[4,8,14],'انزل قليلاً فقط.','sh wr hv'],
['wall','ضغط على الحائط','يداك على الحائط، وانزل ببطء وجسمك مستقيم.',[12,20,30],'قرّب قدميك من الحائط.','sh wr']],
core:[['cr2','تمرين البطن','ارفع الرأس والكتفين فقط، بلا شد للرقبة.',[10,25,50],'ارفع كتفيك قليلاً وببطء.','bk her fl'],
['plank','البلانك','الكوعان تحت الكتفين، والتنفس مستمر.',[20,40,60],'اسند ركبتيك على الأرض.','sh her fl',{o:1}],
['bug','الحشرة الميتة','ذراع ورجل متعاكستان ببطء، وأسفل الظهر على الأرض.',[20,35,50],'حرّك الرجلين فقط.','',{g:1}],
['mc2','متسلق الجبل','من وضع الضغط، قرّب الركبة من الصدر ثم بدّل.',[12,25,50],'ضع يديك على كرسي ثابت.','sh wr bk her fl'],
['side','بلانك جانبي','الكوع تحت الكتف، والورك مرفوع.',[10,20,35],'اسند ركبتيك على الأرض.','sh her fl',{o:1,s:1}],
['x_tap','بلانك مع لمسة الكتف','من وضع الضغط، المس كتفك باليد الأخرى والورك ثابت.',[15,25,40],'وسّع قدميك أو اسند ركبتيك.','sh wr her fl',{g:1}],
['ck_tk','قارب مقلوب بركبتين مثنيتين','على ظهرك، ارفع كتفيك وركبتيك واثبت.',[10,20,35],'أبقِ قدماً واحدة على الأرض.','bk nk her fl',{o:1}]],
back:[['cat','القطة والبقرة','على يديك وركبتيك، قوّس ظهرك ثم أنزله ببطء.',[30,40,50],'حركة أصغر.','wr',{g:1}],
['w','رفع W على البطن','اثنِ كوعيك وارفع يديك وصدرك قليلاً.',[8,12,18],'ارفع اليدين فقط.','sh'],
['thor','دوران الصدر','على جنبك، افتح ذراعك وعينك تتبعها.',[20,30,30],'افتح بقدر ما يريحك.','sh',{g:1,s:1}],
['g_arc','رفع الصدر والرجلين','على بطنك، ارفع صدرك وفخذيك وانظر للأرض.',[8,15,25],'ارفع الصدر فقط.','bk',{o:1}]]};
// two to get going, one or two of every other part: neighbouring days share no move unless health answers leave too few
const TAKE={go:2,leg:1,hip:1,push:1,core:2,back:1},ORD=['go','leg','push','hip','core','back'],DN=()=>Math.round(new Date(ago(0)+'T12:00').getTime()/864e5);
const oku=(m,f)=>!m[5].split(' ').some(x=>x&&f.has(x));
const ct=(n,q)=>q?'ثانية':n>2&&n<11?'تكرارات':'تكراراً';
const LV=['مبتدئ','متوسط','متقدم'];S.mo={l:0,...(S.mo||{})};
const flags=()=>{const f=new Set(S.plan?.fl||[]),p=P90T.S.p;(p?.lim||[]).forEach(x=>f.add(x));(p?.cd||[]).forEach(x=>f.add(x==='heart'?'hv':x==='os'||x==='osf'?'bk':x));return f};
const plus=()=>S.mo.sh?.d===ago(0)?S.mo.sh.n:0,pick=(n=DN()+plus())=>{const f=flags(),A=[];for(const g of ORD){const L=G[g].filter(m=>oku(m,f)),k=Math.min(TAKE[g],L.length);for(let i=0;i<k;i++)A.push(L[(((n*TAKE[g]+i)%L.length)+L.length)%L.length])}
return A},hid=()=>{const f=flags();return Object.values(G).flat().filter(m=>!oku(m,f)).length};
const seq=l=>{const a=[{k:'w1',p:'walk',n:'إحماء',w:'امشِ في مكانك',t:60,free:1,on:0},{k:'w2',p:'hinge',n:'إحماء',w:'انحنِ من الورك ببطء',t:30,free:1,on:0}];pick().forEach((m,i)=>{const n=m[3][l],z=m[6]||{},d=D[m[0]].t;for(const y of z.s?[0,1]:[0]){const b={k:m[0],p:m[0],flip:y},nm=m[1]+(z.s?y?'، الجهة الثانية':'، الجهة الأولى':'');a.push({...b,n:(i||y?'التالي: ':'')+nm+'، '+n+' '+ct(n,z.o||z.g),w:y?'بدّل الجهة':i?'راحة':'استعد',t:y?6:i?(l?30:40):8,m:0});
 if(z.o)a.push({...b,n:nm,w:'اثبت وتنفس',t:n,m:1,on:1});else if(z.g)a.push({...b,n:nm,w:m[1],t:n,free:1,on:1});else for(let r=1;r<=n;r++)a.push({...b,n:nm+'، '+r+' من '+n,w:m[1],t:d,free:1,on:1,q:r>1})}});a.push({k:'cd',p:'ham',n:'تهدئة',w:'أطل خلف الفخذ وتنفس',t:30,m:1});return a};
const min=a=>{const m=Math.round(secs(a)/60);return m+(m>2&&m<11?' دقائق':' دقيقة')};
P90APP.PG.morning={t:'تمارين صباحية',draw(el){const g=P90T.S.p?P90E.gate(P90T.S.p):{},f=flags(),out=hid();if(g.stop||f.has('hv')){el.innerHTML=`<div class="t9c"><h2>اسأل طبيبك أولاً</h2><p>${g.stop||'ذكرت مرضاً في القلب أو الرئة أو ضغطاً أو حملاً. لا تبدأ هذه الحصة قبل موافقة طبيبك.'}</p></div>`;return}
 const l=S.mo.l,s=seq(l);el.innerHTML=`<p>حصة منزلية تحافظ على لياقتك، بوزن جسمك فقط.</p><div class="t9c"><h2>مستواك</h2><div class="t9r" id="mol">${LV.map((x,i)=>`<button data-l="${i}" aria-pressed="${i===l}">${x}</button>`).join('')}</div><button class="cta t9b" id="mog" style="margin-top:14px">ابدأ التمرين، ${min(s)}</button><p id="mom" role="status" style="font-weight:600;margin-top:10px"></p></div>${out?`<p class="mut">أخفينا ${out===1?'تمريناً واحداً':out===2?'تمرينين':out+' تمارين'} بسبب ما ذكرته عن صحتك.</p>`:''}
 <div class="t9c"><h2>تمارين اليوم</h2><p class="mut">تتغير كل يوم: حركة، وأرجل، ودفع، وبطن، وظهر.</p><ul class="t9x">${pick().map(m=>`<li><canvas data-t9="${m[0]}" aria-hidden="true"></canvas><span><b>${m[1]}</b><small>${m[2]}</small><small><strong>أسهل:</strong> ${m[4]}</small></span><span class="n">${m[3][l]}<small>${ct(m[3][l],m[6]?.o||m[6]?.g)}${m[6]?.s?'<br>لكل جهة':''}</small></span></li>`).join('')}</ul><button class="t9b t9o" id="mosh">غيّر تمارين اليوم</button></div>
 <div class="t9c"><h2>نصائح</h2><ul><li>أحمِ جسمك 5 دقائق في الصباح البارد أو إذا كنت متيبساً.</li><li>التقنية الصحيحة أهم من العدد. توقف عندما تتغير الحركة.</li><li>ارتح 30 إلى 60 ثانية بين التمارين، واشرب الماء.</li><li>انتقل إلى المستوى التالي عندما تكمل الأعداد كلها مرتين بسهولة.</li></ul></div><div class="stat">${stat([[cnt('mo'),'حصة'],[row('mo'),'أيام متتالية']])}</div><div class="cal">${cal('mo')}</div>`;
 $('mol').onclick=e=>{const b=e.target.closest('button');if(b){S.mo.l=+b.dataset.l;save();P90APP.page('morning')}};$('mosh').onclick=()=>{S.mo.sh={d:ago(0),n:plus()+1};save();const y=$('pg').scrollTop;P90APP.page('morning');$('pg').scrollTop=y};$('mog').onclick=()=>{P90APP.shut();start(s,'mo')}}};
F.on.mo=r=>{const t={...(S.log[ago(0)]||{})};if(!r.skip){t.mo=(t.mo||0)+1;t.mom=(t.mom||0)+Math.round(r.T/60);S.log[ago(0)]=t;save()}setTimeout(()=>{P90APP.page('morning');$('mom').textContent=r.skip?'تخطيت جزءاً، فلم تُحسب الحصة.':'أحسنت. حُفظت الحصة. '+P90BURN.min(5.5,r.T/60)},60)};
window.P90MO={pick,G,DN};
}
