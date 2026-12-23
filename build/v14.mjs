// One-time upgrade to version 14: adds knee.js (knee section and full back session) and connects it to the other files.
import fs from 'fs';
const put=(f,L)=>{let s=fs.readFileSync(f,'utf8');for(const[a,b]of L){if(s.includes(b))continue;if(!s.includes(a))throw Error(f+' missing '+a.slice(0,70));s=s.replace(a,()=>b)}fs.writeFileSync(f,s)};
let h=fs.readFileSync('index.html','utf8');
if(!h.includes('knee.js'))fs.writeFileSync('index.html',h.replace(/\?v=13/g,'?v=14').replace('<script src="engine.js','<script src="knee.js?v=14" defer></script><script src="engine.js'));
put('flex.js',[
["$('tabs').innerHTML=[['vpl','خطتي']","$('vbk').insertAdjacentHTML('afterend','<div id=\"vkn\" class=\"kv\" hidden></div>');\n$('tabs').innerHTML=[['vpl','خطتي']"],
["['vbk','الظهر']].map(v=>","['vbk','الظهر'],['vkn','الركبة']].map(v=>"],
["['back','ظهر أقوى وألم أقل']]]","['back','ظهر أقوى وألم أقل'],['knee','ركبة أقوى وألم أقل']]]"],
["back:['الظهر','vbk',5]};\nconst PR={","back:['الظهر','vbk',5],knee:['الركبة','vkn',17]};\nconst PR={knee:['knee','breath','kegel'],"],
["['main','kegel','hawd','flex','back'].forEach","['main','kegel','hawd','flex','back','knee'].forEach"],
["{flex:'f',breath:'b',back:'r'}[k]","{flex:'f',breath:'b',back:'r',knee:'n'}[k]"],
["back:'بعد ساعة على الأقل من الاستيقاظ'}[k]","back:'بعد ساعة على الأقل من الاستيقاظ',knee:'في أي وقت هادئ'}[k]"],
["<small>${T[k][2]} دقائق، ","<small>${T[k][2]} ${T[k][2]>10?'دقيقة':'دقائق'}، "],
["خصوصاً الفخذ الأمامي وفتح الورك.')","خصوصاً الفخذ الأمامي وفتح الورك. وإذا فحصها طبيب ولا توجد علامات خطر، ففي قسم «الركبة» تمارين مناسبة تضيفها لخطتك.')"],
["if(ok&&m){if(r.skip)","if(ok&&window.P90F?.on[r.kind])P90F.on[r.kind](r);if(ok&&m){if(r.skip)"],
["vbk:'#back'};","vbk:'#back',vkn:'#knee'};\nwindow.P90F={X,S,save,mm,secs,card,stat,cal,cnt,row,nums,start,build,ago,on:{},h0:location.hash};"]]);
put('pro.js',[
["const LV={h:['h','دليل قوي']","Object.assign(RF,{pfp:['ألم مقدمة الركبة: إرشادات العلاج الطبيعي JOSPT، 2019','https://pubmed.ncbi.nlm.nih.gov/31475628/'],kcoch:['مراجعة كوكرين: التمرين مع خشونة الركبة، 2024','https://pubmed.ncbi.nlm.nih.gov/39625083/'],koa:['المعهد البريطاني NICE NG226: خشونة المفاصل','https://www.nice.org.uk/guidance/ng226'],knhs:['NHS: ألم الركبة ومتى تطلب المساعدة','https://www.nhs.uk/symptoms/knee-pain/']});\nconst LV={h:['h','دليل قوي']"],
["['القياسات وInBody','vbd',","['الركبة','vkn','laq','ركبة أثبت وألم أقل في المشي والدرج.','m',`<p><strong>الهدف:</strong> تقوية الفخذ والورك والسمانة التي تحمل عن الركبة، ثم العودة للمشي والدرج براحة.</p><p><strong>مع ألم مقدمة الركبة:</strong> الإرشادات توصي بتمارين الورك والفخذ معاً. لذلك أضفنا رفع الرجل على الجنب وجسر الورك.</p><p><strong>مع خشونة الركبة:</strong> التمرين علاج أساسي في الإرشادات. راجعت كوكرين 139 دراسة ووجدت تحسناً في الألم والحركة، لكنه قد لا يكون ملحوظاً عند كل شخص.</p><p><strong>ما لا يفعله:</strong> لا يصلح قطعاً في رباط أو غضروف، ولا يغني عن الفحص بعد إصابة.</p>`,'pfp kcoch koa knhs'],\n['القياسات وInBody','vbd',"],
["['vbk','الظهر'],['ved','تعلّم']]","['vbk','الظهر'],['vkn','الركبة'],['ved','تعلّم']]"]]);
put('train.js',[["['vbk','الظهر'],['vbr','التنفس'],['vkg','كيغل']","['vbk','الظهر'],['vkn','الركبة'],['vbr','التنفس'],['vkg','كيغل']"]]);
put('sched.js',[["const N={back:['الظهر','vbk',5],","const N={back:['الظهر','vbk',5],knee:['الركبة','vkn',17],"],["t:{back:'05:30',","t:{back:'05:30',knee:'17:00',"]]);
put('coach.js',[["back:['الظهر','vbk']};","back:['الظهر','vbk'],knee:['الركبة','vkn']};"],["back:x.r||0,reps","back:x.r||0,knee:x.n||0,reps"],["x.breath*5+x.back*5","x.breath*5+x.back*5+x.knee*15"],["['back','حصص الظهر']]","['back','حصص الظهر'],['knee','حصص الركبة']]"]]);
put('intro.js',[["['ved','تعلّم|","['vkn','الركبة|تمارين تقوي ما حول الركبة، مع مقياس للألم وعلامات الخطر.','Knee|Exercises that strengthen the muscles around the knee, with a pain scale and warning signs.','Genou|Exercices pour renforcer les muscles autour du genou, avec une échelle de douleur et les signes d’alerte.','Rodilla|Ejercicios para fortalecer los músculos alrededor de la rodilla, con escala de dolor y señales de alarma.'],\n['ved','تعلّم|"]]);
for(const f of['body.js','human.js'])put(f,[[" if(d.chair){const[q,y]=d.chair"," if(d.rods)for(const v of d.rods)rod(...v);\n if(d.chair){const[q,y]=d.chair"]]);
