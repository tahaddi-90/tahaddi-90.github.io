// Anatomical body: every muscle, tendon and bone is a separate part with its own id.
// Shapes: BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0; reduced, scaled and bound to this app's skeleton.
{
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],nor=a=>mul(a,1/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],orth=(u,s)=>nor(add(u,s,-dot(u,s))),clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const F=(o,s,u)=>{s=nor(s);u=orth(u,s);return{o,s,u,v:cross(s,u)}};
// rotation halfway between two frames, by quaternions
const qt=f=>{const[a,b,c]=[f.s,f.u,f.v],m=[[a[0],b[0],c[0]],[a[1],b[1],c[1]],[a[2],b[2],c[2]]],t=m[0][0]+m[1][1]+m[2][2];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[(m[2][1]-m[1][2])/s,(m[0][2]-m[2][0])/s,(m[1][0]-m[0][1])/s,s/4]}else{const i=m[0][0]>m[1][1]&&m[0][0]>m[2][2]?0:m[1][1]>m[2][2]?1:2,j=(i+1)%3,k=(i+2)%3,s=Math.sqrt(1+m[i][i]-m[j][j]-m[k][k])*2;q=[];q[i]=s/4;q[j]=(m[j][i]+m[i][j])/s;q[k]=(m[k][i]+m[i][k])/s;q[3]=(m[k][j]-m[j][k])/s}return q};
const fq=(q,o)=>{const[x,y,z,w]=q;return{o,s:[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w)],u:[2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w)],v:[2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)]}};
const half=(a,b,o)=>{const p=qt(a),q=qt(b);let d=0;for(let i=0;i<4;i++)d+=p[i]*q[i];const r=p.map((v,i)=>v+(d<0?-1:1)*q[i]),l=Math.hypot(...r)||1;return fq(r.map(v=>v/l),o)};
const carry=(par,rp,r)=>{const k=v=>add(add(mul(par.s,dot(v,rp.s)),par.u,dot(v,rp.u)),par.v,dot(v,rp.v));return{s:k(r.s),u:k(r.u),v:k(r.v)}};
const NB=30,NI=112;
// soft shadow of the body on itself, from a depth picture taken at the light
const SHF=`uniform sampler2D sm;uniform vec4 SV[3];uniform float shon;
float lit(vec3 p,vec3 n){if(shon<.5)return 1.;vec4 q=vec4(p+n*.011,1.);vec3 c=vec3(dot(SV[0],q),dot(SV[1],q),dot(SV[2],q))*.5+.5;if(c.x<.01||c.x>.99||c.y<.01||c.y>.99)return 1.;float s=0.,z=c.z-.0025;for(int i=0;i<3;i++)for(int k=0;k<3;k++)s+=step(z,texture2D(sm,c.xy+(vec2(float(i),float(k))-1.)*.0024).r);return s/9.;}
`;
const VS=`precision highp float;attribute vec4 p,n,bi,bw,mm;attribute vec2 fb;uniform vec4 B[${NB*3}];uniform vec4 V[3];uniform vec4 fit;uniform vec4 S[${NI/2}];uniform float mode,persp,lift;uniform vec2 only;varying vec3 vn,vm,vr,vw;varying vec2 vf;varying vec4 vo;varying vec4 vs;
void main(){vec4 q=vec4(p.xyz/16000.,1.);vec3 P=vec3(0.),N=vec3(0.);for(int j=0;j<4;j++){float w=j==0?bw.x:j==1?bw.y:j==2?bw.z:bw.w;int i=int((j==0?bi.x:j==1?bi.y:j==2?bi.z:bi.w)+.5)*3;vec4 a=B[i],b=B[i+1],c=B[i+2];P+=w*vec3(dot(a,q),dot(b,q),dot(c,q));N+=w*vec3(dot(a.xyz,n.xyz),dot(b.xyz,n.xyz),dot(c.xyz,n.xyz));}
N=normalize(N);float id=p.w;vec4 s4=S[int(id*.5+.01)];vec2 st=mod(id+.5,2.)<1.?s4.xy:s4.zw;
float fl=floor(st.y),cn=fract(st.y);if(fl>3.5){fl-=4.;if(p.z*only.x<-1.){st.x=st.x>1.5?0.:st.x*only.y;cn*=only.y;}}P+=N*.0032*cn*(1.-mm.z);
if(mode>1.5&&mode<2.5)P=vec3(P.x+P.y*.28,.002,P.z-P.y*.22);
vm=N;vw=P;vr=q.xyz;vn=vec3(dot(V[0].xyz,N),dot(V[1].xyz,N),dot(V[2].xyz,N));vf=fb/20000.;vo=mm;vs=vec4(st.x,fl,id,0.);
vec3 e=vec3(dot(V[0].xyz,P),dot(V[1].xyz,P),dot(V[2].xyz,P));float w=1.-e.z*persp;gl_Position=vec4((e.x-fit.x)*fit.z,(e.y-fit.y)*fit.w,-(e.z+lift)*.22*w,w);if(st.x<-.5)gl_Position=vec4(2.,2.,2.,0.);}`;
const FS=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 vn,vm,vr,vw;varying vec2 vf;varying vec4 vo;varying vec4 vs;uniform float mode,cutk,calm,kind,pulse,over;uniform vec3 rimc;
${SHF}float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(vo.w>.5&&(vs.y>.5&&vs.y<1.5||cutk>.5&&vr.x>0.))discard;
if(mode>3.5){gl_FragColor=vec4((vs.z+1.)/255.,0.,0.,1.);return;}
if(mode>2.5){gl_FragColor=vec4(1.);return;}
if(mode>1.5){gl_FragColor=vec4(.02,.05,.065,1.)*.34;return;}
vec3 N=normalize(vn);float X=vs.x>1.5?clamp(vs.x-2.,0.,1.):0.,A=vs.x>1.5?0.:clamp(vs.x,0.,1.),sel=step(1.5,vs.y),T=vo.z;
float w=length(fwidth(vf))+1e-6;vec2 f=vf+.0009*(vec2(n3(vr*70.),n3(vr*70.+9.))-.5);
float a1=1.-smoothstep(.25,.9,w*330.),a2=1.-smoothstep(.25,.9,w*1100.);float f1=n2(f*330.),f2=n2(f*1100.),f3=n2(f*120.);
vec3 b;float gl,rf,H=0.,sss=0.;
if(kind<1.5){
 float g1=smoothstep(.18,.55,f1);H=((g1-.6)*.0011*a1+(f2-.5)*.0004*a2);
 vec3 mu=mix(vec3(.225,.052,.040),vec3(.43,.135,.10),f1*.55+f3*.45);mu*=mix(1.,.78+.42*f2,a2);mu*=mix(1.,.66+.40*g1,a1);
 // working colours: light red for helpers, strong red for the main muscles
 vec3 ne=mix(mu,vec3(dot(mu,vec3(.35,.45,.2)))*vec3(1.42,1.08,.98)+.012,calm);
 vec3 li=mix(vec3(.74,.17,.125),vec3(.60,.165,.115),over)*(.70+.42*f1*a1+.2*(1.-a1)),hi=mix(vec3(.80,.018,.012),vec3(.56,.014,.010),over)*(.66+.50*f1*a1+.25*(1.-a1));
 vec3 m=mix(ne,li,smoothstep(.04,.42,A));m=mix(m,hi,smoothstep(.45,.95,A));
 m=mix(m,vec3(.05,.33,.62)*(.72+.45*f1*a1+.2*(1.-a1)),smoothstep(.05,.9,X)*.9);
 vec3 te=vec3(.60,.535,.43)*(.80+.30*mix(.5,f2,a2)+.12*f1*a1);te=mix(te,te*vec3(1.05,.80,.70),smoothstep(.1,.6,A)*.55);
 float tt=kind>.5?1.:smoothstep(.30,.80,T+(f1-.5)*.45*a1);if(over>.5&&(tt>.6||A<.28&&X<.05&&sel<.5))discard;b=mix(m,te,tt);gl=mix(.42,.62,tt);rf=mix(26.,44.,tt);sss=1.-tt*.7;H*=1.-.5*tt;
}else{float k=n3(vr*220.),k2=n3(vr*45.);b=vec3(.62,.535,.40)*(.82+.16*k+.14*k2);if(kind>2.5)b=vec3(.50,.50,.45)*(.85+.2*k);gl=.28;rf=20.;H=(k-.5)*.0003*(1.-smoothstep(.002,.006,fwidth(vr.y)));}
if(kind>3.5){vec3 q=vec3(vr.xy,abs(vr.z));b=vec3(.66,.63,.60);float r=length((q-EYE).yz);if(q.x>EYE.x){b=mix(b,vec3(.12,.055,.025),smoothstep(.0062,.0054,r));b=mix(b,vec3(.004),smoothstep(.0028,.0023,r));}gl=1.5;rf=160.;H=0.;}
// fibre relief
vec3 dx=dFdx(vw),dy=dFdy(vw);float hx=dFdx(H),hy=dFdy(H);vec3 Nw=normalize(vm),r1=cross(dy,Nw),r2=cross(Nw,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(hx*r1+hy*r2);vec3 Nb=normalize(abs(det)*Nw-gr*1.0);
vec3 Vx=vec3(VX0),dN=Nb-Nw;N=normalize(N+vec3(dot(VR0,dN),dot(VR1,dN),dot(VR2,dN))*.9);
if(!gl_FrontFacing)N=-N;float sh=lit(vw,normalize(vm));
float ao=mix(.10,1.,smoothstep(.10,.92,vo.x))*mix(.35,1.,smoothstep(.05,.85,vo.y));
vec3 l=normalize(vec3(-.50,.62,.60)),l2=normalize(vec3(.90,.10,.22)),v=vec3(0.,0.,1.);
float nl=dot(N,l);vec3 wr=vec3(.34,.10,.07)*sss+.05;vec3 d=max(vec3(0.),(nl+wr)/(1.+wr));
vec3 amb=mix(vec3(.20,.17,.15),vec3(.36,.42,.48),.5+.5*N.y);
vec3 c=b*(d*vec3(2.75,2.55,2.35)*mix(.45,1.,ao)*mix(.22,1.,sh)+amb*ao*1.05+vec3(.50,.62,.70)*max(0.,dot(N,l2))*ao*.85);
vec3 h=normalize(l+v),hb=normalize(l2+v);float nh=max(0.,dot(N,h));
c+=vec3(1.,.95,.88)*(pow(nh,rf)*.30+pow(nh,rf*.3)*.085)*gl*max(0.,nl+.1)*ao*2.*sh;c+=vec3(.6,.75,.85)*pow(max(0.,dot(N,hb)),30.)*.14*gl*ao;
float fr=pow(1.-max(0.,N.z),3.5);c+=rimc*fr*(.16+.55*max(0.,dot(N,l2)))*ao;
c+=vec3(.95,.05,.02)*smoothstep(.7,1.,A)*(1.-T)*(.055+.22*fr)*(kind<.5?1.:0.);
c=mix(c,vec3(dot(c,vec3(.5,.4,.3)))*vec3(.22,1.55,1.75)+vec3(.0,.10,.13)*(.5+fr*2.+.25*pulse),sel*.85);
c=c*(1.+c*.10)/(1.+c*.52);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`;
// ---------- the athlete with skin. Mesh: MakeHuman body (CC0) pulled onto the anatomy above ----------
const VK=`precision highp float;attribute vec4 p,n,bi,bw,mm,v;uniform vec4 B[${NB*3}];uniform vec4 V[3];uniform vec4 fit;uniform vec4 S[${NI/2}];uniform float mode,persp,lift;uniform vec2 only;varying vec3 vn,vm,vr,vw;varying vec4 vo;varying vec3 va;
vec2 st(float id){vec4 s=S[int(id*.5+.01)];return mod(id+.5,2.)<1.?s.xy:s.zw;}
vec2 ac(float id){vec2 s=st(id);float a=s.x;if(s.y>3.5&&p.z*only.x<-1.)a=a>1.5?0.:a*only.y;float f=s.y>3.5?s.y-4.:s.y;return vec2(max(a,0.),step(1.99,f));}
void main(){vec4 q=vec4(p.xyz/16000.,1.);vec3 P=vec3(0.),N=vec3(0.);for(int j=0;j<4;j++){float w=j==0?bw.x:j==1?bw.y:j==2?bw.z:bw.w;int i=int((j==0?bi.x:j==1?bi.y:j==2?bi.z:bi.w)+.5)*3;vec4 a=B[i],b=B[i+1],c=B[i+2];P+=w*vec3(dot(a,q),dot(b,q),dot(c,q));N+=w*vec3(dot(a.xyz,n.xyz),dot(b.xyz,n.xyz),dot(c.xyz,n.xyz));}
N=normalize(N);vec2 a=ac(p.w),b=ac(v.w);float k=mm.z/255.;va=vec3(a.x>1.5||b.x>1.5?0.:mix(b.x,a.x,k),(a.x>1.5?a.x-2.:0.)*k+(b.x>1.5?b.x-2.:0.)*(1.-k),mix(b.y,a.y,k));
if(mode>1.5&&mode<2.5)P=vec3(P.x+P.y*.28,.002,P.z-P.y*.22);
vm=N;vw=P;vr=v.xyz/16000.;vn=vec3(dot(V[0].xyz,N),dot(V[1].xyz,N),dot(V[2].xyz,N));vo=vec4(mm.x/255.,(mm.y-128.)/127.,p.w,mm.w);
vec3 e=vec3(dot(V[0].xyz,P),dot(V[1].xyz,P),dot(V[2].xyz,P));float w=1.-e.z*persp;gl_Position=vec4((e.x-fit.x)*fit.z,(e.y-fit.y)*fit.w,-(e.z+lift)*.22*w,w);}`;
const FK=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 vn,vm,vr,vw;varying vec4 vo;varying vec3 va;uniform float mode,pulse;uniform vec3 rimc,eye,nip;uniform vec4 VQ[3];
${SHF}float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(mode>3.5){gl_FragColor=vec4((floor(vo.z+.5)+1.)/255.,0.,0.,1.);return;}if(mode>2.5){gl_FragColor=vec4(1.);return;}if(mode>1.5){gl_FragColor=vec4(.02,.05,.065,1.)*.34;return;}
vec3 N=normalize(vn),b;vec3 q=vec3(vr.xy,abs(vr.z));float kd=vo.w,gl=.5,rf=34.,sk=0.,hr=0.,H=0.;
float n1=ns(vr*34.),n2=ns(vr*210.),px=length(fwidth(vr)),fine=1.-smoothstep(.0004,.0016,px);
if(kd<.5){sk=1.;float n3=ns(vr*760.);b=vec3(.47,.235,.140)*(.90+.20*n1)*(.97+.06*n2);b*=mix(vec3(1.),vec3(1.10,.88,.82),smoothstep(.35,.8,ns(vr*11.+3.))*.35);
 // grooves between muscles are deeper and warmer, bellies catch the light
 float gv=clamp(-vo.y,0.,1.),cr=clamp(vo.y,0.,1.);b*=mix(vec3(1.),vec3(.66,.52,.46),gv*.75);b*=1.+.10*cr;gl+=.30*cr;
 H=((n3-.5)*.00022*fine+(n2-.5)*.00016);
 b=mix(b,vec3(.27,.105,.075),smoothstep(.0125,.0095,length((q-nip)*vec3(.6,1.,1.)))*.8);
 vec3 e=q-eye;if(q.y>1.5){float sx=smoothstep(.045,.105,q.x),ed=mix(.010,.004,sx)*(ns(vr*150.)-.5),hb=mix(1.672,1.727,sx)-.045*smoothstep(.02,-.05,q.x)+.012*smoothstep(.028,.05,q.z)*sx,wd=mix(.030,.004,smoothstep(.07,.11,q.x));
  hr=smoothstep(-.3*wd,wd,q.y-hb+ed)*mix(.72,1.,smoothstep(1.70,1.74,q.y+.3*max(0.,q.x-.09)));
  float br=(e.y-.0225-.10*(q.z-.03)+18.*(q.z-.034)*(q.z-.034)),bm=smoothstep(.0052,.0018,abs(br))*smoothstep(.0115,.0155,q.z)*smoothstep(.061,.050,q.z)*step(.08,q.x);hr=max(hr,bm*(.65+.35*n2));
  b=mix(b,vec3(.40,.155,.12),smoothstep(1.,.55,length(vec2((q.y-1.612)/.0095,q.z/.0245)))*step(.13,q.x)*.75);
  float bd=smoothstep(1.624,1.600,q.y-.35*max(0.,.10-q.x))*smoothstep(1.545,1.575,q.y)*smoothstep(.02,.05,q.x);b=mix(b,b*vec3(.42,.46,.52),bd*(.5+.4*n2));}
 b=mix(b,vec3(.020,.015,.012)*(.7+.9*ns(vr*vec3(260.,120.,260.))),hr);sk*=1.-hr;
 float A=clamp(va.x,0.,1.);vec3 re=mix(vec3(.66,.20,.14),vec3(.62,.03,.02),smoothstep(.4,.95,A))*(.85+.3*n1);b=mix(b,re,smoothstep(.02,.5,A)*(1.-hr)*.42);b=mix(b,vec3(.07,.27,.50),smoothstep(.05,.8,va.y)*.4);
 b=mix(b,vec3(.06,.46,.56),va.z*.85);
}else if(kd<1.5){float r=length((q-eye).yz);b=vec3(.62,.58,.55);b=mix(b,vec3(.10,.045,.02),smoothstep(.0066,.0058,r));b=mix(b,vec3(.004),smoothstep(.0030,.0025,r));gl=1.6;rf=220.;}
else{float wd=1.036+.01*q.x;if(q.y>wd||q.y<.782+.25*max(0.,q.z-.1))discard;float ln=smoothstep(.0015,.0005,abs(q.y-wd+.034))+smoothstep(.0015,.0005,abs(q.y-.795-.25*max(0.,q.z-.1)));b=vec3(.010,.020,.026)*(.75+.5*ns(vr*vec3(420.,60.,420.)));b*=1.-.55*min(1.,ln);b=mix(b,vec3(.30,.045,.025),smoothstep(.0045,.0035,abs(q.z-.165+.12*(q.y-.9))));b=mix(b,vec3(.018,.036,.046),step(wd-.034,q.y));gl=.12;rf=12.;H=(ns(vr*vec3(60.,18.,60.))-.5)*.004;}
vec3 dx=dFdx(vw),dy=dFdy(vw),Nw=normalize(vm),r1=cross(dy,Nw),r2=cross(Nw,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(H)*r1+dFdy(H)*r2),dN=normalize(abs(det)*Nw-gr)-Nw;N=normalize(N+vec3(dot(VQ[0].xyz,dN),dot(VQ[1].xyz,dN),dot(VQ[2].xyz,dN))*.8);
float sh=lit(vw,Nw),o=mix(.16,1.,smoothstep(.05,.95,vo.x));vec3 l=normalize(vec3(-.62,.62,.48)),l2=normalize(vec3(.92,.16,.12)),v=vec3(0.,0.,1.);
float nl=dot(N,l);vec3 wr=vec3(.30,.11,.07)*sk+.03;vec3 d=max(vec3(0.),(nl+wr)/(1.+wr));d=mix(d,d*d,.25)*mix(vec3(.16,.09,.07)*sk+.10,vec3(1.),sh);
vec3 am=mix(vec3(.17,.13,.11),vec3(.30,.35,.41),.5+.5*N.y);vec3 c=b*(d*vec3(3.0,2.78,2.5)*mix(.55,1.,o)+am*o+vec3(.70,.84,.95)*pow(max(0.,dot(N,l2)),1.3)*o*1.1);
vec3 h=normalize(l+v),hb=normalize(l2+v);float nh=max(0.,dot(N,h)),fr=pow(1.-max(0.,N.z),4.);
c+=vec3(1.,.95,.88)*(pow(nh,rf)*.20+pow(nh,rf*.3)*.10)*gl*max(0.,nl+.1)*o*sh*1.9;c+=vec3(.7,.85,.95)*pow(max(0.,dot(N,hb)),22.)*.12*gl*o;c+=rimc*fr*(.10+.50*max(0.,dot(N,l2)))*o;
c+=vec3(.9,.05,.02)*smoothstep(.6,1.,va.x)*.03*sk;c=c*(1.+c*.12)/(1.+c*.52);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`;
let g,pr,pk,UK={},sh=null,man=null,manl=null,U={},H=null,L=null,W=new Float32Array(NI*2),bad=0;
const mat=new Float32Array(NB*12),ID={};
async function read(f){const q=await fetch(f+'?v=21');if(!q.ok)throw Error(f+' '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n;let o=4+l;const T=(C,k)=>{const b=k*C.BYTES_PER_ELEMENT,v=new C(a.slice(o,o+b));o+=b;return v};
 const P=T(Int16Array,3*n),fb=T(Int16Array,2*n),I=T(Uint32Array,h.t),N=T(Int8Array,3*n),bi=T(Uint8Array,4*n),bw=T(Uint8Array,4*n),a1=T(Uint8Array,n),a2=T(Uint8Array,n),id=T(Uint8Array,n),te=T(Uint8Array,n),cu=T(Uint8Array,n),p=new Int16Array(4*n),nn=new Int8Array(4*n),mm=new Uint8Array(4*n);
 for(let i=0;i<n;i++){for(let j=0;j<3;j++){p[4*i+j]=P[3*i+j];nn[4*i+j]=N[3*i+j]}p[4*i+3]=id[i];mm[4*i]=a1[i];mm[4*i+1]=a2[i];mm[4*i+2]=te[i];mm[4*i+3]=cu[i]}
 const to=h.ids.reduce((q,e)=>q+e[2],0);let s=0,z=to;h.ids.forEach((e,i)=>{ID[e[0]]=i;h.ids[i]={k:e[0],kind:e[0]==='eye'?4:e[0]==='cart'||e[0]==='ccart'||e[0]==='disk'?3:e[1],a:s,n:e[2],z,b:e[3]};s+=e[2];z+=e[3]});
 return{...h,p,nn,fb,bi,bw,mm,I}}
// two sizes of the same body: a light one for small pictures and shadows, a detailed one for the big views
const load=async()=>{[L,manl]=await Promise.all([read('lite.bin'),readMan('manlo.bin')]);man=manl;H=L;return H},more=async()=>{const m=await readMan('man.bin');if(g)bufs(m);man=m;const h=await read('anat.bin');reps(h);if(g)bufs(h);H=h;ready();return h},ready=()=>{API.full=1};
const readMan=async f=>{const q=await fetch(f+'?v=21');if(!q.ok)throw Error(f+' '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n;let o=4+l;const T=(C,k)=>{const b=k*C.BYTES_PER_ELEMENT,v=new C(a.slice(o,o+b));o+=b;return v};
 const P=T(Int16Array,3*n),V=T(Int16Array,3*n),I=T(Uint32Array,h.t),N=T(Int8Array,3*n),bi=T(Uint8Array,4*n),bw=T(Uint8Array,4*n),ao=T(Uint8Array,n),gr=T(Uint8Array,n),kd=T(Uint8Array,n),i1=T(Uint8Array,n),i2=T(Uint8Array,n),mx=T(Uint8Array,n),p=new Int16Array(4*n),v=new Int16Array(4*n),nn=new Int8Array(4*n),mm=new Uint8Array(4*n);
 for(let i=0;i<n;i++){for(let j=0;j<3;j++){p[4*i+j]=P[3*i+j];v[4*i+j]=V[3*i+j];nn[4*i+j]=N[3*i+j]}p[4*i+3]=i1[i];v[4*i+3]=i2[i];mm.set([ao[i],gr[i],mx[i],kd[i]],4*i)}return{...h,p,v,nn,bi,bw,mm,I}};
// one point on the outside of every part, for its label
function reps(h){const seen=h.ids.map(()=>[9,0,9,0]);for(const e of h.ids){const i=ID[e.k],c=h.c[i],A=e.n>40?[e.a,e.n]:[e.z,e.b];for(let t=A[0]*3;t<(A[0]+A[1])*3;t++){const v=h.I[t],x=h.p[4*v]/16000,y=h.p[4*v+1]/16000,z=h.p[4*v+2]/16000;if(h.mm[4*v+3]>127)continue;const d=(h.mm[4*v+1]<95?.05:0)+(x-c[0])**2+(y-c[1])**2+(Math.abs(z)-c[2])**2,o=z<0?2:0;if(d<seen[i][o]){seen[i][o]=d;seen[i][o+1]=v}}if(seen[i][0]===9)seen[i][1]=seen[i][3];if(seen[i][2]===9)seen[i][3]=seen[i][1]}h.rep=seen.map(q=>q[1]);h.rep2=seen.map(q=>q[3])}
function setup(){
 if(!g.getExtension('OES_element_index_uint')||!g.getExtension('OES_standard_derivatives'))throw Error('no index');if(g.getParameter(g.MAX_VERTEX_UNIFORM_VECTORS)<NB*3+NI/2+8)throw Error('few uniforms');
 const e=L.c[ID.eye],eye=[e[0]+.0085,e[1],e[2]];
 const fs=FS.replace('vec3 Vx=vec3(VX0),dN','vec3 dN').replace(/VR(\d)/g,'VQ[$1].xyz').replace('uniform vec3 rimc;','uniform vec3 rimc;uniform vec4 VQ[3];').replace(/EYE/g,`vec3(${eye.map(v=>v.toFixed(5))})`);
 const mk=(vs,f,at)=>{const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(pr,x)}at.forEach((a,i)=>g.bindAttribLocation(pr,i,a));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));const U={};for(const u of['B','V','VQ','S','fit','mode','persp','cutk','calm','kind','pulse','rimc','only','lift','over','sm','SV','shon','eye','nip'])U[u]=g.getUniformLocation(pr,u);return[pr,U]};
 [pr,U]=mk(VS,fs,['p','n','bi','bw','mm','fb']);[pk,UK]=mk(VK,FK,['p','n','bi','bw','mm','v']);
 sh=null;if(g.getExtension('WEBGL_depth_texture')){const z=1024,t=g.createTexture(),c=g.createTexture();for(const[x,a]of[[t,g.DEPTH_COMPONENT],[c,g.RGBA]]){g.bindTexture(g.TEXTURE_2D,x);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE);g.texImage2D(g.TEXTURE_2D,0,a,z,z,0,a,a===g.RGBA?g.UNSIGNED_BYTE:g.UNSIGNED_SHORT,null)}
  const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,c,0);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,t,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE)sh={f,t,z};g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,null)}
 for(const h of new Set([L,H,man,manl]))if(h)bufs(h)}
function bufs(h){const b=(d,k=g.ARRAY_BUFFER)=>{const x=g.createBuffer();g.bindBuffer(k,x);g.bufferData(k,d,g.STATIC_DRAW);return x};h.buf={p:b(h.p),n:b(h.nn),bi:b(h.bi),bw:b(h.bw),mm:b(h.mm),fb:b(h.fb||h.v),man:!!h.v,I:b(h.I,g.ELEMENT_ARRAY_BUFFER)}}
const use=h=>{const b=h.buf;ptr(0,b.p,4,g.SHORT,false);ptr(1,b.n,4,g.BYTE,true);ptr(2,b.bi,4,g.UNSIGNED_BYTE,false);ptr(3,b.bw,4,g.UNSIGNED_BYTE,true);ptr(4,b.mm,4,g.UNSIGNED_BYTE,!b.man);ptr(5,b.fb,b.man?4:2,g.SHORT,false);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b.I)};
const ptr=(i,b,n,t,z)=>{g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,t,z,0,0)};
function bones(J,h){const Q=L.Q;for(const q of[0,1]){const b=4+8*q;J[22+q]=half(carry(J[2],Q[2],Q[b]),J[b],J[b].o);J[24+q]=half(carry(J[0],Q[0],Q[b+5]),J[b+5],J[b+5].o);J[26+q]=half(J[b],J[b+1],J[b+1].o);J[28+q]=half(J[b+5],J[b+6],J[b+6].o)}
 for(let i=0;i<NB;i++){const p=J[i],r=h.Q[i],o=i*12;for(let a=0;a<3;a++){const m=[0,1,2].map(b=>p.s[a]*r.s[b]*h.LS[i]+p.u[a]*r.u[b]+p.v[a]*r.v[b]);mat[o+4*a]=m[0];mat[o+4*a+1]=m[1];mat[o+4*a+2]=m[2];mat[o+4*a+3]=p.o[a]-dot(m,r.o)}}}
// st: {id:{a:activation 0..1, c:contraction 0..1, hide, sel, cut}}
function states(st={},hide){W.fill(0);L.ids.forEach((e,i)=>{const s=st[e.k]||{};W[2*i]=s.hide||hide?.has(e.k)?-1:s.a||0;W[2*i+1]=(s.sel?2:s.cut?1:0)+(s.o?4:0)+clamp((s.c||0)*.98,0,.98)});}
function parts(h,all){const by=[[],[],[],[],[]];h.ids.forEach((e,i)=>{if(W[2*i]>-.5)by[e.kind].push(e)});by.forEach((P,k)=>{if(!P.length)return;g.uniform1f(U.kind,k);for(const[s,c]of all?[['a','n'],['z','b']]:[['a','n']]){let a=0,n=0;const fl=()=>{if(n)g.drawElements(g.TRIANGLES,n*3,g.UNSIGNED_INT,a*12)};for(const e of P){if(!e[c])continue;if(n&&a+n===e[s])n+=e[c];else{fl();a=e[s];n=e[c]}}fl()}})}
// parts under the shorts stand further in front, so the cloth never tears them
const SHORT=new Set('gmax gmed gmin tfl rf vl vm vi bfl st sm sart grac addL addM pect rotl psoa ilia'.split(' '));
const RI=[.45,.62,.70];
function common(U,q,V,fit,persp){g.uniform4fv(U.B,mat);g.uniform4fv(U.S,W);g.uniform4fv(U.V,V);if(U.VQ)g.uniform4fv(U.VQ,V);g.uniform4fv(U.fit,fit);g.uniform1f(U.persp,persp);g.uniform2f(U.only,...(q.only||[0,0]));if(U.lift)g.uniform1f(U.lift,0);if(U.over)g.uniform1f(U.over,0);if(U.pulse)g.uniform1f(U.pulse,Math.sin((q.t||0)*5));if(U.rimc)g.uniform3f(U.rimc,...(q.rim||RI));if(U.cutk)g.uniform1f(U.cutk,q.cut===false?0:1);if(U.calm)g.uniform1f(U.calm,q.calm??.6);if(U.eye)g.uniform3f(U.eye,...man.eye);if(U.nip)g.uniform3f(U.nip,...man.nip)}
// depth of the body seen from the key light, which stays beside the camera
function light(q,m){const V=q.V,ld=m?[-.62,.62,.48]:[-.50,.62,.60],w=nor([0,1,2].map(a=>V[a]*ld[0]+V[4+a]*ld[1]+V[8+a]*ld[2])),x=nor(cross([0,1,0],w)),y=cross(w,x),c=mul(add(q.J[0].o,q.J[2].o),.5),R=1.32,ax=(a,s)=>[...mul(a,s),-dot(a,c)*s];
 const vp=g.getParameter(g.VIEWPORT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,sh.f);g.viewport(0,0,sh.z,sh.z);g.clearColor(1,1,1,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.disable(g.BLEND);g.disable(g.STENCIL_TEST);g.enable(g.DEPTH_TEST);
 // the scene shader writes depth -e.z*.22, so scale the third axis to fill -1..1
 const sv=[...ax(x,1/R),...ax(y,1/R),...ax(w,-1/1.6)],U1=m?UK:U,h=m?manl:L;g.useProgram(m?pk:pr);bones(q.J,h);common(U1,q,q.V,q.fit,0);const full=[x,y,mul(w,1/(1.6*.22))],off=full.map(a=>-dot(a,c));
 g.uniform4fv(U1.V,full.flatMap(a=>[...a,0]));g.uniform4fv(U1.fit,[-off[0],-off[1],1/R,1/R]);const zo=off[2];g.uniform1f(U1.lift,zo);g.uniform1f(U1.mode,3);use(h);m?g.drawElements(g.TRIANGLES,h.I.length,g.UNSIGNED_INT,0):parts(h,false);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(...vp);return sv}
function body(q){const m=q.skin&&man&&!q.all;states(q.st,q.hide);g.disable(g.CULL_FACE);
 let sv=null;if(sh&&!q.pick&&!q.lite&&!API.slow){sv=light(q,m)}
 const son=U=>{g.uniform1f(U.shon,sv?1:0);if(sv){g.uniform4fv(U.SV,sv);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,sh.t);g.uniform1i(U.sm,0)}};
 if(m){const h=q.lite||API.slow?manl:man;g.useProgram(pk);bones(q.J,h);common(UK,q,q.V,q.fit,q.persp||0);
  const all=()=>g.drawElements(g.TRIANGLES,h.I.length,g.UNSIGNED_INT,0);use(h);if(q.pick){g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.uniform1f(UK.mode,4);all();return}
  if(q.shadow!==false){use(manl);g.enable(g.BLEND);g.uniform1f(UK.mode,2);g.disable(g.DEPTH_TEST);g.enable(g.STENCIL_TEST);g.stencilFunc(g.EQUAL,0,1);g.stencilOp(g.KEEP,g.KEEP,g.INCR);g.drawElements(g.TRIANGLES,manl.I.length,g.UNSIGNED_INT,0);g.disable(g.STENCIL_TEST);g.enable(g.DEPTH_TEST);use(h)}
  g.disable(g.BLEND);son(UK);g.uniform1f(UK.mode,0);all();
  // the working muscles themselves, with their fibres, show through the skin
  const a=q.lite||API.slow?L:H,keep=new Float32Array(W);a.ids.forEach((e,i)=>{const s=W[2*i];if(!(s>.3||W[2*i+1]%4>=2&&W[2*i]>=0)||e.kind)W[2*i]=-1});const on=new Float32Array(W);if(a.ids.some((e,i)=>W[2*i]>-.5)){g.useProgram(pr);bones(q.J,a);use(a);for(const z of[0,1]){W.set(on);a.ids.forEach((e,i)=>{if(SHORT.has(e.k)!==!!z)W[2*i]=-1});common(U,q,q.V,q.fit,q.persp||0);son(U);g.uniform1f(U.lift,z?.036:.020);g.uniform1f(U.over,1);g.uniform1f(U.mode,0);parts(a,false)}}W.set(keep);bones(q.J,a)
 }else{const h=(q.lite||API.slow)&&!q.all?L:H;g.useProgram(pr);bones(q.J,h);common(U,q,q.V,q.fit,q.persp||0);
  if(q.pick){g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.uniform1f(U.mode,4);use(h);parts(h,q.all);return}
  if(q.shadow!==false){g.enable(g.BLEND);g.uniform1f(U.mode,2);g.disable(g.DEPTH_TEST);g.enable(g.STENCIL_TEST);g.stencilFunc(g.EQUAL,0,1);g.stencilOp(g.KEEP,g.KEEP,g.INCR);use(L);parts(L,false);g.disable(g.STENCIL_TEST);g.enable(g.DEPTH_TEST)}
  g.disable(g.BLEND);son(U);g.uniform1f(U.mode,0);use(h);parts(h,q.all)}
 for(let i=0;i<6;i++)g.disableVertexAttribArray(i)}
// standing still in the anatomical position, arms a little apart
function stand(arm=.42,leg=.09){const J=[],at=(f,k)=>add(f.o,f.s,k);J[0]=F([0,.94,0],[0,1,0],[1,0,0]);J[1]=F([0,1.19,0],[0,1,0],[1,0,0]);J[2]=F([0,1.44,0],[0,1,0],[1,0,0]);J[3]=J[2];for(const q of[0,1]){const z=q?-1:1,b=4+8*q;J[b]=F([0,1.44,.18*z],[0,-Math.cos(arm),Math.sin(arm)*z],[1,0,0]);J[b+1]=F(at(J[b],.3),add(J[b].s,[.14,0,0]),[1,0,0]);J[b+2]=F(at(J[b+1],.27),J[b+1].s,[1,0,-.35*z]);J[b+3]=F(at(J[b+2],H.hl[0]),add(J[b+2].s,J[b+2].u,.18),J[b+2].u);J[b+4]=F(at(J[b+3],H.hl[1]),add(J[b+3].s,J[b+2].u,.25),J[b+2].u);J[20+q]=half(J[b+1],{...J[b+2],o:0},J[b+1].o);J[b+5]=F([0,.94,.1*z],[.0,-Math.cos(leg),Math.sin(leg)*z],[1,0,0]);J[b+6]=F(at(J[b+5],.448),[-.03,-1,.02*z],[1,0,0]);J[b+7]=F(at(J[b+6],.427),[1,0,.16*z],[0,1,0])}return J}
// where a part is now, after the last body(): for labels
function spot(k,s){const i=ID[k];if(!H.rep||i===undefined)return null;const v=(s<0?H.rep2:H.rep)[i],p=[0,1,2].map(a=>H.p[4*v+a]/16000),o=[0,0,0];let n=[0,0,0];for(let j=0;j<4;j++){const w=H.bw[4*v+j]/255,b=H.bi[4*v+j]*12;if(w)for(let a=0;a<3;a++){o[a]+=w*(mat[b+4*a]*p[0]+mat[b+4*a+1]*p[1]+mat[b+4*a+2]*p[2]+mat[b+4*a+3]);n[a]+=w*(mat[b+4*a]*H.nn[4*v]+mat[b+4*a+1]*H.nn[4*v+1]+mat[b+4*a+2]*H.nn[4*v+2])/127}}return{p:o,n}}
const API={load,more,spot,ID,get H(){return H},get man(){return man},stand,body,go(gl){g=gl;setup();API.ready=1;if(API.full===undefined&&H!==L)API.full=1},setup,ready:0};window.ANA=API;
}
