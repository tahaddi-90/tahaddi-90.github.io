// One voice for the whole app: Arabic, Spanish, French, English. Every page still calls speechSynthesis; here the sentence gets the chosen language, a voice the phone really has,
// a second try while the phone's speech engine is still starting, and a clear message when there is no voice. Nothing fails silently.
(()=>{
const N=window.P90N||{},app=!!(N.on&&N.P?.TextToSpeech),LS=['ar','es','fr','en'],TAG={ar:['ar-SA','ar-EG','ar-AE','ar'],es:['es-ES','es-US','es-MX','es'],fr:['fr-FR','fr-CA','fr'],en:['en-US','en-GB','en']},NM={ar:'العربية',es:'Español',fr:'Français',en:'English'};
const TRY={ar:'أهلاً، أنا مدربك في تحدي 90. جاهز؟ نبدأ.',es:'Hola, soy tu entrenador de Tahaddi 90. ¿Listo? Empezamos.',fr:'Bonjour, je suis ton coach Tahaddi 90. Prêt ? On commence.',en:'Hi, I am your Tahaddi 90 coach. Ready? Let us start.'};
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},wait=t=>new Promise(y=>setTimeout(y,t)),base=l=>String(l||'').toLowerCase().replace('_','-').split('-')[0];
const lang=()=>{const l=window.P90L?get('p90-lang'):'ar';return LS.includes(l)?l:'ar'},rate=()=>+get('p90-rate')||1;
const web=!app&&window.speechSynthesis||null,wspeak=web&&web.speak.bind(web),wstop=web&&web.cancel.bind(web);let id=0,VL=null,told=0,last=null;
// voices of one language: those that work without internet first
const load=async()=>{if(app){for(let i=0;i<12;i++){try{const{voices}=await N.call('TextToSpeech','getSupportedVoices');if(voices?.length){VL=voices.map((v,i)=>({i,id:v.voiceURI,lang:v.lang,local:v.localService!==false}));return VL}}catch{}await wait(400)}return VL||[]}
 if(!web)return[];for(let i=0;i<8;i++){const v=web.getVoices();if(v.length)return VL=v.map((o,i)=>({i,id:o.voiceURI,lang:o.lang,local:o.localService,o}));await wait(250)}return[]};
const of=l=>(VL||[]).filter(v=>base(v.lang)===l).sort((a,b)=>b.local-a.local||a.id.localeCompare(b.id));
const pick=l=>{const a=of(l),w=get('p90-voice-'+l);return a.find(v=>v.id===w)||TAG[l].map(t=>a.find(v=>v.lang.replace('_','-').toLowerCase()===t.toLowerCase()&&v.local)).find(Boolean)||a[0]||null};
const miss=l=>{last={ok:false,l};if(told)return;told=1;const d=document.createElement('div');d.setAttribute('role','status');d.className='vmiss';d.innerHTML=`<span>لا يوجد صوت ${NM[l]} في هذا الهاتف بعد.</span><button type="button" data-v="open">إصلاح</button><button type="button" data-v="x" aria-label="إغلاق">✕</button>`;
 d.onclick=e=>{const k=e.target.closest('button')?.dataset.v;if(!k)return;d.remove();if(k==='open')window.P90APP?.page('voice')};(document.querySelector('dialog[open]')||document.body).append(d);setTimeout(()=>d.remove(),9000)};
async function speak(t,o={}){const me=++id,l=o.lang||lang(),r=Math.max(.5,Math.min(2,(o.rate||1)*rate()));t=String(t||'');if(!t)return false;if(l!=='ar'&&/[\u0600-\u06ff]/.test(t))t=window.P90L?.tr(t,l)||t;
 // a sentence that has no translation yet is read with an Arabic voice, never spelled by a foreign one
 const s=/[\u0600-\u06ff]/.test(t)?'ar':l;
 if(!VL?.length)await(load._p=load._p||load().finally(()=>{load._p=null}));if(me!==id)return false;const v=pick(s);
 if(app){for(let k=0;k<6;k++){const tags=v?[v.lang]:TAG[s];for(const g of tags){if(me!==id)return false;try{await N.call('TextToSpeech','speak',{text:t,lang:g,rate:r,queueStrategy:0,...(v?{voice:v.i}:{})});last={ok:true,l:s};return true}catch(e){if(/initiali|available/i.test(e?.message||''))break}}await wait(350)}if(me===id)miss(s);return false}
 if(!web){miss(s);return false}if(!v&&VL?.length){miss(s);return false}
 return new Promise(y=>{wstop();const u=new window.SpeechSynthesisUtterance(t);u.lang=v?.lang||TAG[s][0];if(v?.o)u.voice=v.o;u.rate=r;u.onend=()=>{last={ok:true,l:s};y(true)};u.onerror=e=>{if(!/cancel|interrupt|not-allowed/.test(e.error||''))miss(s);y(false)};window.P90SAY._u=u;wspeak(u)})}
const stop=()=>{id++;if(app)N.call('TextToSpeech','stop').catch(()=>{});else wstop?.()};
window.P90SAY={speak,stop,load,of,pick,lang,LS,NM,app,get last(){return last}};
// the pages' own calls go through the same door
const over=(o,k,v)=>{try{Object.defineProperty(o,k,{value:v,configurable:true,writable:true})}catch{}};
if(app||!web){window.SpeechSynthesisUtterance=function(t){this.text=t};over(window,'speechSynthesis',{cancel:stop,speak:u=>speak(u.text,{rate:u.rate}).then(ok=>(ok?u.onend:u.onerror)?.({})),getVoices:()=>[]})}
else{over(web,'speak',u=>{speak(u.text,{rate:u.rate}).then(ok=>(ok?u.onend:u.onerror)?.({}))});over(web,'cancel',stop)}
load();try{web?.addEventListener?.('voiceschanged',()=>{VL=null;load()})}catch{}
// ---------- the page: language, voice, speed, test ----------
document.head.insertAdjacentHTML('beforeend','<style>.vmiss{position:fixed;z-index:99;inset-inline:12px;bottom:96px;display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:16px;background:#232b33;color:#f3f6f8;box-shadow:0 8px 30px rgba(0,0,0,.4)}.vmiss span{flex:1}.vmiss button{min-height:44px;padding:6px 14px;border-radius:12px;background:#4fc3ad;color:#05211c;font-weight:700}.vmiss button+button{background:none;color:inherit}.vgr{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 18px}.vgr button.t9b{min-height:56px;font-size:17px;margin:0}.vgr button.t9b[aria-pressed=true]{background:#157a62!important;color:#fff!important}.vgr+button{margin-bottom:10px}.vgr.th{grid-template-columns:repeat(3,1fr)}</style>');
const page=async el=>{const l=lang(),b=(k,v,t,on)=>`<button type="button" class="t9b t9o" data-${k}="${v}" aria-pressed="${on}">${t}</button>`;
 const draw=()=>{const a=of(l),p=pick(l);el.innerHTML=`${window.P90L?`<h2>اللغة</h2><div class="vgr">${LS.map(k=>b('vl',k,NM[k],k===l)).join('')}</div>`:''}${VL===null?'<p>نبحث عن أصوات الهاتف…</p>':a.length?`<h2>الصوت</h2><div class="vgr">${a.slice(0,10).map((v,i)=>b('vo',i,'صوت '+(i+1)+(v.local?'':' (بالإنترنت)'),v===p)).join('')}</div>`:`<p>لا يوجد صوت ${NM[l]} في هذا الهاتف بعد.</p><ol><li>افتح إعدادات الهاتف، ثم الإدارة العامة، ثم تحويل النص إلى كلام.</li><li>اختر محرك Google، ثم نزّل ${NM[l]}.</li><li>ارجع واضغط «جرّب الصوت».</li></ol>${app?'<button type="button" class="t9b t9o" data-vi="1" style="margin-bottom:18px">نزّل الصوت الآن</button>':''}`}<h2>السرعة</h2><div class="vgr th">${[[.85,'أبطأ'],[1,'عادية'],[1.15,'أسرع']].map(([k,t])=>b('vr',k,t,k===rate())).join('')}</div><button type="button" class="cta" data-vt="1" style="width:100%">جرّب الصوت</button><p role="status" id="vst"></p>`};
 const test=async()=>{told=1;const m=()=>el.querySelector('#vst');if(m())m().textContent='يتكلم الآن…';const ok=await speak(TRY[l]);if(m())m().textContent=ok?'الصوت يعمل.':last?.ok===false?'لم يعمل الصوت. تأكد أن صوت الوسائط مرفوع، ونزّل صوت اللغة من إعدادات الهاتف.':''};
 el.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.vl){stop();put('p90-lang',d.vl);window.P90L?.set?.(d.vl);page(el)}else if(d.vo){put('p90-voice-'+l,of(l)[+d.vo].id);draw();test()}else if(d.vr){put('p90-rate',d.vr);draw();test()}else if(d.vi)N.call('TextToSpeech','openInstall').catch(()=>{});else if(d.vt)test()};
 draw();if(!of(l).length){await load();VL=VL||[];draw()}};
document.addEventListener('DOMContentLoaded',()=>{const g=window.P90APP?.PG;if(g)g.voice={t:window.P90L?'الصوت واللغة':'صوت المدرب',draw:page}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!of(lang()).length){VL=null;load()}});
})();
