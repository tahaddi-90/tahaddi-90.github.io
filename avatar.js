// The realistic athletes (man, woman with hijab) as a second choice in the exercise screen. The anatomical man stays the first choice and the way back when anything fails.
// The picture is drawn on a hidden WebGL canvas and copied to the canvas of the page, as human.js does, so the watcher, the finger and the layout stay the same.
{
const LS='p90-avatar',WHO={male:'رجل واقعي',female:'امرأة'},
// pose of the app -> clip of the GLB. Every other exercise is shown by the anatomical man.
MAP={squat:'squat',push:'pushup',walk:'walking',bug:'dead_bug',bird:'bird_dog',plank:'plank',side:'side_plank',lunge:'lunge',bridge:'glute_bridge',climber:'mountain_climber',calf:'calf_raise',ham:'hamstring_stretch',quad:'quad_stretch',sideb:'side_stretch',jack:'jumping_jack',r_run:'running'};
let who='',T=null,R=null,M=null,job=null,off=0,why='',lv=0,cost=0,n=0,late=0,tm=0,col=true,made=0,freed=0;
try{who=localStorage.getItem(LS)||'';if(!WHO[who])who=''}catch{}
const log=(e,k,m)=>window.P90GD?.ev(e,k,m),ok=p=>!!MAP[p]&&!off&&(API.force||!window.Demo?.heavy),say=()=>dispatchEvent(new Event('p90-avatar'));
const fail=(e,ever)=>{why=String(e?.message||e).slice(0,80);console.warn('athlete off:',why);log('ATHLETE_OFF',who,why);if(ever)off=1;who='';free();say()};
function stage(){const t=T,cv=document.createElement('canvas'),r=new t.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});made++;r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=t.PCFShadowMap;r.setPixelRatio(1);const s=new t.Scene();s.add(new t.HemisphereLight(0xe8effa,0x6e625c,1.0));const d=new t.DirectionalLight(0xfff5ec,2.75);d.position.set(-2.5,4.4,3.2);d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.radius=7;d.shadow.normalBias=.02;d.shadow.bias=-.00025;Object.assign(d.shadow.camera,{left:-1.6,right:1.6,top:1.8,bottom:-1.6,near:.5,far:9});s.add(d);const rim=new t.DirectionalLight(0xd2e4ff,4.2);rim.position.set(2.6,2.4,-2.6);s.add(rim);const rm2=new t.DirectionalLight(0xffe6da,2.4);rm2.position.set(-3,1.6,-2.2);s.add(rm2);const g=document.createElement('canvas');g.width=g.height=512;const x=g.getContext('2d'),a=x.createRadialGradient(256,256,0,256,256,256);a.addColorStop(0,'rgba(120,138,160,.62)');a.addColorStop(.45,'rgba(70,84,102,.5)');a.addColorStop(.78,'rgba(30,38,50,.32)');a.addColorStop(1,'rgba(10,12,16,0)');x.fillStyle=a;x.fillRect(0,0,512,512);for(const[l,c]of[[16,'rgba(70,170,255,.10)'],[8,'rgba(90,185,255,.22)'],[2.4,'rgba(190,230,255,.95)']]){x.lineWidth=l;x.strokeStyle=c;x.beginPath();x.arc(256,256,190,0,7);x.stroke()}const gt=new t.CanvasTexture(g);gt.colorSpace=t.SRGBColorSpace;gt.anisotropy=4;const pool=new t.Mesh(new t.PlaneGeometry(1,1),new t.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.renderOrder=-2;s.add(pool);
 const f=new t.Mesh(new t.PlaneGeometry(12,12),new t.ShadowMaterial({opacity:.45,depthWrite:false}));f.position.y=.001;f.renderOrder=-1;f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(R?.cv===cv)fail('context lost')});return{cv,r,s,d,f,pool,cam:new t.PerspectiveCamera(28,1,.1,40)}}
let last=0;setInterval(()=>{if(R&&performance.now()-last>15e3)free()},5e3);
// a small soft shadow where feet and hands meet the floor (idea and lights: review by Codex)
function touch(m){if(!m.touch){m.touch=['LeftFoot','RightFoot','LeftHandMiddle1','RightHandMiddle1'].map((k,i)=>{const mt=new T.ShadowMaterial({transparent:true,depthWrite:false});mt.onBeforeCompile=s=>{s.vertexShader='varying vec2 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=position.xy*2.;');s.fragmentShader='varying vec2 vQ;uniform float opacity;void main(){gl_FragColor=vec4(.055,.045,.06,opacity*max(0.,exp(-4.*dot(vQ,vQ))-.019));}'};const q=new T.Mesh(new T.PlaneGeometry(1,1),mt);q.rotation.x=-Math.PI/2;R.s.add(q);return{q,hand:i>1,b:m.mesh.skeleton.bones.find(b=>b.name.endsWith(k))}})}
 for(const{q,b,hand}of m.touch){q.visible=!!b&&!lv;if(!q.visible)continue;b.getWorldPosition(q.position);const up=Math.max(0,q.position.y-(hand?.035:.1));q.position.y=.002;q.scale.set(hand?.31:.4,hand?.32:.52,1);q.material.opacity=.8*Math.max(0,1-up/.18)}}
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
 const [g,x]=await Promise.all([model(),maps(w,own)]);
 if(job!==me||who!==w||!R){me.release();return}
 pending.clear();
 drop();const m=M={w,root:g.scene,mix:new T.AnimationMixer(g.scene),clips:new Map(g.animations.map(a=>[a.name,a])),cur:null,p:'',mesh:null};g.scene.traverse(o=>{if(!o.isSkinnedMesh)return;m.mesh=o;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;if(o.material.map)o.material.map.anisotropy=Math.min(4,R.r.capabilities.getMaxAnisotropy())});paint(m,x);R.s.add(g.scene);log('ATHLETE_READY',w,m.clips.size+' clips');cost=n=late=0;say()}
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
 const sf=new T.DataTexture(new Uint8Array(512*512*4),512,512);sf.magFilter=sf.minFilter=T.LinearFilter;m.tb=tb;m.sf=sf;m.tx=[id,an,tb,sf];m.on={value:1};m.sd={value:new T.Vector2(1,1)};const M_=m.mesh.material;M_.normalMap=nr;M_.normalScale.setScalar(m.w==='male'?1.55:1.2);M_.normalScale.y*=-1;M_.onBeforeCompile=s=>{Object.assign(s.uniforms,{musOn:m.on,soft:{value:m.w==='male'?0:1},sdOn:m.sd,tId:{value:id},tAn:{value:an},tTb:{value:tb},tSf:{value:sf}});s.vertexShader='varying float vSd;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSd=position.x;');
 s.fragmentShader='varying float vSd;uniform float musOn,soft;uniform vec2 sdOn;uniform sampler2D tId,tAn,tTb,tSf;vec3 mG=vec3(0.);float inS=1.;\nvec4 mT(vec2 p){return texture2D(tTb,vec2((texture2D(tId,(p+.5)/1024.).r*255.+.5)/256.,.5));}\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec2 p=vMapUv*1024.-.5,i=floor(p),f=p-i;vec3 q=mix(mix(mT(i),mT(i+vec2(1,0)),f.x),mix(mT(i+vec2(0,1)),mT(i+vec2(1,1)),f.x),f.y).rgb;vec3 a=texture2D(tAn,vMapUv).rgb;float cl=smoothstep(.3,.7,a.b),cm=cl;if(!gl_FrontFacing)inS=mix(1.,mix(.12,.85,soft),cl);q=mix(q,texture2D(tSf,vMapUv).rgb,cl*max(soft,.92));q.xy*=sdOn.x*vSd>0.?sdOn.y:1.;q*=musOn;float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),fb=mix(.36+.70*a.r,.72+.28*a.r,cm),se=mix(.16+.94*a.g*a.g,.55+.45*a.g,cm);
diffuseColor.rgb*=mix(1.,mix(.8,.62,soft),cl);{float h=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb*=mix(1.,min(1.,(.034+.22*max(0.,h-.034))/max(h,.001)),cl*soft*(1.-smoothstep(.2,.3,h)));}vec3 c=diffuseColor.rgb*mix(1.,.86+.16*a.g,1.-cl);q=smoothstep(vec3(.06),vec3(.94),q);float v=clamp(fb*se*mix(mix(.80+.6*l,1.02,cl),.30+7.*min(l,.075),cm),0.,1.2);
c=mix(c,min(c,vec3(.07)),cl*max(q.x,q.y)*.8);
vec3 y=mix(c*vec3(1.22,1.02,.55),c+vec3(.045,.027,.0)*fb,cl),o=mix(vec3(.20,.015,.0),vec3(1.,.18,.045),v),e=mix(vec3(.13,.004,.004),vec3(.98,.075,.035),v)*mix(1.,.66,cm);
c=mix(c,y,q.z*mix(.28,mix(.8,.34,soft),cl)*(1.-max(q.x,q.y)));c=mix(c,o,q.y*mix(.74,mix(.40,.60,soft),cl));c=mix(c,e,q.x*mix(.97,mix(.62,.86,soft),cl));diffuseColor.rgb=c;
mG=(vec3(1.,.17,.055)*q.x*v*v*v*.62+vec3(.80,.20,.04)*q.y*v*v*.16)*mix(1.,.26,cm);if(!gl_FrontFacing)mG+=min(c,vec3(.05))*cl*soft*.55;}`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=mG;').replace('#include <opaque_fragment>','outgoingLight*=inS;\n#include <opaque_fragment>')}}
const IDS=()=>{const L=window.ANA?.H?.ids;return L?L.map(e=>e.k):null};
function muscles(m,p){const L=IDS(),r=window.SCI?.role(p);if(!L||!r)return;const sd=SCI.SD[p],D=m.tb.image.data.fill(0);L.forEach((k,i)=>{const c={p:0,s:1,b:2}[r[k]?.r];if(c!==undefined&&i<68)D[i*4+c]=255});m.sd.value.set(sd?.[0]??1,sd?.[1]??1);m.tb.needsUpdate=true;
 // on cloth the colours run softly into each other: the same table, blurred
 const S=512,O=m.sf.image.data;let A=new Float32Array(S*S),B=new Float32Array(S*S);for(let c=0;c<3;c++){for(let i=0;i<A.length;i++)A[i]=D[m.num[i]*4+c];for(let k=0;k<6;k++){const a=k&1?S:1,b=k&1?1:S,R=5;for(let y=0;y<S;y++){let z=0;for(let x=-R;x<=R;x++)z+=A[y*b+Math.max(0,x)*a];for(let x=0;x<S;x++){B[y*b+x*a]=z/(2*R+1);z+=A[y*b+Math.min(S-1,x+R+1)*a]-A[y*b+Math.max(0,x-R)*a]}}[A,B]=[B,A]}for(let i=0;i<A.length;i++)O[i*4+c]=A[i]}m.sf.needsUpdate=true}
// the dumbbell of the exercise, held upright between the hands (goblet squat)
function bell(){const g=new T.Group(),m=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r}),add=(r0,h,y,k,n)=>{const q=new T.Mesh(new T.CylinderGeometry(r0,r0,h,n),k);q.position.y=y;q.castShadow=true;g.add(q)},iron=m(0x2b2e33,.6),steel=m(0xb9bec4,.35);add(.0145,.17,0,steel,16);for(const s of[-1,1]){add(.052,.05,s*.098,iron,6);add(.044,.012,s*.129,iron,6)}return g}
const hold=(m,p)=>{const two=Demo.D[p].bell==='2';if(two&&!m.bell){m.bell=bell();m.root.add(m.bell);m.hb=['LeftHandMiddle1','RightHandMiddle1'].map(n=>m.root.getObjectByName('mixamorig'+n)||m.root.getObjectByName('mixamorig:'+n))}if(m.bell){m.bell.visible=two;if(two&&m.hb[0]&&m.hb[1]){m.root.updateMatrixWorld(true);const a=new T.Vector3(),b=new T.Vector3();m.hb[0].getWorldPosition(a);m.hb[1].getWorldPosition(b);m.bell.position.copy(m.root.worldToLocal(a.add(b).multiplyScalar(.5)));m.bell.position.z-=.022}}};
// the room the whole movement needs, from the places of all bones over the clip, so that hands and feet never leave the picture
function room(m){const v=new T.Vector3(),B=m.bones??=(()=>{const L=[];m.root.traverse(o=>o.isBone&&L.push(o));return L})();let a=[9,9,9],b=[-9,-9,-9];const P=[];for(let i=0;i<12;i++){m.cur.time=m.len*i/12;m.mix.update(0);m.root.updateMatrixWorld(true);for(const o of B){const p=o.getWorldPosition(v),h=/Head/.test(o.name)?.17:.07;P.push([p.x,p.z,h]);[p.x,p.y,p.z].forEach((q,j)=>{a[j]=Math.min(a[j],q-h);b[j]=Math.max(b[j],q+h)})}}
 a[1]=Math.min(0,Math.max(a[1],-.02));const x=(a[0]+b[0])/2,z=(a[2]+b[2])/2;return{x,z,y:(a[1]+b[1])/2,h:(b[1]-a[1])/2+.03,r:Math.max(...P.map(q=>Math.hypot(q[0]-x,q[1]-z)+q[2]))}}
function kill(o){o?.traverse(q=>{if(!q.isMesh)return;q.geometry.dispose();for(const t of Object.values(q.material))t?.isTexture&&(t.dispose(),t.source?.data?.close?.());q.material.dispose();q.skeleton?.dispose()})}
function drop(){if(!M)return;for(const{q}of M.touch||[]){R?.s.remove(q);kill(q)}for(const t of M.tx||[])t.dispose();M.mix.stopAllAction();M.mix.uncacheRoot(M.root);R?.s.remove(M.root);kill(M.root);M=null}
const cancel=()=>{clearTimeout(job?.tm);job?.release?.();job=null};
function free(){cancel();clearTimeout(tm);tm=0;drop();if(R){const q=R;R=null;for(const o of[q.f,q.pool]){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}q.d.dispose();q.s.clear();q.r.dispose();q.r.forceContextLoss();q.cv.width=q.cv.height=1;freed++}job=null}
// returns true when the athlete was drawn; otherwise the caller draws the anatomical man
function draw(...a){try{return paintOne(...a)}catch(e){fail(e);return false}}
function paintOne(c,p,t,o={}){if(!who||!ok(p))return false;clearTimeout(tm);tm=0;last=performance.now();if(!M||M.w!==who){const w=who;if(job?.w!==w){cancel();const me=job={w};me.tm=setTimeout(()=>{if(job===me)fail('load timeout')},3e4);load(w,me).catch(e=>{if(job===me&&who===w)fail(e,/import|module/i.test(e?.message))}).finally(()=>{clearTimeout(me.tm);if(job===me)job=null})}return false}
 const m=M,w=c.clientWidth,h=c.clientHeight;if(!w||!h)return true;if(m.p!==p){const a=m.clips.get(MAP[p]);if(!a){fail('no clip '+p);return false}m.cur?.stop();m.cur=m.mix.clipAction(a);m.cur.play();m.p=p;m.len=a.duration;m.box=room(m);muscles(m,p)}
 const q0=performance.now(),k=Math.min(lv?1.25:2.5,devicePixelRatio||1,Math.sqrt((lv?5e5:16e5)/(w*h))),W=Math.round(w*k),H=Math.round(h*k),{r,cv,s,cam}=R;if(c.width!==W||c.height!==H){c.width=W;c.height=H}if(cv.width!==W||cv.height!==H)r.setSize(W,H,false);if(r.shadowMap.enabled===!!lv){r.shadowMap.enabled=!lv;R.d.castShadow=!lv;s.traverse(x=>x.material&&(x.material.needsUpdate=true))}
 m.cur.time=((t%m.len)+m.len)%m.len;m.mix.update(0);hold(m,p);m.on.value=col?1:0;
 const b=m.box,yaw=(o.yaw??Demo.D[p].yaw)-Math.PI/2,e=Math.max(.03,Math.min(1.2,o.pitch??.2)),z=Math.max(1,o.zoom||1),tn=Math.tan(cam.fov*Math.PI/360),D=(Math.max((b.h*Math.cos(e)+b.r*Math.sin(e))/tn,b.r/tn/(w/h))+b.r*.35)/z,y=b.y+(o.lift||0)*b.h*(1-1/z);cam.aspect=w/h;cam.position.set(b.x+D*Math.cos(e)*Math.sin(yaw),y+D*Math.sin(e),b.z+D*Math.cos(e)*Math.cos(yaw));cam.lookAt(b.x,y,b.z);cam.updateProjectionMatrix();touch(m);R.pool.position.set(b.x,0,b.z);R.pool.scale.setScalar(b.r*2.7);r.render(s,cam);
 const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.drawImage(cv,0,0);n++;
 // the real time of a picture, now and then: first the light way, then back to the anatomical man
 if(n<8||n%12===0){const g=r.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));const ms=performance.now()-q0;if(n>2){cost=cost?cost*.6+ms*.4:ms;late=cost>60?late+1:0;if(ms>700&&!API.force){fail('too slow '+Math.round(ms)+' ms',1);return false}if(late>3&&!API.force){late=0;cost=0;n=0;if(!lv){lv=1;log('ATHLETE_LIGHT',who,Math.round(ms)+' ms')}else{fail('too slow '+Math.round(ms)+' ms',1);return false}}}}return true}
const set=w=>{if(w!==who)cancel();who=WHO[w]?w:'';try{localStorage.setItem(LS,who)}catch{}why='';if(!who)free();say()};
const API=window.P90AV={WHO,MAP,ok,draw,set,free,rest:()=>{clearTimeout(tm);tm=setTimeout(free,15e3)},get who(){return who},get ready(){return!!M&&M.w===who},get why(){return why},get col(){return col},set col(v){col=!!v},force:0,get info(){return{who,made,freed,live:made-freed,light:lv,ms:Math.round(cost),tri:R?.r.info.render.triangles||0,geo:R?.r.info.memory.geometries||0,tex:R?.r.info.memory.textures||0,off,why}},get dbg(){return{M,R}}};
}
