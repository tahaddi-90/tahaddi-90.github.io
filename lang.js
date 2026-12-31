// Four languages. The app is written in Arabic; with another language every text is exchanged the moment it reaches the screen (lang/keys.js: Arabic sentences, lang/en.js, fr.js, es.js: the same order).
// The code of the pages goes on reading its own Arabic text (textContent), and speech, notices, dialogs, dates and drawn pictures go through the same door. Made by handoff/i18n/build.py.
(()=>{
const LS=['ar','en','fr','es'],AR=/[\u0600-\u06ff]/,me=document.currentScript?.src||'',q=me.includes('?')?me.slice(me.indexOf('?')):'';
const get=()=>{try{const l=localStorage.getItem('p90-lang');if(LS.includes(l))return l;
 // the first time: the language of the phone. Who already uses the app stays with Arabic until they choose
 if(!localStorage.getItem('p90-intro')&&!localStorage.getItem('p90-film')&&!localStorage.getItem('p90-data')){const w=(navigator.languages||[navigator.language]).map(x=>String(x).slice(0,2).toLowerCase()).find(x=>LS.includes(x));if(w){localStorage.setItem('p90-lang',w);return w}}return'ar'}catch{return'ar'}},lg=get(),D=new Map,C=new Map,miss=new Set;
const PRE=[],W=[[/^نموذج ثلاثي الأبعاد يؤدي (.+)$/,{en:'3D model doing $1',fr:'Modèle 3D qui effectue $1',es:'Modelo 3D haciendo $1'}],[/^تذكير (.+)$/,{en:'Reminder: $1',fr:'Rappel : $1',es:'Recordatorio: $1'}],[/^كل تمارين واختبارات (.+)$/,{en:'All exercises and tests: $1',fr:'Tous les exercices et tests : $1',es:'Todos los ejercicios y pruebas: $1'}],[/^(.+)، لكل جهة$/,{en:'$1, each side',fr:'$1, de chaque côté',es:'$1, por lado'}]];
const NUM=/\d+([.,:]\d+)*/g,pun=t=>t.replace(/؟/g,lg==='fr'?' ?':'?').replace(/،/g,',').replace(/؛/g,';').replace(/٪/g,'%').replace(/ +\?/g,lg==='fr'?' ?':'?');
// texts with parts written by the code (§): the parts are exchanged by themselves
let PT=null;const esc=x=>x.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');
const pats=()=>PT||(PT=[...D].filter(([k])=>k.includes('§')).map(([k,v])=>{const lit=k.split(/[§#]/).sort((a,b)=>b.length-a.length)[0].trim();return{v,lit,n:k.replace(/[§#]/g,'').length,o:[...k.matchAll(/[§#]/g)].map(x=>x[0]),r:new RegExp('^'+esc(k).replace(/#/g,'(\\d+(?:[.,:]\\d+)*)').replace(/§/g,'(.*?)')+'$')}}).filter(x=>x.lit.length>2).sort((a,b)=>b.n-a.n));
const part=(s,d)=>{for(const p of pats()){if(!s.includes(p.lit))continue;const m=s.match(p.r);if(!m)continue;const A=[],B=[];let ok=1;p.o.forEach((c,i)=>{if(!ok)return;const t=m[i+1];if(c==='#')return A.push(t);const v=tr1(t,d+2);v==null?ok=0:B.push(AR.test(t)?low(v):v)});if(ok){let a=0,b=0;return p.v.replace(/[#§]/g,c=>(c==='#'?A[a++]:B[b++])??'')}}return null};
const fill=(v,N)=>{let i=0;return v.replace(/#/g,()=>N[i++]??'')};
const find=s=>{const N=[],k=s.replace(NUM,x=>(N.push(x),'#')),v=D.get(s)??D.get(k);return v==null?null:fill(v,N)};
const low=t=>/^\p{Lu}[\p{Ll}\s’']/u.test(t)&&!/^(I |I’|InBody|Kegel|Tahaddi|Google|Android|Health|Dr|YouTube|Achill|GPS|Nordic|Roman|Copenhag|Tunis)/.test(t)?t[0].toLowerCase()+t.slice(1):t;
const CUT=[/((?<=[.؟!])\s+)/,/((?<=[.؟!:؛…])\s+)/,/(\s+[+•·|=←→–—-]\s+|\s*[•·|]\s*)/,/(\s*\((?=[^)]*\))|\)\s*)/,/(\s*[«»]\s*)/,/(،\s*)/,/(\s*\/\s*)/];
// one text without spaces around it; null when a part of it is not known
const one=(s,d=0)=>{if(!AR.test(s))return pun(s);let v=find(s);if(v!=null)return v;
 const m=s.match(/^([\s.:،؛!؟«»()…"✓✕×+–-]*)([\s\S]*?)([\s.:،؛!؟«»()…"✓✕×+–-]*)$/);if(m[1]||m[3]){for(const[a,b,c]of[[m[1],m[2],m[3]],['',m[1]+m[2],m[3]]]){let e=c,x=b;while(1){v=find(x);if(v!=null)return pun(a)+(e&&/[.?!]$/.test(v)?v.replace(/\s*[.?!]$/,''):v)+pun(e);if(!e)break;x+=e[0];e=e.slice(1)}}}
 if(d>5)return null;for(const[r,o]of W){const g=s.match(r);if(g){const x=one(g[1],d+1);if(x!=null)return o[lg].replace('$1',()=>low(x))}}
 if(d<4){let x=part(s,d);if(x!=null)return x;const e=s.match(/^(.*\S)\s*([.؟!:])$/);if(e&&(x=part(e[1],d))!=null)return x.replace(/\s*[.?!]$/,'')+pun(e[2])}
 let best=null;for(const r of CUT){const p=s.split(r);if(p.filter(x=>x&&x.trim()).length<2)continue;let bad=0,good=0;const comma=r===CUT[5],o=p.map((x,i)=>{if(!x)return'';if(i%2)return pun(x);const y=tr1(x,d+1);if(y==null){bad++;return x}if(AR.test(x))good++;return comma&&i&&AR.test(x)?low(y):y});if(!bad)return o.join('');if(good&&(r===CUT[0]||r===CUT[1])&&!best)best=o.join('')}
 // "و" joins two known texts
 if(d<4){const i=[...s.matchAll(/ و/g)].map(x=>x.index);for(const k of i){const a=one(s.slice(0,k),6),b=a!=null?one(s.slice(k+2),6):null;if(b!=null)return a+{en:' and ',fr:' et ',es:' y '}[lg]+low(b)}
  const n=s.match(/^(.*\S)\s+([\d.,:%×+-]+)$/)||null;if(n){const a=one(n[1],6);if(a!=null)return a+' '+n[2]}const f=s.match(/^([\d.,:%×+-]+)\s+(.*)$/);if(f){const a=one(f[2],6);if(a!=null)return f[1]+' '+low(a)}}
 if(best&&!d)return best;return null};
const tr1=(t,d)=>{const m=String(t).match(/^(\s*)([\s\S]*?)(\s*)$/),v=one(m[2].replace(/\s+/g,' '),d);return v==null?null:m[1]+v+m[3]};
const tr=t=>{if(lg==='ar')return t==null?t:ara(t);if(t==null||!AR.test(t)||String(t).trim()==='العربية')return t;let v=C.get(t);if(v===undefined){v=tr1(t,0);if(v==null||AR.test(v)){miss.add(String(t).trim().replace(/\s+/g,' '));v??=t}if(C.size>9000)C.clear();C.set(t,v)}return v};
// ---------- Arabic: the counted word agrees with its number (3 دقائق, 11 دقيقة, 21 يوماً, مرتين), whatever part of the app wrote the text
const NW=[['دقيقة','دقائق'],['ثانية','ثوانٍ','ثواني','ثوان'],['ساعة','ساعات'],['مرة','مرات'],['حصة','حصص'],['مجموعة','مجموعات'],['جولة','جولات'],['سعرة','سعرات'],['خطوة','خطوات'],['وجبة','وجبات'],['نقطة','نقاط'],['يوم','أيام'],['أسبوع','أسابيع'],['شهر','أشهر'],['تكرار','تكرارات'],['تمرين','تمارين']],NF=new Map;
for(const[o,p,...x]of NW){const f=o.endsWith('ة'),w={o,p,a:f?o:o+'اً',one:o+(f?' واحدة':' واحد'),n2:f?o.slice(0,-1)+'تان':o+'ان',a2:f?o.slice(0,-1)+'تين':o+'ين'};for(const y of[o,p,w.a,...x])NF.set(y,w)}
const NR=new RegExp('(^|[^\\d.,:/×–-])(\\d{1,6}) ('+[...NF.keys()].sort((a,b)=>b.length-a.length).join('|')+')(?![\u0621-\u0652])','g'),GEN=/(^|[\s(،])(و?(من|إلى|في|بعد|قبل|نحو|آخر|أول|كل|كرر|كررها|زد|أنقص|على|عن|حتى|خلال|مدة|كرّر|أكملت|أنجزت|مشيت|بقيت))\s$/,ORD=/(اليوم|الأسبوع|الجولة|المجموعة|الحصة|المرحلة|الشهر|التمرين|الدرجة|المستوى|رقم)\s$/;
const ara=t=>{if(!/\d [\u0621-\u064a]/.test(t))return t;return String(t).replace(NR,(m,b,n,x,i,s)=>{const q=s.slice(0,i)+b;if(ORD.test(q))return m;const w=NF.get(x),v=+n,r=v%100;if(!v)return m;if(v===1)return b+w.one;if(v===2)return b+(GEN.test(q)?w.a2:w.n2);return b+n+' '+(r>2&&r<11?w.p:r>10?w.a:r?x:w.o)})};
window.P90L={ara,lg,LS,miss,tr:(t,l)=>!l||l===lg?tr(t):t,set(l){if(!LS.includes(l))return;try{localStorage.setItem('p90-lang',l);const o=JSON.parse(localStorage.getItem('p90-ft')||'null');if(window.P90FT)P90FT.lang(l);else if(o){o.lg=l;localStorage.setItem('p90-ft',JSON.stringify(o))}}catch{}if(l!==lg){const g=()=>location.reload();window.P90N?.flush?.();setTimeout(g,window.P90N?.on?500:30)}}};
// the welcome tour keeps its own choice of language: the app follows when it closes
document.addEventListener('close',e=>{if(e.target.id==='tour'&&get()!==lg)P90L.set(get())},true);
const ar=lg==='ar',R=document.documentElement;
if(!ar){window.P90LD=(k,v)=>{k.forEach((x,i)=>v[i]&&D.set(x,v[i]));PT=null};
document.write(`<script src="lang/keys.js${q}"><\/script><script src="lang/${lg}.js${q}"><\/script>`);
R.lang=lg;R.dir='ltr'}
// ---------- the screen
const O=new WeakMap,AT=['aria-label','placeholder','title','alt','label'],own=n=>n.closest?.('[data-raw],textarea,script,style,[lang]:not(html)');
const text=n=>{const s=n.data,o=O.get(n);if(o&&o.o===s||!AR.test(s))return;const p=n.parentNode;if(p&&own(p))return;const v=tr(s);if(v!==s){O.set(n,{a:s,o:v});n.data=v}};
const attr=(e,k)=>{const s=e.getAttribute(k);if(s&&AR.test(s)&&!own(e)){const v=tr(s);if(v!==s)e.setAttribute(k,v)}};
const scan=n=>{if(n.nodeType===3)return text(n);if(n.nodeType!==1)return;for(const k of AT)if(n.hasAttribute(k))attr(n,k);if(!ar&&n.getAttribute('dir')==='rtl')n.setAttribute('dir','ltr');for(let c=n.firstChild;c;c=c.nextSibling)scan(c)};
new MutationObserver(L=>{for(const m of L)if(m.type==='childList')m.addedNodes.forEach(scan);else if(m.type==='characterData')text(m.target);else m.attributeName==='dir'?m.target!==R&&scan(m.target):attr(m.target,m.attributeName)}).observe(document,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:[...AT,'dir']});
// the pages read back what they wrote
const G=Object.getOwnPropertyDescriptor(Node.prototype,'textContent'),src=n=>{if(n.nodeType===3){const o=O.get(n);return o&&o.o===n.data?o.a:n.data}let s='';for(let c=n.firstChild;c;c=c.nextSibling)if(c.nodeType===1||c.nodeType===3)s+=src(c);return s};
Object.defineProperty(Node.prototype,'textContent',{...G,get(){return this.nodeType===1||this.nodeType===3||this.nodeType===11?src(this):G.get.call(this)}});
// ---------- dates (the Arabic ones stay as they are), dialogs, drawn text, notices, shared texts
const LOC={en:'en-GB',fr:'fr-FR',es:'es-ES'}[lg],loc=l=>/^ar/.test(String(l||'ar'))?LOC:l;if(!ar)for(const k of['toLocaleDateString','toLocaleTimeString','toLocaleString']){const f=Date.prototype[k];Date.prototype[k]=function(l,o){return f.call(this,loc(l),o)}}
for(const k of['confirm','alert','prompt']){const f=window[k].bind(window);window[k]=(t,...a)=>f(tr(t),...a)}
const X=CanvasRenderingContext2D.prototype;for(const k of['fillText','strokeText','measureText']){const f=X[k];X[k]=function(t,...a){return f.call(this,tr(t),...a)}}
const N=window.P90N;if(N){const f=N.call,deep=o=>typeof o==='string'?tr(o):Array.isArray(o)?o.map(deep):o&&typeof o==='object'&&o.constructor===Object?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,/^(title|body|text|largeBody|summaryText|name|description|dialogTitle|notifications|inboxList)$/.test(k)?deep(v):v])):o;N.call=(p,m,o)=>f(p,m,/^(LocalNotifications|Share)$/.test(p)?deep(o):o)}
})();
