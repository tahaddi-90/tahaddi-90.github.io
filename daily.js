// The daily programme beside the challenge: morning moves, breathing, Kegel, flexibility and walking, each ticked from its own log.
{
const LS='p90-data',WT=20,all=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch{return{}}},day=()=>P90IB.ago(0);
const S={w:{},...(all().dp||{})},save=()=>{try{localStorage.setItem(LS,JSON.stringify({...all(),dp:S}));return true}catch{P90APP.toast('لم يتم الحفظ. تأكد من وجود مساحة في الهاتف.');return false}};
// same health answers as the plan page and the morning page
const flags=()=>{const f=new Set(P90F.S.plan?.fl||[]),p=P90T.S.p;if((p?.cd||[]).some(x=>x==='heart'||x==='preg'))f.add('hv');return f};
const calm=()=>flags().has('hv')||!!(P90T.S.p&&P90E.gate(P90T.S.p).stop);
const walked=t=>Math.round((all().rn?.log||[]).filter(x=>x.d===t).reduce((a,x)=>a+x.s,0)/60)+(S.w[t]||0);
const R={
mo:{n:'تمارين صباحية',c:'move',d:'M4 18h16M7 18a5 5 0 0 1 10 0M12 6v3M4 11l2 2M20 11l-2 2',v:'p:morning',k:['morning'],s:(f)=>[!!f.mo,'بوزن جسمك، في البيت']},
br:{n:'تنفس',c:'calm',d:'M12 4v7M12 11c-1 7-8 9-8 3 0-4 2-8 5-8M12 11c1 7 8 9 8 3 0-4-2-8-5-8',v:'vbr',k:['breath'],s:f=>[!!f.b,'5 دقائق هدوء']},
kg:{n:'كيغل',c:'care',d:'M12 4v7M8 8l4-4 4 4M5 14c2 5 12 5 14 0',v:'vkg',k:['kegel1','kegel2','kegel3'],s:(f,g)=>{const n=Math.min(3,g.k||0);return[n>=3,n?n+' من 3 حصص':'3 حصص قصيرة']}},
fl:{n:'مرونة',c:'care',d:'M12 4a1.6 1.6 0 1 0 .1 0M5 20l5-6 1-6 6 3M10 14l6 1 3 5',v:'vst',k:['flex'],s:f=>[!!f.f,'6 دقائق، والجسم دافئ']},
wa:{n:'مشي',c:'move',d:'M14 4a1.6 1.6 0 1 0 .1 0M8 9l4-2 3 3 3 1M12 8l-2 5 4 3v5M10 13l-2 4H4',v:'vrun',k:['walk'],s:(f,g,t)=>{const m=walked(t);return[m>=WT,m?m+' من '+WT+' دقيقة':WT+' دقيقة بسرعة تسمح بالكلام']}}};
const list=()=>calm()?['br']:Object.keys(R).filter(k=>!(k==='kg'&&flags().has('pel')));
const state=()=>{const o=all(),t=day(),f=o.fx?.log?.[t]||{},g=o.kg?.log?.[t]||{};return list().map(k=>{const[ok,x]=R[k].s(f,g,t);return{k,ok,x}})};
const inner=()=>{const L=state(),n=L.filter(x=>x.ok).length,h=S.w[day()]||0;return `<div class="dyh"><h2>برنامجك اليومي</h2><b>${n===L.length?'اكتمل':n+' من '+L.length}</b></div><ul>${L.map(({k,ok,x})=>`<li class="${ok?'ok':''}"><button data-dy="${k}"><svg class="c-${R[k].c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${R[k].d}"/></svg><span><b>${R[k].n}</b><small>${x}</small></span><i aria-label="${ok?'تم':'لم يتم بعد'}">${ok?'✓':''}</i></button>${k==='wa'?`<div class="dyw">${h?`<button data-dw="-${Math.min(10,h)}" aria-label="انقص ${Math.min(10,h)} دقائق مشي">−</button>`:''}<button data-dw="10">مشيت 10 دقائق</button></div>`:''}</li>`).join('')}</ul>${calm()?'<p class="mut">بسبب ما ذكرته عن صحتك، برنامجك اليومي تنفس هادئ فقط. اسأل طبيبك قبل أي تمرين آخر.</p>':''}`};
const card=()=>P90T.S.p?`<div class="t9c dyc">${inner()}</div>`:'';
const draw=()=>document.querySelectorAll('.dyc').forEach(e=>e.innerHTML=inner());
document.head.insertAdjacentHTML('beforeend',`<style>html .dyc{padding:16px;margin:14px 0}.dyh{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:6px}.dyh h2{margin:0}.dyh b{color:var(--mut);font-size:16px;white-space:nowrap}.dyc ul{list-style:none;margin:0;padding:0}.dyc li+li{border-top:1px solid var(--line)}html .dyc li>button{display:grid;grid-template-columns:34px minmax(0,1fr) 30px;gap:12px;align-items:center;width:100%;text-align:start;background:none!important;color:var(--ink);padding:8px 0;min-height:58px;box-shadow:none}.dyc li svg{width:30px;height:30px;fill:none;stroke:var(--tc,var(--sky));stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.dyc li b{display:block;color:var(--ttl);font-size:17px}.dyc li small{display:block;color:var(--mut)}.dyc li i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;box-shadow:inset 0 0 0 2px var(--trk);color:var(--soft)}.dyc .ok i{background:var(--good);box-shadow:none}.dyw{display:flex;gap:8px;padding:0 0 10px;padding-inline-start:46px}html .dyw button{background:var(--s2);color:var(--ttl);font-size:15px;padding:6px 16px}</style>`);
document.addEventListener('click',e=>{const w=e.target.closest('[data-dw]')?.dataset.dw,k=e.target.closest('[data-dy]')?.dataset.dy;
 if(w){const t=day(),v=Math.max(0,Math.min(600,(S.w[t]||0)+ +w));if(v)S.w[t]=v;else delete S.w[t];if(save())draw()}
 else if(k){e.stopPropagation();const v=R[k].v;if(v.startsWith('p:'))P90APP.page(v.slice(2));else{P90.open(v);scrollTo(0,0)}}},true);
// a page closed over the card, or the app opened again the next morning: show today's ticks
new MutationObserver(()=>draw()).observe(document.getElementById('pg'),{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',()=>document.hidden||draw());
// reminders: every part of the daily programme can be switched on in the reminders page
Object.assign(P90S.N,{morning:['تمارين صباحية','p:morning',12],walk:['المشي','vrun',WT]});P90S.T.t.morning??='06:30';P90S.T.t.walk??='18:00';
const k0=P90S.keys;P90S.keys=()=>{const a=k0();return P90T.S.p?[...new Set([...a,...list().flatMap(k=>R[k].k)])].sort((x,y)=>P90S.T.t[x]<P90S.T.t[y]?-1:1):a};
window.P90DY={S,card,draw,state,list};P90T.render();
}
