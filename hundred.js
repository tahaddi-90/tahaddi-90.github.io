// The hundred challenge (the training of One Punch Man: 100 push-ups, 100 belly, 100 squats, 10 km), climbed in ten steps with rest days instead of all of it on the first day.
{
const $=i=>document.getElementById(i),{PG,toast,page}=P90APP,F=P90F,ago=P90IB.ago,LS='p90-data',all=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch{return{}}};
const S={st:0,c:0,L:[],kn:0,...(all().hu||{})},save=()=>{S.L=S.L.slice(-300);try{localStorage.setItem(LS,JSON.stringify({...all(),hu:S}));return true}catch{toast('لم يتم الحفظ. تأكد من وجود مساحة في الهاتف.');return false}};
const NS=10,SETS=[2,2,3,4,5,5,5,5,5,5],reps=()=>(S.st+1)*10,km=()=>S.st+1,NEED=3;
const flags=()=>{const p=P90T.S.p,f=new Set([...(F.S.plan?.fl||[]),...(p?.lim||[]),...(p?.cd||[])]);if(window.P90RH?.limits)for(const x of P90RH.limits())f.add(x);return f};
const MV=()=>{const f=flags(),L=[S.kn?['ck_kp','ضغط على الركبتين','خط واحد من الرأس إلى الركبتين، وبطنك مشدود.','q.ckpu']:['pu2','ضغط','الجسم خط واحد، والكوعان بزاوية 45 درجة.','q.push'],['cr2','بطن','ارفع الرأس والكتفين فقط، بلا شد للرقبة. اخترنا الكرنش لأنه أخف على أسفل الظهر من الجلوس الكامل.','q.ccrn'],['sq2','سكوات','ادفع الورك للخلف والركبتان باتجاه الأصابع، ثم قف.','q.squat']];
 return L.filter(([k])=>!(k==='sq2'?f.has('kn'):k==='cr2'?['bk','her','fl'].some(x=>f.has(x)):['sh','wr','her','fl'].some(x=>f.has(x))))};
const stop=()=>{const g=P90T.S.p?P90E.gate(P90T.S.p):{},f=flags(),a=+P90IB.S.p.age||+P90T.S.p?.age||0;return g.stop||(f.has('hv')||f.has('heart')||f.has('preg')||P90IB.S.p.fp?'ذكرت مرضاً في القلب أو الرئة أو ضغطاً أو حملاً. لا تبدأ هذا التحدي قبل موافقة طبيبك.':a&&a<16?'هذا التحدي لمن عمره 16 سنة أو أكثر.':'')};
const seq=()=>{const L=MV(),n=SETS[S.st],r=reps()/n,a=[{k:'w1',p:'walk',n:'إحماء',w:'امشِ في مكانك وحرّك مفاصلك',t:60,free:1},{k:'w2',p:'hinge',n:'إحماء',w:'انحنِ من الورك ببطء',t:30,free:1}];
 for(let i=1;i<=n;i++)L.forEach(([k,nm],j)=>{const b={k,p:k};a.push({...b,n:`التالي: ${nm}، ${r} مرة`,w:i>1&&!j?'راحة بين الجولات':a.length>2?'راحة':'استعد',t:i>1&&!j?60:a.length>2?25:8,m:0});for(let q=1;q<=r;q++)a.push({...b,n:`${nm}، ${q} من ${r}، جولة ${i} من ${n}`,w:nm,t:Demo.D[k].t,free:1,on:1,q:q>1})});
 a.push({k:'cd',p:'ham',n:'تهدئة',w:'أطل خلف الفخذ وتنفس',t:40,m:1});return a};
const mn=a=>{const m=Math.round(F.secs(a)/60);return m+(m>2&&m<11?' دقائق':' دقيقة')};
const ran=()=>(all().rn?.log||[]).filter(x=>x.d===ago(0)).reduce((t,x)=>t+x.m,0)/1000,today=()=>S.L.find(x=>x.d===ago(0));
const nd=n=>n===1?'حصة واحدة':n===2?'حصتان':n+' حصص';
PG.hund={t:'تحدي المئة',draw(el){const no=stop();if(no){el.innerHTML=`<div class="t9c dng"><h2>اسأل طبيبك أولاً</h2><p>${no}</p></div>`;return}
 const L=MV(),a=seq(),t=today(),y=S.L.at(-1)?.d===ago(1)&&!t,k=km(),r=ran(),out=3-L.length,ok=r>=k-.05||t?.run;
 el.innerHTML=`<p>تمرين ون بانش مان: 100 ضغط، و100 بطن، و100 سكوات، وجري 10 كم. نصل إليه في 10 درجات، لا في أول يوم.</p>
 <div class="t9c"><h2>الدرجة ${S.st+1} من ${NS}</h2><div class="crs" style="grid-template-columns:repeat(${NS},1fr)">${Array.from({length:NS},(_,i)=>`<i class="${i<=S.st?'on':''}"></i>`).join('')}</div>
 <ul class="t9x">${L.map(m=>`<li><canvas data-t9="${m[0]}" aria-hidden="true"></canvas><span><b>${m[1]}</b><small>${m[2]}</small></span><span class="n">${reps()}<small>${SETS[S.st]} × ${reps()/SETS[S.st]}</small></span></li>`).join('')}</ul>
 ${out?`<p>أخرجنا ${out===1?'تمريناً واحداً':out===2?'تمرينين':'كل التمارين'} بسبب ما ذكرته عن جسمك.</p>`:''}${y?'<p><strong>تمرّنت أمس.</strong> اليوم راحة أو مشي خفيف أفضل لعضلاتك.</p>':''}${t?'<p><strong>أنجزت تمارين اليوم.</strong> الحصة القادمة بعد غد.</p>':''}
 ${L.length?`<button class="${t||y?'t9o':'cta'} t9b" data-h="go">${t?'أعد التمارين':'ابدأ التمارين'}، ${mn(a)}</button>`:''}<div class="t9r" style="margin:12px 0">${L.map(m=>`<button data-xv="${m[3]}">شاهد وصحّح: ${m[1]}</button>`).join('')}</div>
 <button class="t9b t9o" data-h="kn" aria-pressed="${!!S.kn}">${S.kn?'رجوع إلى الضغط الكامل':'الضغط صعب؟ اعمله على الركبتين'}</button></div>
 <div class="t9c"><h2>الجري: ${k} كم</h2><p>${ok?'<strong>أنجزته اليوم.</strong>':'جري هادئ، أو مشي سريع إذا كنت مبتدئاً. يمكنك أن تعمله في يوم آخر من الأسبوع.'}${r?` قطعت اليوم ${r.toFixed(1)} كم.`:''}</p><button class="t9b t9o" data-h="run">افتح الـGPS وابدأ</button>${ok?'':`<button class="t9b t9o" data-h="ran">${t?'جريت بدون الهاتف':'سجّل الجري بعد التمارين'}</button>`}</div>
 <div class="t9c"><h2>متى أصعد درجة؟</h2><p>بعد 3 حصص كاملة في نفس الدرجة. ${S.st<NS-1?`بقي لك ${nd(Math.max(1,NEED-S.c))}.`:'وصلت إلى آخر درجة. حافظ عليها مرتين أو ثلاثاً في الأسبوع.'}</p><div class="t9r">${S.st?'<button data-h="dn">انزل درجة</button>':''}${S.st<NS-1?'<button data-h="up">اصعد درجة الآن</button>':''}</div></div>
 <div class="stat">${F.stat([[S.L.length,'حصة'],[S.L.filter(x=>x.d>=ago(6)).length,'هذا الأسبوع']])}</div>
 <div class="t9c dng"><h2>لماذا ليس كل يوم؟</h2><p>في القصة يتمرّن البطل كل يوم بلا راحة. في الواقع تقوى العضلة والوتر وقت الراحة. اكتفِ بثلاث حصص في الأسبوع وبينها يوم.</p><p>ألم حاد في مفصل: توقف. ألم عضلي شديد جداً مع بول داكن بعد التمرين: اذهب إلى الطوارئ.</p></div>`;
 el.onclick=e=>{const h=e.target.closest('[data-h]')?.dataset.h;if(!h)return;const y0=$('pg').scrollTop,re=()=>{save();PG.hund.draw(el);$('pg').scrollTop=y0};
  if(h==='go'){P90APP.shut();F.start(seq(),'hund')}else if(h==='kn'){S.kn=S.kn?0:1;re()}else if(h==='dn'){S.st--;S.c=0;re()}else if(h==='up'){S.st++;S.c=0;re()}
  else if(h==='run'){P90APP.shut();P90.open('vrun');scrollTo(0,0)}else if(h==='ran'){if(!t){toast('اعمل التمارين أولاً، ثم سجّل الجري.');return}t.run=1;re();toast('سُجّل الجري.')}}}};
F.on.hund=r=>{if(r.skip){page('hund');toast('تخطيت جزءاً، فلم تُحسب الحصة.');return}const m=Math.max(1,Math.round(r.T/60)),again=!!today();if(!again){S.L.push({d:ago(0),st:S.st,m});S.c++;let up=0;if(S.c>=NEED&&S.st<NS-1){S.st++;S.c=0;up=1}save();P90FN.S.L.push({d:ago(0),k:'hund',n:'تحدي المئة',m,e:3});try{localStorage.setItem(LS,JSON.stringify({...all(),fn:P90FN.S}))}catch{}page('hund');toast(up?`أحسنت. صعدت إلى الدرجة ${S.st+1}.`:'أحسنت. حُفظت الحصة.');P90T.render()}else{page('hund');toast('أحسنت.')}};
window.P90HU={S,seq,stop,done:d=>S.L.some(x=>x.d===d)};
}
