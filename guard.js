// Watches the exercise screens on the real phone: a lost touch still opens the exercise, a frozen picture changes to the picture mode, and what is wrong is written on the screen.
// Loaded first. Nothing is sent: the person may share the report. It holds no name, no health data and no training data.
(()=>{
const VER='3.26',L=[],t0=Date.now(),$=i=>document.getElementById(i),log=(k,m)=>{m=String(m).slice(0,220);const z=L.at(-1);if(z&&z[1]===k&&z[2]===m){z[3]++;return}L.push([((Date.now()-t0)/1000).toFixed(1),k,m,1]);if(L.length>60)L.splice(8,1)};
addEventListener('error',e=>log('error',(e.message||'load '+(e.target?.src||''))+(e.lineno?' '+String(e.filename).split('/').pop()+':'+e.lineno+':'+e.colno:'')),true);
addEventListener('unhandledrejection',e=>log('promise',e.reason?.message||e.reason));
for(const k of['warn','error']){const o=console[k];console[k]=(...a)=>{log(k,a.map(x=>x?.message||x).join(' '));o.apply(console,a)}}
document.addEventListener('visibilitychange',()=>log('app',document.hidden?'hidden':'shown'));
// ---------- the clock of all moving pictures ----------
// On some phones the browser stops calling requestAnimationFrame while the app is open: the voice says the first word and nothing moves. Then a timer calls instead.
const RF={n:0,t:0,off:0,at:performance.now(),dead:0},ra=window.requestAnimationFrame.bind(window);{let q=new Map(),id=0,nat=0,tm=0,lastN=0;
 const run=n=>{clearTimeout(tm);tm=0;n=lastN=Math.max(lastN,n);const a=q;q=new Map();for(const f of a.values())try{f(n)}catch(e){reportError(e)}},
 arm=()=>{if(!nat){nat=1;ra(n=>{nat=0;RF.n++;RF.at=performance.now();if(RF.dead){RF.dead=0;ev('CLOCK_BACK')}if(q.size)run(n)})}
  if(!tm&&!document.hidden)tm=setTimeout(()=>{tm=0;if(document.hidden||!q.size)return;const n=performance.now();if(!RF.dead&&n-RF.at>600){RF.dead=1;RF.off++;ev('CLOCK_STOPPED','',Math.round(n-RF.at)+' ms')}RF.t++;run(n)},RF.dead?33:200)};
 window.requestAnimationFrame=f=>{q.set(++id,f);arm();return id};window.cancelAnimationFrame=i=>q.delete(i);
 document.addEventListener('visibilitychange',()=>{RF.at=performance.now();if(!document.hidden&&q.size)arm()})}
const shown=e=>{if(!e||e.hidden)return false;const r=e.getBoundingClientRect();return r.width>100&&r.height>100&&!!document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('#'+e.id+',dialog')};
// ---------- the stages from the press to the moving picture ----------
// kept in p90-diag, so that after a sudden stop the next start knows the last stage. Only technical words: no name, no health and no training data.
const DK='p90-diag',T=[];let PV=null,hb=0;try{PV=JSON.parse(localStorage.getItem(DK)||'null')}catch{}
const save=()=>{try{localStorage.setItem(DK,JSON.stringify({v:VER,s:T.slice(-24),n:(PV?.bad||0),fps:F.txt}))}catch{}},once=new Set(),F={n:0,t:0,max:0,l:0,txt:''};
const ev=(n,k='',m='')=>{T.push([new Date().toISOString().slice(11,23),n,k,String(m).slice(0,80)]);if(T.length>90)T.splice(0,30);save()},ev1=(n,k,m)=>{if(once.has(n+k))return;once.add(n+k);ev(n,k,m)};
const step=l=>`${l[0]} ${l[1]} ${l[2]} ${l[3]}`.trim();
// the last session stopped while an exercise was open: say so once, and begin with the light picture (twice in a row: with pictures)
const hung=PV?.s?.length&&!/^(APP_HIDDEN|VIEWER_CLOSED|EXERCISE_BUTTON_CREATED|WEBGL_INITIALIZED|APP_STARTED|FALLBACK_ACTIVATED)$/.test(PV.s.at(-1)[1])&&PV.s.some(x=>x[1]==='P90XV_OPEN_CALLED')?PV.s.at(-1):null;if(hung)PV.bad=(PV.n||0)+1;else if(PV)PV.bad=0;
addEventListener('pagehide',()=>ev('APP_HIDDEN'));document.addEventListener('visibilitychange',()=>ev(document.hidden?'APP_HIDDEN':'APP_SHOWN'));
document.addEventListener('webglcontextlost',()=>ev('WEBGL_CONTEXT_LOST'),true);
const wi=setInterval(()=>{if(!window.Demo||!window.ANA)return;if(Demo.pic){ev1('FALLBACK_ACTIVATED');}if(!ANA.ready)return;clearInterval(wi);ev('WEBGL_INITIALIZED','',Demo.ms+' ms');Demo.g?.canvas.addEventListener('webglcontextlost',()=>ev('WEBGL_CONTEXT_LOST'));if(hung){ANA.slow=1;ANA.up=1;if(PV.bad>1)Demo.off?.('stopped twice');setTimeout(()=>bar('توقف التطبيق في المرة الماضية أثناء فتح تمرين'),1200)}},300);
// frames of the open exercise
const fr=n=>{const x=window.P90XV;if(!x?.on||document.hidden){F.l=0;F.on=0;return}requestAnimationFrame(fr);if(F.l){const d=n-F.l;F.n++;F.t+=d;if(d>F.max){F.max=d}F.txt=`frames ${(1000*F.n/F.t).toFixed(0)} a second, longest stop ${Math.round(F.max)} ms`}F.l=n;if(n-hb>1500){hb=n;save()}};
// ---------- the touch ----------
let dn=null;const X=e=>e.target.closest?.('[data-xv]');
document.addEventListener('pointerdown',e=>{const b=X(e);dn=b?{k:b.dataset.xv,x:e.clientX,y:e.clientY,t:Date.now()}:null},true);
document.addEventListener('pointercancel',()=>{if(dn)log('touch','cancel');dn=null},true);
document.addEventListener('click',e=>{const b=X(e);if(b){log('click',b.dataset.xv);ev('EXERCISE_BUTTON_CLICKED',b.dataset.xv)}},true);
document.addEventListener('pointerup',e=>{const d=dn;dn=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>14||Date.now()-d.t>900)return;log('touch',d.k);
 setTimeout(()=>{if(!window.P90XV)return bar('الشاشة لم تُحمَّل');if(!P90XV.on&&!P90XV.shut){log('guard','opened without click');P90XV.open(d.k)}},450);
 setTimeout(()=>{if(window.P90XV?.on)ev(shown($('exv'))?'VIEWER_VISIBLE':'VIEWER_NOT_VISIBLE',P90XV.key);if(window.P90XV&&P90XV.on&&!shown($('exv'))||window.P90XV&&!P90XV.on&&!P90XV.shut)bar('التمرين لم يفتح')},1900)},true);
// ---------- the picture ----------
const sm=document.createElement('canvas');sm.width=20;sm.height=24;const sg=sm.getContext('2d',{willReadFrequently:true}),look=c=>{sg.clearRect(0,0,20,24);sg.drawImage(c,0,0,20,24);return sg.getImageData(0,0,20,24).data};
const moving=k=>{const d=window.Demo?.D[k];return!!d&&d.P.length>1};
// this watcher only writes down what it sees: it never changes how the app draws
let W=null;const R={},why9=id=>{const s=window.Demo?.st?.[id==='guided'?'f1c':'xvc'];return s?`calls ${s.n} drawn ${s.ok} last ${s.at?Math.round(performance.now()-s.at)+' ms ago':'never'} size ${s.w}x${s.h} not: ${Object.entries(s.no).map(e=>e.join(' ')).join(', ')||'-'}${s.e?' error '+s.e:''}`:'no call'};
function watch(id,c,key,alive){if(W&&W.c===c&&W.key===key)return;const w=W={c,key,n:0,same:0,ch:0,was:null,step:0};const tick=()=>{if(W!==w)return;if(!alive()){W=null;return}if(document.hidden){w.was=null;return setTimeout(tick,500)}
  let p;try{p=look(c)}catch(e){log('look',e.message);p=null}let ink=0,df=0;if(p){for(let i=3;i<p.length;i+=4)if(p[i]>20)ink++;if(w.was)for(let i=0;i<p.length;i++)df+=Math.abs(p[i]-w.was[i])}
  if(w.was||!p){w.n++;if(p&&ink>4&&df>60){w.ch++;w.same=0;if(w.ch===1)ev('ANIMATION_STARTED',key,window.Demo?.pic?'pictures':'3D')}else w.same++}w.was=p?p.slice():null;w.ink=ink;R[id]=`${key} change ${w.ch}/${w.n} ink ${ink} mode ${window.Demo?.pic?'pictures':'3D'} step ${w.step}`;
  if(w.same>=5&&(moving(key)||!ink)){w.same=0;w.step++;log('guard',id+' frozen '+R[id]);if(w.step===1)ev('PICTURE_STOPPED',key,why9(id));else if(w.step===2){bar(ink?'الصورة لا تتحرك':'الصورة فارغة');W={...w,done:1};return}}
  if(w.ch>=6){return setTimeout(()=>{if(W===w)W=null},4e3)}setTimeout(tick,450)};setTimeout(tick,700)}
setInterval(()=>{if(document.hidden||!window.Demo)return;const x=window.P90XV,f=$('fl'),g=$('f1c');
 if(f&&!f.hidden&&g&&!g.hidden&&$('fp')?.textContent==='إيقاف مؤقت'&&window.P90F?.now){const k=P90F.now();if(k&&(!W||W.c!==g))watch('guided',g,k,()=>!f.hidden&&P90F.now()===k&&$('fp').textContent==='إيقاف مؤقت')}
 else if(x?.on&&x.playing&&(!W||W.c!==$('xvc')))watch('viewer',$('xvc'),x.pose,()=>x.on&&x.playing&&!$('xvs').hidden)},600);
// ---------- the report ----------
function report(){const g=window.Demo?.g,x=window.P90XV;let gpu='';try{const e=g?.getExtension('WEBGL_debug_renderer_info');gpu=g?g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER):'no webgl'}catch(e){gpu=e.message}
 const ua=navigator.userAgent,a=[`Tahaddi 90 ${VER} ${window.P90N?.on?'app':'web'} ${window.P90L?.lg||'ar'}`,(ua.match(/Android [^)]*/)||[ua.slice(0,80)])[0],(ua.match(/Chrome\/[\d.]+/)||[''])[0],`screen ${innerWidth}x${innerHeight} x${devicePixelRatio} memory ${navigator.deviceMemory||'?'}`,`gpu ${gpu}`,
 `3d ${window.ANA?.ready?'ready':'no'} test ${(window.Demo?.wm||[]).join(' ')} ${window.ANA?.failed?'failed':''} ${window.Demo?.pic?'pictures':'3D'} slow ${window.ANA?.slow||0} up ${window.ANA?.up||0} low ${window.ANA?.low||0} lost ${!!g?.isContextLost?.()} one picture ${Math.round(window.Demo?.cost||0)} ms`,`viewer ${x?x.on?(shown($('exv'))?'visible':'open, not visible')+' '+x.key:'closed':'missing'}`,...Object.entries(R).map(([k,v])=>k+': '+v),...['guided','viewer'].map(i=>i+' '+why9(i)),`clock ${RF.n} own ${RF.t} stopped ${RF.off} ${RF.dead?'now':''} canvas ${$('f1c')?.clientWidth}x${$('f1c')?.clientHeight}`,`camera ${window.P90V?.mode||'-'} ${$('xvv')?.videoWidth||0}`,`page ${document.body.className||'-'} ${location.hash} exv ${getComputedStyle($('exv')||document.body).display} fl ${getComputedStyle($('fl')||document.body).display}`,`canvases ${document.querySelectorAll('canvas').length}, ${Math.round([...document.querySelectorAll('canvas')].reduce((a,c)=>a+c.width*c.height*4,0)/1048576)} MB ${F.txt}`,...(hung?['LAST TIME stopped after:',...PV.s.slice(-6).map(step),PV.fps||'']:[]),...T.slice(-14).map(step),...L.slice(-16).map(l=>`${l[0]} ${l[1]}: ${l[2]}${l[3]>1?' x'+l[3]:''}`)];return a.join('\n')}
const EN={'الشاشة لم تُحمَّل':'not loaded','التمرين لم يفتح':'did not open','الصورة لا تتحرك':'picture frozen','الصورة فارغة':'picture empty','توقف التطبيق في المرة الماضية أثناء فتح تمرين':'stopped last time'},CODE={'الشاشة لم تُحمَّل':'E01','التمرين لم يفتح':'E02','الصورة لا تتحرك':'E03','الصورة فارغة':'E04','توقف التطبيق في المرة الماضية أثناء فتح تمرين':'E05'};
function bar(why){if(why)ev('EXERCISE_SESSION_ERROR',window.P90XV?.key||'',CODE[why]);log('bar',EN[why]||'asked');$('gdb')?.remove();document.body.insertAdjacentHTML('beforeend',`<div id="gdb" role="alertdialog" aria-label="فحص التمرين"><h2>${why?'التمرين لم يعمل كما يجب':'فحص التمرين'}</h2>${why?`<p>${why}. صوّر هذه الشاشة وأرسلها لنا.</p>`:'<p>صوّر هذه الشاشة وأرسلها لنا إذا كان شيء لا يعمل.</p>'}<pre dir="ltr" lang="en" data-raw></pre><div><button data-g="re">أعد المحاولة</button><button data-g="cp">نسخ التقرير</button><button data-g="sh">أرسل التقرير</button><button data-g="x">إغلاق</button></div></div>`);
 const e=$('gdb');e.querySelector('pre').textContent=(why?CODE[why]+'\n':'')+report();e.onclick=async v=>{const g=v.target.closest('button')?.dataset.g;if(g==='x')e.remove();else if(g==='re'){const k=window.P90XV?.key;e.remove();W=null;if(k){P90XV.quit();P90XV.open(k)}else location.reload()}else if(g==='cp'){const p=e.querySelector('pre');try{await navigator.clipboard.writeText(p.textContent)}catch{const q=getSelection();q.selectAllChildren(p);document.execCommand('copy');q.removeAllRanges()}v.target.textContent='نُسخ التقرير'}else if(g==='sh'){const T=e.querySelector('pre').textContent;try{if(window.P90N?.on)await P90N.call('Share','share',{title:'Tahaddi 90',text:T});else if(navigator.share)await navigator.share({text:T});else{await navigator.clipboard.writeText(T);v.target.textContent='نُسخ التقرير'}}catch{}}}}
document.head.insertAdjacentHTML('beforeend',`<style>#gdb{position:fixed;inset:auto 0 0;z-index:400;max-height:86vh;overflow:auto;background:#1a2027;color:#fff;border-top:4px solid #f2583e;border-radius:22px 22px 0 0;padding:16px 18px calc(18px + max(var(--sb,0px),env(safe-area-inset-bottom)))}#gdb h2,#gdb p{color:#fff;margin:0 0 8px}#gdb h2{font-size:21px}#gdb pre{white-space:pre-wrap;word-break:break-word;text-align:left;font:12px/1.5 monospace;background:#090a0d;color:#dbe6ea;border-radius:12px;padding:10px;margin:0 0 12px;max-height:46vh;overflow:auto}#gdb div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#gdb button{background:#2d3741;color:#fff;padding:8px 4px;font-size:16px}body:has(#exv:not([hidden])) #pg,body:has(#fl:not([hidden])) #pg{visibility:hidden}</style>`);
window.P90GD={bar,report,log,L,VER,ev,ev1,T,opened:()=>{if(!F.on){F.on=1;Object.assign(F,{n:0,t:0,max:0,l:0,txt:''});requestAnimationFrame(fr)}}};ev('APP_STARTED','',VER);
})();
