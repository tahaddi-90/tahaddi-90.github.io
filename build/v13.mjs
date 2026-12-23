// One-time upgrade to version 13: replaces the old challenge page with engine.js + train.js + learn.js and connects the other sections to it.
import fs from 'fs';
let h=fs.readFileSync('index.html','utf8');
if(!h.includes('engine.js')){
 h=h.replace(/<header class="band hero">[\s\S]*?<\/div><\/header>\n/,'').replace(/<div id="live"[\s\S]*?\n<\/div>\n/,'');
 const s=h.match(/<section class="band[\s\S]*?<\/div><\/section>\n/g);s.slice(0,-1).forEach(x=>h=h.replace(x,()=>''));
 const b=s.at(-1);h=h.replace(b,()=>b.replace('<section class="band soft">','<section class="band" id="bksec">').replace(/<p id="whom">[^<]*<\/p>/,'<p>سجلك محفوظ على هذا الجهاز وهذا المتصفح فقط، ولا يراه أحد. افتح الصفحة دائماً من نفس المتصفح، وانسخ نسخة احتياطية كل أسبوع.</p>').replace('<div id="bk" hidden>','<div id="bk">'));
 const i=h.lastIndexOf('<script>'),j=h.indexOf('</script>\n',i);h=h.slice(0,i)+h.slice(j+10);
 h=h.replace(/<script src="(flex|sched|human|pro|diets|coach|ocr|run|intro)\.js[^"]*" defer>/g,(_,n)=>(n==='intro'?'<script src="engine.js?v=13" defer></script><script src="train.js?v=13" defer></script><script src="learn.js?v=13" defer></script>':'')+`<script src="${n}.js?v=13" defer>`).replace('src="kegel.js"','src="kegel.js?v=13"');
 fs.writeFileSync('index.html',h)}
const put=(f,L)=>{let s=fs.readFileSync(f,'utf8');for(const[a,b]of L){if(s.includes(b)&&!s.includes(a))continue;if(!s.includes(a))throw Error(f+' missing '+a.slice(0,70));s=s.replace(a,()=>b)}fs.writeFileSync(f,s)};
const old="if(id!=='vmain'&&$('play').textContent==='إيقاف مؤقت')$('play').click();";
put('kegel.js',[[old,'']]);
put('flex.js',[[old,''],["if(!all().plan?.main?.start)document.querySelector(`[data-lv=\"${A.act==='2'?1:0}\"]`)?.click();",''],["?.done?'✓':''}return k==='kegel'","?.done?'✓':window.P90T?.isRest()?'راحة':''}return k==='kegel'"],["function todo(){const p=S.plan,","function todo(){T.main[2]=window.P90T?.mins()||10;const p=S.plan,"],
 ['تحدي 90 ليس في خطتك الآن، لأن فيه بلانك وضغطاً وسكوات. اعرض تمارينه على طبيبك أو معالجك أولاً.','لم نضف تحدي 90 تلقائياً بسبب ما ذكرته. اسأل طبيبك أو معالجك، ثم ابنِه من «تمريني»: يسألك عن الأمان ويستبعد ما يحمّل مكان الألم.']]);
put('sched.js',[["const rule=k=>'FREQ=DAILY'+(k==='main'?';COUNT=90':'')","const rule=k=>k==='main'&&window.P90T?'FREQ=WEEKLY;COUNT='+Math.ceil(P90T.days().length*13)+';BYDAY='+P90T.days().map(d=>['SU','MO','TU','WE','TH','FR','SA'][d]).join(','):'FREQ=DAILY'+(k==='main'?';COUNT=90':'')"],
 ["x=>T.t[x]===n&&!T.off[x])","x=>T.t[x]===n&&!T.off[x]&&!(x==='main'&&window.P90T?.isRest()))"]]);
put('coach.js',[["(k==='kegel'?x.kegel/3:Math.min(1,x[k])),0)/n])","(k==='kegel'?x.kegel/3:Math.min(1,x[k])),0)/n]).map(([k,v])=>[k,k==='main'?Math.min(1,v*7/(window.P90T?.days().length||7)):v])"],["if(r.act/n<.6)","if(r.act/n<Math.min(.6,(window.P90T?.days().length||7)/7-.05))"]]);
put('pro.js',[["new MutationObserver(dress).observe($('ex'),{childList:true});dress();","dress();"],["$('exm').insertAdjacentHTML('afterend',key);",""],
 ["window.P90={open,RF,rf};","window.P90={open,RF,rf,MU,PT};"],["'جسم أقوى في 90 يوماً'","'قوة ولياقة في 90 يوماً'"],["'قوة ولياقة وقوام في 10 دقائق يومياً.'","'قوة ولياقة في 10 إلى 30 دقيقة، ببرنامج يتغير مع أدائك.'"]]);
{let s=fs.readFileSync('pro.js','utf8');const a=s.indexOf('// timer drawn as a clean dial'),b=s.indexOf('\n\n',a);if(a>0)s=s.slice(0,a)+s.slice(b+2);
 s=s.replace(/<p><strong>الجرعة:<\/strong> كل مجموعة عضلية يومين[\s\S]*?<\/p><p><strong>ما لا يكفي وحده:<\/strong>[\s\S]*?<\/p>/,'<p><strong>الجرعة:</strong> كل مجموعة عضلية يومين في الأسبوع على الأقل، و2 إلى 3 مجموعات. لنمو أوضح: نحو 10 مجموعات أسبوعياً لكل عضلة. صفحة «الخطة» تحسب رقمك.</p><p><strong>ما لا يكفي وحده:</strong> حصص القوة القصيرة لا تعوّض 150 دقيقة حركة أسبوعياً، ونقص الدهون يعتمد أساساً على الأكل ومجموع الحركة. أضف مشياً سريعاً.</p>');fs.writeFileSync('pro.js',s)}
put('intro.js',[['قوة ولياقة في 10 دقائق يومياً مع الكاميرا.','قوة ولياقة في 10 إلى 30 دقيقة، ببرنامج يتغير مع أدائك.'],['Strength and fitness in 10 minutes a day, with the camera.','Strength and fitness in 10 to 30 minutes, with a plan that adapts to you.'],['Force et forme en 10 minutes par jour, avec la caméra.','Force et forme en 10 à 30 minutes, avec un plan qui s’adapte à vous.'],['Fuerza y forma en 10 minutos al día, con la cámara.','Fuerza y forma en 10 a 30 minutos, con un plan que se adapta a ti.']]);
put('engine.js',[["{c.t=v.hi;out.push(['up',nm,v.q?","{c.t=v.q?v.lo:v.hi;c.up=0;out.push(['up',nm,v.q?"],["wu=WU.filter(k=>okv(k,p)).slice(0,s.warm>=90?5:3)","wu=(p.age>=65?['walk','hinge','tandem','chest','reach']:WU).filter(k=>okv(k,p)).slice(0,s.warm>=90?5:3)"],["Math.max(v.t,Math.floor(avg))+(lowest>=v.t?(v.sec?5:1):0))","(v.sec?v.t:Math.max(v.t,Math.floor(avg)))+(lowest>=v.t?(v.sec?5:1):0))"]]);
put('train.js',[
["#t9n::-webkit-scrollbar{display:none}","#t9n::-webkit-scrollbar,#t9n[hidden],#live.v2 #lcnt[hidden]{display:none}"],
["$('t9n').hidden=true;","$('t9n').hidden=$('bksec').hidden=true;"],
["margin:0 0 10px}.t9l summary{","margin:0 0 10px}.t9l details{margin:0}.t9l summary{"],
["@media(max-width:760px){body{padding-bottom:74px}","@media(max-width:760px){#hfig{margin-top:6px!important;height:360px!important}body{padding-bottom:74px}"],
["const unit=x=>x.sec?'ثانية':'تكرار'","const pl=(n,a,b,c)=>n===2?b:n>2&&n<11?n+' '+c:n+' '+a,unit=x=>x.t>2&&x.t<11?(x.sec?'ثوانٍ':'تكرارات'):x.sec?'ثانية':'تكرار'"],
["${s.R} ${s.R===2?'جولتان':'جولات'} من ${s.it.length} تمارين","${s.R===1?'جولة واحدة':pl(s.R,'جولة','جولتان','جولات')} من ${pl(s.it.length,'تمريناً','تمرينين','تمارين')}"],
["وأنت قادر على ${s.rir} تكرارات أخرى","وأنت قادر على ${pl(s.rir,'تكراراً آخر','تكرارين آخرين','تكرارات أخرى')}"],
["${old} يوم منجز. البرنامج","${pl(old,'يوماً منجزاً','يومان منجزان','أيام منجزة')}. البرنامج"],
["(tr?'، '+s.title:'، يوم راحة')","(ok?'، أنجزت حصة اليوم':tr?'، '+s.title:'، يوم راحة')"],
["أحمِ جسمك 3 دقائق","سخّن جسمك 3 دقائق"],
["const m=Math.max(1,...v),w=340,b=w/v.length;","const m=Math.max(1,...v),w=340,b=Math.min(68,w/v.length);"],
["save();A=null;qi=-1;tab='day';render();scrollTo(0,0)}\nconst quiz","S.from??=cur();save();A=null;qi=-1;tab='day';render();scrollTo(0,0)}\nconst quiz"],
["for(let i=1;i<=n;i++)if(isDay(i)&&(i<n||done(i)))plan.push(i)","for(let i=Math.max(1,S.from||1);i<=n;i++)if(isDay(i)?i<n||done(i):done(i))plan.push(i)"],
["start:today()}}});tab='day'","start:today()}}});S.from=1;save();tab='day'"],
["function home(){const c=$('t9home').firstChild,","function home(){const qs=$('qs');if(qs&&$('td').hidden&&!$('t9go')){qs.insertAdjacentHTML('beforebegin','<button id=\"t9go\" class=\"cta\"></button>');$('t9go').onclick=()=>{P90.open('vmain');if(S.p){tab='day';render()}else quiz();scrollTo(0,0)}}if($('t9go'))$('t9go').textContent=S.p?'افتح تمريني':'ابنِ برنامجي';const vp=$('vpl');if(S.p&&vp.firstElementChild!==$('t9home'))vp.prepend($('t9home'));$('t9home').hidden=!S.p;const c=$('t9home').firstChild,"],
["render();nav(document","new MutationObserver(()=>home()).observe($('qz'),{childList:true});render();nav(document"]]);
put('pro.js',[["s.textContent='اصنع خطتي';s.className='cta'","s.textContent='خطة لكل الأقسام';s.className='gh'"],["<h3>أجب عن 6 أسئلة</h3><p>هدفك وعمرك ووقتك وإصاباتك.</p>","<h3>أجب عن الأسئلة</h3><p>هدفك ومستواك وأدواتك وأيامك، وأسئلة أمان.</p>"],["<h3>اتبع خطة اليوم</h3>","<h3>اتبع حصة اليوم</h3>"],["<h3>راقب تقدمك</h3><p>منحنى أسبوعي","<h3>البرنامج يتكيف معك</h3><p>يرتفع عندما تتحسن ويخف عندما تتعب. ومنحنى أسبوعي"]]);
