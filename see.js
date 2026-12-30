// Recognises the food in a photo on the phone itself. The picture is compared with descriptions of the foods in the app's list; no server.
{
const V=()=>new URL('vendor/food/',document.baseURI).href,js=u=>new Promise((y,n)=>{const s=document.createElement('script');s.src=u;s.onload=y;s.onerror=()=>n(Error('load '+u));document.head.append(s)});
let P=null,Q=Promise.resolve();const boot=()=>P??=(async()=>{const b=V(),c=await(await fetch(b+'labels2.json')).json();if(!window.ort)await js(b+'ort.wasm.min.js');ort.env.wasm.wasmPaths=b;ort.env.wasm.numThreads=1;const[E,M]=await Promise.all([fetch(b+'labels2.bin').then(r=>r.arrayBuffer()),fetch(b+'food2.bin').then(r=>{if(!r.ok)throw Error('model '+r.status);return r.arrayBuffer()})]);const s=await ort.InferenceSession.create(new Uint8Array(M),{executionProviders:['wasm']});return{c,E:new Float32Array(E),s}})().catch(e=>{P=null;throw e});
async function vec(cv,x,y,w,h){const{c,s}=await boot(),n=c.size,t=document.createElement('canvas');t.width=t.height=n;const g=t.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';if(c.crop){const k=Math.min(w,h);x+=(w-k)/2;y+=(h-k)/2;w=h=k}g.drawImage(cv,x,y,w,h,0,0,n,n);
 const d=g.getImageData(0,0,n,n).data,f=new Float32Array(3*n*n),N=n*n;for(let i=0;i<N;i++)for(let j=0;j<3;j++)f[j*N+i]=(d[4*i+j]/255-c.mean[j])/c.std[j];
 const o=await(Q=Q.catch(()=>{}).then(()=>s.run({pixel_values:new ort.Tensor('float32',f,[1,3,n,n])}))),v=(o.image_embeds||o.pooler_output).data;let l=0;for(const z of v)l+=z*z;l=Math.sqrt(l);return Float32Array.from(v,z=>z/l)}
// best score of each food, highest first
async function rank(v){const{c,E}=await boot(),D=v.length,b=new Map();c.own.forEach((n,i)=>{let q=0;for(let j=0;j<D;j++)q+=v[j]*E[i*D+j];if(!(b.get(n)>=q))b.set(n,q)});return[...b].sort((a,z)=>z[1]-a[1])}
const add=(a,b)=>a.map((x,i)=>x+b[i]);
// how sure the reader is of its first answer, 0 to 1; on test photos it was right 97 times in 100 above SURE and about half the time below
const SURE=.6,sure=async r=>{const{c}=await boot();let s=0;for(const x of r)s+=Math.exp(c.scale*(x[1]-r[0][1]));return 1/s};
window.P90SEE={SURE,async look(cv,step){const W=cv.width,H=cv.height,k=.72;let v=await vec(cv,0,0,W,H);const r0=await rank(v),p0=await sure(r0);if(p0>=.8)return{none:r0[0][0]==='-',p:p0,ok:true,names:r0.filter(x=>x[0]!=='-').map(x=>x[0]).slice(0,8),r:r0};step?.();v=add(v,await vec(cv,W*(1-k)/2,H*(1-k)/2,W*k,H*k));const l=Math.hypot(...v),r=await rank(v.map(x=>x/l)),p=await sure(r);return{none:r[0][0]==='-',p,ok:p>=SURE,names:r.filter(x=>x[0]!=='-').map(x=>x[0]).slice(0,8),r}},
 // other things on the plate: the four corners one by one, only what is seen clearly
 async parts(cv,on=()=>true){const W=cv.width,H=cv.height,o=[],k=.55;for(const[x,y]of[[0,0],[1-k,0],[0,1-k],[1-k,1-k]]){if(!on())return o;const r=await rank(await vec(cv,W*x,H*y,W*k,H*k));if(r[0][0]!=='-'&&!o.includes(r[0][0])&&await sure(r)>=.5)o.push(r[0][0])}return o}};
}
