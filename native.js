// Bridge between the web code and the phone. Loaded before everything else. On the website it only adds safe storage.
(()=>{
const C=window.Capacitor,on=!!C?.isNativePlatform?.(),P=C?.Plugins||{},os=on?C.getPlatform():'web';
const N=window.P90N={on,os,P,call:(p,m,o)=>P[p]?.[m]?P[p][m](o||{}):Promise.reject(Error(p+' missing'))};
document.documentElement.classList.add('os-'+os);
// ---------- storage: every change is copied to the phone's own storage, and brought back if the web storage is ever cleared ----------
const KEY=/^p90-/,put=Storage.prototype.setItem,del=Storage.prototype.removeItem;
if(on){let w={},t;const flush=()=>{t=0;const a=w;w={};for(const k in a)(a[k]===null?N.call('Preferences','remove',{key:k}):N.call('Preferences','set',{key:k,value:a[k]})).catch(()=>{})},q=(k,v)=>{w[k]=v;t=t||setTimeout(flush,400)};
 Storage.prototype.setItem=function(k,v){put.call(this,k,v);if(this===localStorage&&KEY.test(k))q(k,String(v))};
 Storage.prototype.removeItem=function(k){del.call(this,k);if(this===localStorage&&KEY.test(k))q(k,null)};
 document.addEventListener('visibilitychange',()=>document.hidden&&flush());
 N.flush=flush;
 N.ready=(async()=>{if(localStorage.getItem('p90-data'))return;try{const{keys}=await N.call('Preferences','keys');let n=0;for(const k of keys.filter(k=>KEY.test(k))){const{value}=await N.call('Preferences','get',{key:k});if(value!=null&&localStorage.getItem(k)==null){put.call(localStorage,k,value);n++}}if(n&&localStorage.getItem('p90-data'))location.reload()}catch{}})()}
else{N.ready=Promise.resolve();try{navigator.storage?.persist?.()}catch{}}
if(!on)return;
// ---------- phone buttons at the bottom: if the web view fills the whole screen but no margin was reported, keep the usual space free ----------
if(os==='android'){const fix=()=>{const r=document.documentElement,d=document.createElement('div');d.style.cssText='position:fixed;visibility:hidden;padding:max(var(--safe-area-inset-top,0px),env(safe-area-inset-top,0px)) 0 max(var(--safe-area-inset-bottom,0px),env(safe-area-inset-bottom,0px))';r.append(d);const c=getComputedStyle(d),t=parseFloat(c.paddingTop),b=parseFloat(c.paddingBottom);d.remove();const full=innerHeight>=screen.height-4;r.style.setProperty('--fbb',full&&b<1?'48px':'0px');r.style.setProperty('--fbt',full&&t<1?'32px':'0px')};for(const t of[300,1200,3000])setTimeout(fix,t);addEventListener('resize',()=>setTimeout(fix,200))}
const def=(o,k,v)=>{try{Object.defineProperty(o,k,{value:v,configurable:true})}catch{}};
// ---------- screen stays on during a session ----------
def(navigator,'wakeLock',{request:async()=>{await N.call('KeepAwake','keepAwake');return{release:()=>N.call('KeepAwake','allowSleep').catch(()=>{})}}});
// ---------- vibration ----------
def(navigator,'vibrate',p=>{const a=[].concat(p);let t=0;a.forEach((d,i)=>{if(i%2===0&&d)setTimeout(()=>N.call('Haptics','vibrate',{duration:Math.min(400,d)}).catch(()=>{}),t);t+=d});return true});
// ---------- Arabic voice: Android's web view has none, so the phone's own voice is used ----------
if(!window.speechSynthesis&&P.TextToSpeech){window.SpeechSynthesisUtterance=function(t){this.text=t};def(window,'speechSynthesis',{cancel:()=>N.call('TextToSpeech','stop').catch(()=>{}),speak:u=>N.call('TextToSpeech','speak',{text:u.text,lang:'ar-SA',rate:1,queueStrategy:1}).catch(()=>{}),getVoices:()=>[]})}
// ---------- saving a file means opening the phone's share sheet ----------
const b64=b=>new Promise((y,n)=>{const r=new FileReader;r.onload=()=>y(String(r.result).split(',')[1]);r.onerror=n;r.readAsDataURL(b)});
N.share=async(name,blob,title)=>{const f=await N.call('Filesystem','writeFile',{path:name,data:await b64(blob),directory:'CACHE'});await N.call('Share','share',{title:title||name,files:[f.uri]})};
const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download&&/^(blob|data):/.test(this.href)){const n=this.download;fetch(this.href).then(r=>r.blob()).then(b=>N.share(n,b)).catch(e=>{if(!/cancel/i.test(e?.message||''))alert('تعذر حفظ الملف.')});return}click.call(this)};
})();
