// The realistic athletes (man, woman with hijab) as a second choice in the exercise screen. The anatomical man stays the first choice and the way back when anything fails.
// The picture is drawn on a hidden WebGL canvas and copied to the canvas of the page, as human.js does, so the watcher, the finger and the layout stay the same.
{
const LS='p90-avatar',WHO={male:'رجل واقعي',female:'امرأة'},
// pose of the app -> clip of the GLB. The other moves come from <who>-mv.bin (tools3d/avatars/moves.py). Machines with moving arms and cables stay with the anatomical man.
MAP={squat:'squat',push:'pushup',walk:'walking',bug:'dead_bug',bird:'bird_dog',plank:'plank',side:'side_plank',lunge:'lunge',bridge:'glute_bridge',climber:'mountain_climber',calf:'calf_raise',ham:'hamstring_stretch',quad:'quad_stretch',sideb:'side_stretch',jack:'jumping_jack',r_run:'running'};
const NO=/^$/;
let who='',T=null,R=null,M=null,job=null,off=0,why='',lv=0,cost=0,n=0,late=0,tm=0,col=true,made=0,freed=0;
try{who=localStorage.getItem(LS)||'';if(!WHO[who])who=''}catch{}
const log=(e,k,m)=>window.P90GD?.ev(e,k,m),can=p=>{const d=window.Demo?.D[p];return!!MAP[p]||!!d&&!d.cab&&!d.gmov&&!d.mov&&!NO.test(p)},ok=p=>can(p)&&!off&&(API.force||!window.Demo?.heavy),say=()=>dispatchEvent(new Event('p90-avatar'));
const fail=(e,ever)=>{why=String(e?.message||e).slice(0,80);console.warn('athlete off:',why);log('ATHLETE_OFF',who,why);if(ever)off=1;who='';free();say()};
function stage(){const t=T,cv=document.createElement('canvas'),r=new t.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});made++;r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=t.PCFShadowMap;r.setPixelRatio(1);const s=new t.Scene();s.add(new t.HemisphereLight(0xe8effa,0x6e625c,1.0));const d=new t.DirectionalLight(0xfff5ec,2.75);d.position.set(-2.5,4.4,3.2);d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.radius=7;d.shadow.normalBias=.02;d.shadow.bias=-.00025;Object.assign(d.shadow.camera,{left:-1.6,right:1.6,top:1.8,bottom:-1.6,near:.5,far:9});s.add(d);const rim=new t.DirectionalLight(0xd2e4ff,4.2);rim.position.set(2.6,2.4,-2.6);s.add(rim);const rm2=new t.DirectionalLight(0xffe6da,2.4);rm2.position.set(-3,1.6,-2.2);s.add(rm2);const g=document.createElement('canvas');g.width=g.height=512;const x=g.getContext('2d'),a=x.createRadialGradient(256,256,0,256,256,256);a.addColorStop(0,'rgba(120,138,160,.62)');a.addColorStop(.45,'rgba(70,84,102,.5)');a.addColorStop(.78,'rgba(30,38,50,.32)');a.addColorStop(1,'rgba(10,12,16,0)');x.fillStyle=a;x.fillRect(0,0,512,512);for(const[l,c]of[[16,'rgba(70,170,255,.10)'],[8,'rgba(90,185,255,.22)'],[2.4,'rgba(190,230,255,.95)']]){x.lineWidth=l;x.strokeStyle=c;x.beginPath();x.arc(256,256,190,0,7);x.stroke()}const gt=new t.CanvasTexture(g);gt.colorSpace=t.SRGBColorSpace;gt.anisotropy=4;const pool=new t.Mesh(new t.PlaneGeometry(1,1),new t.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.renderOrder=-2;s.add(pool);
 const f=new t.Mesh(new t.PlaneGeometry(12,12),new t.ShadowMaterial({opacity:.45,depthWrite:false}));f.position.y=.001;f.renderOrder=-1;f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(R?.cv===cv)fail('context lost')});return{cv,r,s,d,f,pool,cam:new t.PerspectiveCamera(28,1,.1,40)}}
let last=0;setInterval(()=>{if(R&&performance.now()-last>15e3)free()},5e3);
// a small soft shadow where feet and hands meet the floor (idea and lights: review by Codex)
function touch(m){if(!m.touch){m.touch=['LeftFoot','RightFoot','LeftHandMiddle1','RightHandMiddle1'].map((k,i)=>{const mt=new T.ShadowMaterial({transparent:true,depthWrite:false});mt.onBeforeCompile=s=>{s.vertexShader='varying vec2 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=position.xy*2.;');s.fragmentShader='varying vec2 vQ;uniform float opacity;void main(){gl_FragColor=vec4(.055,.045,.06,opacity*max(0.,exp(-4.*dot(vQ,vQ))-.019));}'};const q=new T.Mesh(new T.PlaneGeometry(1,1),mt);q.rotation.x=-Math.PI/2;R.s.add(q);return{q,hand:i>1,b:m.mesh.skeleton.bones.find(b=>b.name.endsWith(k))}})}
 for(const{q,b,hand}of m.touch){q.visible=!!b&&!lv;if(!q.visible)continue;b.getWorldPosition(q.position);const up=Math.max(0,q.position.y-(hand?.035:.1));q.position.y=.002;q.scale.set(hand?.31:.4,hand?.32:.52,1);q.material.opacity=.8*Math.max(0,1-up/.18)}}
// all moves of the app as whole numbers: a table, then for each move the first picture of every bone, the way of the hips and the bones that turn
const MVS={},GEAR={};
const moves=w=>MVS[w]??=(async()=>{const q=await fetch('athlete/'+w+'-mv.bin');if(!q.ok)throw Error('moves '+q.status);const a=await q.arrayBuffer(),l=new DataView(a).getUint32(0,true);return{...JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),d:new Int16Array(a,4+l)}})().catch(e=>{console.warn(e);MVS[w]=null;return null});
const gearOf=()=>GEAR.p??=(async()=>{const q=await fetch('gear.bin');if(!q.ok)throw Error('gear '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n,o=4+l;return{...h,P:new Int16Array(a.slice(o,o+6*n)),I:new Uint16Array(a.slice(o+6*n,o+6*n+2*h.t)),N:new Int8Array(a.slice(o+6*n+2*h.t,o+9*n+2*h.t)),A:new Uint8Array(a.slice(o+9*n+2*h.t,o+10*n+2*h.t))}})().catch(e=>{console.warn(e);GEAR.p=null;return null});
function make(m,p){const v=m.mv,e=v?.m[v.al[p]||p];if(!e)return null;const[o,t,n,mb]=e,d=v.d,B=v.bones.length,b=o/2,tr=[],nm=i=>v.bones[i].replace(/[\[\].:\/]/g,''),tt=new Float32Array(n).map((_,i)=>i/(n-1)*t),q0=b,h0=b+B*4,k0=h0+n*3;
 for(let i=0;i<B;i++){const j=mb.indexOf(i);if(j<0)tr.push(new T.QuaternionKeyframeTrack(nm(i)+'.quaternion',[0],[0,1,2,3].map(c=>d[q0+i*4+c]/32767)));else{const a=new Float32Array(n*4);for(let f=0;f<n;f++)for(let c=0;c<4;c++)a[f*4+c]=d[k0+(f*mb.length+j)*4+c]/32767;tr.push(new T.QuaternionKeyframeTrack(nm(i)+'.quaternion',tt,a))}}
 const h=new Float32Array(n*3);for(let i=0;i<n*3;i++)h[i]=d[h0+i]/8192;tr.push(new T.VectorKeyframeTrack(nm(0)+'.position',tt,h));const c=new T.AnimationClip(p,t,tr);m.clips.set('mv:'+p,c);return c}
async function load(w,me){T??=await import('./athlete/three.js');if(job!==me||who!==w)return;R??=stage();
 // Keep ownership with this request until all four resources are ready.
 const pending=new Set();
 me.release=()=>{for(const dispose of pending)dispose();pending.clear()};
 function own(value,dispose){
  if(job!==me)dispose();else pending.add(dispose);
  return value;
 }
 async function model(){
  const dr=new T.DRACOLoader().setDecoderPath('athlete/draco/').setWorkerLimit(1);
  try{
   const g=await new T.GLTFLoader().setDRACOLoader(dr).loadAsync('athlete/'+w+'.glb');
   return own(g,()=>kill(g.scene));
  }finally{dr.dispose()} // Never terminate a decode because a parallel map failed.
 }
 const mq=Promise.all([moves(w),gearOf()]).catch(()=>[]);const [g,x]=await Promise.all([model(),maps(w,own)]);const[mv,gr]=await mq;
 if(job!==me||who!==w||!R){me.release();return}
 pending.clear();
 drop();const m=M={w,root:g.scene,mix:new T.AnimationMixer(g.scene),clips:new Map(g.animations.map(a=>[a.name,a])),cur:null,p:'',mesh:null,mv,gr,boxes:new Map(),tabs:new Map()};g.scene.traverse(o=>{if(!o.isSkinnedMesh)return;m.mesh=o;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;if(o.material.map)o.material.map.anisotropy=Math.min(4,R.r.capabilities.getMaxAnisotropy())});paint(m,x);R.s.add(g.scene);log('ATHLETE_READY',w,m.clips.size+' clips');cost=n=late=0;say()}
// muscles: <who>-id.png holds the number of the muscle under each point of the picture, <who>-an.webp its fibres (r), borders (g) and where cloth is (b).
// The exercise gives each muscle a colour in a small table; the numbers are mixed after the table, so the borders stay clean.
async function maps(w,own){
 const L=new T.TextureLoader();
 async function q(f,near){
  const t=await L.loadAsync('athlete/'+w+f);
  own(t,()=>t.dispose());
  t.flipY=false;
  if(near){t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false}
  else t.anisotropy=Math.min(4,R?.r.capabilities.getMaxAnisotropy()||1);
  return t;
 }
 return Promise.all([q('-id.png',1),q('-an.webp'),q('-nr.webp')]);
}
function paint(m,[id,an,nr]){const tb=new T.DataTexture(new Uint8Array(256*4),256,1);tb.magFilter=tb.minFilter=T.NearestFilter;const C=document.createElement('canvas');C.width=C.height=512;const c2=C.getContext('2d',{willReadFrequently:true});c2.imageSmoothingEnabled=false;c2.drawImage(id.image,0,0,512,512);const px=c2.getImageData(0,0,512,512).data;m.num=new Uint8Array(512*512).map((_,i)=>px[i*4]);C.width=C.height=1;
 const sf=new T.DataTexture(new Uint8Array(128*128*4),128,128);sf.magFilter=sf.minFilter=T.LinearFilter;m.tb=tb;m.sf=sf;m.tx=[id,an,tb,sf];m.on={value:1};m.sd={value:new T.Vector2(1,1)};const M_=m.mesh.material;M_.normalMap=nr;M_.normalScale.setScalar(m.w==='male'?1.55:1.2);M_.normalScale.y*=-1;M_.onBeforeCompile=s=>{Object.assign(s.uniforms,{musOn:m.on,soft:{value:m.w==='male'?0:1},sdOn:m.sd,tId:{value:id},tAn:{value:an},tTb:{value:tb},tSf:{value:sf}});s.vertexShader='varying float vSd;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSd=position.x;');
 s.fragmentShader='varying float vSd;uniform float musOn,soft;uniform vec2 sdOn;uniform sampler2D tId,tAn,tTb,tSf;vec3 mG=vec3(0.);float inS=1.;\nvec4 mT(vec2 p){return texture2D(tTb,vec2((texture2D(tId,(p+.5)/1024.).r*255.+.5)/256.,.5));}\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec2 p=vMapUv*1024.-.5,i=floor(p),f=p-i;vec3 q=mix(mix(mT(i),mT(i+vec2(1,0)),f.x),mix(mT(i+vec2(0,1)),mT(i+vec2(1,1)),f.x),f.y).rgb;vec3 a=texture2D(tAn,vMapUv).rgb;float cl=smoothstep(.3,.7,a.b),cm=cl;if(!gl_FrontFacing)inS=mix(1.,mix(.12,.85,soft),cl);q=mix(q,texture2D(tSf,vMapUv).rgb,mix(.42,max(soft,.92),cl));q.xy*=sdOn.x*vSd>0.?sdOn.y:1.;q*=musOn;float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),fb=mix(.36+.70*a.r,.72+.28*a.r,cm),se=mix(.16+.94*a.g*a.g,.55+.45*a.g,cm);
diffuseColor.rgb*=mix(1.,mix(.8,.62,soft),cl);{float h=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb*=mix(1.,min(1.,(.034+.22*max(0.,h-.034))/max(h,.001)),cl*soft*(1.-smoothstep(.2,.3,h)));}vec3 c=diffuseColor.rgb*mix(1.,.86+.16*a.g,1.-cl);q=smoothstep(vec3(.025),vec3(.975),q);float v=clamp(fb*se*mix(mix(.80+.6*l,1.02,cl),.30+7.*min(l,.075),cm),0.,1.2);
c=mix(c,min(c,vec3(.07)),cl*max(q.x,q.y)*.8);
vec3 y=mix(c*vec3(1.22,1.02,.55),c+vec3(.045,.027,.0)*fb,cl),o=mix(vec3(.20,.015,.0),vec3(1.,.18,.045),v),e=mix(vec3(.13,.004,.004),vec3(.98,.075,.035),v)*mix(1.,.66,cm);
c=mix(c,y,q.z*mix(.28,mix(.8,.34,soft),cl)*(1.-max(q.x,q.y)));c=mix(c,o,q.y*mix(.74,mix(.40,.60,soft),cl));c=mix(c,e,q.x*mix(.97,mix(.62,.86,soft),cl));diffuseColor.rgb=c;
mG=(vec3(1.,.17,.055)*q.x*v*v*v*.62+vec3(.80,.20,.04)*q.y*v*v*.16)*mix(1.,.26,cm);if(!gl_FrontFacing)mG+=min(c,vec3(.05))*cl*soft*.55;}`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=mG;').replace('#include <opaque_fragment>','outgoingLight*=inS;\n#include <opaque_fragment>')}}
const IDS=()=>{const L=window.ANA?.H?.ids;return L?L.map(e=>e.k):null};
function muscles(m,p){let e=m.tabs.get(p);if(!e){const L=IDS(),r=window.SCI?.role(p),D=new Uint8Array(1024),O=new Uint8Array(128*128*4);if(!L)return;if(r)L.forEach((k,i)=>{const c={p:0,s:1,b:2}[r[k]?.r];if(c!==undefined&&i<68)D[i*4+c]=255});
 // on cloth the colours run softly into each other: the same table, blurred
 const S=128;let A=new Float32Array(S*S),B=new Float32Array(S*S);for(let c=0;c<3;c++){A.fill(0);for(let i=0;i<m.num.length;i++)A[(i>>11)*S+(i>>2&127)]+=D[m.num[i]*4+c]/16;for(let k=0;k<6;k++){const a=k&1?S:1,b=k&1?1:S;for(let y=0;y<S;y++)for(let x=0;x<S;x++)B[y*b+x*a]=(A[y*b+Math.max(0,x-1)*a]+A[y*b+x*a]+A[y*b+Math.min(S-1,x+1)*a])/3;[A,B]=[B,A]}for(let i=0;i<A.length;i++)O[i*4+c]=A[i]}
 e={D,O,sd:window.SCI?.SD[p]};if(m.tabs.size>60)m.tabs.clear();if(r)m.tabs.set(p,e)}m.sd.value.set(e.sd?.[0]??1,e.sd?.[1]??1);m.tb.image.data.set(e.D);m.sf.image.data.set(e.O);m.tb.needsUpdate=m.sf.needsUpdate=true}
// Equipment. Everything is placed in the measures of the app (x forward, y up, z to the right), inside a group that turns and scales it to the athlete; what is held follows the hands of the athlete.
const V3=(a=0,b=0,c=0)=>new T.Vector3(a,b,c),XA=[1,0,0],YA=[0,1,0],ZA=[0,0,1],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nr=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},ad=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],or=(a,n)=>nr(ad(a,n,-(a[0]*n[0]+a[1]*n[1]+a[2]*n[2]))),md=(a,b)=>[0,1,2].map(i=>(a[i]+b[i])/2);
function kit(m){const g=m.kit={W:new T.Group(),L:[],mat:{},geo:{},S:m.mv?.s||(m.w==='male'?1.0809:.965)};g.W.matrixAutoUpdate=false;const S=g.S;g.W.matrix.set(0,0,-S,0,0,S,0,0,S,0,0,0,0,0,0,1);R.s.add(g.W);g.inv=g.W.matrix.clone().invert();const q=m.gr;if(q){const n=q.n,G=g.base=new T.BufferGeometry(),P=new Float32Array(n*3),A=new Float32Array(n*3);for(let i=0;i<n*3;i++)P[i]=q.P[i]/12000;for(let i=0;i<n;i++)A[i*3]=A[i*3+1]=A[i*3+2]=.3+.7*Math.pow(q.A[i]/255,.7);G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(q.N,3,true));G.setAttribute('color',new T.BufferAttribute(A,3))}
 g.rod=new T.CylinderGeometry(1,1,1,14);g.mt=k=>g.mat[k]??=(()=>{const v=Array.isArray(q?.mat[k])?q.mat[k]:null,c=v?v.slice(0,3):k.split(',').map(x=>Math.pow(+x,2.2)),t=new T.MeshStandardMaterial({roughness:v?Math.max(.3,v[3]):.55,metalness:v?v[4]*.25:0,vertexColors:!!v});t.color.setRGB(...(k==='wood'?c.map(x=>x*.45):c));return t})();return g}
const part=(g,n)=>g.geo[n]??=g.gr.parts[n].map(([mt,a,c])=>{const G=new T.BufferGeometry();for(const k of['position','normal','color'])G.setAttribute(k,g.base.getAttribute(k));G.setIndex(new T.BufferAttribute(g.gr.I.subarray(a,a+c),1));return[mt,G]});
function put(g,i,key,mk,M){let o=g.L[i];if(o?.userData.k!==key){if(o)g.W.remove(o);o=g.L[i]=mk();o.userData.k=key;o.matrixAutoUpdate=false;o.traverse(x=>{if(x.isMesh){x.castShadow=x.receiveShadow=true;x.frustumCulled=false}});g.W.add(o)}o.matrix.copy(M);o.visible=true}
const UA=new Float32Array(3);
function props(m,p,yaw){const d=Demo.D[p],need=d.bell||d.towel||d.band||d.bar||d.kb||d.gear||d.rods||d.chair;let g=m.kit;if(!need){if(g)g.W.visible=false;return}g??=kit(m);g.gr=m.gr;g.W.visible=true;const GR=m.gr;m.root.updateMatrixWorld(true);
 const bn=m.bn??={},B=n=>bn[n]??=m.mesh.skeleton.bones.find(b=>b.name.endsWith(n)),at=n=>{const v=V3();B(n).getWorldPosition(v);v.applyMatrix4(g.inv);return[v.x,v.y,v.z]};
 // the hand: the place inside the closed fingers and the direction of what it holds
 const hd=s=>{const a=at(s+'HandMiddle1'),b=at(s+'HandMiddle3'),i=at(s+'HandIndex1'),l=at(s+'HandPinky1');return{o:md(a,b),v:nr(ad(l,i,-1)),w:at(s+'Hand')}},H=[hd('Right'),hd('Left')],gr=[H[0].o,H[1].o];let n=0;const M=new T.Matrix4();
 const item=(k,o=[0,0,0],q={})=>{if(!GR?.parts[k])return;const s=q.s||[1,1,1];let{x,y,z}=q;if(z&&!x&&!y){z=nr(z);x=or(Math.abs(z[0])>.9?YA:XA,z);y=cr(z,x)}else if(y&&!x&&!z){y=nr(y);z=or(Math.abs(y[2])>.9?XA:ZA,y);x=cr(y,z)}else{x=nr(x||XA);y=nr(y||YA);z=nr(z||ZA)}M.set(x[0]*s[0],y[0]*s[1],z[0]*s[2],o[0],x[1]*s[0],y[1]*s[1],z[1]*s[2],o[1],x[2]*s[0],y[2]*s[1],z[2]*s[2],o[2],0,0,0,1);put(g,n++,k,()=>{const G=new T.Group();for(const[mt,ge]of part(g,k))G.add(new T.Mesh(ge,g.mt(mt)));return G},M)},
 rod=(a,b,r,c)=>{const v=ad(b,a,-1),l=Math.hypot(...v)||.001,y=nr(v),x=or(Math.abs(y[0])>.9?ZA:XA,y),z=cr(x,y),o=md(a,b);M.set(x[0]*r,y[0]*l,z[0]*r,o[0],x[1]*r,y[1]*l,z[1]*r,o[1],x[2]*r,y[2]*l,z[2]*r,o[2],0,0,0,1);const k=(c||[.5,.5,.5]).join();put(g,n++,k,()=>new T.Mesh(g.rod,g.mt(k)),M)},
 bell=(o,z)=>item('db',o,{z}),ps=v=>typeof v[0]==='string'?!(v[0]==='wall'&&Math.sin(yaw)*(v[2]?-1:1)>.03)&&item(...v):rod(...v);
 if(d.bell==='L')bell(gr[0],H[0].v);if(d.bell==='R')bell(gr[1],H[1].v);if(d.bell==='LR'){bell(gr[0],H[0].v);bell(gr[1],H[1].v)}if(d.bell==='2')bell(md(gr[0],gr[1]),YA);
 if(d.towel)rod(gr[0],gr[1],.017,[.9,.92,.92]);
 if(d.band){const an=s=>/walk|kick/.test(p)?ad(at(s+'Foot'),[0,.07,0]):ad(md(at(s+'Foot'),at(s+'ToeBase')),[0,-.045,0]),P={hl:gr[0],hr:gr[1],fl:an('Right'),fr:an('Left')};for(const[a,b]of d.band)rod(P[a]||a,P[b]||b,.0075,[.93,.62,.1]);for(const q of[0,1])if(d.band.some(x=>x.includes(q?'hr':'hl')))item('han',gr[q],{z:H[q].v,s:[.8,.8,.95]})}
 if(d.bar){const h=md(gr[0],gr[1]),nk=at('Neck'),s2=at('Spine2'),up=nr(ad(nk,s2,-1)),sh=nr(ad(at('LeftArm'),at('RightArm'),-1)),fw=cr(up,sh),c=d.bar==='s'?ad(ad(nk,fw,-.085),up,-.03):d.bar==='f'?ad(ad(nk,fw,.115),up,-.05):d.bar==='p'?ad(at('Hips'),fw,.14):h,R0=d.pl||.19;item('bar',c);for(const q of[-1,1]){item('platek',ad(c,ZA,q*.684),{s:[R0,R0,1]});item('plater',ad(c,ZA,q*.729),{s:[R0*.8,R0*.8,1]})}}
 if(d.kb){const h=d.kb==='R'?gr[1]:d.kb==='L'?gr[0]:md(gr[0],gr[1]),s2=at('Spine2'),q=nr(ad([0,-1,0],[h[0]-s2[0],0,0],d.kbk||0)),z=or(ZA,q),y=q.map(v=>-v);item('kb',h,{y,z,x:cr(y,z)})}
 for(const v of GR&&d.gear||d.rods||[])ps(v);
 if(d.chair)item('stool',[d.chair[0]+.01,0,.17],{s:[1,d.chair[1]+.027,1]});
 for(let i=n;i<g.L.length;i++)g.L[i].visible=false}
// the room the whole movement needs, from the places of all bones over the clip, so that hands and feet never leave the picture
function room(m){const v=new T.Vector3(),B=m.bones??=(()=>{const L=[];m.root.traverse(o=>o.isBone&&L.push(o));return L})();let a=[9,9,9],b=[-9,-9,-9];const P=[];for(let i=0;i<12;i++){m.cur.time=m.len*i/12;m.mix.update(0);m.root.updateMatrixWorld(true);for(const o of B){const p=o.getWorldPosition(v),h=/Head/.test(o.name)?.17:.07;P.push([p.x,p.z,h]);[p.x,p.y,p.z].forEach((q,j)=>{a[j]=Math.min(a[j],q-h);b[j]=Math.max(b[j],q+h)})}}
 a[1]=Math.min(0,Math.max(a[1],-.02));const x=(a[0]+b[0])/2,z=(a[2]+b[2])/2;return{x,z,y:(a[1]+b[1])/2,h:(b[1]-a[1])/2+.03,r:Math.max(...P.map(q=>Math.hypot(q[0]-x,q[1]-z)+q[2]))}}
function kill(o){o?.traverse(q=>{if(!q.isMesh)return;q.geometry.dispose();for(const t of Object.values(q.material))t?.isTexture&&(t.dispose(),t.source?.data?.close?.());q.material.dispose();q.skeleton?.dispose()})}
function drop(){if(!M)return;if(M.kit){const g=M.kit;R?.s.remove(g.W);for(const k in g.geo)for(const[,x]of g.geo[k])x.dispose();for(const k in g.mat)g.mat[k].dispose();g.base?.dispose();g.rod.dispose()}for(const{q}of M.touch||[]){R?.s.remove(q);kill(q)}for(const t of M.tx||[])t.dispose();M.mix.stopAllAction();M.mix.uncacheRoot(M.root);R?.s.remove(M.root);kill(M.root);M=null}
const cancel=()=>{clearTimeout(job?.tm);job?.release?.();job=null};
function free(){cancel();clearTimeout(tm);tm=0;drop();if(R){const q=R;R=null;for(const o of[q.f,q.pool]){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}q.d.dispose();q.s.clear();q.r.dispose();q.r.forceContextLoss();q.cv.width=q.cv.height=1;freed++}job=null}
// returns true when the athlete was drawn; otherwise the caller draws the anatomical man
function draw(...a){try{return paintOne(...a)}catch(e){fail(e);return false}}
function paintOne(c,p,t,o={}){if(!who||!ok(p))return false;clearTimeout(tm);tm=0;last=performance.now();if(!M||M.w!==who){const w=who;if(job?.w!==w){cancel();const me=job={w};me.tm=setTimeout(()=>{if(job===me)fail('load timeout')},3e4);load(w,me).catch(e=>{if(job===me&&who===w)fail(e,/import|module/i.test(e?.message))}).finally(()=>{clearTimeout(me.tm);if(job===me)job=null})}return false}
 const m=M,w=c.clientWidth,h=c.clientHeight;if(!w||!h)return true;if(m.p!==p){const a=m.clips.get(MAP[p])||m.clips.get('mv:'+p)||make(m,p);if(!a)return false;m.cur?.stop();m.cur=m.mix.clipAction(a);m.cur.play();m.p=p;m.len=a.duration;m.box=m.boxes.get(p);if(!m.box)m.boxes.set(p,m.box=room(m));muscles(m,p)}
 const q0=performance.now(),k=Math.min(lv?1.25:2.5,devicePixelRatio||1,Math.sqrt((lv?5e5:16e5)/(w*h))),W=Math.round(w*k),H=Math.round(h*k),{r,cv,s,cam}=R;if(c.width!==W||c.height!==H){c.width=W;c.height=H}if(cv.width!==W||cv.height!==H)r.setSize(W,H,false);if(r.shadowMap.enabled===!!lv){r.shadowMap.enabled=!lv;R.d.castShadow=!lv;s.traverse(x=>x.material&&(x.material.needsUpdate=true))}
 m.cur.time=((t%m.len)+m.len)%m.len;m.mix.update(0);props(m,p,o.yaw??Demo.D[p].yaw);m.on.value=col&&!o.plain?1:0;
 const b=m.box,yaw=(o.yaw??Demo.D[p].yaw)-Math.PI/2,e=Math.max(.03,Math.min(1.2,o.pitch??.2)),z=Math.max(1,o.zoom||1),tn=Math.tan(cam.fov*Math.PI/360),D=(Math.max((b.h*Math.cos(e)+b.r*Math.sin(e))/tn,b.r/tn/(w/h))+b.r*.35)/z,y=b.y+(o.lift||0)*b.h*(1-1/z);cam.aspect=w/h;cam.position.set(b.x+D*Math.cos(e)*Math.sin(yaw),y+D*Math.sin(e),b.z+D*Math.cos(e)*Math.cos(yaw));cam.lookAt(b.x,y,b.z);cam.updateProjectionMatrix();touch(m);R.pool.position.set(b.x,0,b.z);R.pool.scale.setScalar(b.r*2.7);r.render(s,cam);
 const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.drawImage(cv,0,0);n++;
 // the real time of a picture, now and then: first the light way, then back to the anatomical man
 if(n<8||n%12===0){const g=r.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));const ms=performance.now()-q0;if(n>2){cost=cost?cost*.6+ms*.4:ms;late=cost>60?late+1:0;if(ms>700&&!API.force){fail('too slow '+Math.round(ms)+' ms',1);return false}if(late>3&&!API.force){late=0;cost=0;n=0;if(!lv){lv=1;log('ATHLETE_LIGHT',who,Math.round(ms)+' ms')}else{fail('too slow '+Math.round(ms)+' ms',1);return false}}}}return true}
let choiceVersion=0;const set=w=>{choiceVersion++;if(w!==who)cancel();who=WHO[w]?w:'';try{localStorage.setItem(LS,who)}catch{}why='';if(!who)free();say()};
// for a while only: another figure without changing what the person chose (pelvis.js)
const show=w=>{if(w!==who)cancel();who=WHO[w]?w:'';why='';if(!who)free();say()};
// The programme for women is shown by the woman. Only a change of the programme changes the figure; what is chosen by hand in the exercise screen stays until then.
const sexOf=()=>{try{const a=JSON.parse(localStorage.getItem('p90-data')||'{}');return a.tr?.p?.sex||a.pr?.p?.sex||''}catch{return''}},follow=x=>{const s=x||sexOf();let l='';try{l=localStorage.getItem(LS+'-sex')||''}catch{}globalThis.document?.querySelectorAll?.('img[src^="card-body-"]').forEach(i=>{const u='card-body-'+(s==='f'?'f':'m')+'.webp';if(i.getAttribute('src')!==u)i.src=u});if(!s||s===l)return;try{localStorage.setItem(LS+'-sex',s)}catch{}if(s==='f')set('female');else if(who==='female')set('')};
follow();window.addEventListener?.('click',e=>{const x=e.target.closest?.('[data-wm]')?.dataset.wm?.[0];setTimeout(()=>follow(x),60)},true);
const API=window.P90AV={WHO,MAP,ok,can,follow,draw,set,show,free,missing:p=>!!M&&M.w===who&&can(p)&&!MAP[p]&&!M.mv?.m[M.mv.al[p]||p],rest:()=>{clearTimeout(tm);tm=setTimeout(free,15e3)},get choiceVersion(){return choiceVersion},get who(){return who},get ready(){return!!M&&M.w===who},get why(){return why},get col(){return col},set col(v){col=!!v},force:0,get info(){return{who,made,freed,live:made-freed,light:lv,ms:Math.round(cost),tri:R?.r.info.render.triangles||0,geo:R?.r.info.memory.geometries||0,tex:R?.r.info.memory.textures||0,off,why}},get dbg(){return{M,R}}};
}
