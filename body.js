// Anatomical 3D figure. The body is described as muscles and bones, turned into one smooth mesh when the page opens,
// and moved by the same key poses as before. Working muscles are painted: strong red = main, light red = helping.
{
const D=Demo.D,add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]),mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],nor=a=>mul(a,1/(len(a)||1)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],orth=(u,s)=>nor(add(u,s,-dot(u,s))),clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
// main and helping muscles for every movement
const A={push:'pec|tri dA abs',pike:'dA dL|tri trap',close:'tri|pec dA',reach:'quad glu|dA dL ere',squat:'quad glu|abs ere add',lunge:'quad glu|ham gmed',bridge:'glu|ham ere',w:'rhom dP|trap ere',towel:'rhom dP|trap fore',rplank:'glu ham|ere dP tri',split:'quad glu|ham gmed add',calf:'calf|tib',plank:'abs|ob dA quad',climber:'abs flex|dA quad',walkout:'abs dA|ham calf',side:'ob gmed|abs dL',bug:'abs|ob flex',bird:'ere glu|dP abs',cat:'ere|abs',hip:'flex quad|glu',thor:'pec ob|rhom',fpress:'pec|tri dA',press:'dA dL|tri trap ob',tri:'tri|abs',row:'lat rhom|bic dP fore',pover:'lat|pec tri',curl:'bic|fore',march:'flex fore|ob trap',thr:'quad glu dA|tri abs dL',bpress:'pec|tri dA',bohp:'dA dL|tri trap',btri:'tri|dP',bsquat:'quad glu|ere add',bwalk:'gmed|glu quad',brow:'lat rhom|bic dP',bapart:'dP rhom|trap',bcurl:'bic|fore',bkick:'glu|ham ere',bthr:'quad glu dA|tri abs dL',neck:'trap|',chest:'pec|dA bic',quad:'quad|flex',calfw:'calf|ham',ham:'ham|calf',knee:'glu|ere',fly:'add|glu',child:'ere lat|glu',lie:'abs|ob',prop:'ere|abs',tilt:'abs|glu ob',hinge:'ham glu|ere',walk:'quad calf|glu tib'};
// rest frames: o origin, s along the bone, u front
const F=(o,s,u)=>{s=nor(s);u=orth(u,s);return{o,s,u,v:cross(s,u)}},at=(f,p)=>add(add(add(f.o,f.s,p[0]),f.u,p[1]),f.v,p[2]);
const R=[F([0,.94,0],[0,1,0],[1,0,0]),F([0,1.19,0],[0,1,0],[1,0,0]),F([0,1.44,0],[0,1,0],[1,0,0]),F([0,1.44,0],[0,1,0],[1,0,0])];
const ua=[0,-Math.cos(.72),Math.sin(.72)],bend=(f,o,q)=>F(o,add(mul(f.s,Math.cos(q)),f.u,Math.sin(q)),add(mul(f.u,Math.cos(q)),f.s,-Math.sin(q)));
R[4]=F([0,1.44,.18],ua,[1,0,0]);R[5]=bend(R[4],at(R[4],[.3,0,0]),.25);R[6]=F(at(R[5],[.27,0,0]),R[5].s,R[5].u);R[7]=bend(R[6],at(R[6],[.088,0,0]),.2);R[8]=bend(R[7],at(R[7],[.042,0,0]),.25);
R[9]=F([0,.94,.1],[Math.sin(.32),-Math.cos(.32),.12],[1,0,0]);R[10]=F(at(R[9],[.448,0,0]),[-.3,-.95,.06],[1,0,0]);R[11]=F(at(R[10],[.427,0,0]),[1,0,.1],[0,1,0]);
for(let i=4;i<12;i++){const f=R[i],m=p=>[p[0],p[1],-p[2]];R[i+8]=F(m(f.o),m(f.s),m(f.u))}
// shapes: capsule C(bone, from, to, r0, r1, blend, muscle), ellipsoid E(bone, centre, radii, blend, muscle)
const Q=[1.1,1.1,1.13,1,1.27,1.22,1.05,1.05,1.05,1.2,1.16,1.04],S=[],W3=(b,p)=>{const q=Q[b];return b<3?[p[0]*q,p[1],p[2]*(b===2?1.1:q)]:b<4?p:at(R[b],[p[0],p[1]*q,p[2]*q])},C=(b,a,c,r0,r1,k=.02,m)=>{a=W3(b,a);c=W3(b,c);r0*=Q[b];r1*=Q[b];const d=sub(c,a),r=Math.max(r0,r1);S.push({b,k,m,f:!!m&&!/^(d|trap|pec|ob)/.test(m),a,d,q:1/(dot(d,d)||1),r0,r1,lo:a.map((v,i)=>Math.min(v,c[i])-r),hi:a.map((v,i)=>Math.max(v,c[i])+r)})},E=(b,c,r,k=.015,m)=>{const f=b<4?{s:[1,0,0],u:[0,1,0],v:[0,0,1]}:R[b],o=W3(b,c);r=r.map((v,i)=>i&&b>3||b<4&&i!==1?v*Q[b]:v);const R0=Math.max(...r);S.push({b,k,m,e:f,o,r,lo:o.map(v=>v-R0),hi:o.map(v=>v+R0)})};
C(2,[-.005,1.1,.04],[-.012,1.34,.052],.097,.104);C(1,[0,.98,.036],[-.002,1.12,.042],.083,.09,.03);C(0,[-.01,.9,.055],[0,.98,.044],.098,.086,.03);
C(2,[-.004,1.412,.09],[-.002,1.432,.168],.056,.05,.03);C(3,[-.018,1.42,0],[.004,1.6,0],.058,.054,.025);C(2,[-.03,1.545,.028],[-.018,1.462,.15],.036,.034,.03,'trap');E(2,[-.078,1.42,.045],[.03,.075,.05],.02,'trap');C(3,[.036,1.452,.014],[-.004,1.61,.05],.013,.015,.022);
E(2,[.072,1.345,.074],[.03,.066,.082],.02,'pec');C(2,[.052,1.372,.09],[.022,1.41,.165],.034,.028,.022,'pec');C(2,[.036,1.448,.02],[.0,1.462,.16],.0125,.0125,.022);
for(const y of[1.205,1.135,1.065])E(1,[.081,y,.034],[.017,.034,.032],.009,'abs');E(0,[.073,.975,.032],[.02,.062,.03],.01,'abs');
E(1,[.022,1.045,.108],[.068,.088,.028],.018,'ob');for(let i=0;i<4;i++)C(2,[.045-i*.004,1.255-i*.034,.118+i*.002],[.01,1.27-i*.034,.14],.0105,.009,.022,'ob');
E(2,[-.05,1.215,.105],[.05,.135,.05],.016,'lat');C(2,[-.055,1.3,.13],[-.02,1.385,.18],.034,.026,.02,'lat');
E(2,[-.084,1.32,.052],[.026,.075,.045],.012,'rhom');E(2,[-.078,1.355,.115],[.028,.05,.048],.012,'rhom');
C(1,[-.076,.97,.03],[-.09,1.24,.03],.025,.018,.01,'ere');E(0,[-.048,.885,.08],[.066,.09,.07],.014,'glu');E(0,[-.004,.965,.118],[.056,.058,.034],.016,'gmed');E(0,[.058,.93,.08],[.034,.06,.036],.016,'flex');
// head
E(3,[-.012,1.75,0],[.101,.09,.08],.02);E(3,[.022,1.692,0],[.068,.088,.063],.045);E(3,[.066,1.636,0],[.026,.022,.03],.035);C(3,[.0,1.668,.05],[.054,1.634,.026],.02,.018,.03);C(3,[.084,1.733,0],[.1,1.701,0],.0075,.0125,.02);C(3,[.076,1.75,.012],[.062,1.75,.05],.013,.012,.025);E(3,[.052,1.702,.046],[.026,.024,.02],.03);E(3,[.081,1.666,0],[.012,.009,.022],.012);E(3,[-.006,1.708,.079],[.019,.031,.0095],.008);
// arm
C(4,[0,0,0],[.3,0,0],.036,.034);C(4,[0,0,.01],[.135,0,.014],.05,.018,.012,'dL');C(4,[0,.028,0],[.115,.016,.008],.037,.014,.01,'dA');C(4,[0,-.028,0],[.115,-.016,.008],.037,.014,.01,'dP');C(4,[.05,.02,0],[.285,.018,-.002],.031,.022,.01,'bic');C(4,[.03,-.023,.012],[.25,-.02,.01],.03,.019,.009,'tri');C(4,[.05,-.02,-.013],[.28,-.018,-.008],.026,.016,.009,'tri');E(4,[.298,-.024,0],[.02,.015,.017],.012);
C(5,[0,0,0],[.27,0,0],.034,.0225);C(5,[-.05,.014,.015],[.2,.006,.008],.026,.013,.01,'fore');C(5,[-.03,-.012,.01],[.21,-.008,.004],.025,.013,.01,'fore');C(5,[-.03,.01,-.014],[.2,.006,-.006],.025,.013,.01,'fore');
for(let i=0;i<4;i++){const v=.028-i*.0185,z=[.0,.006,.002,-.012][i];C(6,[.012,0,v*.62],[.088,0,v],.0155,.0115,.012);C(7,[0,0,v],[.042,0,v],.0108,.0098,.004);C(8,[0,0,v],[.036+z,0,v],.0098,.0082,.004)}E(6,[.035,.01,-.022],[.03,.012,.013],.01);C(6,[.022,.01,.024],[.056,.022,.048],.0165,.0118,.012);C(6,[.056,.022,.048],[.09,.026,.056],.0115,.0092,.006);
// leg
C(9,[0,0,0],[.448,0,0],.07,.044);C(9,[-.0,.034,.004],[.44,.03,0],.044,.024,.009,'quad');C(9,[.02,.016,.04],[.45,.016,.034],.04,.022,.009,'quad');C(9,[.2,.024,-.026],[.45,.02,-.034],.027,.026,.009,'quad');C(9,[.02,-.036,.02],[.46,-.03,.03],.042,.018,.01,'ham');C(9,[.02,-.036,-.02],[.47,-.03,-.03],.04,.016,.01,'ham');C(9,[-.03,0,-.034],[.34,0,-.03],.043,.024,.012,'add');
E(9,[.452,.037,0],[.028,.015,.023],.01);C(10,[0,0,0],[.427,0,0],.044,.029);C(10,[.01,.018,.016],[.33,.012,.006],.026,.014,.01,'tib');C(10,[-.0,-.029,-.02],[.27,-.026,-.012],.035,.023,.009,'calf');C(10,[-.0,-.029,.02],[.25,-.026,.012],.033,.021,.009,'calf');C(10,[.08,-.018,0],[.38,-.02,0],.034,.019,.012,'calf');C(10,[.3,-.026,0],[.43,-.034,0],.013,.012,.012);E(10,[.428,0,-.028],[.017,.015,.01],.01);E(10,[.436,0,.028],[.018,.014,.01],.01);
C(11,[-.034,-.04,0],[.01,-.036,0],.031,.03);C(11,[0,-.01,0],[.118,-.052,-.006],.034,.02,.02);C(11,[.02,-.045,.018],[.115,-.055,.03],.022,.016,.015);C(11,[.112,-.053,-.024],[.12,-.056,.03],.018,.0145,.012);C(11,[.12,-.055,-.026],[.176,-.058,-.024],.0145,.012,.007);for(let i=0;i<4;i++)C(11,[.12,-.058,-.006+i*.0125],[.172-i*.0095,-.061,-.004+i*.0125],.0098,.0082,.004);
const prim=(s,x,y,z)=>{if(s.e){const o=s.o,f=s.e,r=s.r,a=x-o[0],b=y-o[1],c=z-o[2],p=(a*f.s[0]+b*f.s[1]+c*f.s[2])/r[0],q=(a*f.u[0]+b*f.u[1]+c*f.u[2])/r[1],w=(a*f.v[0]+b*f.v[1]+c*f.v[2])/r[2],n=Math.sqrt(p*p+q*q+w*w),g=Math.sqrt(p*p/(r[0]*r[0])+q*q/(r[1]*r[1])+w*w/(r[2]*r[2]));return g<1e-6?-Math.min(...r):n*(n-1)/g}
 const a=x-s.a[0],b=y-s.a[1],c=z-s.a[2],d=s.d,h=clamp((a*d[0]+b*d[1]+c*d[2])*s.q),i=a-d[0]*h,j=b-d[1]*h,l=c-d[2]*h;return Math.sqrt(i*i+j*j+l*l)-(s.r0+(s.r1-s.r0)*h)*(s.f?.45+.55*Math.sqrt(4*h*(1-h)):1)};
const smin=(a,b,k)=>{const h=k-Math.abs(a-b);return h>0?Math.min(a,b)-h*h/(4*k):a<b?a:b};
const near=(x,y,z,m=.06)=>S.filter(s=>x>s.lo[0]-m&&x<s.hi[0]+m&&y>s.lo[1]-m&&y<s.hi[1]+m&&z>s.lo[2]-m&&z<s.hi[2]+m),field=(L,x,y,z)=>{z=Math.abs(z);let f=1;for(const s of L)f=smin(f,prim(s,x,y,z),s.k);return f};
for(const p of D.child?.P||[]){p.fl=[-.55,.06,.13];p.fr=[-.55,.06,-.13]}
if(D.climber)D.climber.kp=[1,.3,0];
const MG=['pec','dA','dL','dP','bic','tri','fore','trap','rhom','lat','ere','abs','ob','glu','gmed','flex','quad','ham','add','calf','tib'];
let G=null;
function build(){const P=[],N=[],O=[],I=[],BI=[],BW=[],M=MG.map(()=>[]);
 const net=(lo,hi,h,sym)=>{const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/h)+1),[X,Y,Z]=n,g=new Float32Array(X*Y*Z).fill(1),id=(i,j,k)=>i+X*(j+Y*k);if(sym)lo=[lo[0],lo[1],-h/2];
  for(const s of S){const a=[],b=[];for(let i=0;i<3;i++){a[i]=Math.max(0,Math.floor((s.lo[i]-s.k-h*2-lo[i])/h));b[i]=Math.min(n[i]-1,Math.ceil((s.hi[i]+s.k+h*2-lo[i])/h))}
   for(let k=a[2];k<=b[2];k++)for(let j=a[1];j<=b[1];j++)for(let i=a[0];i<=b[0];i++){const q=id(i,j,k);g[q]=smin(g[q],prim(s,lo[0]+i*h,lo[1]+j*h,Math.abs(lo[2]+k*h)),s.k)}}
  const vi=new Int32Array(X*Y*Z).fill(-1),base=P.length/3;let cnt=0;
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let c=0,x=0,y=0,z=0;const v=q=>g[id(i+(q&1),j+(q>>1&1),k+(q>>2))];
   for(let q=0;q<8;q++)for(const e of[1,2,4])if(!(q&e)){const a=v(q),b=v(q|e);if(a<0!==b<0){const t=a/(a-b);c++;x+=(q&1)+(e===1?t:0);y+=(q>>1&1)+(e===2?t:0);z+=(q>>2)+(e===4?t:0)}}
   if(c){vi[id(i,j,k)]=base+cnt++;P.push(lo[0]+(i+x/c)*h,lo[1]+(j+y/c)*h,sym&&!k?0:lo[2]+(k+z/c)*h)}}
  const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const s=g[id(i,j,k)]<0;
   if(j&&k&&g[id(i+1,j,k)]<0!==s)quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],s);
   if(i&&k&&g[id(i,j+1,k)]<0!==s)quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],s);
   if(i&&j&&g[id(i,j,k+1)]<0!==s)quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],s)}};
 const hb=(L,m)=>{const a=[9,9,9],b=[-9,-9,-9];for(const s of S)if(L.includes(s.b))for(let i=0;i<3;i++){a[i]=Math.min(a[i],s.lo[i]-m);b[i]=Math.max(b[i],s.hi[i]+m)}return[a,b]};
 net([-.2,.02,0],[.36,1.56,.72],.0125,1);net([-.13,1.53,0],[.14,1.86,.11],.0068,1);{const[a,b]=hb([6,7,8],.008);net(a,b,.0048)}{const[a,b]=hb([11],.008);net(a,b,.0058)}
 const n=P.length/3;
 for(let i=0;i<n;i++){let x=P[3*i],y=P[3*i+1],z=P[3*i+2];const L=near(x,y,z),e=.0035,f=(a,b,c)=>field(L,a,b,c);let v=f(x,y,z),q=[f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)];const l=nor(q),t=clamp(v,-.006,.006);x-=l[0]*t;y-=l[1]*t;if(z)z-=l[2]*t;P[3*i]=x;P[3*i+1]=y;P[3*i+2]=z;
  N.push(...nor([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)]));const w=N.slice(-3);O.push(clamp(.35+.65*(f(x+w[0]*.022,y+w[1]*.022,z+w[2]*.022)/.022)*.6+.65*.4*(f(x+w[0]*.008,y+w[1]*.008,z+w[2]*.008)/.008),0,1));
  v=f(x,y,z);const B={},m={};for(const s of L){const d=prim(s,x,y,z),b=s.b<4?0:s.b;if(!(B[b]<d))B[b]=d;if(s.m&&!(m[s.m]<d))m[s.m]=d}
  MG.forEach((k,j)=>M[j].push(m[k]===undefined?0:ss(.0105,.002,m[k]-v)));
  const K=Object.keys(B).map(b=>[+b,B[b]]).sort((a,b)=>a[1]-b[1]).slice(0,2),dm=K[0]?.[1]||0,ix=[],wt=[];for(const[b,d]of K){const sg=b===0||K[0][0]===0?.034:b>5&&b<9?.006:.018,q=Math.exp((dm-d)/sg);if(b){ix.push(b);wt.push(q)}else{const a=ss(.96,1.08,y),c=ss(1.11,1.23,y),h=ss(1.47,1.54,y)*ss(.13,.07,z);[[0,1-a],[1,a*(1-c)],[2,c*(1-h)],[3,h]].forEach(([i,r])=>{if(r>.001){ix.push(i);wt.push(q*r)}})}}
  const T=wt.reduce((a,b)=>a+b,0)||1;for(let j=0;j<4;j++){BI.push(ix[j]||0);BW.push((wt[j]||0)/T)}}
 // mirrored right side; points on the middle line are shared by position
 const t=I.length;for(let i=0;i<n;i++){P.push(P[3*i],P[3*i+1],-P[3*i+2]);N.push(N[3*i],N[3*i+1],-N[3*i+2]);O.push(O[i]);for(let j=0;j<4;j++){const b=BI[4*i+j];BI.push(b>3?b+8:b);BW.push(BW[4*i+j])}M.forEach(a=>a.push(a[i]))}for(let i=0;i<t;i+=3)I.push(I[i]+n,I[i+2]+n,I[i+1]+n);
 return{P,N,O,I,BI,BW,M,n:2*n}}
// renderer
const cv=document.createElement('canvas');cv.width=cv.height=2;const g=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true,stencil:true});if(g)setTimeout(init,30);
function init(){let pr,U={},buf={},acts={};
const VS=`attribute vec3 p,n;attribute vec4 bi,bw;attribute float ao,ac;uniform vec4 B[60];uniform vec4 V[3];uniform vec4 fit;uniform float mode;varying vec3 vn,vr;varying float va,vo;varying vec3 vw;
vec4 L(int i){return B[i];}void main(){vec4 q=vec4(p,1.);vec3 P=vec3(0.),N=vec3(0.);for(int j=0;j<4;j++){float w=j==0?bw.x:j==1?bw.y:j==2?bw.z:bw.w;int i=int((j==0?bi.x:j==1?bi.y:j==2?bi.z:bi.w)+.5)*3;vec4 a=B[i],b=B[i+1],c=B[i+2];P+=w*vec3(dot(a,q),dot(b,q),dot(c,q));N+=w*vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n));}
if(mode>1.5&&mode<2.5)P=vec3(P.x+P.y*.28,.002,P.z-P.y*.22);vw=P;N=normalize(N);vn=vec3(dot(V[0].xyz,N),dot(V[1].xyz,N),dot(V[2].xyz,N));vr=p;va=ac;vo=ao;vec3 e=vec3(dot(V[0].xyz,P),dot(V[1].xyz,P),dot(V[2].xyz,P));gl_Position=vec4((e.x-fit.x)*fit.z,(e.y-fit.y)*fit.w,-e.z*.22,1.);}`;
const FS=`precision highp float;varying vec3 vn,vr,vw;varying float va,vo;uniform float mode;uniform vec3 col;uniform vec4 hem;
void main(){if(mode>1.5&&mode<2.5){gl_FragColor=vec4(.05,.12,.15,1.)*.2;return;}if(mode>2.5){float r=length(vr.xz);float a=1.-smoothstep(.55,1.,r);gl_FragColor=vec4(col,1.)*a;return;}
vec3 N=normalize(vn),b=col;float g=.0;if(mode<.5){b=vec3(.835,.795,.76);float z=abs(vr.z);
float hair=smoothstep(-.004,.004,(vr.y-1.698)-.98*(vr.x+.012))*step(1.6,vr.y)*smoothstep(.0835,.0815,z);b=mix(b,vec3(.27,.28,.29),hair*.92);
float s=dot(vr-vec3(0.,.94,.1*sign(vr.z)),vec3(hem.x,hem.y,hem.z*sign(vr.z)));float sh=smoothstep(.003,-.003,s-.165)*smoothstep(.003,-.003,vr.y-1.0)*step(z,.3);b=mix(b,vec3(.145,.2,.23),sh);g=sh*.0;
float A=clamp(va,0.,1.);b=mix(b,vec3(.93,.56,.47),smoothstep(.04,.42,A));b=mix(b,vec3(.80,.17,.12),smoothstep(.5,.98,A));}
float o=mix(vo*vo,1.,step(1.6,vr.y)*step(mode,.5)*.45);vec3 l=normalize(vec3(-.5,.72,.62)),f=normalize(vec3(.8,.1,.35));float d=max(0.,dot(N,l)),w=max(0.,dot(N,l)*.5+.5);
vec3 c=b*(vec3(.30,.33,.36)*(.55+.45*N.y)*o+vec3(1.,.97,.93)*(.62*d+.22*w)*mix(.62,1.,o)+vec3(.16,.2,.22)*max(0.,dot(N,f))*o);
float rim=pow(1.-max(0.,N.z),3.);c+=vec3(.75,.88,.95)*rim*.16*o;vec3 h=normalize(l+vec3(0.,0.,1.));c+=vec3(1.)*pow(max(0.,dot(N,h)),mode<.5?28.:60.)*(mode<.5?.10:.28)*o;
gl_FragColor=vec4(pow(c,vec3(.92)),1.);}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(pr,x)};
const vb=(d,T=Float32Array,k=g.ARRAY_BUFFER)=>{const b=g.createBuffer();g.bindBuffer(k,b);g.bufferData(k,new T(d),g.STATIC_DRAW);return b};
const AT=['p','n','bi','bw','ao','ac'];
function setup(){pr=g.createProgram();sh(g.VERTEX_SHADER,VS);sh(g.FRAGMENT_SHADER,FS);AT.forEach((a,i)=>g.bindAttribLocation(pr,i,a));g.linkProgram(pr);g.useProgram(pr);for(const u of['B','V','fit','mode','col','hem'])U[u]=g.getUniformLocation(pr,u);acts={};
 buf={p:vb(G.P),n:vb(G.N),bi:vb(G.BI),bw:vb(G.BW),ao:vb(G.O),I:vb(G.I,Uint16Array,g.ELEMENT_ARRAY_BUFFER)};
 // unit rod along s with rounded rim, and a floor disc
 const p=[],n=[],ix=[],Q=28,rg=[[0,0,-1],[0,.86,-1],[.06,1,0],[.94,1,0],[1,.86,1],[1,0,1]];rg.forEach(([s,r,a],j)=>{for(let i=0;i<=Q;i++){const q=i/Q*6.2832,c=Math.cos(q),e=Math.sin(q),z=Math.abs(a)===1?.15:1;p.push(s,c*r,e*r);n.push(a,c*z,e*z);if(j&&i<Q){const o=j*(Q+1)+i,u=o-Q-1;ix.push(u,o,u+1,u+1,o,o+1)}}});buf.rp=vb(p);buf.rn=vb(n);buf.ri=vb(ix,Uint16Array,g.ELEMENT_ARRAY_BUFFER);buf.rl=ix.length;
 buf.fp=vb([-1,0,-1,1,0,-1,-1,0,1,1,0,1]);g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform4f(U.hem,...R[9].s,0)}
const ptr=(i,b,n)=>{g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,0,0)};
const act=k=>{if(!acts[k]){const[a,b]=(A[k]||'|').split('|').map(x=>x.split(' ').filter(Boolean)),v=new Float32Array(G.n);G.M.forEach((m,j)=>{const w=a.includes(MG[j])?1:b.includes(MG[j])?.45:0;if(w)for(let i=0;i<v.length;i++)v[i]=Math.max(v[i],m[i]*w)});acts[k]=vb(v)}return acts[k]};
// pose
function pose(d,t){const q=d.seq||[0,1],n=q.length,f=((t/d.t)%1+1)%1*n,i=Math.floor(f),u=clamp((f-i-.12)/.76),e=u*u*(3-2*u),a=d.P[q[i]],b=d.P[q[(i+1)%n]],o={},Z=[0,0,1];for(const k of['H','S','hl','hr','fl','fr'])o[k]=mix(a[k],b[k],e);const df=(k,z)=>mix(a[k]||z,b[k]||z,e);o.sz=nor(df('sz',Z));o.hz=nor(df('hz',Z));const hd=p=>p.hd||add(p.S,nor(sub(p.S,p.H)),.27),md=p=>p.M||mix(p.H,p.S,.5);o.hd=mix(hd(a),hd(b),e);o.M=mix(md(a),md(b),e);o.toe=a.toe;return o}
function ik(a,b,l1,l2,pole){let d=sub(b,a),n=len(d);const u=nor(d),m=l1+l2-.002;n=clamp(n,.05,m);b=add(a,u,n);const c=(l1*l1-l2*l2+n*n)/(2*n),h=Math.sqrt(Math.max(0,l1*l1-c*c)),p=orth(pole,u);return{j:add(add(a,u,c),p,h),e:b,f1:add(mul(p,Math.max(c,.02)),u,-h),f2:add(mul(p,Math.max(n-c,.02)),u,h)}}
const TUCK=/^(push|pike|close|plank|climber|walkout)$/,GRIP=/^(squat|press|tri|row|fpress|pover|curl|march|thr|towel|bpress|bohp|btri|bsquat|brow|bapart|bcurl|bthr)$/;
const low=(a,b,l1,l2,p,z)=>{let r;for(const t of[0,.25,.5,.75,1]){r=ik(a,b,l1,l2,mix(nor(p),[0,.35,z],t));if(r.j[1]>.045)break}return r};
function frames(key,o){const d=D[key],J=[],flip=p=>[p[0],p[1],-p[2]],ep=d.ep||[-1,-.3,.2],kp=d.kp||[1,0,0],sp=(a,b,l)=>{const s=sub(b,a);return F(a,s,cross(nor(s),l))};
 J[0]={...sp(o.H,o.M,o.hz)};J[1]=F(o.M,sub(o.S,o.H),cross(nor(sub(o.S,o.H)),nor(add(o.sz,o.hz))));J[2]=F(o.S,sub(o.S,o.M),cross(nor(sub(o.S,o.M)),o.sz));J[3]=F(o.S,sub(o.hd,o.S),cross(nor(sub(o.hd,o.S)),o.sz));
 const grip=[];
 [1,-1].forEach((z,q)=>{const sh=add(o.S,o.sz,.18*z),hp=add(o.H,o.hz,.1*z),b=4+8*q;let w=z>0?o.hl:o.hr,a;
  if(key==='side'&&z<0){const e=[sh[0],.05,0];a={j:e,e:[sh[0],.05,.27],f1:[0,0,-1],f2:[0,1,0]}}else a=low(sh,w,.3,.27,z>0?(d.epl||ep):key==='side'?[0,0,1]:flip(ep),z);
  J[b]=F(sh,sub(a.j,sh),mul(a.f1,-1));const fs=nor(sub(a.e,a.j)),flat=a.e[1]<.1;J[b+1]=F(a.j,fs,flat&&Math.abs(fs[1])<.5?[0,-1,0]:mul(a.f2,-1));
  let hs=fs,hu=J[b+1].u,cr=.35;if(flat){hs=Math.abs(fs[1])>.6?[1,0,.12*z]:[fs[0],0,fs[2]];hu=/^(bridge|tilt|bug|fly|ham|knee|b90|lie)$/.test(key)?[0,-1,0]:[0,-1,0];cr=.06}
  else if(!/curl|lie/.test(key)){const tw=(/^(pike|bpress|press|bohp|thr|bthr)$/.test(key)?1.2:.95)*z,v=cross(fs,hu);hu=add(mul(hu,Math.cos(tw)),v,Math.sin(tw)*-1)}
  if(GRIP.test(key)&&!(key==='row'&&z>0)&&!((key==='press'||key==='curl')&&z>0))cr=1.35;
  J[b+2]=F(flat?[a.e[0],Math.max(a.e[1],.022),a.e[2]]:a.e,hs,hu);J[b+3]=bend(J[b+2],at(J[b+2],[.088,0,0]),cr);J[b+4]=bend(J[b+3],at(J[b+3],[.042,0,0]),cr*1.15);grip[q]=at(J[b+2],cr>1?[.082,.03,0]:[.05,.02,0]);
  let ft=z>0?o.fl:o.fr;const tuck=TUCK.test(key)&&!(key==='walkout'&&o.H[1]>.75&&o.S[1]>1);if(tuck&&ft[1]<.16)ft=[ft[0],.155,ft[2]];const l=ik(hp,ft,.448,.427,z>0?kp:flip(kp));J[b+5]=F(hp,sub(l.j,hp),l.f1);const ls=nor(sub(l.e,l.j)),lf=orth(l.f2,ls);J[b+6]=F(l.j,ls,lf);
  let s,u=add(mul(ls,-1),lf,.25);const y=l.e[1];
  if(/^(lunge|split|hip)$/.test(key)&&y>.1&&ls[1]>-.75&&y<.3||key==='hip'&&z<0){s=[.12,-(Math.max(y,.1)-.02),0];u=[1,1,0]}else if(tuck&&y<.3){s=[.12,-1,0];u=[1,.2,0]}else if(/^(w|prop|child)$/.test(key)||(lf[1]<-.5&&ls[1]>-.4&&y<.25)){s=[ls[0],Math.min(0,ls[1]),ls[2]];u=[0,-1,0];if(y<.05)s[1]=0}
  else if(ls[1]<-.45&&(y<.115||o.toe)){s=[1,o.toe?-(y-.07)/.13:0,.1*z];u=[0,1,0]}else if(ls[1]<.2&&y>.115&&y<.3&&ls[0]<0){s=[.13,-(y-.06),0];u=[0,1,0]}else s=add(lf,ls,.35);
  J[b+7]=F(l.e,s,u)});return[J,grip]}
const mat=new Float32Array(240),setB=(i,p,r)=>{const o=i*12;for(let a=0;a<3;a++){let m=[];for(let b=0;b<3;b++)m[b]=p.s[a]*r.s[b]+p.u[a]*r.u[b]+p.v[a]*r.v[b];mat[o+4*a]=m[0];mat[o+4*a+1]=m[1];mat[o+4*a+2]=m[2];mat[o+4*a+3]=p.o[a]-dot(m,r.o)}};
const one=new Float32Array(12),rod=(a,b,r,c)=>{const d=sub(b,a),l=len(d)||.001,s=nor(d),f=F(a,s,Math.abs(s[1])>.9?[1,0,0]:[0,1,0]);for(let i=0;i<3;i++){one[4*i]=f.s[i]*l;one[4*i+1]=f.u[i]*r;one[4*i+2]=f.v[i]*r;one[4*i+3]=a[i]}g.uniform4fv(U.B,one);g.uniform3f(U.col,...c);g.drawElements(g.TRIANGLES,buf.rl,g.UNSIGNED_SHORT,0)};
function draw(c,key,t,opt={}){const d=D[key],w=c.clientWidth,h=c.clientHeight;if(!d||!w||!h||g.isContextLost())return;const r=Math.min(2,devicePixelRatio||1),PW=Math.round(w*r),PH=Math.round(h*r);if(c.width!==PW||c.height!==PH){c.width=PW;c.height=PH}if(cv.width<PW||cv.height<PH){cv.width=Math.max(cv.width,PW);cv.height=Math.max(cv.height,PH)}
 const yaw=-((opt.yaw??d.yaw)+(opt.still?0:Math.sin(t*.45)*.32)),cy=Math.cos(yaw),sy=Math.sin(yaw),pt=.2,cp=Math.cos(pt),sp=Math.sin(pt);
 if(!d.bx){let a=9,b=-9,k=9,e=-9;for(const s of[-.32,0,.32]){const q=-(d.yaw+s),X=Math.cos(q),Y=Math.sin(q);for(const p of d.P)for(const n of['H','S','hl','hr','fl','fr','hd']){const v=p[n]||add(p.S,nor(sub(p.S,p.H)),.27),x=v[0]*X+v[2]*Y,z=-v[0]*Y+v[2]*X,y=v[1]*cp-z*sp;a=Math.min(a,x-.2);b=Math.max(b,x+.2);k=Math.min(k,y-.15);e=Math.max(e,y+.19)}}d.bx=[a,b,k,e]}
 const[x0,x1,y0,y1]=opt.box||d.bx,k=Math.min(w/(x1-x0),h/(y1-y0))*.97,o=pose(d,t),[J,gr]=frames(key,o);
 g.viewport(0,0,PW,PH);g.clearColor(0,0,0,0);g.disable(g.SCISSOR_TEST);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT|g.STENCIL_BUFFER_BIT);
 g.uniform4fv(U.V,[cy,0,sy,0,sy*sp,cp,-cy*sp,0,-sy*cp,sp,cy*cp,0]);g.uniform4f(U.fit,(x0+x1)/2,(y0+y1)/2,2*k/w,2*k/h);
 // floor
 const pl=()=>{for(const i of[1,2,3,4,5])g.disableVertexAttribArray(i);g.vertexAttrib4f(2,0,0,0,0);g.vertexAttrib4f(3,1,0,0,0);g.vertexAttrib1f(4,1);g.vertexAttrib1f(5,0);g.vertexAttrib3f(1,0,1,0)};
 const xs=[o.H,o.S,o.fl,o.fr,o.hd].map(p=>p[0]),zs=[o.hl,o.hr,o.fl,o.fr].map(p=>p[2]),mx=(d.P[0].H[0]+d.P[0].S[0]+d.P[0].fl[0]+d.P[0].fr[0])/4,L0=Math.max(1,...xs.map(x=>Math.abs(x-mx)*1.45));
 pl();ptr(0,buf.fp,3);g.enable(g.BLEND);g.uniform1f(U.mode,3);g.uniform3f(U.col,...(opt.floor||[.82,.865,.875]));g.uniform4fv(U.B,new Float32Array([L0,0,0,mx,0,1,0,0,0,0,.72,0]));g.drawArrays(g.TRIANGLE_STRIP,0,4);
 for(let i=0;i<20;i++)setB(i,J[i],R[i]);ptr(0,buf.p,3);ptr(1,buf.n,3);ptr(2,buf.bi,4);ptr(3,buf.bw,4);ptr(4,buf.ao,1);ptr(5,act(opt.act||key),1);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,buf.I);
 g.uniform4fv(U.B,mat);g.uniform1f(U.mode,2);g.disable(g.DEPTH_TEST);g.enable(g.STENCIL_TEST);g.stencilFunc(g.EQUAL,0,1);g.stencilOp(g.KEEP,g.KEEP,g.INCR);g.drawElements(g.TRIANGLES,G.I.length,g.UNSIGNED_SHORT,0);g.disable(g.STENCIL_TEST);g.enable(g.DEPTH_TEST);g.disable(g.BLEND);g.uniform1f(U.mode,0);g.drawElements(g.TRIANGLES,G.I.length,g.UNSIGNED_SHORT,0);
 pl();ptr(0,buf.rp,3);ptr(1,buf.rn,3);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,buf.ri);g.uniform1f(U.mode,1);
 const iron=[.17,.2,.22],steel=[.72,.76,.78],bell=(p,s)=>{rod(add(p,s,-.075),add(p,s,.075),.0135,steel);for(const q of[-1,1]){rod(add(p,s,q*.06),add(p,s,q*.095),.05,iron);rod(add(p,s,q*.095),add(p,s,q*.122),.042,iron)}},ax=b=>J[b].v;
 if(d.bell==='R')bell(gr[1],ax(14));if(d.bell==='LR'){bell(gr[0],ax(6));bell(gr[1],ax(14))}if(d.bell==='2')bell(mix(gr[0],gr[1],.5),[0,1,0]);
 if(d.towel)rod(gr[0],gr[1],.017,[.9,.92,.92]);
 if(d.band){const an=(b,q)=>/walk|kick/.test(key)?at(J[b+6],[.4,0,0]):at(J[b+7],[.07,-.074,0]),P={hl:gr[0],hr:gr[1],fl:an(4),fr:an(12)};for(const[a,b]of d.band)rod(P[a]||a,P[b]||b,.0075,[.93,.62,.1]);for(const q of[0,1])if(d.band.some(x=>x.includes(q?'hr':'hl')))rod(add(gr[q],ax(q?14:6),-.05),add(gr[q],ax(q?14:6),.05),.014,iron)}
 if(d.rods)for(const v of d.rods)rod(...v);
 if(d.chair){const[q,y]=d.chair,m=[.62,.66,.68],s=[.27,.36,.4];for(const a of[-.17,.19])for(const z of[.0,.34])rod([q+a,0,z],[q+a,y,z],.013,m);for(let i=0;i<8;i++)rod([q-.19,y+.0,.0+i*.0486],[q+.21,y+.0,.0+i*.0486],.027,s)}
 const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,PW,PH);x.drawImage(cv,0,cv.height-PH,PW,PH,0,0,PW,PH)}
 try{const q=performance.now();G=build();if(G.n>65535)throw Error('mesh '+G.n);setup();Demo.ms=Math.round(performance.now()-q);Demo.n=G.n;Demo.draw=draw}catch(e){console.warn('3D figure off',e)}
 cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',setup)}
Demo.A=A;
}
