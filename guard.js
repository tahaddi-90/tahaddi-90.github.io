// Watches the exercise screens on the real phone: a lost touch still opens the exercise, a frozen picture changes to the picture mode, and what is wrong is written on the screen.
// Loaded first. Nothing is sent: the person may share the report. It holds no name, no health data and no training data.
(()=>{
const VER='3.20',L=[],t0=Date.now(),$=i=>document.getElementById(i),log=(k,m)=>{m=String(m).slice(0,220);const z=L.at(-1);if(z&&z[1]===k&&z[2]===m){z[3]++;return}L.push([((Date.now()-t0)/1000).toFixed(1),k,m,1]);if(L.length>60)L.splice(8,1)};
addEventListener('error',e=>log('error',(e.message||'load '+(e.target?.src||''))+(e.lineno?' '+String(e.filename).split('/').pop()+':'+e.lineno+':'+e.colno:'')),true);
addEventListener('unhandledrejection',e=>log('promise',e.reason?.message||e.reason));
for(const k of['warn','error']){const o=console[k];console[k]=(...a)=>{log(k,a.map(x=>x?.message||x).join(' '));o.apply(console,a)}}
document.addEventListener('visibilitychange',()=>log('app',document.hidden?'hidden':'shown'));
const shown=e=>{if(!e||e.hidden)return false;const r=e.getBoundingClientRect();return r.width>100&&r.height>100&&!!document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('#'+e.id+',dialog')};
// ---------- the touch ----------
let dn=null;const X=e=>e.target.closest?.('[data-xv]');
document.addEventListener('pointerdown',e=>{const b=X(e);dn=b?{k:b.dataset.xv,x:e.clientX,y:e.clientY,t:Date.now()}:null},true);
document.addEventListener('pointercancel',()=>{if(dn)log('touch','cancel');dn=null},true);
document.addEventListener('click',e=>{const b=X(e);if(b)log('click',b.dataset.xv)},true);
document.addEventListener('pointerup',e=>{const d=dn;dn=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>14||Date.now()-d.t>900)return;log('touch',d.k);
 setTimeout(()=>{if(!window.P90XV)return bar('الشاشة لم تُحمَّل');if(!P90XV.on&&!P90XV.shut){log('guard','opened without click');P90XV.open(d.k)}},450);
 setTimeout(()=>{if(window.P90XV&&P90XV.on&&!shown($('exv'))||window.P90XV&&!P90XV.on&&!P90XV.shut)bar('التمرين لم يفتح')},1900)},true);
// ---------- the picture ----------
const sm=document.createElement('canvas');sm.width=20;sm.height=24;const sg=sm.getContext('2d',{willReadFrequently:true}),look=c=>{sg.clearRect(0,0,20,24);sg.drawImage(c,0,0,20,24);return sg.getImageData(0,0,20,24).data};
const moving=k=>{const d=window.Demo?.D[k];return!!d&&d.P.length>1};
let W=null;const R={};
function watch(id,c,key,alive){if(W&&W.c===c&&W.key===key)return;const w=W={c,key,n:0,same:0,ch:0,was:null,step:0};const tick=()=>{if(W!==w)return;if(!alive()){W=null;return}if(document.hidden){w.was=null;return setTimeout(tick,500)}
  let p;try{p=look(c)}catch(e){log('look',e.message);p=null}let ink=0,df=0;if(p){for(let i=3;i<p.length;i+=4)if(p[i]>20)ink++;if(w.was)for(let i=0;i<p.length;i++)df+=Math.abs(p[i]-w.was[i])}
  if(w.was||!p){w.n++;if(p&&ink>4&&df>60){w.ch++;w.same=0}else w.same++}w.was=p?p.slice():null;w.ink=ink;R[id]=`${key} change ${w.ch}/${w.n} ink ${ink} mode ${window.Demo?.pic?'pictures':'3D'} step ${w.step}`;
  if(w.same>=5&&(moving(key)||!ink)){w.same=0;w.step++;log('guard',id+' frozen '+R[id]);if(w.step===1&&!Demo.pic&&Demo.off){Demo.off('frozen')}else if(w.step===2){bar(ink?'الصورة لا تتحرك':'الصورة فارغة');W={...w,done:1};return}}
  if(w.ch>=6){return setTimeout(()=>{if(W===w)W=null},4e3)}setTimeout(tick,450)};setTimeout(tick,700)}
setInterval(()=>{if(document.hidden||!window.Demo)return;const x=window.P90XV,f=$('fl'),g=$('f1c');
 if(f&&!f.hidden&&g&&!g.hidden&&$('fp')?.textContent==='إيقاف مؤقت'&&window.P90F?.now){const k=P90F.now();if(k&&(!W||W.c!==g))watch('guided',g,k,()=>!f.hidden&&P90F.now()===k&&$('fp').textContent==='إيقاف مؤقت')}
 else if(x?.on&&x.playing&&(!W||W.c!==$('xvc')))watch('viewer',$('xvc'),x.pose,()=>x.on&&x.playing&&!$('xvs').hidden)},600);
// ---------- the report ----------
function report(){const g=window.Demo?.g,x=window.P90XV;let gpu='';try{const e=g?.getExtension('WEBGL_debug_renderer_info');gpu=g?g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER):'no webgl'}catch(e){gpu=e.message}
 const ua=navigator.userAgent,a=[`Tahaddi 90 ${VER} ${window.P90N?.on?'app':'web'} ${window.P90L?.lg||'ar'}`,(ua.match(/Android [^)]*/)||[ua.slice(0,80)])[0],(ua.match(/Chrome\/[\d.]+/)||[''])[0],`screen ${innerWidth}x${innerHeight} x${devicePixelRatio} memory ${navigator.deviceMemory||'?'}`,`gpu ${gpu}`,
 `3d ${window.ANA?.ready?'ready':'no'} ${window.ANA?.failed?'failed':''} ${window.Demo?.pic?'pictures':'3D'} slow ${window.ANA?.slow||0} lost ${!!g?.isContextLost?.()}`,`viewer ${x?x.on?(shown($('exv'))?'visible':'open, not visible')+' '+x.key:'closed':'missing'}`,...Object.entries(R).map(([k,v])=>k+': '+v),`camera ${window.P90V?.mode||'-'} ${$('xvv')?.videoWidth||0}`,...L.slice(-16).map(l=>`${l[0]} ${l[1]}: ${l[2]}${l[3]>1?' x'+l[3]:''}`)];return a.join('\n')}
const EN={'الشاشة لم تُحمَّل':'not loaded','التمرين لم يفتح':'did not open','الصورة لا تتحرك':'picture frozen','الصورة فارغة':'picture empty'};
function bar(why){log('bar',EN[why]||'asked');$('gdb')?.remove();document.body.insertAdjacentHTML('beforeend',`<div id="gdb" role="alertdialog" aria-label="فحص التمرين"><h2>${why?'التمرين لم يعمل كما يجب':'فحص التمرين'}</h2>${why?`<p>${why}. صوّر هذه الشاشة وأرسلها لنا.</p>`:'<p>صوّر هذه الشاشة وأرسلها لنا إذا كان شيء لا يعمل.</p>'}<pre dir="ltr" lang="en" data-raw></pre><div><button data-g="re">أعد المحاولة</button><button data-g="sh">أرسل التقرير</button><button data-g="x">إغلاق</button></div></div>`);
 const e=$('gdb');e.querySelector('pre').textContent=report();e.onclick=async v=>{const g=v.target.closest('button')?.dataset.g;if(g==='x')e.remove();else if(g==='re'){const k=window.P90XV?.key;e.remove();W=null;if(k){P90XV.quit();P90XV.open(k)}else location.reload()}else if(g==='sh'){const T=e.querySelector('pre').textContent;try{if(window.P90N?.on)await P90N.call('Share','share',{title:'Tahaddi 90',text:T});else if(navigator.share)await navigator.share({text:T});else{await navigator.clipboard.writeText(T);v.target.textContent='نُسخ التقرير'}}catch{}}}}
document.head.insertAdjacentHTML('beforeend',`<style>#gdb{position:fixed;inset:auto 0 0;z-index:400;max-height:86vh;overflow:auto;background:#1a2027;color:#fff;border-top:4px solid #f2583e;border-radius:22px 22px 0 0;padding:16px 18px calc(18px + max(var(--sb,0px),env(safe-area-inset-bottom)))}#gdb h2,#gdb p{color:#fff;margin:0 0 8px}#gdb h2{font-size:21px}#gdb pre{white-space:pre-wrap;word-break:break-word;text-align:left;font:12px/1.5 monospace;background:#0f1317;color:#dbe6ea;border-radius:12px;padding:10px;margin:0 0 12px;max-height:46vh;overflow:auto}#gdb div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#gdb button{background:#2d3741;color:#fff;padding:8px 4px;font-size:16px}body:has(#exv:not([hidden])) #pg,body:has(#fl:not([hidden])) #pg{visibility:hidden}</style>`);
window.P90GD={bar,report,log,L,VER};
})();
