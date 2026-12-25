// Realistic 3D man. Mesh: MakeHuman base mesh (CC0), prepared by build/human.mjs into human.gz. Working muscles are painted on the skin.
{
const D=Demo.D,add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]),mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],nor=a=>mul(a,1/(len(a)||1)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],orth=(u,s)=>nor(add(u,s,-dot(u,s))),clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
// main and helping muscles for every movement
const A={push:'pec|tri dA abs',pike:'dA dL|tri trap',close:'tri|pec dA',reach:'quad glu|dA dL ere',squat:'quad glu|abs ere add',lunge:'quad glu|ham gmed',bridge:'glu|ham ere',w:'rhom dP|trap ere',towel:'rhom dP|trap fore',rplank:'glu ham|ere dP tri',split:'quad glu|ham gmed add',calf:'calf|tib',plank:'abs|ob dA quad',climber:'abs flex|dA quad',walkout:'abs dA|ham calf',side:'ob gmed|abs dL',bug:'abs|ob flex',bird:'ere glu|dP abs',cat:'ere|abs',hip:'flex quad|glu',thor:'pec ob|rhom',fpress:'pec|tri dA',press:'dA dL|tri trap ob',tri:'tri|abs',row:'lat rhom|bic dP fore',pover:'lat|pec tri',curl:'bic|fore',march:'flex fore|ob trap',thr:'quad glu dA|tri abs dL',bpress:'pec|tri dA',bohp:'dA dL|tri trap',btri:'tri|dP',bsquat:'quad glu|ere add',bwalk:'gmed|glu quad',brow:'lat rhom|bic dP',bapart:'dP rhom|trap',bcurl:'bic|fore',bkick:'glu|ham ere',bthr:'quad glu dA|tri abs dL',neck:'trap|',chest:'pec|dA bic',quad:'quad|flex',calfw:'calf|ham',ham:'ham|calf',shx:'dP|rhom',trix:'tri|lat',sideb:'ob lat|',hsit:'ham|calf',fold:'ere ham|calf',lng:'quad flex|glu',knee:'glu|ere',fly:'add|glu',child:'ere lat|glu',lie:'abs|ob',prop:'ere|abs',tilt:'abs|glu ob',hinge:'ham glu|ere',walk:'quad calf|glu tib'};
// rest frames: o origin, s along the bone, u front
const F=(o,s,u)=>{s=nor(s);u=orth(u,s);return{o,s,u,v:cross(s,u)}},at=(f,p)=>add(add(add(f.o,f.s,p[0]),f.u,p[1]),f.v,p[2]);
const R=[F([0,.94,0],[0,1,0],[1,0,0]),F([0,1.19,0],[0,1,0],[1,0,0]),F([0,1.44,0],[0,1,0],[1,0,0]),F([0,1.44,0],[0,1,0],[1,0,0])];
const ua=[0,-Math.cos(.72),Math.sin(.72)],bend=(f,o,q)=>F(o,add(mul(f.s,Math.cos(q)),f.u,Math.sin(q)),add(mul(f.u,Math.cos(q)),f.s,-Math.sin(q)));
R[4]=F([0,1.44,.18],ua,[1,0,0]);R[5]=bend(R[4],at(R[4],[.3,0,0]),.25);R[6]=F(at(R[5],[.27,0,0]),R[5].s,R[5].u);R[7]=bend(R[6],at(R[6],[.088,0,0]),.2);R[8]=bend(R[7],at(R[7],[.042,0,0]),.25);
R[9]=F([0,.94,.1],[Math.sin(.32),-Math.cos(.32),.12],[1,0,0]);R[10]=F(at(R[9],[.448,0,0]),[-.3,-.95,.06],[1,0,0]);R[11]=F(at(R[10],[.427,0,0]),[1,0,.1],[0,1,0]);
for(let i=4;i<12;i++){const f=R[i],m=p=>[p[0],p[1],-p[2]];R[i+8]=F(m(f.o),m(f.s),m(f.u))}
for(const p of D.child?.P||[]){p.fl=[-.55,.06,.13];p.fr=[-.55,.06,-.13]}
if(D.climber)D.climber.kp=[1,.3,0];
let G=null;
let Q=R,LS=[];
async function load(){const q=await fetch('human.bin');if(!q.ok)throw Error('human '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n;let o=4+l;const T=(C,k)=>{const b=k*C.BYTES_PER_ELEMENT,v=new C(a.slice(o,o+b));o+=b;return v};
 const P=Float32Array.from(T(Int16Array,3*n),v=>v/16000),I=T(Uint16Array,h.t),N=Float32Array.from(T(Int8Array,3*n),v=>v/127),BI=T(Uint8Array,4*n),BW=Float32Array.from(T(Uint8Array,4*n),v=>v/255),A=T(Uint8Array,n),K=T(Uint8Array,n),O=new Float32Array(2*n);for(let i=0;i<n;i++){O[2*i]=A[i]/255;O[2*i+1]=K[i]}
 Q=h.Q;LS=h.LS;MG=h.m;G={n,P,I,N,BI,BW,O,M:h.m.map(()=>Float32Array.from(T(Uint8Array,n),v=>v/255)),hl:h.hl,eye:h.eye,nip:h.nip}}
let MG=[];
// renderer
const cv=document.createElement('canvas');cv.width=cv.height=2;const g=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true,stencil:true});// a browser without 3D shows pictures of the same man, taken from this 3D body. Never a drawing
const SP={"push":[460,226,9,0],"press":[186,460,9,0],"tri":[150,460,9,0],"squat":[226,460,9,0],"lunge":[290,460,9,0],"bridge":[460,214,9,0],"row":[426,460,9,0],"curl":[208,460,9,0],"towel":[304,460,9,0],"split":[284,460,9,0],"calf":[160,460,9,0],"plank":[460,174,9,0],"side":[460,388,9,0],"bug":[460,210,16,1],"bird":[460,216,16,1],"cat":[460,322,9,0],"hip":[372,460,9,0],"pike":[460,396,9,0],"close":[460,220,9,0],"reach":[260,460,9,0],"w":[460,128,9,0],"rplank":[460,264,9,0],"climber":[460,236,16,1],"walkout":[444,460,16,1],"fpress":[460,324,9,0],"pover":[460,268,9,0],"march":[192,460,16,1],"thr":[200,460,9,0],"bpress":[270,460,9,0],"bohp":[178,460,9,0],"btri":[148,460,9,0],"bsquat":[234,460,9,0],"bwalk":[282,460,9,0],"brow":[460,440,9,0],"bapart":[420,460,9,0],"bcurl":[208,460,9,0],"bkick":[264,460,9,0],"bthr":[202,460,9,0],"thor":[460,400,16,1],"lie":[460,198,9,0],"tilt":[460,174,9,0],"child":[460,234,9,0],"neck":[210,460,9,0],"chest":[392,460,9,0],"quad":[258,460,9,0],"calfw":[374,460,9,0],"ham":[460,384,9,0],"knee":[460,200,9,0],"fly":[298,460,9,0],"prop":[460,212,9,0],"hinge":[228,460,9,0],"walk":[192,460,16,1],"shx":[220,460,9,0],"trix":[144,460,9,0],"sideb":[198,460,9,0],"hsit":[438,460,9,0],"fold":[460,458,9,0],"lng":[430,460,9,0],"qset":[460,338,9,0],"slr":[460,188,9,0],"laq":[390,460,9,0],"abd":[460,218,9,0],"saq":[460,180,9,0],"hams":[460,304,9,0],"sol":[332,460,9,0],"heel":[204,460,9,0],"dkn":[460,246,9,0],"pir":[460,282,9,0],"aham":[460,312,9,0],"crun":[460,226,9,0],"bdog":[460,210,9,0],"wall":[320,460,9,0],"sitst":[272,460,9,0],"rdl":[244,460,9,0],"brdl":[244,460,9,0],"stepj":[266,460,16,1],"tandem":[262,460,9,0],"onel":[264,460,9,0],"hknee":[192,460,16,1],"jack":[264,460,9,0],"dip":[400,460,9,0],"sq2":[260,460,9,0],"pu2":[460,226,9,0],"mc2":[460,236,16,1],"cr2":[460,226,9,0]},IM={},pic=(c,key,t)=>{const m=SP[key],w=c.clientWidth,h=c.clientHeight;if(!m||!w||!h)return;let i=IM[key];if(!i){i=IM[key]=new Image();i.src='man/'+key+'.webp'}if(!i.complete||!i.naturalWidth)return;const r=Math.min(2,devicePixelRatio||1),W=Math.round(w*r),H=Math.round(h*r);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const u=((t/D[key].t)%1+1)%1,n=m[2],f=m[3]?Math.floor(u*n)%n:Math.round((n-1)*(u<.06?0:u<.44?(u-.06)/.38:u<.56?1:u<.94?1-(u-.56)/.38:0)),k=Math.min(W/m[0],H/m[1]),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.imageSmoothingQuality='high';x.drawImage(i,m[0]*f,0,m[0],m[1],(W-m[0]*k)/2,(H-m[1]*k)/2,m[0]*k,m[1]*k)};
const nop=()=>{},back=e=>{if(!(window.ANA&&ANA.ready)){Demo.draw=pic;Demo.ms=1;Demo.pic=1;if(window.ANA)ANA.failed=1;console.warn('3D off, using pictures',e||'')}};Demo.draw=nop;
if(g&&window.DecompressionStream){load().then(init).catch(back);setTimeout(()=>{if(!(window.ANA&&ANA.ready))back('slow')},15000)}else back('no webgl');
function init(){let pr,U={},buf={},acts={};
const VS=`attribute vec3 p,n;attribute vec4 bi,bw;attribute float ac;attribute vec2 ao;uniform vec4 B[72];uniform vec4 V[3];uniform vec4 fit;uniform float mode;varying vec3 vn,vr;varying float va,vo,vk;varying vec3 vw,vm;
vec4 L(int i){return B[i];}void main(){vec4 q=vec4(p,1.);vec3 P=vec3(0.),N=vec3(0.);for(int j=0;j<4;j++){float w=j==0?bw.x:j==1?bw.y:j==2?bw.z:bw.w;int i=int((j==0?bi.x:j==1?bi.y:j==2?bi.z:bi.w)+.5)*3;vec4 a=B[i],b=B[i+1],c=B[i+2];P+=w*vec3(dot(a,q),dot(b,q),dot(c,q));N+=w*vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n));}
if(mode>1.5&&mode<2.5)P=vec3(P.x+P.y*.28,.002,P.z-P.y*.22);vw=P;N=normalize(N);vn=vec3(dot(V[0].xyz,N),dot(V[1].xyz,N),dot(V[2].xyz,N));vr=p;va=ac;vo=ao.x;vk=ao.y;vm=N;vec3 e=vec3(dot(V[0].xyz,P),dot(V[1].xyz,P),dot(V[2].xyz,P));gl_Position=vec4((e.x-fit.x)*fit.z,(e.y-fit.y)*fit.w,-e.z*.22,1.);}`;
const FS=`precision highp float;varying vec3 vn,vr,vw,vm;varying float va,vo,vk;uniform float mode;uniform vec3 col,nip;uniform vec4 hem;
float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(mode>1.5&&mode<2.5){gl_FragColor=vec4(.05,.12,.15,1.)*.2;return;}if(mode>2.5){float r=length(vr.xz);float a=1.-smoothstep(.55,1.,r);gl_FragColor=vec4(col,1.)*a;return;}
vec3 N=normalize(vn),b=pow(col,vec3(2.2));float sk=0.,gl=.35,rf=40.,hr=0.;vec3 q=vec3(vr.x,vr.y,abs(vr.z));
if(mode<.5){float A=clamp(va,0.,1.),n1=ns(vr*38.),n2=ns(vr*230.);
if(vk<.5){sk=1.;b=vec3(.50,.262,.165)*(.9+.2*n1)*(.965+.07*n2);
float cool=smoothstep(1.55,1.45,q.y);b*=mix(vec3(1.05,.98,.95),vec3(1.),cool);
b=mix(b,vec3(.30,.12,.085),smoothstep(.0125,.0095,length((q-nip)*vec3(.6,1.,1.)))*.8);
vec3 e=q-hem.xyz;
if(q.y>1.5){float sx=smoothstep(.045,.105,q.x),ed=mix(.010,.004,sx)*(ns(vr*150.)-.5),hb=mix(1.672,1.727,sx)-.045*smoothstep(.02,-.05,q.x)+.012*smoothstep(.028,.05,q.z)*sx,wd=mix(.030,.004,smoothstep(.07,.11,q.x));
hr=smoothstep(-.3*wd,wd,q.y-hb+ed)*mix(.72,1.,smoothstep(1.70,1.74,q.y+.3*max(0.,q.x-.09)));
float br=(e.y-.0225-.10*(q.z-.03)+18.*(q.z-.034)*(q.z-.034));float bm=smoothstep(.0052,.0018,abs(br))*smoothstep(.0115,.0155,q.z)*smoothstep(.061,.050,q.z)*step(.08,q.x);hr=max(hr,bm*(.65+.35*n2));
b=mix(b,vec3(.40,.155,.12),smoothstep(1.,.55,length(vec2((q.y-LIPY)/.0095,q.z/.0245)))*step(.13,q.x)*.75);
float bd=smoothstep(LIPY+.012,LIPY-.012,q.y-.35*max(0.,.10-q.x))*smoothstep(1.545,1.575,q.y)*smoothstep(.02,.05,q.x);b=mix(b,b*vec3(.55,.60,.66),bd*(.38+.35*n2));}
b=mix(b,vec3(.022,.016,.013)*(.7+.9*ns(vr*vec3(260.,120.,260.))),hr);sk*=1.-hr;}
else if(vk<1.5){float r=length((q-hem.xyz).yz);b=vec3(.62,.58,.55);b=mix(b,vec3(.10,.045,.02),smoothstep(.0066,.0058,r));b=mix(b,vec3(.004),smoothstep(.0030,.0025,r));gl=1.6;rf=220.;}
else{float wd=1.052+.01*q.x;if(q.y>wd||q.y<.765+.25*max(0.,q.z-.1))discard;float ln=smoothstep(.0015,.0005,abs(q.y-wd+.034))+smoothstep(.0015,.0005,abs(q.y-.778-.25*max(0.,q.z-.1)));b=vec3(.012,.030,.040)*(.75+.5*ns(vr*vec3(420.,60.,420.)));b*=1.-.55*min(1.,ln);b=mix(b,vec3(.022,.052,.066),step(wd-.034,q.y));gl=.12;rf=12.;}
float fb=.72+.5*ns(vr*vec3(95.,26.,95.)+n1);float aa=smoothstep(.08,.5,A)*(1.-hr);vec3 mu=mix(vec3(.60,.17,.11),vec3(.56,.035,.018),smoothstep(.45,.9,A))*fb;b=mix(b,mu,aa*(vk>1.5?.5:.86));sk*=1.-aa*.5;gl+=aa*.25;}
float o=mode<.5?vo*vo*(3.-2.*vo):1.;o=mix(.12,1.,o);vec3 l=normalize(vec3(-.48,.62,.62)),f=normalize(vec3(.85,.12,.25)),v=vec3(0.,0.,1.);
float nl=dot(N,l);vec3 wr=vec3(.38,.16,.10)*sk+.06;vec3 d=max(vec3(0.),(nl+wr)/(1.+wr));d*=d*.35+.65;
vec3 c=b*(d*vec3(2.35,2.2,2.02)*mix(.55,1.,o)+(vec3(.30,.36,.42)*(.55+.45*vm.y)+vec3(.20,.13,.09)*(.5-.5*vm.y))*o*1.05+vec3(.42,.55,.62)*max(0.,dot(N,f))*o);
float fr=pow(1.-max(0.,N.z),4.);vec3 h=normalize(l+v);float nh=max(0.,dot(N,h));c+=vec3(1.,.96,.9)*(pow(nh,rf)*.16+pow(nh,rf*.28)*.07)*gl*2.*max(0.,nl+.15)*o;c+=vec3(.42,.55,.62)*fr*(.10+.35*max(0.,dot(N,f)))*o;
c=c*(1.+c*.12)/(1.+c*.55);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`.replace(/LIPY/g,'1.612');
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(pr,x)};
const vb=(d,T=Float32Array,k=g.ARRAY_BUFFER)=>{const b=g.createBuffer();g.bindBuffer(k,b);g.bufferData(k,new T(d),g.STATIC_DRAW);return b};
const AT=['p','n','bi','bw','ao','ac'];
function setup(){pr=g.createProgram();sh(g.VERTEX_SHADER,VS);sh(g.FRAGMENT_SHADER,FS);AT.forEach((a,i)=>g.bindAttribLocation(pr,i,a));g.linkProgram(pr);g.useProgram(pr);for(const u of['B','V','fit','mode','col','hem'])U[u]=g.getUniformLocation(pr,u);acts={};
 buf={p:vb(G.P),n:vb(G.N),bi:vb(G.BI),bw:vb(G.BW),ao:vb(G.O),I:vb(G.I,Uint16Array,g.ELEMENT_ARRAY_BUFFER)};
 // unit rod along s with rounded rim, and a floor disc
 const p=[],n=[],ix=[],Q=28,rg=[[0,0,-1],[0,.86,-1],[.06,1,0],[.94,1,0],[1,.86,1],[1,0,1]];rg.forEach(([s,r,a],j)=>{for(let i=0;i<=Q;i++){const q=i/Q*6.2832,c=Math.cos(q),e=Math.sin(q),z=Math.abs(a)===1?.15:1;p.push(s,c*r,e*r);n.push(a,c*z,e*z);if(j&&i<Q){const o=j*(Q+1)+i,u=o-Q-1;ix.push(u,o,u+1,u+1,o,o+1)}}});buf.rp=vb(p);buf.rn=vb(n);buf.ri=vb(ix,Uint16Array,g.ELEMENT_ARRAY_BUFFER);buf.rl=ix.length;
 buf.fp=vb([-1,0,-1,1,0,-1,-1,0,1,1,0,1]);g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform4f(U.hem,...G.eye,0);g.uniform3f(g.getUniformLocation(pr,"nip"),...G.nip)}
const ptr=(i,b,n)=>{g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,0,0)};
const act=k=>{if(!acts[k]){const[a,b]=(A[k]||'|').split('|').map(x=>x.split(' ').filter(Boolean)),v=new Float32Array(G.n);G.M.forEach((m,j)=>{const w=a.includes(MG[j])?1:b.includes(MG[j])?.45:0;if(w)for(let i=0;i<v.length;i++)v[i]=Math.max(v[i],m[i]*w)});acts[k]=vb(v)}return acts[k]};
const on=()=>window.ANA&&ANA.ready,hl=()=>on()?(Demo.skin&&ANA.man?ANA.man.hl:ANA.H.hl):G.hl;
// pose
function pose(d,t){const q=d.seq||[0,1],n=q.length,f=((t/d.t)%1+1)%1*n,i=Math.floor(f),u=clamp((f-i-.12)/.76),e=u*u*(3-2*u),a=d.P[q[i]],b=d.P[q[(i+1)%n]],o={},Z=[0,0,1];for(const k of['H','S','hl','hr','fl','fr'])o[k]=mix(a[k],b[k],e);const df=(k,z)=>mix(a[k]||z,b[k]||z,e);o.sz=nor(df('sz',Z));o.nz=a.nz||b.nz?nor(mix(a.nz||a.sz||Z,b.nz||b.sz||Z,e)):o.sz;o.hz=nor(df('hz',Z));const hd=p=>p.hd||add(p.S,nor(sub(p.S,p.H)),.27),md=p=>p.M||mix(p.H,p.S,.5);o.hd=mix(hd(a),hd(b),e);o.M=mix(md(a),md(b),e);o.toe=a.toe;if(a.epl||b.epl)o.epl=mix(a.epl||d.epl||d.ep||[-1,-.3,.2],b.epl||d.epl||d.ep||[-1,-.3,.2],e);return o}
function ik(a,b,l1,l2,pole){let d=sub(b,a),n=len(d);const u=nor(d),m=l1+l2-.002;n=clamp(n,.05,m);b=add(a,u,n);const c=(l1*l1-l2*l2+n*n)/(2*n),h=Math.sqrt(Math.max(0,l1*l1-c*c)),p=orth(pole,u);return{j:add(add(a,u,c),p,h),e:b,f1:add(mul(p,Math.max(c,.02)),u,-h),f2:add(mul(p,Math.max(n-c,.02)),u,h)}}
const TUCK=/^(push|pike|close|plank|climber|walkout)$/,GRIP=/^(squat|press|tri|row|fpress|pover|curl|march|thr|towel|bpress|bohp|btri|bsquat|brow|bapart|bcurl|bthr)$/;
const low=(a,b,l1,l2,p,z)=>{let r;for(const t of[0,.25,.5,.75,1]){r=ik(a,b,l1,l2,mix(nor(p),[0,.35,z],t));if(r.j[1]>.045)break}return r};
function frames(key,o){const d=D[key],J=[],flip=p=>[p[0],p[1],-p[2]],ep=d.ep||[-1,-.3,.2],kp=d.kp||[1,0,0],sp=(a,b,l)=>{const s=sub(b,a);return F(a,s,cross(nor(s),l))};
 J[0]={...sp(o.H,o.M,o.hz)};J[1]=F(o.M,sub(o.S,o.H),cross(nor(sub(o.S,o.H)),nor(add(o.sz,o.hz))));J[2]=F(o.S,sub(o.S,o.M),cross(nor(sub(o.S,o.M)),o.sz));J[3]=F(o.S,sub(o.hd,o.S),cross(nor(sub(o.hd,o.S)),o.nz));
 const grip=[];
 [1,-1].forEach((z,q)=>{const sh=add(o.S,o.sz,.18*z),hp=add(o.H,o.hz,.1*z),b=4+8*q;let w=z>0?o.hl:o.hr,a;
  if(key==='side'&&z<0){const e=[sh[0],.05,0];a={j:e,e:[sh[0],.05,.27],f1:[0,0,-1],f2:[0,1,0]}}else a=low(sh,w,.3,.27,z>0?(o.epl||d.epl||ep):key==='side'?[0,0,1]:flip(ep),z);
  J[b]=F(sh,sub(a.j,sh),mul(a.f1,-1));const fs=nor(sub(a.e,a.j)),flat=a.e[1]<.1;J[b+1]=F(a.j,fs,flat&&Math.abs(fs[1])<.5?[0,-1,0]:mul(a.f2,-1));
  let hs=fs,hu=J[b+1].u,cr=.35;if(flat){hs=Math.abs(fs[1])>.6?[1,0,.12*z]:[fs[0],0,fs[2]];hu=/^(bridge|tilt|bug|fly|ham|knee|b90|lie)$/.test(key)?[0,-1,0]:[0,-1,0];cr=.06}
  else if(!/curl|lie/.test(key)){const tw=(/^(pike|bpress|press|bohp|thr|bthr)$/.test(key)?1.2:.95)*z,v=cross(fs,hu);hu=add(mul(hu,Math.cos(tw)),v,Math.sin(tw)*-1)}
  if(GRIP.test(key)&&!(key==='row'&&z>0)&&!((key==='press'||key==='curl')&&z>0))cr=1.35;
  J[b+2]=F(flat?[a.e[0],Math.max(a.e[1],.022),a.e[2]]:a.e,hs,hu);J[b+3]=bend(J[b+2],at(J[b+2],[hl()[0],0,0]),cr*.8);J[b+4]=bend(J[b+3],at(J[b+3],[hl()[1],0,0]),cr*1.3);{const f=J[b+1],p=orth(J[b+2].v,f.s),w=Math.atan2(dot(cross(f.v,p),f.s),dot(f.v,p))/2;J[20+q]=F(f.o,f.s,add(mul(f.u,Math.cos(w)),cross(f.s,f.u),Math.sin(w)));const c=J[2],r=Q[4+8*q],k=v=>add(add(mul(c.u,v[0]),c.s,v[1]),c.v,v[2]);J[22+q]=F(sh,add(k(r.s),J[b].s,.75),add(k(r.u),J[b].u,.75))};grip[q]=at(J[b+2],cr>1?[.082,.03,0]:[.05,.02,0]);
  let ft=z>0?o.fl:o.fr;const tuck=TUCK.test(key)&&!(key==='walkout'&&o.H[1]>.75&&o.S[1]>1);if(tuck&&ft[1]<.16)ft=[ft[0],.155,ft[2]];const l=ik(hp,ft,.448,.427,z>0?kp:flip(kp));J[b+5]=F(hp,sub(l.j,hp),l.f1);const ls=nor(sub(l.e,l.j)),lf=orth(l.f2,ls);J[b+6]=F(l.j,ls,lf);
  let s,u=add(mul(ls,-1),lf,.25);const y=l.e[1];
  if(/^(lunge|split|hip)$/.test(key)&&y>.1&&ls[1]>-.75&&y<.3||key==='hip'&&z<0){s=[.12,-(Math.max(y,.1)-.02),0];u=[1,1,0]}else if(tuck&&y<.3){s=[.12,-1,0];u=[1,.2,0]}else if(/^(w|prop|child)$/.test(key)||(lf[1]<-.5&&ls[1]>-.4&&y<.25)){s=[ls[0],Math.min(0,ls[1]),ls[2]];u=[0,-1,0];if(y<.05)s[1]=0}
  else if(ls[1]<-.45&&(y<.115||o.toe)){s=[1,o.toe?-(y-.07)/.13:0,.1*z];u=[0,1,0]}else if(ls[1]<.2&&y>.115&&y<.3&&ls[0]<0){s=[.13,-(y-.06),0];u=[0,1,0]}else s=add(lf,ls,.35);
  J[b+7]=F(l.e,s,u)});return[J,grip]}
const mat=new Float32Array(288),setB=(i,p,r)=>{const o=i*12;for(let a=0;a<3;a++){let m=[];for(let b=0;b<3;b++)m[b]=p.s[a]*r.s[b]*(LS[i]||1)+p.u[a]*r.u[b]+p.v[a]*r.v[b];mat[o+4*a]=m[0];mat[o+4*a+1]=m[1];mat[o+4*a+2]=m[2];mat[o+4*a+3]=p.o[a]-dot(m,r.o)}};
const one=new Float32Array(12),rod=(a,b,r,c)=>{const d=sub(b,a),l=len(d)||.001,s=nor(d),f=F(a,s,Math.abs(s[1])>.9?[1,0,0]:[0,1,0]);for(let i=0;i<3;i++){one[4*i]=f.s[i]*l;one[4*i+1]=f.u[i]*r;one[4*i+2]=f.v[i]*r;one[4*i+3]=a[i]}g.uniform4fv(U.B,one);g.uniform3f(U.col,...c);g.drawElements(g.TRIANGLES,buf.rl,g.UNSIGNED_SHORT,0)};
function draw(c,key,t,opt={}){const d=D[key],w=c.clientWidth,h=c.clientHeight;if(!d||!w||!h||g.isContextLost())return;const r=Math.min(2,devicePixelRatio||1),PW=Math.round(w*r),PH=Math.round(h*r);if(c.width!==PW||c.height!==PH){c.width=PW;c.height=PH}if(cv.width<PW||cv.height<PH){cv.width=Math.max(cv.width,PW);cv.height=Math.max(cv.height,PH)}
 const yaw=-((opt.yaw??d.yaw)+(opt.still?0:Math.sin(t*.45)*.32)),cy=Math.cos(yaw),sy=Math.sin(yaw),pt=opt.pitch??.2,cp=Math.cos(pt),sp=Math.sin(pt);
 if(!d.bx){let a=9,b=-9,k=9,e=-9;for(const s of[-.32,0,.32]){const q=-(d.yaw+s),X=Math.cos(q),Y=Math.sin(q);for(const p of d.P)for(const n of['H','S','hl','hr','fl','fr','hd']){const v=p[n]||add(p.S,nor(sub(p.S,p.H)),.27),x=v[0]*X+v[2]*Y,z=-v[0]*Y+v[2]*X,y=v[1]*cp-z*sp;a=Math.min(a,x-.2);b=Math.max(b,x+.2);k=Math.min(k,y-.15);e=Math.max(e,y+.19)}}d.bx=[a,b,k,e]}
 const[x0,x1,y0,y1]=opt.box||d.bx,k=Math.min(w/(x1-x0),h/(y1-y0))*.97,o=pose(d,t),[J,gr]=frames(key,o);
 g.viewport(0,0,PW,PH);g.clearColor(0,0,0,0);g.disable(g.SCISSOR_TEST);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT|g.STENCIL_BUFFER_BIT);
 const VV=[cy,0,sy,0,sy*sp,cp,-cy*sp,0,-sy*cp,sp,cy*cp,0],FF=[(x0+x1)/2,(y0+y1)/2,2*k/w,2*k/h];g.useProgram(pr);g.uniform4fv(U.V,VV);g.uniform4fv(U.fit,FF);
 // floor
 const pl=()=>{for(const i of[1,2,3,4,5])g.disableVertexAttribArray(i);g.vertexAttrib4f(2,0,0,0,0);g.vertexAttrib4f(3,1,0,0,0);g.vertexAttrib2f(4,1,0);g.vertexAttrib1f(5,0);g.vertexAttrib3f(1,0,1,0)};
 const xs=[o.H,o.S,o.fl,o.fr,o.hd].map(p=>p[0]),zs=[o.hl,o.hr,o.fl,o.fr].map(p=>p[2]),mx=(d.P[0].H[0]+d.P[0].S[0]+d.P[0].fl[0]+d.P[0].fr[0])/4,L0=Math.max(1,...xs.map(x=>Math.abs(x-mx)*1.45));
 pl();ptr(0,buf.fp,3);g.enable(g.BLEND);g.uniform1f(U.mode,3);g.uniform3f(U.col,...(opt.floor||[.10,.17,.20]));g.uniform4fv(U.B,new Float32Array([L0,0,0,mx,0,1,0,0,0,0,.72,0]));g.drawArrays(g.TRIANGLE_STRIP,0,4);
 if(on()){ANA.body({J,V:VV,fit:FF,t,lite:PH<520,skin:Demo.skin,...(Demo.work?Demo.work(opt.act||key,d,t,opt):{})});if(opt.view)opt.view(VV,FF);g.useProgram(pr)}else{for(let i=0;i<24;i++)setB(i,J[i],Q[i]);ptr(0,buf.p,3);ptr(1,buf.n,3);ptr(2,buf.bi,4);ptr(3,buf.bw,4);ptr(4,buf.ao,2);ptr(5,act(opt.act||key),1);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,buf.I);
 g.uniform4fv(U.B,mat);g.uniform1f(U.mode,2);g.disable(g.DEPTH_TEST);g.enable(g.STENCIL_TEST);g.stencilFunc(g.EQUAL,0,1);g.stencilOp(g.KEEP,g.KEEP,g.INCR);g.drawElements(g.TRIANGLES,G.I.length,g.UNSIGNED_SHORT,0);g.disable(g.STENCIL_TEST);g.enable(g.DEPTH_TEST);g.disable(g.BLEND);g.uniform1f(U.mode,0);g.drawElements(g.TRIANGLES,G.I.length,g.UNSIGNED_SHORT,0)}
 pl();ptr(0,buf.rp,3);ptr(1,buf.rn,3);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,buf.ri);g.uniform1f(U.mode,1);
 const iron=[.17,.2,.22],steel=[.72,.76,.78],bell=(p,s)=>{rod(add(p,s,-.075),add(p,s,.075),.0135,steel);for(const q of[-1,1]){rod(add(p,s,q*.06),add(p,s,q*.095),.05,iron);rod(add(p,s,q*.095),add(p,s,q*.122),.042,iron)}},ax=b=>J[b].v;
 if(d.bell==='R')bell(gr[1],ax(14));if(d.bell==='LR'){bell(gr[0],ax(6));bell(gr[1],ax(14))}if(d.bell==='2')bell(mix(gr[0],gr[1],.5),[0,1,0]);
 if(d.towel)rod(gr[0],gr[1],.017,[.9,.92,.92]);
 if(d.band){const an=(b,q)=>/walk|kick/.test(key)?at(J[b+6],[.4,0,0]):at(J[b+7],[.07,-.074,0]),P={hl:gr[0],hr:gr[1],fl:an(4),fr:an(12)};for(const[a,b]of d.band)rod(P[a]||a,P[b]||b,.0075,[.93,.62,.1]);for(const q of[0,1])if(d.band.some(x=>x.includes(q?'hr':'hl')))rod(add(gr[q],ax(q?14:6),-.05),add(gr[q],ax(q?14:6),.05),.014,iron)}
 if(d.rods)for(const v of d.rods)rod(...v);
 if(d.chair){const[q,y]=d.chair,m=[.62,.66,.68],s=[.27,.36,.4];for(const a of[-.17,.19])for(const z of[.0,.34])rod([q+a,0,z],[q+a,y,z],.013,m);for(let i=0;i<8;i++)rod([q-.19,y+.0,.0+i*.0486],[q+.21,y+.0,.0+i*.0486],.027,s)}
 const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,PW,PH);x.drawImage(cv,0,cv.height-PH,PW,PH,0,0,PW,PH)}
 try{const q=performance.now();setup();Demo.ms=Math.round(performance.now()-q);Demo.n=G.n;Demo.cv=cv;Demo.g=g;ANA.load().then(()=>{ANA.go(g);Demo.draw=draw;Demo.pic=0;return ANA.more()}).catch(back)}catch(e){back(e)}
 cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{setup();if(window.ANA&&ANA.ready)ANA.setup()})}
Demo.A=A;Demo.skin??=1;
}
