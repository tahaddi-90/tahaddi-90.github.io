// Calorie diary: plate photo (read on the phone by see.js) or manual entry, both offline, total of the day against the target.
{
const $=i=>document.getElementById(i),LS='p90-data',{esc,toast}=P90APP,all=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch{return{}}},ago=P90IB.ago;
const get=()=>({d:{},...(all().fd||{})}),put=o=>{const k=Object.keys(o.d).sort();while(k.length>400)delete o.d[k.shift()];try{localStorage.setItem(LS,JSON.stringify({...all(),fd:o}));return true}catch{toast('لم يتم الحفظ. تأكد من وجود مساحة في الهاتف.');return false}};
// name, usual portion in grams, then per 100 g: kcal, protein, carbohydrate, fat. Rounded averages; home recipes differ.
const DB=`خبز عربي|60|275|9|56|1.2
خبز أسمر|40|247|10|45|3
خبز طابونة|100|280|8|55|3
أرز أبيض مطبوخ|200|130|2.7|28|.3
كبسة أو مجبوس دجاج|350|165|9|20|5.5
برياني دجاج|350|170|8.5|21|5.8
مندي لحم|350|190|10|20|8
كسكسي بالخضار واللحم|350|150|7|20|4.5
مكرونة بالصلصة الحمراء|300|145|5|25|2.8
معكرونة مسلوقة|200|158|5.8|31|.9
بطاطا مسلوقة|200|87|1.9|20|.1
بطاطا مقلية|120|312|3.4|41|15
شوفان مطبوخ بالماء|250|71|2.5|12|1.5
برغل مطبوخ|200|83|3.1|18.6|.2
صدر دجاج مشوي|150|165|31|0|3.6
دجاج مقلي|150|260|21|9|15
شاورما دجاج، ساندويتش|250|215|13|21|8.5
لحم أحمر مشوي|150|230|26|0|14
كباب أو كفتة مشوية|150|250|18|4|18
سمك مشوي|180|130|22|0|5
سمك مقلي|150|220|18|9|12
تونة بالماء|100|116|25|0|1
روبيان مشوي|150|110|24|.5|1
بيض مسلوق|100|155|12.6|1.1|10.6
بيض مقلي|100|196|13.6|.8|15
عجة أو شكشوكة|250|110|6|6|7
بريك بالبيض والتونة|130|270|12|20|16
لبلابي|400|105|5|14|3.2
عدس مطبوخ|200|116|9|20|.4
حمص بالطحينة|80|190|7.5|16|11
فول مدمس بالزيت|200|125|7|15|4
فلافل|90|333|13|32|18
هريس|300|110|7|12|3.5
شوربة حريرة أو عدس|300|60|3|9|1.4
سلطة خضراء بلا صوص|150|20|1.2|4|.2
سلطة بزيت الزيتون|150|85|1.2|5|7
سلطة مشوية تونسية|150|85|2.2|7|5.5
خضار مطبوخة|200|65|2.2|9|2.5
بيتزا|200|266|11|33|10
برغر لحم|220|255|13|24|12
ساندويتش جبن|140|290|12|30|14
سمبوسة أو فطائر مقلية|100|310|8|32|17
زبادي عادي|150|61|3.5|4.7|3.3
زبادي يوناني قليل الدسم|150|73|10|4|2
لبن أو رايب|250|45|3.3|4.8|1.5
حليب كامل الدسم|250|61|3.2|4.8|3.3
جبن أبيض|50|265|14|4|21
موز|120|89|1.1|23|.3
تفاح|180|52|.3|14|.2
برتقال|150|47|.9|12|.1
عنب|150|69|.7|18|.2
بطيخ|300|30|.6|8|.2
يوسفي (مندلينا)|150|53|.8|13|.3
كيوي|150|61|1.1|15|.5
إجاص (كمثرى)|170|57|.4|15|.1
خوخ (دراق)|150|39|.9|10|.3
مشمش|105|48|1.4|11|.4
رمان|150|83|1.7|19|1.2
تين|100|74|.8|19|.3
شمام|250|34|.8|8|.2
برقوق|130|46|.7|11|.3
كرز|120|63|1.1|16|.2
جوافة|100|68|2.6|14|1
أناناس|150|50|.5|13|.1
تين شوكي|150|41|.7|10|.5
تمر|40|282|2.5|75|.4
مكسرات مشكلة|30|607|20|21|54
زيت زيتون|10|884|0|0|100
زبدة فول سوداني|20|588|25|20|50
عسل|20|304|.3|82|0
حلويات عربية بالسمن|60|430|6|52|22
كعك أو كيك|80|370|5|52|16
شوكولاتة|30|540|7|58|31
مشروب غازي محلى|330|42|0|10.6|0
عصير فواكه محلى|250|48|.3|12|.1
قهوة أو شاي بالحليب والسكر|200|40|1|6|1.2
كرك|200|65|1.7|9|2.4
مقلوبة بالدجاج|350|170|8|21|6
ملوخية بالأرز|350|130|6|16|4.5
محشي ورق عنب|150|160|3|20|8
طاجين تونسي|150|200|13|6|14
لازانيا|250|150|9|13|7
نودلز|250|140|5|22|4
سوشي|200|145|5.5|27|1.7
فتوش|200|90|1.8|10|5
تبولة|150|120|2.5|13|7
كورن فليكس بالحليب|250|100|3.6|17|1.8
فراولة|150|32|.7|7.7|.3
مانجو|165|60|.8|15|.4
أفوكادو|100|160|2|9|15
ذرة|100|96|3.4|21|1.5
لقيمات|80|380|5|55|16
دونات|60|420|5|50|22
كرواسون|60|406|8|46|21
بان كيك|120|227|6|28|10
آيس كريم|100|207|3.5|24|11
كشري|350|150|5|28|2.5
منسف باللحم|350|190|10|17|9
مجدرة عدس وأرز|250|145|5|23|3.5
كبة مقلية|120|265|11|22|15
مناقيش زعتر|120|320|8|42|13
مناقيش جبن|130|300|12|35|13
لحم بعجين|130|265|12|31|10
شيش برك باللبن|300|130|6.5|13|5.5
فتة حمص|300|170|6.5|20|7
خضار محشية|250|120|4.5|14|5
مسخن دجاج|300|230|13|19|11
بسطيلة بالدجاج|200|260|12|20|15
قطايف|80|330|5|46|14
كنافة بالجبن|120|340|8|42|16
أرز بالحليب أو مهلبية|180|120|3.2|21|2.7
أرز مقلي بالخضار|250|165|4.5|27|4.5
دجاج بالكاري|250|130|12|5|7
مرقة لحم بالخضار|300|105|8|7|5
طاجين مغربي|300|125|9|9|6
كفتاجي|250|150|4|12|10
فريكاسي تونسي|150|280|9|30|14
مقروض|50|400|4.5|60|16
بمبالوني|80|390|6.5|47|20
ساندويتش تونة|200|235|13|26|9
ساندويتش فلافل|220|240|8.5|32|9
توست بالأفوكادو والبيض|150|215|9|18|12
زبادي بالفواكه والحبوب|250|115|5|17|3.2
سلطة سيزر بالدجاج|250|150|11|6|9.5
سلطة تونة|200|130|11|5|7.5
سلطة فواكه|200|55|.7|13.5|.3
تاكو أو بوريتو|200|215|10|23|9
هوت دوغ|120|265|10.5|22|15
نقانق|100|290|13|3|25
شوربة دجاج|300|45|4|4|1.5
شوربة بالكريمة|250|75|1.8|7|4.5
مكرونة بالكريمة|300|180|6.5|20|8
مكرونة بالجبن|250|165|7|20|6.5
بطاطا مهروسة|200|110|2|16|4.3
بابا غنوج|100|135|2.5|9|10
باذنجان مقلي|120|190|1|9|17
كبدة|120|175|27|5|5
بسكويت|30|480|6.5|66|21
زيتون|30|145|1|4|15
خيار|100|15|.7|3.6|.1
طماطم|120|18|.9|3.9|.2
جزر|80|41|.9|9.6|.2
خبز أبيض أو توست|50|270|9|52|3
بطاطا حلوة|150|90|2|21|.2
قهوة أو شاي بلا سكر|200|2|.1|.3|0
ثريد|350|130|7|15|4.5
مطبق|150|275|10|25|15
مجبوس سمك أو روبيان|350|155|9|20|4.5`.split('\n').map(l=>{const a=l.split('|');return{n:a[0],g:+a[1],k:+a[2],p:+a[3],c:+a[4],f:+a[5]}});
const R=Math.round,sum=a=>a.reduce((t,x)=>({k:t.k+x.k,p:t.p+x.p,c:t.c+x.c,f:t.f+x.f}),{k:0,p:0,c:0,f:0}),day=(o,d)=>o.d[d]||[],mk=(x,g)=>({n:x.n,g,k:R(x.k*g/100),p:R(x.p*g/100),c:R(x.c*g/100),f:R(x.f*g/100)});
$('vnu').querySelector('header').insertAdjacentHTML('afterend','<section class="band soft" id="fdb"><div class="in"></div></section>');
let D=ago(0);
function draw(){const el=$('fdb').firstChild,p=P90IB.S.p;if(p.fe||p.age&&p.age<18){$('fdb').hidden=true;return}$('fdb').hidden=false;const o=get(),l=day(o,D),t=sum(l),nd=P90FOOD.need(),K=nd.stop?0:nd.K,left=K-t.k,pc=K?Math.min(1,t.k/K):0,w=Array.from({length:7},(_,i)=>ago(6-i)),v=w.map(d=>sum(day(o,d)).k),mx=Math.max(K,...v,1),tdy=D===ago(0),L=2*Math.PI*52;
 el.innerHTML=`<div class="t9c"><h2>${tdy?'سعراتك اليوم':'سعرات يوم '+D.slice(8)+'/'+D.slice(5,7)}</h2><div class="fdr"><svg viewBox="0 0 120 120" role="img" aria-label="${t.k} سعرة${K?' من '+K:''}"><circle cx="60" cy="60" r="52" fill="none" stroke="#27454f" stroke-width="12"/>${K?`<circle cx="60" cy="60" r="52" fill="none" stroke="var(--c-food)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${pc*L} ${L}" transform="rotate(-90 60 60)"/>`:''}<text x="60" y="62" text-anchor="middle" class="b">${t.k}</text><text x="60" y="82" text-anchor="middle">سعرة</text></svg><div>${K?`<p><strong>${left>=0?'بقي نحو '+left:'أعلى من هدفك بنحو '+-left}</strong></p><p class="mut">هدفك التقديري ${K} سعرة</p>`:`<p class="mut">${nd.go?'أدخل وزنك وطولك في «قياساتي» ليظهر هدفك.':'العداد يعمل بلا هدف، لأن احتياجك يحدده طبيبك.'}</p>`}<p class="mut">بروتين ${t.p} غ${K?' من '+nd.P:''}<br>كربوهيدرات ${t.c} غ<br>دهون ${t.f} غ</p></div></div>
 ${P90BURN.W()?`<div class="brn"><span><b>${P90BURN.day(D)}</b> سعرة محروقة في التمرين</span></div><p class="mut">تقدير حسب وزنك ومدة التمرين. حركتك محسوبة أصلاً في هدفك، فلا تضفها إلى أكلك.</p>`:'<p class="mut">أدخل وزنك في «قياساتي» لتظهر السعرات المحروقة في التمرين.</p>'}
 <button class="cta t9b" id="fcm">صوّر طبقك</button><button class="t9b t9o" id="fga">اختر صورة من الهاتف</button><button class="t9b t9o" id="fad">أضف طعاماً بيدك</button><input type="file" id="fin" accept="image/*" capture="environment" hidden><input type="file" id="fin2" accept="image/*" hidden>
 ${l.length?`<ul class="fdl">${l.map((x,i)=>`<li><span><b>${esc(x.n)}</b><small>${x.g} غ، بروتين ${x.p} غ</small></span><strong>${x.k}</strong><button data-fx="${i}" aria-label="احذف ${esc(x.n)}">×</button></li>`).join('')}</ul>`:'<p class="mut" style="margin-top:12px">لم تسجل شيئاً بعد.</p>'}</div>
 <div class="t9c"><h2>آخر 7 أيام</h2><div class="fdw">${w.map((d,i)=>`<button data-fd="${d}" aria-pressed="${d===D}" aria-label="يوم ${d}، ${v[i]} سعرة"><small>${v[i]||''}</small><i style="height:${v[i]/mx*90}px"></i><span>${+d.slice(8)}</span></button>`).join('')}</div><p class="mut" style="margin-top:10px">يوم واحد فوق الهدف أو تحته لا يهم. انظر إلى متوسط الأسبوع.</p></div>`}
const save=a=>{const o=get();o.d[D]=[...day(o,D),...a];if(put(o)){P90APP.shut();draw();toast('أُضيف '+sum(a).k+' سعرة.')}};
// ---------- review: every amount can be corrected before saving ----------
let IT=[],IMG='',GS=[],MORE=[],PICK=false,SHOT=0;const item=n=>{const x=DB.find(y=>y.n===n);return{...x,b:x.g}},PT=[['صغيرة',.65],['عادية',1],['كبيرة',1.5]];
P90APP.PG.plate={t:'راجع طبقك',draw(el){const rd=()=>{const t=sum(IT.map(x=>mk(x,x.g)));$('plt').innerHTML=`<strong>${t.k}</strong> سعرة<small>بروتين ${t.p} غ، كربوهيدرات ${t.c} غ، دهون ${t.f} غ</small>`;IT.forEach((x,i)=>{const e=el.querySelector(`[data-k="${i}"]`);if(e)e.textContent=mk(x,x.g).k+' سعرة';el.querySelectorAll(`[data-z^="${i}:"]`).forEach(b=>b.setAttribute('aria-pressed',Math.abs(x.b*+b.dataset.z.split(':')[1]-x.g)<3))})};
 const chip=(a,k)=>`<div class="t9r">${a.map(n=>`<button data-${k}="${n}">${n}</button>`).join('')}</div>`,more=MORE.filter(n=>!IT.some(x=>x.n===n)).slice(0,4),alt=GS.filter(n=>!IT.some(x=>x.n===n)&&!more.includes(n)).slice(0,5);
 el.innerHTML=`${IMG?`<img src="${IMG}" alt="صورة طبقك" class="plimg">`:''}<div class="plk" id="plt" role="status"></div>
 ${IT.map((x,i)=>`<div class="t9c"><div class="plh"><h2>${esc(x.n)}</h2><b data-k="${i}"></b></div><p class="mut" style="margin:0 0 6px">الكمية</p><div class="t9r lvr">${PT.map(z=>`<button data-z="${i}:${z[1]}">${z[0]}</button>`).join('')}</div><div class="plr"><span><button data-m="${i}" aria-label="أنقص">−</button><input type="number" inputmode="numeric" min="1" max="2000" value="${x.g}" data-g="${i}" aria-label="وزن ${esc(x.n)} بالغرام"><small>غ</small><button data-p="${i}" aria-label="زد">+</button></span></div>${IT.length>1?`<button class="t9o" data-rm="${i}">احذف من الطبق</button>`:''}</div>`).join('')}
 ${more.length?`<div class="t9c"><h3>هل يوجد في الطبق أيضاً؟</h3><p class="mut" style="margin:0 0 6px">اضغط ما تراه في طبقك ليُحسب معه.</p>${chip(more,'ad')}</div>`:''}${IMG&&alt.length?`<div class="t9c"><h3>ليس هذا؟ اختر الصحيح</h3>${chip(alt,'sw')}</div>`:''}
 ${IMG?'<p class="mut">الصورة تحدد نوع الطعام فقط، ولا تعرف الوزن ولا كمية الزيت. الرقم تقدير لحصة عادية، فاختر الكمية الأقرب لطبقك. الصورة تبقى على هاتفك.</p>':''}
 <button class="cta t9b" id="pls">أضف إلى اليوم</button><button class="t9b t9o" data-pg="foodadd">أضف طعاماً آخر</button>`;rd();
 const again=()=>{const y=$('pg').scrollTop;P90APP.page('plate');$('pg').scrollTop=y};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(b.id==='pls'){save(IT.filter(x=>x.g>0).map(x=>mk(x,x.g)));IT=[];IMG='';GS=[];MORE=[];return}
  if(d.sw){IT[0]=item(d.sw);again();return}if(d.ad){IT.push(item(d.ad));again();return}if(d.rm!==undefined){IT.splice(+d.rm,1);again();return}
  if(d.z){const[i,z]=d.z.split(':');IT[i].g=R(IT[i].b*z/5)*5;el.querySelector(`[data-g="${i}"]`).value=IT[i].g;rd();return}
  const i=d.m??d.p;if(i===undefined)return;IT[i].g=Math.max(0,Math.min(2000,IT[i].g+(d.p!==undefined?1:-1)*(IT[i].g>=100?25:5)));el.querySelector(`[data-g="${i}"]`).value=IT[i].g;rd()};
 el.oninput=e=>{const i=e.target.dataset.g;if(i!==undefined){IT[i].g=Math.max(0,Math.min(2000,+e.target.value||0));rd()}}}};
// the reader is not sure: the person chooses, nothing is counted before that
P90APP.PG.foodpick={t:'أيّها طبقك؟',draw(el){el.innerHTML=`<img src="${IMG}" alt="صورة طبقك" class="plimg"><p style="font-weight:600">لسنا متأكدين من هذه الصورة. اختر طبقك ليكون الحساب صحيحاً.</p><div class="ml fdp" id="fpk">${GS.slice(0,5).map(n=>{const x=DB.find(y=>y.n===n);return`<button data-n="${n}"><span>${n}<small class="mut" style="display:block">${x.g} غ</small></span><strong>${R(x.k*x.g/100)}</strong></button>`}).join('')}</div><button class="t9b t9o" data-pg="foodadd" style="margin-top:14px">ليس بينها، ابحث بالاسم</button><p class="mut">نصيحة: صوّر الطبق من الأعلى، قريباً وفي ضوء جيد، وطبقاً واحداً في كل صورة.</p>`;$('fpk').onclick=e=>{const n=e.target.closest('button')?.dataset.n;if(!n)return;IT=[item(n)];P90APP.page('plate')}}};
P90APP.PG.foodadd={t:'أضف طعاماً',draw(el){const li=q=>DB.filter(x=>!q||x.n.includes(q)).map(x=>`<button data-n="${x.n}"><span>${x.n}<small class="mut" style="display:block">${x.g} غ</small></span><strong>${R(x.k*x.g/100)}</strong></button>`).join('')||'<p style="padding:16px">غير موجود. اكتبه بنفسك في الأسفل.</p>';
 el.innerHTML=`<input type="search" id="fq" placeholder="ابحث: أرز، دجاج، تمر" aria-label="ابحث عن طعام"><div class="ml fdp" id="fql">${li('')}</div><div class="t9c" style="margin-top:16px"><h2>طعام آخر</h2><div class="t9f"><label>الاسم<input id="fdn" maxlength="60"></label><label>السعرات<input id="fdk" type="number" inputmode="numeric" min="0" max="5000"></label><label>البروتين (غ)<input id="fpr" type="number" inputmode="numeric" min="0" max="400"></label></div><button class="t9b" id="fo1" style="margin-top:12px">أضف</button><p id="fm1" role="alert"></p></div><p class="mut">الأرقام متوسطات تقريبية، وتختلف حسب الوصفة.</p>`;
 $('fq').oninput=e=>$('fql').innerHTML=li(e.target.value.trim());$('fql').onclick=e=>{const n=e.target.closest('button')?.dataset.n;if(!n)return;IT.push(item(n));P90APP.page('plate')};
 $('fo1').onclick=()=>{const n=$("fdn").value.trim(),k=+$("fdk").value;if(!n||!(k>0&&k<=5000)){$('fm1').textContent='اكتب الاسم والسعرات.';return}const p=Math.min(400,Math.max(0,+$('fpr').value||0));save([{n,g:0,k:R(k),p:R(p),c:0,f:0}])}}};
// ---------- photo: read on the phone itself by see.js, nothing is sent ----------
P90APP.PG.foodwait={t:'صورة الطبق',draw(el){el.innerHTML=`<img src="${IMG}" alt="صورة طبقك" class="plimg"><p id="fws" role="status" style="font-weight:600;text-align:center">نقرأ الصورة على هاتفك… بضع ثوانٍ.</p><button class="t9b t9o" data-pg="foodadd">أضف طعامك بيدك</button>`}};
async function photo(f){let c;try{const b=await createImageBitmap(f,{imageOrientation:'from-image'}),k=Math.min(1,900/Math.max(b.width,b.height));c=document.createElement('canvas');c.width=R(b.width*k);c.height=R(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);IMG=c.toDataURL('image/jpeg',.8)}catch{toast('تعذر فتح الصورة. جرّب صورة أخرى.');return}
 IT=[];GS=[];MORE=[];P90APP.page('foodwait');const my=++SHOT,here=()=>SHOT===my&&!$('pg').hidden,say=t=>{const e=$('fws');if(e)e.textContent=t};await new Promise(r=>setTimeout(r,80));
 try{const r=await P90SEE.look(c,()=>say('تعرّفنا على الشكل، نتأكد من التفاصيل…'));if(!here()||!$('fws'))return;if(r.none){say('لم نجد طعاماً واضحاً في الصورة. قرّب الهاتف من الطبق وصوّره في ضوء جيد.');return}
  GS=r.names.filter(n=>DB.some(x=>x.n===n));PICK=!r.ok;IT=PICK?[]:[item(GS[0])];P90APP.page(PICK?'foodpick':'plate');const m=await P90SEE.parts(c,here);if(!here())return;MORE=m.filter(n=>DB.some(x=>x.n===n));if($('pgt').textContent!=='راجع طبقك')return;if(MORE.some(n=>!IT.some(x=>x.n===n))){const y=$('pg').scrollTop;P90APP.page('plate');$('pg').scrollTop=y}}
 catch(e){console.warn('food photo',e);say('تعذرت قراءة الصورة على هذا الهاتف. أضف طعامك بيدك.')}}
$('fdb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(b.id==='fcm')$('fin').click();else if(b.id==='fga')$('fin2').click();else if(b.id==='fad'){IT=[];IMG='';GS=[];MORE=[];P90APP.page('foodadd')}else if(d.fx){const o=get();o.d[D]=day(o,D).filter((_,i)=>i!=d.fx);put(o);draw()}else if(d.fd){D=d.fd;draw()}});
$('fdb').addEventListener('change',e=>{if(/^fin2?$/.test(e.target.id)){const f=e.target.files[0];e.target.value='';if(f)photo(f)}});
document.head.insertAdjacentHTML('beforeend',`<style>.plimg{width:100%;height:210px;object-fit:cover;border-radius:18px;display:block;margin-bottom:12px}.plk{background:#21242b;border-radius:18px;padding:14px;text-align:center;margin-bottom:14px;font-size:18px}.plk#plt{font:700 20px/1.3 Alexandria,sans-serif}.plk strong{font:800 44px/1.1 Alexandria,sans-serif;color:#fff}.plk small{display:block;margin-top:4px}.plh{display:flex;justify-content:space-between;gap:12px;align-items:baseline}.plh h2{min-width:0;flex:1}.plh b{white-space:nowrap;flex:none;color:#ff9c86}.brn{background:#21242b;border-radius:14px;padding:12px 16px;margin-bottom:8px}.brn b{font:800 22px Alexandria,sans-serif;color:#ff9c86}.fdr{display:grid;grid-template-columns:132px minmax(0,1fr);gap:16px;align-items:center;margin-bottom:14px}.fdr svg{width:132px}.fdr text{fill:var(--mut);font:600 13px "IBM Plex Sans Arabic",sans-serif}.fdr .b{fill:#fff;font:800 27px Alexandria,sans-serif}.fdr p{margin-bottom:4px}.fdl{list-style:none;padding:0;margin:14px 0 0}.fdl li{display:grid;grid-template-columns:minmax(0,1fr) auto 48px;gap:8px;align-items:center;border-top:1px solid var(--line);padding:6px 0}.fdl b,.fdl small{display:block}.fdl small{color:var(--mut)}.fdl strong{font:800 19px Alexandria,sans-serif}.fdl button{background:transparent;color:var(--mut);font-size:24px;padding:0}.fdw{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:0;margin-inline:-8px}.fdw button{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;height:148px;padding:6px 0;background:transparent;color:var(--ink)}.fdw i{width:62%;background:#177a8e;border-radius:6px 6px 0 0;min-height:3px}.fdw [aria-pressed=true]{background:#21242b}.fdw [aria-pressed=true] i{background:var(--c-food)}.fdw small{font-size:13px!important}.fdp{max-height:46dvh;overflow-y:auto}.fdp button::after{display:none}.plr{display:grid;gap:4px;padding:10px 0;border-bottom:1px solid var(--line)}.plr span{display:grid;grid-template-columns:52px minmax(0,1fr) auto 52px;gap:8px;align-items:center}.plr span button{padding:0;font-size:24px}.plr input{text-align:center}</style>`);
addEventListener('p90view',e=>{if(e.detail==='vnu'){D=ago(0);draw()}});$('vnu').addEventListener('change',e=>{if(e.target.dataset.p)setTimeout(draw)});draw();
window.P90FD={DB,sum,draw};
}
