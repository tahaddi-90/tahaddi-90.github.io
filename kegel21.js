// Kegel in 21 days, step by step: longer squeezes and more of them, with a light day at the end of each week. In four languages, with the recorded coach voice.
// The day comes from the same record as the morning challenge (S.log[day].c in kegel.js), so nothing done before is lost. The dose is a starting proposal of the app;
// the frame (hold a few seconds, rest as long, up to 10 seconds, never while urinating) follows NIDDK and NHS advice for pelvic floor exercises.
(()=>{
// day: [step, repetitions, seconds of the long squeeze]
const D=[
[['br',6],['long',5,3],['tilt',6],['open',5]],
[['br',6],['fly',6],['long',6,3],['tilt',8],['open',5]],
[['br',6],['fly',6],['wind',6],['long',7,3],['brg',6],['open',5]],
[['br',6],['fly',6],['wind',6],['long',7,4],['quick',5],['sqz',6],['open',5]],
[['br',6],['fly',8],['wind',6],['long',8,4],['quick',5],['brg',8],['open',5]],
[['br',6],['fly',8],['wind',8],['long',8,4],['quick',6],['tilt',8],['sqz',8],['open',6]],
[['br',8],['fly',6],['wind',6],['exh',4],['open',8]],
[['br',6],['fly',8],['wind',8],['crab',6],['long',8,5],['quick',6],['brg',8],['clam',5],['open',5]],
[['br',6],['fly',8],['wind',8],['crab',6],['long',8,5],['quick',8],['sqz',8],['abd',5],['open',5]],
[['br',6],['fly',8],['crab',8],['long',8,5],['lift',3],['quick',8],['brg',10],['bird',4],['open',5]],
[['br',6],['wind',8],['crab',8],['long',9,5],['lift',3],['quick',8],['clam',6],['bug',4],['open',5]],
[['br',6],['fly',8],['crab',8],['long',8,6],['exh',6],['quick',8],['brg',10],['abd',6],['open',5]],
[['br',6],['wind',8],['crab',8],['long',9,6],['lift',4],['quick',10],['clam',8],['bird',5],['open',6]],
[['br',8],['fly',8],['wind',8],['exh',5],['open',8]],
[['br',6],['fly',8],['crab',8],['long',9,6],['lift',4],['quick',10],['sit',6],['clam',8],['open',5]],
[['br',6],['wind',8],['crab',8],['long',10,6],['exh',6],['quick',10],['brg',12],['bug',5],['open',5]],
[['br',6],['fly',8],['crab',8],['long',9,7],['lift',5],['quick',10],['sit',8],['abd',8],['open',5]],
[['br',6],['wind',8],['crab',8],['long',10,7],['exh',8],['quick',10],['clam',8],['bird',6],['open',5]],
[['br',6],['fly',8],['crab',8],['long',9,8],['lift',5],['quick',12],['sit',10],['brg',12],['open',6]],
[['br',8],['fly',8],['wind',8],['exh',5],['open',8]],
[['br',6],['fly',8],['crab',8],['long',10,8],['lift',6],['quick',12],['sit',10],['bird',6],['open',8]]];
const LIGHT=[7,14,20],K=()=>window.P90KG,LS=['ar','es','fr','en'],NM={ar:'العربية',es:'Español',fr:'Français',en:'English'};
const lg=()=>{const l=window.P90FT?.S.lg;return LS.includes(l)?l:'ar'},I=()=>LS.indexOf(lg());
// everything the player says or shows, keyed by the Arabic words of kegel.js: es | fr | en
const T=Object.fromEntries(`خذ الوضعية|Colócate|Prenez la position|Get into position
استعد|Prepárate|Préparez-vous|Get ready
شهيق، أرخِ|Inspira y relaja|Inspirez, relâchez|Breathe in, relax
زفير، بلا شد|Espira, sin apretar|Expirez, sans serrer|Breathe out, no squeeze
زفير واسحب|Espira y eleva|Expirez et remontez|Breathe out and lift
شد واسحب للأعلى|Aprieta y eleva|Serrez et remontez|Squeeze and lift
شد واثبت|Aprieta y mantén|Serrez et tenez|Squeeze and hold
شد|Aprieta|Serrez|Squeeze
أرخِ|Relaja|Relâchez|Relax
أرخِ تماماً|Relaja del todo|Relâchez complètement|Relax completely
الطابق 1|Primer piso|Premier étage|First floor
الطابق 2|Segundo piso|Deuxième étage|Second floor
الطابق 3|Tercer piso|Troisième étage|Third floor
انزل للثاني|Baja al segundo|Descendez au deuxième|Down to the second
انزل للأول|Baja al primero|Descendez au premier|Down to the first
شهيق، افتح بلا ضغط|Inspira y abre, sin empujar|Inspirez, ouvrez sans pousser|Breathe in, open without pushing
زفير، ابقَ مرتخياً|Espira, sigue relajado|Expirez, restez relâché|Breathe out, stay relaxed
زفير، للجهة الأولى|Espira, hacia el primer lado|Expirez, premier côté|Breathe out, to the first side
شهيق، للجهة الثانية|Inspira, hacia el otro lado|Inspirez, autre côté|Breathe in, to the other side
الشد الطويل|Contracción larga|Contraction longue|Long squeeze
الشد السريع|Contracción rápida|Contraction rapide|Quick squeeze
المصعد|El ascensor|L’ascenseur|The lift
الشد مع الزفير|Apretar al espirar|Contraction à l’expiration|Squeeze on the out-breath
تنفس الحجاب الحاجز|Respiración diafragmática|Respiration diaphragmatique|Diaphragm breathing
الإرخاء الكامل|Relajación completa|Relâchement complet|Full release
فتح الوركين جلوساً|Apertura de caderas sentado|Ouverture des hanches assis|Seated hip opening
تدوير الوركين جلوساً|Giro de caderas sentado|Rotation des hanches assis|Seated hip rotation
جسر الجلوس|Puente sentado|Pont assis|Seated bridge
ميلان الحوض|Báscula pélvica|Bascule du bassin|Pelvic tilt
جسر الورك مع النفس|Puente con respiración|Pont avec la respiration|Bridge with the breath
عصر الوسادة|Apretar el cojín|Serrer le coussin|Pillow squeeze
الصدفة|La almeja|La palourde|Clamshell
رفع الرجل على الجنب|Elevar la pierna de lado|Lever la jambe sur le côté|Side leg raise
الطائر والكلب|Pájaro y perro|L’oiseau et le chien|Bird dog
الحشرة الميتة|Bicho muerto|L’insecte mort|Dead bug
القيام من الكرسي|Levantarse de la silla|Se lever de la chaise|Chair stand
بدّل الجهة|Cambia de lado|Changez de côté|Change sides
إيقاف مؤقت|Pausa|Pause|Pause
أكمل|Seguir|Reprendre|Resume
من|de|sur|of
التمرين التالي|Siguiente ejercicio|Exercice suivant|Next exercise
إنهاء|Terminar|Terminer|End
الصوت: نعم|Voz: sí|Voix : oui|Voice: on
الصوت: لا|Voz: no|Voix : non|Voice: off
الحجاب الحاجز|Diafragma|Diaphragme|Diaphragm
المثانة|Vejiga|Vessie|Bladder
قاع الحوض|Suelo pélvico|Plancher pelvien|Pelvic floor
العجز|Sacro|Sacrum|Sacrum
الفقرات القطنية|Vértebras lumbares|Lombaires|Lumbar spine
تخطيت جزءاً، فلم تُحسب الحصة.|Saltaste una parte, la sesión no cuenta.|Partie sautée : la séance ne compte pas.|You skipped a part, so the session does not count.`.split('\n').map(l=>{const[a,...r]=l.split('|');return[a,r]}));
const tr=t=>lg()==='ar'?t:T[t]?.[I()-1]??t;
const W={t:['كيغل في 21 يوماً','Kegel en 21 días','Kegel en 21 jours','Kegel in 21 days'],
 in:['حصة واحدة في اليوم: قبض وبسط، ثم تقوية الحوض والورك. يزيد الشد وعدد المرات خطوة بخطوة، وفي آخر كل أسبوع يوم خفيف. إذا فاتك يوم فأكمل من مكانك.','Una sesión al día: apretar y soltar, y después fuerza de pelvis y caderas. La duración y las repeticiones suben poco a poco, con un día ligero al final de cada semana. ¿Perdiste un día? Sigue donde estabas.','Une séance par jour : serrer et relâcher, puis renforcer le bassin et les hanches. La durée et les répétitions montent peu à peu, avec un jour léger en fin de semaine. Un jour manqué ? Reprenez où vous étiez.','One session a day: squeeze and release, then strength for the pelvis and hips. Hold time and reps rise step by step, with a light day at the end of each week. Missed a day? Go on from where you were.'],
 d:['اليوم','Día','Jour','Day'],of:['من','de','sur','of'],min:['دقائق','min','min','min'],go:['ابدأ مع المدرب','Empezar con el entrenador','Commencer avec le coach','Start with the coach'],re:['أعد حصة اليوم','Repetir la sesión de hoy','Refaire la séance du jour','Repeat today’s session'],
 dn:['أنجزت حصة اليوم. ارتح إلى الغد.','Sesión de hoy hecha. Descansa hasta mañana.','Séance du jour faite. Repos jusqu’à demain.','Today’s session is done. Rest until tomorrow.'],
 fin:['أكملت 21 يوماً. أحسنت. القوة تحتاج 3 أشهر على الأقل: أكمل خطة 12 أسبوعاً في صفحة كيغل، 3 حصص قصيرة في اليوم.','Has completado los 21 días. ¡Bien hecho! La fuerza necesita al menos 3 meses: sigue con el plan de 12 semanas en la página de Kegel, 3 sesiones cortas al día.','21 jours terminés, bravo. La force demande au moins 3 mois : continuez avec le plan de 12 semaines de la page Kegel, 3 séances courtes par jour.','You finished the 21 days. Well done. Strength needs at least 3 months: go on with the 12-week plan on the Kegel page, 3 short sets a day.'],
 again:['ابدأ الخطة من جديد','Empezar el plan de nuevo','Recommencer le plan','Start the plan again'],w:['الأسبوع','Semana','Semaine','Week'],
 wk:[['تجد العضلة وترخيها','Encontrar el músculo y relajarlo','Trouver le muscle et le relâcher','Find the muscle and release it'],['شد أطول وتحكم أفضل','Más duración y control','Tenir plus longtemps, mieux contrôler','Longer holds, better control'],['قوة الحوض والسرعة','Fuerza de pelvis y velocidad','Force du bassin et vitesse','Pelvic strength and speed']],
 li:['خفيف','ligero','léger','light'],s:['ث','s','s','s'],plan:['الخطة كاملة','El plan completo','Le plan complet','The whole plan'],
 tip:['كيف تشد صح','Cómo apretar bien','Bien contracter','How to squeeze well'],
 pn:['اخترت «ألم أو شد في الحوض»، والشد قد يزيده. الخطة متوقفة: ابدأ بحصة الإرخاء في صفحة كيغل، وراجع مختصاً.','Has elegido «dolor o tensión en la pelvis», y apretar puede empeorarlo. El plan está en pausa: empieza con la sesión de relajación en la página de Kegel y consulta a un especialista.','Vous avez choisi « douleur ou tension du bassin », et serrer peut l’aggraver. Le plan est en pause : commencez par la séance de relâchement de la page Kegel et consultez un spécialiste.','You chose “pelvic pain or tension”, and squeezing can make it worse. The plan is paused: start with the release session on the Kegel page and see a specialist.'],
 tp:[['تخيّل أنك تمنع الغازات وتوقف البول معاً: رفع للداخل والأعلى.','Imagina que retienes gases y orina a la vez: eleva hacia dentro.','Imaginez retenir un gaz et l’urine : remontez vers l’intérieur.','Imagine stopping gas and urine at once: lift inwards and up.'],['في القبض والبسط: البطن والفخذان والأرداف مرتاحة، والنفس مستمر.','Abdomen, muslos y glúteos relajados, sin aguantar el aire.','Ventre, cuisses et fessiers relâchés, sans bloquer le souffle.','Belly, thighs and buttocks relaxed. Keep breathing.'],['الارتخاء الكامل بعد كل شدة نصف التمرين.','Relajar del todo después de cada contracción es la mitad del ejercicio.','Relâcher complètement après chaque contraction, c’est la moitié de l’exercice.','Full release after every squeeze is half of the exercise.'],['لا تتمرن أثناء التبول.','No lo hagas mientras orinas.','Jamais en urinant.','Never while urinating.']],
 st:['توقف وراجع طبيباً أو معالجاً مختصاً إذا شعرت بألم في الحوض، أو صعوبة في التبول، أو زادت الأعراض. بعد عملية أو ولادة، اسأل طبيبك متى تبدأ.','Para y consulta a un médico o fisioterapeuta si hay dolor pélvico, dificultad para orinar o empeoras. Tras una operación o un parto, pregunta cuándo empezar.','Arrêtez et consultez en cas de douleur du bassin, de difficulté à uriner ou d’aggravation. Après une opération ou un accouchement, demandez quand commencer.','Stop and see a doctor or pelvic physiotherapist if you have pelvic pain, trouble urinating or worse symptoms. After surgery or childbirth, ask when to start.'],
 src:['21 يوماً تبني العادة. النتيجة تحتاج عادة عدة أسابيع، وأفضلها بعد 3 إلى 6 أشهر. التدرج اقتراح من التطبيق، ومبني على إرشاد','21 días crean el hábito. El resultado suele tardar semanas, y es mejor a los 3 a 6 meses. La progresión es una propuesta de la app, basada en','21 jours créent l’habitude. Les effets demandent souvent des semaines, au mieux 3 à 6 mois. La progression est proposée par l’app, d’après','21 days build the habit. Results usually take weeks, and are best after 3 to 6 months. The steps are the app’s own proposal, based on'],
 bye:['انتهت حصة كيغل. أحسنت.','Sesión de Kegel terminada. Bien hecho.','Séance de Kegel terminée. Bravo.','Kegel session finished. Well done.']};
const L=k=>W[k][I()];
// a longer or shorter squeeze for those who set another start in the Kegel page
const base=()=>Math.max(-1,Math.min(3,(K()?.S.hold||3)-3));
const steps=n=>D[Math.max(1,Math.min(21,n))-1].map(([k,r,h])=>({k,r,h:h?Math.max(2,Math.min(10,h+base())):0}));
const done=()=>Math.min(21,K().days21()),todayDone=()=>!!K().today().c,day=()=>Math.min(21,done()+(todayDone()&&done()?0:1)),mins=n=>Math.max(1,Math.round(K().secs(K().build(steps(n)))/60));
const sum=n=>{const l=steps(n).find(x=>x.k==='long');return LIGHT.includes(n)?L('li'):`${l.r} × ${l.h} ${L('s')}`};
// row for "plan of the day"
const soft=()=>K()?.S.goal==='p';
const row=()=>{if(!K()||soft())return null;const n=day(),f=done()>=21;return todayDone()?['care','كيغل','أنجزت حصة اليوم',f?'أكملت خطة 21 يوماً.':'الحصة القادمة غداً.','p:k21']:f?['care','كيغل','أكمل خطة 12 أسبوعاً','القوة تحتاج 3 أشهر على الأقل، 3 حصص قصيرة في اليوم.','p:k21']:['care','كيغل، خطة 21 يوماً',`اليوم ${n}، ${mins(n)===1?'دقيقة':mins(n)===2?'دقيقتان':mins(n)+(mins(n)<11?' دقائق':' دقيقة')}`,LIGHT.includes(n)?'يوم خفيف: تنفس وحركة وإرخاء.':n===1?'بداية سهلة، ثم يزيد الشد خطوة بخطوة.':'أصعب قليلاً من الأيام السابقة.','p:k21']};
let el=null;const draw=()=>{if(!el?.isConnected)return;const n=day(),c=done(),t=todayDone(),f=c>=21,H=document.getElementById('pgt');if(H)H.textContent=L('t');
 el.innerHTML=`<div class="k21" dir="${lg()==='ar'?'rtl':'ltr'}" lang="${lg()}"><div class="t9r" role="group">${LS.map(k=>`<button lang="${k}" data-l="${k}" aria-pressed="${k===lg()}">${NM[k]}</button>`).join('')}</div>
<div class="t9c"><h2>${f?L('t'):`${L('d')} ${n} ${L('of')} 21`}</h2><p>${f?L('fin'):t?L('dn'):L('in')}</p><ul class="wtl">${steps(n).map(s=>`<li><span>${tr(K().X[s.k].n)}</span><b><bdi dir="ltr">${s.r}${K().X[s.k].s?' × 2':''}${s.h?` × ${s.h} ${L('s')}`:''}</bdi></b></li>`).join('')}</ul>${soft()?`<p style="font-weight:600">${L('pn')}</p>`:''}<button class="cta t9b" data-go="${n}"${soft()?' disabled':''}>${t?L('re'):L('go')}${lg()==='ar'?'، ':', '}<span style="white-space:nowrap">${mins(n)} ${mins(n)<11||lg()!=='ar'?L('min'):'دقيقة'}</span></button></div>
<div class="t9c"><h2>${L('plan')}</h2>${[0,1,2].map(w=>`<h3>${L('w')} ${w+1}: ${W.wk[w][I()]}</h3><div class="k2g">${Array.from({length:7},(_,i)=>{const d=w*7+i+1;return`<div class="${d<=c?'ok':d===n&&!t?'cur':''}"><b>${d<=c?'✓ ':''}${d}</b><small><bdi dir="${lg()==='ar'&&LIGHT.includes(d)?'rtl':'ltr'}">${sum(d)}</bdi></small></div>`}).join('')}</div>`).join('')}${f?`<button class="t9b t9o" data-z="1">${L('again')}</button>`:''}</div>
<div class="t9c"><h2>${L('tip')}</h2><ul>${W.tp.map(x=>`<li>${x[I()]}</li>`).join('')}</ul><p>${L('st')}</p><p class="mut">${L('src')} <a href="https://www.niddk.nih.gov/health-information/urologic-diseases/kegel-exercises" target="_blank" rel="noopener">NIDDK</a>.</p></div></div>`};
const css=document.createElement('style');css.textContent='.k21>.t9r{margin-bottom:14px}.k21 h3{margin:16px 0 8px!important;font-size:17px}.k21 ul:not(.wtl){padding-inline-start:20px;margin:0 0 12px}.k21 li{margin-bottom:6px}.k2g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.k2g div{background:var(--s2);border-radius:14px;padding:8px 4px;text-align:center}.k2g b,.k2g small{display:block}.k2g b{color:var(--ttl);font-size:18px}.k2g small{font-size:14px;color:var(--ink)}.k2g .ok{background:color-mix(in srgb,var(--c-care) 28%,var(--s2))}.k2g .cur{outline:3px solid var(--ttl);outline-offset:-3px}html #kl{z-index:70}';document.head.append(css);
document.addEventListener('DOMContentLoaded',()=>{const PG=window.P90APP?.PG;if(!PG)return;PG.k21={t:'كيغل في 21 يوماً',draw(e){el=e;draw();e.onclick=x=>{const b=x.target.closest('button');if(!b)return;if(b.dataset.l){P90FT.lang(b.dataset.l);const y=document.getElementById('pg').scrollTop;draw();document.getElementById('pg').scrollTop=y}else if(b.dataset.go)K().start(steps(+b.dataset.go),'c');else if(b.dataset.z&&confirm(L('again')+'?')){K().again();draw()}}}}});
// words of the guided session: the player asks here while it runs, else everything stays as it is
const ui=on=>{P90K21.on=on;for(const i of['kskip','kclose','kvoice']){const b=document.getElementById(i);b._ar=/[\u0600-\u06ff]/.test(b.textContent)?b.textContent:b._ar;b.textContent=on?tr(b._ar):b._ar}};
window.P90K21={ui,end(ok,skip){ui(false);draw();if(ok&&skip)P90APP.toast(tr('تخطيت جزءاً، فلم تُحسب الحصة.'))},steps,day,done,mins,row,tr,lg,draw,bye:()=>L('bye'),D,LIGHT,
 // sentences to record in the language in use
 words:()=>{const X=K().X,S=new Set([L('bye')]);for(const n in X){if(!D.some(d=>d.some(s=>s[0]===n)))continue;const c=X[n].c(5),f=X[n].d?'خذ الوضعية':'استعد';S.add(tr(X[n].n)+(X[n].sh?'.':'. '+tr(f)));if(X[n].s)S.add(tr('بدّل الجهة'));for(const s of c)if(s[0]>1)S.add(tr(s[1]))}return[...S]}};
})();
