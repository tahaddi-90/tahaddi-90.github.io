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
float lit(vec3 p,vec3 n){if(shon<.5)return 1.;vec4 q=vec4(p+n*.011,1.);vec3 c=vec3(dot(SV[0],q),dot(SV[1],q),dot(SV[2],q))*.5+.5;if(c.x<.01||c.x>.99||c.y<.01||c.y>.99)return 1.;float s=0.,z=c.z-.003,a=6.2832*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));for(int i=0;i<12;i++){float k=float(i),t=a+k*2.39996;s+=step(z,texture2D(sm,c.xy+vec2(cos(t),sin(t))*sqrt((k+.5)/12.)*.0055).r);}return s/12.;}
`;
const VS=`precision highp float;attribute vec4 p,n,bi,bw,mm;attribute vec2 fb;uniform vec4 B[${NB*3}];uniform vec4 V[3];uniform vec4 fit;uniform vec4 S[${NI/2}];uniform float mode,persp,lift;uniform vec2 only;varying vec3 vn,vm,vr,vw;varying vec2 vf;varying vec4 vo;varying vec4 vs;
void main(){vec4 q=vec4(p.xyz/16000.,1.);vec3 P=vec3(0.),N=vec3(0.);for(int j=0;j<4;j++){float w=j==0?bw.x:j==1?bw.y:j==2?bw.z:bw.w;int i=int((j==0?bi.x:j==1?bi.y:j==2?bi.z:bi.w)+.5)*3;vec4 a=B[i],b=B[i+1],c=B[i+2];P+=w*vec3(dot(a,q),dot(b,q),dot(c,q));N+=w*vec3(dot(a.xyz,n.xyz),dot(b.xyz,n.xyz),dot(c.xyz,n.xyz));}
N=normalize(N);float id=p.w;vec4 s4=S[int(id*.5+.01)];vec2 st=mod(id+.5,2.)<1.?s4.xy:s4.zw;
float fl=floor(st.y),cn=fract(st.y);if(fl>3.5){fl-=4.;if(p.z*only.x<-1.){st.x=st.x>1.5?0.:st.x*only.y;cn*=only.y;}}P+=N*.0032*cn*(1.-mm.z);
if(mode>1.5&&mode<2.5)P=vec3(P.x+P.y*(.28+(mode-2.)*.22),.002,P.z-P.y*(.22-(mode-2.)*.16));
vm=N;vw=P;vr=q.xyz;vn=vec3(dot(V[0].xyz,N),dot(V[1].xyz,N),dot(V[2].xyz,N));vf=fb/20000.;vo=mm;vs=vec4(st.x,fl,id,0.);
vec3 e=vec3(dot(V[0].xyz,P),dot(V[1].xyz,P),dot(V[2].xyz,P));float w=1.-e.z*persp;gl_Position=vec4((e.x-fit.x)*fit.z,(e.y-fit.y)*fit.w,-(e.z+lift)*.22*w,w);if(st.x<-.5)gl_Position=vec4(2.,2.,2.,0.);}`;
const FS=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 vn,vm,vr,vw;varying vec2 vf;varying vec4 vo;varying vec4 vs;uniform float mode,cutk,calm,kind,pulse,over,xr;uniform vec3 rimc;
${SHF}float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(vo.w>.5&&(vs.y>.5&&vs.y<1.5||cutk>.5&&vr.x>0.))discard;
if(mode>3.5){gl_FragColor=vec4((vs.z+1.)/255.,0.,0.,1.);return;}
if(mode>2.5){gl_FragColor=vec4(1.);return;}
if(mode>1.5){gl_FragColor=vec4(.012,.030,.040,1.)*.17;return;}
// X-ray look: bright bones, the working ones glow
if(xr>-.5){vec3 n=normalize(vn);if(!gl_FrontFacing)n=-n;float d=.5+.5*dot(n,normalize(vec3(-.45,.65,.62))),e=pow(1.-abs(n.z),2.),q=clamp(vs.x,0.,1.),o=mix(.45,1.,vo.x),k=n3(vr*160.);vec3 c=mix(vec3(.30,.50,.62),vec3(.93,.98,1.),d)*o*(.90+.14*k)+vec3(.35,.70,.95)*e*.55;vec3 w=mix(vec3(.95,.30,.03),vec3(1.,.66,.22),d*o)+vec3(1.,.45,.10)*e*.7;if(kind<.5)w=mix(vec3(.80,.06,.03),vec3(1.,.25,.12),d)+vec3(1.,.3,.2)*e*.5;c=mix(c,w*(.72+.38*xr),smoothstep(0.,.5,q));gl_FragColor=vec4(min(c,1.),1.);return;}
vec3 N=normalize(vn);float X=vs.x>1.5?clamp(vs.x-2.,0.,1.):0.,A=vs.x>1.5?0.:clamp(vs.x,0.,1.),sel=step(1.5,vs.y),T=vo.z;
float w=length(fwidth(vf))+1e-6;vec2 f=vf+.0009*(vec2(n3(vr*70.),n3(vr*70.+9.))-.5);
float a1=1.-smoothstep(.25,.9,w*330.),a2=1.-smoothstep(.25,.9,w*1100.);float f1=n2(f*330.),f2=n2(f*1100.),f3=n2(f*120.);
vec3 b;float gl,rf,H=0.,sss=0.;
if(kind<1.5){
 float g1=smoothstep(.18,.55,f1);H=((g1-.6)*.0011*a1+(f2-.5)*.0004*a2);
 vec3 mu=mix(vec3(.225,.052,.040),vec3(.43,.135,.10),f1*.55+f3*.45);mu*=mix(1.,.78+.42*f2,a2);mu*=mix(1.,.66+.40*g1,a1);
 // working colours: light red for helpers, strong red for the main muscles
 vec3 ne=mix(mu,vec3(dot(mu,vec3(.35,.45,.2)))*vec3(1.42,1.08,.98)+.012,calm);
 vec3 li=mix(vec3(.60,.060,.036),vec3(.60,.165,.115),over)*(.70+.42*f1*a1+.2*(1.-a1)),hi=mix(vec3(.90,.020,.008),vec3(.56,.014,.010),over)*(.66+.50*f1*a1+.25*(1.-a1));
 vec3 m=mix(ne,li,smoothstep(.04,.42,A));m=mix(m,hi,smoothstep(.45,.95,A));
 m=mix(m,vec3(.05,.33,.62)*(.72+.45*f1*a1+.2*(1.-a1)),smoothstep(.05,.9,X)*.9);
 vec3 te=mix(vec3(.47,.40,.315),vec3(.36,.215,.165),step(.21,calm)*step(calm,.23))*(.80+.30*mix(.5,f2,a2)+.12*f1*a1);te=mix(te,te*vec3(1.05,.80,.70),smoothstep(.1,.6,A)*.55);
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
c+=(vec3(.95,.05,.02)*(.055+.22*fr)+vec3(.95,.16,.05)*.30*pow(max(0.,N.z),3.)*(.45+.75*f1*a1+.3*(1.-a1)))*smoothstep(.62,1.,A)*(1.-T)*(kind<.5?1.:0.);
c=mix(c,vec3(dot(c,vec3(.5,.4,.3)))*vec3(.22,1.55,1.75)+vec3(.0,.10,.13)*(.5+fr*2.+.25*pulse),sel*.85);
c=c*(1.+c*.10)/(1.+c*.52);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`;
// ---------- the athlete with skin. Mesh: MakeHuman body (CC0) pulled onto the anatomy above ----------
const VK=`precision highp float;attribute vec4 p,n,bi,bw,mm,v,x;attribute vec2 uv;varying vec2 vu;uniform vec4 B[${NB*3}];uniform vec4 V[3];uniform vec4 fit;uniform vec4 S[${NI/2}];uniform float mode,persp,lift,hair;uniform vec2 only;varying vec3 vn,vm,vr,vw;varying vec4 vo,vf,va;
vec2 st(float id){vec4 s=S[int(id*.5+.01)];return mod(id+.5,2.)<1.?s.xy:s.zw;}
vec3 ac(float id){vec2 s=st(id);float a=s.x,c=fract(s.y);if(s.y>3.5&&p.z*only.x<-1.){a=a>1.5?0.:a*only.y;c*=only.y;}float f=s.y>3.5?s.y-4.:s.y;return vec3(max(a,0.),step(1.99,f),c);}
void main(){vu=vec2(uv.x,1.-uv.y);vec4 q=vec4(p.xyz/16000.,1.);vec3 P=vec3(0.),N=vec3(0.);for(int j=0;j<4;j++){float w=j==0?bw.x:j==1?bw.y:j==2?bw.z:bw.w;int i=int((j==0?bi.x:j==1?bi.y:j==2?bi.z:bi.w)+.5)*3;vec4 a=B[i],b=B[i+1],c=B[i+2];P+=w*vec3(dot(a,q),dot(b,q),dot(c,q));N+=w*vec3(dot(a.xyz,n.xyz),dot(b.xyz,n.xyz),dot(c.xyz,n.xyz));}
N=normalize(N);vec3 a=ac(p.w),b=ac(v.w);float k=mm.z/255.;P+=N*.0042*mix(b.z,a.z,k)*(1.-x.z/255.)*smoothstep(.5,.9,k);if(mm.w>1.5&&mm.w<2.5)P+=N*(.0015*smoothstep(.955,1.0,v.y/16000.)+.002+.003*smoothstep(1.,1.03,v.y/16000.));va.w=k;vf=vec4(x.xy/20000.,x.zw/255.);va.xyz=vec3(a.x>1.5||b.x>1.5?0.:mix(b.x,a.x,k),(a.x>1.5?a.x-2.:0.)*k+(b.x>1.5?b.x-2.:0.)*(1.-k),mix(b.y,a.y,k));
if(mode>1.5&&mode<2.5)P=vec3(P.x+P.y*(.28+(mode-2.)*.22),.002,P.z-P.y*(.22-(mode-2.)*.16));
vec3 hq=v.xyz/16000.;if(mm.w<.5&&hq.y>1.6&&hair<.5){float sx=smoothstep(.045,.105,hq.x),hb=mix(1.672,1.727,sx)-.045*smoothstep(.02,-.05,hq.x)+.012*smoothstep(.028,.05,abs(hq.z))*sx,hh=smoothstep(-.004,.034,hq.y-hb);P+=N*hh*(.0085+.0095*smoothstep(1.70,1.76,hq.y)+.0030*sin(hq.x*170.+hq.z*90.)*sin(hq.z*190.-hq.x*60.));}
vm=N;vw=P;vr=hq;vn=vec3(dot(V[0].xyz,N),dot(V[1].xyz,N),dot(V[2].xyz,N));vo=vec4(mm.x/255.,(mm.y-128.)/127.,p.w,mm.w);
vec3 e=vec3(dot(V[0].xyz,P),dot(V[1].xyz,P),dot(V[2].xyz,P));float w=1.-e.z*persp;gl_Position=vec4((e.x-fit.x)*fit.z,(e.y-fit.y)*fit.w,-(e.z+lift)*.22*w,w);}`;
const FK=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 vn,vm,vr,vw;varying vec4 vo,vf;varying vec4 va;uniform float mode,pulse,xr;uniform vec3 rimc,eye,nip;uniform vec4 VQ[3];uniform sampler2D tx,tc,tn,tp;uniform float rev,shoe,hair;varying vec2 vu;
${SHF}float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
// light spread of a rough surface; two of them make skin: a broad sheen and a finer oily one
float gx(float nh,float r){float a=r*r,d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
float lobe(float nh,float nl,float nv,float r){float k=r*r*.5;return gx(nh,r)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k)+.02);}
void main(){float kd=vo.w;vec3 q=vec3(vr.xy,abs(vr.z));
if(kd<.5&&q.y>.90&&q.y<.985&&q.z<.26)discard;
if(shoe>.5&&kd<.5&&q.y<.068+.10*max(0.,q.x-.03))discard;
if(mode>3.5){gl_FragColor=vec4((floor(vo.z+.5)+1.)/255.,0.,0.,1.);return;}if(mode>2.5){gl_FragColor=vec4(1.);return;}if(mode>1.5){gl_FragColor=vec4(.012,.030,.040,1.)*.17;return;}
// X-ray look: the skin is only a clear edge, and warm light comes through where the work is
if(xr>-.5){vec3 n=normalize(vn);float z=abs(n.z),e=pow(1.-z,2.1),y=(q.y-.93)/.15,h=exp(-y*y)*(1.-smoothstep(.10,.24,q.z)),s=pow(max(0.,dot(n,normalize(vec3(-.45,.60,.66)))),18.);float cl=xr<0.?0.:step(1.5,kd);if((kd>1.5&&kd<2.5)&&(q.y>1.043||q.y<.782+.25*max(0.,q.z-.1)))discard;vec3 c=vec3(.26,.62,.88)*(e*.95+.055)+vec3(.55,.80,.95)*s*.13;float a=.10+.42*e+.30*cl;c=mix(c,vec3(.10,.20,.29)*(.55+.9*e),cl*.45)+vec3(1.,.40,.07)*h*(.10+.42*xr)*(.35+.65*z);gl_FragColor=vec4(c,a);return;}
float RV=min(1.,min(rev,1.)*4.*smoothstep(.20,.34,clamp(va.x,0.,1.))*(1.-smoothstep(.395,.425,q.z)));if(kd==1.||kd>2.5)RV=0.;if(rev>.5){if(rev<1.5?RV>=.02:RV<.02)discard;}
vec3 N=normalize(vn),b,ph=vec3(.3),rl=vec3(.5,.5,.4);float cav=1.,ow=1.,dk=1.,rf=.46,sp=1.,sk=0.,hr=0.,H=0.;float vk1=va.w,A=clamp(va.x,0.,1.),M=smoothstep(.22,.31,A),hi=smoothstep(.50,.72,A);
vec3 rx=dFdx(vr),ry=dFdy(vr),tw=pow(abs(normalize(cross(rx,ry)+1e-9)),vec3(3.));tw/=tw.x+tw.y+tw.z;float px=length(fwidth(vr));
vec3 t1=texture2D(tx,vr.zy*17.).rgb*tw.x+texture2D(tx,vr.xz*17.).rgb*tw.y+texture2D(tx,vr.xy*17.).rgb*tw.z,t2=texture2D(tx,vr.zy*3.1+.37).rgb*tw.x+texture2D(tx,vr.xz*3.1+.37).rgb*tw.y+texture2D(tx,vr.xy*3.1+.37).rgb*tw.z;
float fine=1.-smoothstep(.0005,.0022,px),n1=ns(vr*30.);
if(rev>.5)M=0.;
// fibres of the muscle below, along its own direction
vec2 f=vf.xy;float w=length(fwidth(f))+1e-6,a1=(1.-smoothstep(.2,.8,w*200.))*step(w,.02),a2=(1.-smoothstep(.2,.8,w*760.))*step(w,.02),f1=n2(f*200.),f2=n2(f*760.);
if(kd<.5){sk=1.;float mt=t2.b-.5,rd=vf.w;
 vec3 bk=texture2D(tc,vu).rgb;ph=vec3(.24*(.6+.8*bk.b));rl=texture2D(tn,vu).rgb;vec3 tn0=pow(texture2D(tp,vu).rgb,vec3(2.2));b=tn0*vec3(.66,.525,.475)*(1.+.10*mt)*(.97+.12*ns(vr*7.));cav=clamp(bk.g*1.04,0.,1.);cav*=cav;ow=smoothstep(.05,.95,bk.r);b*=mix(vec3(.46,.31,.27),vec3(1.),cav);
 float gv=clamp(-vo.y,0.,1.),cr=clamp(vo.y,0.,1.);b*=mix(vec3(1.),vec3(.64,.50,.46),gv);b*=1.+.20*cr;
 b*=1.-.16*fine*smoothstep(.45,.2,t1.r);
 H=(t1.r-.5)*.00034*fine+(t2.g-.5)*.0005+(t2.r-.5)*.00018;rf=.60-.08*(rl.b-.40)-.05*cr+.10*gv+.10*(t2.b-.5)+.05*(t1.r-.5);
 b=mix(b,vec3(.20,.082,.055),.62*smoothstep(.0135,.0080,length((q-nip)*vec3(.6,1.,1.))));
 vec3 e=q-eye;if(q.y>1.5){float sx=smoothstep(.045,.105,q.x),fz=ns(vr*vec3(520.,300.,520.)),ed=mix(.012,.007,sx)*(ns(vr*230.)-.5)+.006*(fz-.5),hb=mix(1.672,1.727,sx)-.045*smoothstep(.02,-.05,q.x)+.012*smoothstep(.028,.05,q.z)*sx,wd=mix(.034,.009,smoothstep(.07,.11,q.x));
  hr=smoothstep(-.35*wd,wd,q.y-hb+ed)*mix(.80,1.,smoothstep(1.70,1.74,q.y+.3*max(0.,q.x-.09)))*mix(1.,.80+.4*fz,fine);hr=min(hr,1.);
  float br=(e.y-.0225-.10*(q.z-.03)+18.*(q.z-.034)*(q.z-.034)),bm=smoothstep(.0074,.0024,abs(br)+.0022*(fz-.5))*smoothstep(.0115,.0165,q.z)*smoothstep(.061,.048,q.z)*step(.08,q.x);hr=max(hr*(1.-.25*hair*(1.-smoothstep(1.67,1.74,q.y))),bm*(.55+.5*fz)*(1.-hair));if(hair>.5&&q.x>.08){float bz=e.y-(.0168+.10*(q.z-.030)-8.*(q.z-.038)*(q.z-.038));b=mix(b,b*vec3(.42,.36,.34),smoothstep(.0050,.0012,abs(bz))*smoothstep(.013,.019,q.z)*smoothstep(.062,.046,q.z)*.75);}
  b=mix(b,b*.72*(.9+.25*ns(vr*vec3(120.,60.,500.))),smoothstep(1.,.5,length(vec2((q.y-1.612)/.0095,q.z/.0245)))*step(.13,q.x)*.22);
  // short beard, moustache, and stronger brows
  float bl=min(1.650,1.5985+.50*max(0.,.136-q.x)),bd=smoothstep(bl+.005,bl-.007,q.y+.004*(fz-.5))*smoothstep(1.541,1.560,q.y-.55*max(0.,.085-q.x))*smoothstep(.030,.050,q.x),up=smoothstep(.031,.025,q.z)*smoothstep(1.6085,1.6125,q.y)*smoothstep(1.6290,1.6225,q.y+.12*q.z)*step(.12,q.x);bd*=1.-smoothstep(1.35,.75,length(vec2((q.y-1.6045)/.0062,q.z/.0235)))*step(.13,q.x);
  float bf=max(bd,up);b=mix(b,mix(vec3(.026,.016,.011)*(.5+ns(vr*vec3(700.,420.,700.))),vec3(.050,.031,.023),hair),bf*mix(mix(.70,.42+.46*smoothstep(.15,.6,fz),fine),.76,hair));bf*=1.-.7*hair;rf=mix(rf,.7,bf);sp*=1.-.7*bf;H+=bf*(ns(vr*vec3(700.,420.,700.))-.5)*.0010;
  // darker lash line
  b*=1.-.55*smoothstep(.0052,.0018,abs(length(vec2((e.y+.0004)*1.75,q.z-eye.z))-.0135))*smoothstep(-.004,.003,e.y)*step(.09,q.x);}
 b=mix(b,mix(vec3(.030,.019,.013)*(.30+.85*ns(vr*vec3(420.,160.,420.))),vec3(.013,.009,.007),hair),hr);sk*=1.-hr;rf=mix(rf,.62,hr);sp*=1.-.72*hr;H+=hr*((ns(vr*vec3(380.,150.,380.))-.5)*.0014+(ns(vr*vec3(120.,95.,120.))-.5)*.0075);b*=mix(1.,.55+.9*ns(vr*vec3(120.,95.,120.)),hr*(1.-hair));H*=1.-hair*hr;
}else if(kd<1.5){float r=length((q-eye).yz),ir=ns(vec3(atan(q.y-eye.y,q.z-eye.z)*9.,r*300.,1.));b=vec3(.27,.262,.262)*mix(.40,1.,smoothstep(.0075,-.0015,q.y-eye.y));b=mix(b,vec3(.16),smoothstep(.009,.0135,r)*.5);b=mix(b,mix(vec3(.13,.060,.022),vec3(.045,.020,.009),ir),smoothstep(.0066,.0058,r));b*=1.-.6*smoothstep(.0009,.0,abs(r-.0062));b=mix(b,vec3(.004),smoothstep(.0030,.0025,r));rf=.12;sp=1.3;}
else if(kd>2.5){float tp=smoothstep(1.66,1.72,q.y);b=mix(mix(vec3(.030,.018,.012),vec3(.060,.034,.021),vf.y*vf.y),mix(vec3(.010,.0065,.005),vec3(.040,.024,.016),vf.y*vf.y),tp)*(.55+.75*vf.x);rf=.44;sp=1.15;cav=.6+.4*vf.x;}
else{float wd=1.043;if(q.y>wd||q.y<.782+.25*max(0.,q.z-.1))discard;float hem=q.y-.795-.25*max(0.,q.z-.1),ln=smoothstep(.0012,.0004,abs(q.y-wd+.034)-.0006)+smoothstep(.0012,.0004,abs(hem)-.0006),wv=sin(vr.y*2600.)*sin((vr.z+vr.x)*2600.)*(1.-smoothstep(.0002,.0008,px));b=vec3(.0165,.0175,.020)*(.80+.30*ns(vr*vec3(90.,30.,90.))+.14*wv);b*=1.-.5*min(1.,ln);b=mix(b,vec3(.085,.09,.10),smoothstep(.0045,.0037,abs(q.z-.165+.12*(q.y-.9)))*step(q.y,wd-.034));float el=step(wd-.034,q.y);b=mix(b,vec3(.022,.024,.028)*(.85+.3*step(.5,fract(q.y*220.))),el);rf=.74;sp=.55;H=(ns(vr*vec3(24.,9.,24.)+vr.yxy*7.)-.5)*.0085*(1.-smoothstep(wd-.050,wd-.034,q.y))+wv*.00006;}
// the working muscle shows through: strong red for the main ones, light red for the helpers
if(M>.001&&kd!=1.){float g1=smoothstep(.15,.6,f1),st=mix(1.,.36+.80*g1,a1)*mix(1.,.74+.50*f2,a2)*(.92+.16*n1),rm=1.-smoothstep(.50,.62,vk1);
 vec3 li=vec3(.52,.175,.150),re=mix(li,vec3(.56,.020,.018),hi)*mix(1.,st,.50);re=mix(re,re*vec3(.40,.34,.38),rm*.55);re*=mix(vec3(.40,.30,.32),vec3(1.),cav)*mix(vec3(1.),vec3(.52,.44,.46),clamp(-vo.y,0.,1.));re=mix(re,mix(vec3(.46,.30,.28),re,.55),smoothstep(.45,.95,vf.z)*.7);
 float am=M*(1.-hr)*mix(.92,.98,hi);if((kd>1.5&&kd<2.5)){/* cloth over a working muscle: the same cloth, dyed */b=mix(b,mix(vec3(.17,.030,.026),vec3(.26,.010,.012),hi)*(b.g/.0175),am*.45);}else{b=mix(b,re,am);H=mix(H,H*.45+(g1-.6)*.0020*a1+(f2-.5)*.00030*a2-rm*.0006,am);rf=mix(rf,.50,am);sp=mix(sp,.72,am);sk=mix(sk,.8,am);}}
b=mix(b,vec3(.07,.27,.50),smoothstep(.05,.8,va.y)*.45*step(kd,.5));b=mix(b,vec3(.05,.42,.52),va.z*.85);
vec3 dx=dFdx(vw),dy=dFdy(vw),Nw=normalize(vm),r1=cross(dy,Nw),r2=cross(Nw,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(H)*r1+dFdy(H)*r2),dN=normalize(abs(det)*Nw-gr)-Nw,Ns=N;N=normalize(N+vec3(dot(VQ[0].xyz,dN),dot(VQ[1].xyz,dN),dot(VQ[2].xyz,dN))*.9);if(kd<.5){vec2 du=dFdx(vu),dv=dFdy(vu);float sg=sign(du.x*dv.y-dv.x*du.y);vec3 TT=dx*dv.y-dy*du.y,BB=dy*du.x-dx*dv.x;float lt=max(dot(TT,TT),dot(BB,BB));if(lt>0.){float il=sg/sqrt(lt);vec2 rq=(rl.rg*2.-1.)*(1.-.6*hr)*mix(1.,.45,M);vec3 dq=(TT*rq.x-BB*rq.y)*il;dq-=Nw*dot(dq,Nw);N=normalize(N+vec3(dot(VQ[0].xyz,dq),dot(VQ[1].xyz,dq),dot(VQ[2].xyz,dq))*.9);}}
if(!gl_FrontFacing&&kd<.5&&q.y>.85&&q.y<1.2&&q.z<.25){b*=.05;sp=0.;dk=.12;}if(!gl_FrontFacing&&(kd>1.5&&kd<2.5)){if(q.y>1.034)discard;N=-N;Ns=-Ns;b*=.12;sp=0.;dk=.12;}
float sh=lit(vw,Nw),o=mix(.10,1.,smoothstep(.02,.95,vo.x))*mix(.30,1.,ow);vec3 l=normalize(vec3(-.62,.62,.48)),l2=normalize(vec3(.92,.20,-.10)),v=vec3(0.,0.,1.);
// light goes a little way into skin: red travels furthest, so the edge of the shade turns warm
float nl=dot(N,l),ns0=dot(Ns,l);vec3 nc=vec3(mix(nl,ns0,.75*sk),mix(nl,ns0,.35*sk),mix(nl,ns0,.15*sk)),wr=vec3(.26,.10,.055)*sk+.02,d=max(vec3(0.),(nc+wr)/((1.+wr)*(1.+wr)));vec3 sv=mix(vec3(sh),pow(vec3(sh+.001),vec3(.72,1.05,1.18)),sk)*.93+vec3(.070,.066,.066);
vec3 oc=vec3(o);float upw=.5+.5*N.y,bk=.5+.5*N.x;
vec3 am=mix(vec3(.045,.046,.052),vec3(.165,.180,.205),upw*upw)+vec3(.050,.062,.078)*bk*bk;
vec3 c=b*(d*sv*vec3(2.86,2.70,2.54)*mix(.42,1.,o)+am*oc*1.05+vec3(.72,.90,1.12)*(pow(max(0.,dot(N,l2)+.10),1.6)*1.85+pow(max(0.,dot(N,vec3(-.90,.18,-.40))+.12),1.8)*1.5)*oc);
float nv=max(.02,N.z),fr=pow(1.-nv,5.),F=(.0195+.36*fr)*sp;vec3 h=normalize(l+v),hb=normalize(l2+v);float nh=max(0.,dot(N,h)),sl=max(0.,nl);
c+=vec3(1.,.96,.90)*(lobe(nh,sl,nv,rf)*.75+lobe(nh,sl,nv,rf*.62)*.20)*F*4.6*sh*o;
// soft boxes of a photo studio mirrored on the skin
vec3 R=vec3(2.*N.z*N.xy,2.*N.z*N.z-1.);float bx=smoothstep(.45,.95,dot(R,normalize(vec3(-.55,.80,.15)))),rb=smoothstep(.35,.95,dot(R,l2));c+=(vec3(.95,.98,1.)*bx*mix(.25,1.,sh)*1.0+vec3(.75,.88,1.)*rb*2.6+vec3(.10,.12,.14)*(.5+.5*R.y))*F*o*(1.-rf*.55);
c+=rimc*pow(1.-nv,3.)*(.05+.42*max(0.,dot(N,l2)+.1))*o;c+=vec3(.9,.03,.015)*hi*M*.018;
c*=.80*dk*((kd>1.5&&kd<2.5)?.72:1.);c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(1./2.2));
// where a muscle works the skin turns to glass: the real muscle below is seen, the skin leaves its shine and a thin edge
RV*=1.-hr;float al=1.-((kd>1.5&&kd<2.5)?.34:.93)*RV;vec3 gl=vec3(1.,.93,.88)*(lobe(nh,sl,nv,.42)*F*2.2*sh+.10*pow(1.-nv,3.))*RV*step(kd,.5);if(rev<3.5){al=1.;gl*=0.;}gl_FragColor=vec4(c*al+gl,al);}`;
const API0={};let g,pr,pk,UK={},pg,UG={},sh=null,man=null,manl=null,U={},H=null,L=null,W=new Float32Array(NI*2),bad=0;
const mat=new Float32Array(NB*12),ID={};
// the marks of the glass skin (2) and the soft tissue behind it (3): a short shader, because these two passes need no skin
const FG=`precision highp float;varying vec3 vn,vr;varying vec4 vo,va;uniform float rev,shoe;
void main(){float kd=vo.w;vec3 q=vec3(vr.xy,abs(vr.z));if(kd==1.||q.z>.42)discard;if(kd<.5&&q.y>.90&&q.y<.985&&q.z<.26)discard;if(kd>1.5&&(q.y>1.043||q.y<.782+.25*max(0.,q.z-.1)))discard;if(4.*smoothstep(.20,.34,clamp(va.x,0.,1.))*(1.-smoothstep(.395,.425,q.z))<.02)discard;if(rev<2.5){gl_FragColor=vec4(0.);return;}
float nl=dot(normalize(vn),normalize(vec3(-.62,.62,.48)));gl_FragColor=vec4(mix(vec3(.30,.10,.085),vec3(.62,.36,.31),clamp(nl*.7+.3,0.,1.))*mix(.55,1.,vo.x),1.);}`;
async function read(f){const q=await fetch(f+'?v=6208');if(!q.ok)throw Error(f+' '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n;let o=4+l;const T=(C,k)=>{const b=k*C.BYTES_PER_ELEMENT,v=new C(a.slice(o,o+b));o+=b;return v};
 const P=T(Int16Array,3*n),fb=T(Int16Array,2*n),I=T(Uint32Array,h.t),N=T(Int8Array,3*n),bi=T(Uint8Array,4*n),bw=T(Uint8Array,4*n),a1=T(Uint8Array,n),a2=T(Uint8Array,n),id=T(Uint8Array,n),te=T(Uint8Array,n),cu=T(Uint8Array,n),p=new Int16Array(4*n),nn=new Int8Array(4*n),mm=new Uint8Array(4*n);
 for(let i=0;i<n;i++){for(let j=0;j<3;j++){p[4*i+j]=P[3*i+j];nn[4*i+j]=N[3*i+j]}p[4*i+3]=id[i];mm[4*i]=a1[i];mm[4*i+1]=a2[i];mm[4*i+2]=te[i];mm[4*i+3]=cu[i]}
 const to=h.ids.reduce((q,e)=>q+e[2],0);let s=0,z=to;h.ids.forEach((e,i)=>{ID[e[0]]=i;h.ids[i]={k:e[0],kind:e[0]==='eye'?4:e[0]==='cart'||e[0]==='ccart'||e[0]==='disk'?3:e[1],a:s,n:e[2],z,b:e[3]};s+=e[2];z+=e[3]});
 return{...h,p,nn,fb,bi,bw,mm,I}}
// two sizes of the same body: a light one for small pictures and shadows, a detailed one for the big views
let TX=null,TC=null,TN=null,TP=null,texp=null,tex=null,texc=null,texn=null;const pic=(f='skin.webp')=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=()=>n(Error(f));i.src=f+'?v=6208'});
const load=async()=>{[L,manl,TX,TC,TN,TP]=await Promise.all([read('lite.bin'),readMan('manlo.bin'),pic(),pic('body.webp'),pic('relief.webp'),pic('tone.webp')]);man=manl;H=L;return H},more=async()=>{const m=await readMan('man.bin');if(g)bufs(m);man=m;const h=await read('anat.bin');reps(h);if(g)bufs(h);H=h;ready();return h},ready=()=>{API.full=1};
const readMan=async f=>{const q=await fetch(f+'?v=6208');if(!q.ok)throw Error(f+' '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n;let o=4+l;const T=(C,k)=>{const b=k*C.BYTES_PER_ELEMENT,v=new C(a.slice(o,o+b));o+=b;return v};
 const P=T(Int16Array,3*n),V=T(Int16Array,3*n),X=T(Int16Array,2*n),I=T(Uint32Array,h.t),N=T(Int8Array,3*n),bi=T(Uint8Array,4*n),bw=T(Uint8Array,4*n),ao=T(Uint8Array,n),gr=T(Uint8Array,n),kd=T(Uint8Array,n),i1=T(Uint8Array,n),i2=T(Uint8Array,n),mx=T(Uint8Array,n),te=T(Uint8Array,n),rd=T(Uint8Array,n),uvs=T(Uint16Array,2*n),x=new Int16Array(4*n),cn=new Uint32Array(256),p=new Int16Array(4*n),v=new Int16Array(4*n),nn=new Int8Array(4*n),mm=new Uint8Array(4*n);
 for(let i=0;i<n;i++){for(let j=0;j<3;j++){p[4*i+j]=P[3*i+j];v[4*i+j]=V[3*i+j];nn[4*i+j]=N[3*i+j]}p[4*i+3]=i1[i];v[4*i+3]=i2[i];mm.set([ao[i],gr[i],mx[i],kd[i]],4*i);x.set([X[2*i],X[2*i+1],te[i],rd[i]],4*i);cn[i1[i]]++}return{...h,bl:I.length-(h.hair||0),uvs,p,v,x,nn,bi,bw,mm,I,on:i=>cn[i]>n*.0012}};
// one point on the outside of every part, for its label
function reps(h){const seen=h.ids.map(()=>[9,0,9,0]);for(const e of h.ids){const i=ID[e.k],c=h.c[i],A=e.n>40?[e.a,e.n]:[e.z,e.b];for(let t=A[0]*3;t<(A[0]+A[1])*3;t++){const v=h.I[t],x=h.p[4*v]/16000,y=h.p[4*v+1]/16000,z=h.p[4*v+2]/16000;if(h.mm[4*v+3]>127)continue;const d=(h.mm[4*v+1]<95?.05:0)+(x-c[0])**2+(y-c[1])**2+(Math.abs(z)-c[2])**2,o=z<0?2:0;if(d<seen[i][o]){seen[i][o]=d;seen[i][o+1]=v}}if(seen[i][0]===9)seen[i][1]=seen[i][3];if(seen[i][2]===9)seen[i][3]=seen[i][1]}h.rep=seen.map(q=>q[1]);h.rep2=seen.map(q=>q[3])}
function setup(){
 if(!g.getExtension('OES_element_index_uint')||!g.getExtension('OES_standard_derivatives'))throw Error('no index');if(g.getParameter(g.MAX_VERTEX_UNIFORM_VECTORS)<NB*3+NI/2+8)throw Error('few uniforms');
 const e=L.c[ID.eye],eye=[e[0]+.0085,e[1],e[2]];
 const fs=FS.replace('vec3 Vx=vec3(VX0),dN','vec3 dN').replace(/VR(\d)/g,'VQ[$1].xyz').replace('uniform vec3 rimc;','uniform vec3 rimc;uniform vec4 VQ[3];').replace(/EYE/g,`vec3(${eye.map(v=>v.toFixed(5))})`);
 const mk=(vs,f,at)=>{const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(pr,x)}at.forEach((a,i)=>g.bindAttribLocation(pr,i,a));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));const U={};for(const u of['B','V','VQ','S','fit','mode','persp','cutk','calm','kind','pulse','rimc','only','lift','over','xr','sm','SV','shon','eye','nip','tx','tc','tn','tp','rev','shoe','hair'])U[u]=g.getUniformLocation(pr,u);return[pr,U]};
 [pr,U]=mk(VS,fs,['p','n','bi','bw','mm','fb']);[pk,UK]=mk(VK,FK,['p','n','bi','bw','mm','v','x','uv']);[pg,UG]=mk(VK,FG,['p','n','bi','bw','mm','v','x','uv']);
 const up=I=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,I);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4);return t};tex=up(TX);texc=up(TC);texn=up(TN);texp=up(TP);g.bindTexture(g.TEXTURE_2D,null);
 sh=null;if(g.getExtension('WEBGL_depth_texture')){const z=1024,t=g.createTexture(),c=g.createTexture();for(const[x,a]of[[t,g.DEPTH_COMPONENT],[c,g.RGBA]]){g.bindTexture(g.TEXTURE_2D,x);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE);g.texImage2D(g.TEXTURE_2D,0,a,z,z,0,a,a===g.RGBA?g.UNSIGNED_BYTE:g.UNSIGNED_SHORT,null)}
  const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,c,0);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,t,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE)sh={f,t,z};g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,null)}
 for(const h of new Set([L,H,man,manl]))if(h)bufs(h)}
function bufs(h){const b=(d,k=g.ARRAY_BUFFER)=>{const x=g.createBuffer();g.bindBuffer(k,x);g.bufferData(k,d,g.STATIC_DRAW);return x};h.buf={p:b(h.p),n:b(h.nn),bi:b(h.bi),bw:b(h.bw),mm:b(h.mm),fb:b(h.fb||h.v),man:!!h.v,x:h.x&&b(h.x),uv:h.uvs&&b(h.uvs),I:b(h.I,g.ELEMENT_ARRAY_BUFFER)}}
const use=h=>{const b=h.buf;ptr(0,b.p,4,g.SHORT,false);ptr(1,b.n,4,g.BYTE,true);ptr(2,b.bi,4,g.UNSIGNED_BYTE,false);ptr(3,b.bw,4,g.UNSIGNED_BYTE,true);ptr(4,b.mm,4,g.UNSIGNED_BYTE,!b.man);ptr(5,b.fb,b.man?4:2,g.SHORT,false);b.x?ptr(6,b.x,4,g.SHORT,false):g.disableVertexAttribArray(6);b.uv?ptr(7,b.uv,2,g.UNSIGNED_SHORT,true):g.disableVertexAttribArray(7);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b.I)};
const ptr=(i,b,n,t,z)=>{g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,t,z,0,0)};
function bones(J,h){const Q=L.Q;for(const q of[0,1]){const b=4+8*q;J[22+q]=half(carry(J[2],Q[2],Q[b]),J[b],J[b].o);J[24+q]=half(carry(J[0],Q[0],Q[b+5]),J[b+5],J[b+5].o);J[26+q]=half(J[b],J[b+1],J[b+1].o);J[28+q]=half(J[b+5],J[b+6],J[b+6].o)}
 for(let i=0;i<NB;i++){const p=J[i],r=h.Q[i],o=i*12;for(let a=0;a<3;a++){const m=[0,1,2].map(b=>p.s[a]*r.s[b]*h.LS[i]+p.u[a]*r.u[b]+p.v[a]*r.v[b]);mat[o+4*a]=m[0];mat[o+4*a+1]=m[1];mat[o+4*a+2]=m[2];mat[o+4*a+3]=p.o[a]-dot(m,r.o)}}}
// st: {id:{a:activation 0..1, c:contraction 0..1, hide, sel, cut}}
function states(st={},hide){W.fill(0);L.ids.forEach((e,i)=>{const s=st[e.k]||{};W[2*i]=s.hide||hide?.has(e.k)?-1:s.a||0;W[2*i+1]=(s.sel?2:s.cut?1:0)+(s.o?4:0)+clamp((s.c||0)*.98,0,.98)});}
function parts(h,all){const by=[[],[],[],[],[]];h.ids.forEach((e,i)=>{if(W[2*i]>-.5)by[e.kind].push(e)});by.forEach((P,k)=>{if(!P.length)return;g.uniform1f(U.kind,k);for(const[s,c]of all?[['a','n'],['z','b']]:[['a','n']]){let a=0,n=0;const fl=()=>{if(n)g.drawElements(g.TRIANGLES,n*3,g.UNSIGNED_INT,a*12)};for(const e of P){if(!e[c])continue;if(n&&a+n===e[s])n+=e[c];else{fl();a=e[s];n=e[c]}}fl()}})}
const RI=[.45,.62,.70];
function common(U,q,V,fit,persp){g.uniform4fv(U.B,mat);g.uniform4fv(U.S,W);g.uniform4fv(U.V,V);if(U.VQ)g.uniform4fv(U.VQ,V);g.uniform4fv(U.fit,fit);g.uniform1f(U.persp,persp);g.uniform2f(U.only,...(q.only||[0,0]));if(U.lift)g.uniform1f(U.lift,0);if(U.over)g.uniform1f(U.over,0);g.uniform1f(U.xr,q.xr??-1);if(U.pulse)g.uniform1f(U.pulse,Math.sin((q.t||0)*5));if(U.rimc)g.uniform3f(U.rimc,...(q.rim||RI));if(U.cutk)g.uniform1f(U.cutk,q.cut===false?0:1);if(U.calm)g.uniform1f(U.calm,q.calm??.6);if(U.eye)g.uniform3f(U.eye,...man.eye);if(U.nip)g.uniform3f(U.nip,...man.nip);if(U.shoe)g.uniform1f(U.shoe,q.shoe?1:0);if(U.hair)g.uniform1f(U.hair,man.hair&&!q.lite&&!API.slow?1:0)}
// depth of the body seen from the key light, which stays beside the camera
function light(q,m){const V=q.V,ld=m?[-.62,.62,.48]:[-.50,.62,.60],w=nor([0,1,2].map(a=>V[a]*ld[0]+V[4+a]*ld[1]+V[8+a]*ld[2])),x=nor(cross([0,1,0],w)),y=cross(w,x),c=mul(add(q.J[0].o,q.J[2].o),.5),R=1.32,ax=(a,s)=>[...mul(a,s),-dot(a,c)*s];
 const vp=g.getParameter(g.VIEWPORT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,sh.f);g.viewport(0,0,sh.z,sh.z);g.clearColor(1,1,1,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.disable(g.BLEND);g.disable(g.STENCIL_TEST);g.enable(g.DEPTH_TEST);
 // the scene shader writes depth -e.z*.22, so scale the third axis to fill -1..1
 const sv=[...ax(x,1/R),...ax(y,1/R),...ax(w,-1/1.6)],U1=m?UK:U,h=m?manl:L;g.useProgram(m?pk:pr);bones(q.J,h);common(U1,q,q.V,q.fit,0);const full=[x,y,mul(w,1/(1.6*.22))],off=full.map(a=>-dot(a,c));
 g.uniform4fv(U1.V,full.flatMap(a=>[...a,0]));g.uniform4fv(U1.fit,[-off[0],-off[1],1/R,1/R]);const zo=off[2];g.uniform1f(U1.lift,zo);g.uniform1f(U1.mode,3);use(h);m?g.drawElements(g.TRIANGLES,h.I.length,g.UNSIGNED_INT,0):parts(h,false);
 if(q.cast)q.cast(full.flatMap(a=>[...a,0]),[-off[0],-off[1],1/R,1/R],zo);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(...vp);return sv}
// the lamp has a size, so the shadow on the floor has a soft edge: three directions, each place darkened once by each
API0.soft=(g,f)=>{g.enable(g.BLEND);g.disable(g.DEPTH_TEST);g.enable(g.STENCIL_TEST);for(let i=0;i<3;i++){const b=1<<i;g.stencilMask(b);g.stencilFunc(g.NOTEQUAL,b,b);g.stencilOp(g.KEEP,g.KEEP,g.REPLACE);f(1.7+.3*i)}g.stencilMask(255);g.disable(g.STENCIL_TEST);g.enable(g.DEPTH_TEST)};
// bones first, then a clear skin over them: only its nearest layer, so arms and legs do not pile up
const XB={hip:1,sacr:1,pelv:1};
function xray(q){const h=q.lite||API.slow?manl:man,a=H,all=()=>g.drawElements(g.TRIANGLES,h.bl||h.I.length,g.UNSIGNED_INT,0),v=clamp(q.xr,0,1);g.disable(g.CULL_FACE);
 L.ids.forEach((e,i)=>{W[2*i]=e.kind<2&&e.k!=='pelv'||e.k==='eye'?-1:XB[e.k]?.5+.5*v:e.k==='fem'?.12*v:0;W[2*i+1]=0});
 g.useProgram(pr);bones(q.J,a);common(U,{...q,cut:false,xr:v},q.V,q.fit,q.persp||0);if(q.shadow!==false){use(L);API0.soft(g,m=>{g.uniform1f(U.mode,m);parts(L,false)})}
 g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.uniform1f(U.mode,0);use(a);parts(a,true);
 g.useProgram(pk);bones(q.J,h);common(UK,{...q,xr:v},q.V,q.fit,q.persp||0);use(h);g.clear(g.DEPTH_BUFFER_BIT);g.uniform1f(UK.mode,0);g.colorMask(false,false,false,false);all();g.colorMask(true,true,true,true);
 g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);all();g.disable(g.BLEND);g.depthFunc(g.LESS);for(let i=0;i<8;i++)g.disableVertexAttribArray(i)}
function body(q){if(q.xr!=null&&man&&!q.pick)return xray(q);const m=q.skin&&man&&!q.all;states(q.st,q.hide);g.disable(g.CULL_FACE);
 let sv=null;if(sh&&!q.pick&&!q.lite&&!API.slow){sv=light(q,m)}API.sv=sv;API.st=sh?.t;
 const son=U=>{g.uniform1f(U.shon,sv?1:0);if(sv){g.uniform4fv(U.SV,sv);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,sh.t);g.uniform1i(U.sm,0)}};
 if(m){const h=q.lite||API.slow?manl:man;g.useProgram(pk);bones(q.J,h);common(UK,q,q.V,q.fit,q.persp||0);
  const all=()=>g.drawElements(g.TRIANGLES,h.bl||h.I.length,g.UNSIGNED_INT,0);let rv=0;if(!q.pick&&q.reveal!==false)L.ids.forEach((e,i)=>{if(!e.kind&&W[2*i]>.3&&W[2*i]<1.5)rv=1});use(h);if(q.pick){g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.uniform1f(UK.mode,4);all();return}
  if(q.shadow!==false){use(manl);API0.soft(g,m=>{g.uniform1f(UK.mode,m);g.drawElements(g.TRIANGLES,manl.I.length,g.UNSIGNED_INT,0)});use(h)}
  g.disable(g.BLEND);
  son(UK);g.uniform1f(UK.rev,rv);g.uniform1f(UK.lift,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tex);g.uniform1i(UK.tx,1);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,texc);g.uniform1i(UK.tc,2);g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,texn);g.uniform1i(UK.tn,3);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,texp);g.uniform1i(UK.tp,4);g.activeTexture(g.TEXTURE0);g.uniform1f(UK.mode,0);g.drawElements(g.TRIANGLES,h.I.length,g.UNSIGNED_INT,0);
  // skin like glass over the working muscles: mark where it is in front, lay soft tissue, draw the real muscles there, then the shine of the skin
  if(rv){const b=q.lite||API.slow?L:H;g.clearStencil(0);g.stencilMask(255);g.clear(g.STENCIL_BUFFER_BIT);g.enable(g.STENCIL_TEST);g.stencilFunc(g.ALWAYS,1,255);g.stencilOp(g.KEEP,g.KEEP,g.REPLACE);g.colorMask(false,false,false,false);g.depthMask(false);g.useProgram(pg);common(UG,q,q.V,q.fit,q.persp||0);g.uniform1f(UG.mode,0);g.uniform1f(UG.rev,2);all();g.colorMask(true,true,true,true);g.depthMask(true);g.stencilFunc(g.EQUAL,1,255);g.stencilOp(g.KEEP,g.KEEP,g.KEEP);
   g.uniform1f(UG.rev,3);g.uniform1f(UG.lift,-.10);all();g.useProgram(pr);bones(q.J,b);common(U,q,q.V,q.fit,q.persp||0);son(U);g.uniform1f(U.lift,-.002);g.uniform1f(U.mode,0);g.uniform1f(U.calm,.22);use(b);parts(b,false);
   g.useProgram(pk);bones(q.J,h);use(h);g.uniform1f(UK.lift,.02);g.uniform1f(UK.rev,4);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);all();g.depthMask(true);g.uniform1f(UK.lift,0);g.disable(g.BLEND);g.disable(g.STENCIL_TEST)}
  // muscles that lie deep, under other muscles, shine through softly
  const a=q.lite||API.slow?L:H,keep=new Float32Array(W);let dp=0;const mn=a.ids.some((e,i)=>man.on(i)&&W[2*i]>.7);a.ids.forEach((e,i)=>{const s=W[2*i];if(e.kind||man.on(i)||!(s>.3&&!mn||W[2*i+1]%4>=2&&s>=0))W[2*i]=-1;else dp=1});if(dp){g.useProgram(pr);bones(q.J,a);use(a);common(U,q,q.V,q.fit,q.persp||0);son(U);g.uniform1f(U.lift,.07);g.uniform1f(U.over,1);g.uniform1f(U.mode,0);g.enable(g.BLEND);g.blendColor(0,0,0,.5);g.blendFunc(g.CONSTANT_ALPHA,g.ONE_MINUS_CONSTANT_ALPHA);parts(a,false);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.BLEND)}W.set(keep);bones(q.J,a)
 }else{const h=(q.lite||API.slow)&&!q.all?L:H;g.useProgram(pr);bones(q.J,h);common(U,q,q.V,q.fit,q.persp||0);
  if(q.pick){g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.uniform1f(U.mode,4);use(h);parts(h,q.all);return}
  if(q.shadow!==false){use(L);API0.soft(g,m=>{g.uniform1f(U.mode,m);parts(L,false)})}
  g.disable(g.BLEND);son(U);g.uniform1f(U.mode,0);use(h);parts(h,q.all)}
 for(let i=0;i<8;i++)g.disableVertexAttribArray(i)}
// standing still in the anatomical position, arms a little apart
function stand(arm=.42,leg=.09){const J=[],at=(f,k)=>add(f.o,f.s,k);J[0]=F([0,.94,0],[0,1,0],[1,0,0]);J[1]=F([0,1.19,0],[0,1,0],[1,0,0]);J[2]=F([0,1.44,0],[0,1,0],[1,0,0]);J[3]=J[2];for(const q of[0,1]){const z=q?-1:1,b=4+8*q;J[b]=F([0,1.44,.18*z],[0,-Math.cos(arm),Math.sin(arm)*z],[1,0,0]);J[b+1]=F(at(J[b],.3),add(J[b].s,[.14,0,0]),[1,0,0]);J[b+2]=F(at(J[b+1],.27),J[b+1].s,[1,0,-.35*z]);J[b+3]=F(at(J[b+2],H.hl[0]),add(J[b+2].s,J[b+2].u,.18),J[b+2].u);J[b+4]=F(at(J[b+3],H.hl[1]),add(J[b+3].s,J[b+2].u,.25),J[b+2].u);J[20+q]=half(J[b+1],{...J[b+2],o:0},J[b+1].o);J[b+5]=F([0,.94,.1*z],[.0,-Math.cos(leg),Math.sin(leg)*z],[1,0,0]);J[b+6]=F(at(J[b+5],.448),[-.03,-1,.02*z],[1,0,0]);J[b+7]=F(at(J[b+6],.427),[1,0,.16*z],[0,1,0])}return J}
// where a part is now, after the last body(): for labels
function spot(k,s){const i=ID[k];if(!H.rep||i===undefined)return null;const v=(s<0?H.rep2:H.rep)[i],p=[0,1,2].map(a=>H.p[4*v+a]/16000),o=[0,0,0];let n=[0,0,0];for(let j=0;j<4;j++){const w=H.bw[4*v+j]/255,b=H.bi[4*v+j]*12;if(w)for(let a=0;a<3;a++){o[a]+=w*(mat[b+4*a]*p[0]+mat[b+4*a+1]*p[1]+mat[b+4*a+2]*p[2]+mat[b+4*a+3]);n[a]+=w*(mat[b+4*a]*H.nn[4*v]+mat[b+4*a+1]*H.nn[4*v+1]+mat[b+4*a+2]*H.nn[4*v+2])/127}}return{p:o,n}}
// ---------- nerves, vessels, organs and ligaments: loaded only when the anatomy page asks for them ----------
const SY={d:null,ix:{}},VY=`precision highp float;attribute vec4 p,n,bi,bw;uniform vec4 B[${NB*3}];uniform vec4 V[3];uniform vec4 fit;uniform float persp,fat;varying vec3 vn,vr;
void main(){vec4 q=vec4(p.xyz/16000.,1.);vec3 P=vec3(0.),N=vec3(0.);for(int j=0;j<4;j++){float w=j==0?bw.x:j==1?bw.y:j==2?bw.z:bw.w;int i=int((j==0?bi.x:j==1?bi.y:j==2?bi.z:bi.w)+.5)*3;vec4 a=B[i],b=B[i+1],c=B[i+2];P+=w*vec3(dot(a,q),dot(b,q),dot(c,q));N+=w*vec3(dot(a.xyz,n.xyz),dot(b.xyz,n.xyz),dot(c.xyz,n.xyz));}N=normalize(N);P+=N*fat;vr=q.xyz;vn=vec3(dot(V[0].xyz,N),dot(V[1].xyz,N),dot(V[2].xyz,N));
vec3 e=vec3(dot(V[0].xyz,P),dot(V[1].xyz,P),dot(V[2].xyz,P));float w=1.-e.z*persp;gl_Position=vec4((e.x-fit.x)*fit.z,(e.y-fit.y)*fit.w,-e.z*.22*w,w);}`,FY=`precision highp float;varying vec3 vn,vr;uniform vec4 col;uniform vec3 mt;uniform float mode;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(mode>.5){gl_FragColor=vec4(0.,col.a,0.,1.);return;}vec3 N=normalize(vn);if(!gl_FrontFacing)N=-N;float k=n3(vr*mt.y),k2=n3(vr*mt.y*3.7);vec3 b=col.rgb*(1.+mt.x*(k*.65+k2*.35-.5));vec3 l=normalize(vec3(-.45,.60,.66)),l2=normalize(vec3(.9,.1,.22));float d=max(0.,(dot(N,l)+.25)/1.25),f=pow(1.-max(0.,N.z),3.);vec3 c=b*(d*1.55+.24+.45*max(0.,dot(N,l2)))+vec3(1.,.96,.92)*(pow(max(0.,dot(N,normalize(l+vec3(0.,0.,1.)))),mt.z)*.22)+b*f*.35;
if(col.a>.5)c=mix(c,vec3(dot(c,vec3(.5,.4,.3)))*vec3(.22,1.55,1.75)+vec3(.0,.10,.13)*(.5+f*2.),(col.a-.5)*1.6);c=c*(1.+c*.10)/(1.+c*.52);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`;
SY.load=async()=>{if(SY.d)return SY.d;const q=await fetch('systems.bin?v=6208');if(!q.ok)throw Error('systems '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n;let o=4+l;const T=(C,k)=>{const b=k*C.BYTES_PER_ELEMENT,v=new C(a.slice(o,o+b));o+=b;return v},P=T(Int16Array,3*n),I=T(Uint32Array,h.t),N=T(Int8Array,3*n),bi=T(Uint8Array,4*n),bw=T(Uint8Array,4*n),id=T(Uint8Array,n),p=new Int16Array(4*n),nn=new Int8Array(4*n);for(let i=0;i<n;i++){for(let j=0;j<3;j++){p[4*i+j]=P[3*i+j];nn[4*i+j]=N[3*i+j]}p[4*i+3]=id[i]}
 let s=0;h.ids=h.ids.map((e,i)=>{SY.ix[e[0]]=i;const z={k:e[0],s:e[1],a:s,n:e[2]};s+=e[2];return z});
 // the point of each structure that lies nearest to its middle carries the label, once for each side
 h.ex=[];h.rep=h.ids.map((e,i)=>{const c=h.c[i],b=[[9,0],[9,0]],X=h.ex[i]=[9,-9,9,-9];for(let t=e.a*3;t<(e.a+e.n)*3;t+=3){const v=I[t],x=p[4*v]/16000,y=p[4*v+1]/16000,z=p[4*v+2]/16000,d=(x-c[0])**2+(y-c[1])**2*.6+(Math.abs(z)-c[2])**2,q=z<0?1:0;X[0]=Math.min(X[0],y);X[1]=Math.max(X[1],y);X[2]=Math.min(X[2],z);X[3]=Math.max(X[3],z);if(d<b[q][0])b[q]=[d,v]}return b.map(x=>x[0]<9?x[1]:-1)});SY.d={...h,p,nn,bi,bw,I};SY.gl=null;return SY.d};
const syUp=()=>{if(SY.gl===g)return;const d=SY.d,b=(x,k=g.ARRAY_BUFFER)=>{const q=g.createBuffer();g.bindBuffer(k,q);g.bufferData(k,x,g.STATIC_DRAW);return q};const m=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VY],[g.FRAGMENT_SHADER,FY]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(m,x)}['p','n','bi','bw'].forEach((a,i)=>g.bindAttribLocation(m,i,a));g.linkProgram(m);SY.pr=m;SY.U={};for(const u of['B','V','fit','persp','fat','col','mt','mode'])SY.U[u]=g.getUniformLocation(m,u);SY.b={p:b(d.p),n:b(d.nn),bi:b(d.bi),bw:b(d.bw),I:b(d.I,g.ELEMENT_ARRAY_BUFFER)};SY.gl=g};
// show: ids to draw; look(id): [r,g,b,mottle,scale,shine]; sel: the chosen one
SY.draw=(q,show,look,sel)=>{if(!SY.d)return;syUp();const U=SY.U,b=SY.b;g.useProgram(SY.pr);bones(q.J,H);g.uniform4fv(U.B,mat);g.uniform4fv(U.V,q.V);g.uniform4fv(U.fit,q.fit);g.uniform1f(U.persp,q.persp||0);g.uniform1f(U.mode,q.pick?1:0);ptr(0,b.p,4,g.SHORT,false);ptr(1,b.n,4,g.BYTE,true);ptr(2,b.bi,4,g.UNSIGNED_BYTE,false);ptr(3,b.bw,4,g.UNSIGNED_BYTE,true);for(let i=4;i<8;i++)g.disableVertexAttribArray(i);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b.I);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.disable(g.CULL_FACE);
 SY.d.ids.forEach((e,i)=>{if(!show.has(e.k))return;const c=look(e.k);g.uniform1f(U.fat,'AVN'.includes(e.s)&&e.k[1]>'A'&&!/^n(Fro|Par|Tem|Occ|Cer|Cbl|Ste)/.test(e.k)?(q.pick?.004:.0011)/Math.max(1,q.zoom||1):0);g.uniform3f(U.mt,c[3]??.3,c[4]??90,c[5]??38);g.uniform4f(U.col,c[0],c[1],c[2],q.pick?(i+1)/255:sel===e.k?e.s==='O'||/^n(Fro|Par|Tem|Occ|Cer|Cbl|Ste)/.test(e.k)?.72:1:0);g.drawElements(g.TRIANGLES,e.n*3,g.UNSIGNED_INT,e.a*12)});for(let i=0;i<4;i++)g.disableVertexAttribArray(i)};
SY.spot=(k,s)=>{const r=SY.d?.rep[SY.ix[k]];if(!r)return null;const v=s<0?(r[1]<0?r[0]:r[1]):r[0]<0?r[1]:r[0],D=SY.d,p=[0,1,2].map(a=>D.p[4*v+a]/16000),o=[0,0,0],n=[0,0,0];for(let j=0;j<4;j++){const w=D.bw[4*v+j]/255,b=D.bi[4*v+j]*12;if(w)for(let a=0;a<3;a++){o[a]+=w*(mat[b+4*a]*p[0]+mat[b+4*a+1]*p[1]+mat[b+4*a+2]*p[2]+mat[b+4*a+3]);n[a]+=w*(mat[b+4*a]*D.nn[4*v]+mat[b+4*a+1]*D.nn[4*v+1]+mat[b+4*a+2]*D.nn[4*v+2])/127}}return{p:o,n}};
// muscles as a thin veil in front of what lies under them
function ghost(q,a=.3){const h=H;states(q.st,q.hide);g.useProgram(pr);bones(q.J,h);common(U,q,q.V,q.fit,q.persp||0);g.uniform1f(U.shon,0);g.uniform1f(U.mode,0);L.ids.forEach((e,i)=>{if(e.kind>1)W[2*i]=-1});g.uniform4fv(U.S,W);use(h);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.BLEND);g.colorMask(false,false,false,false);parts(h,false);g.colorMask(true,true,true,true);g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendColor(0,0,0,a);g.blendFuncSeparate(g.CONSTANT_ALPHA,g.ONE_MINUS_CONSTANT_ALPHA,g.ONE,g.ONE_MINUS_SRC_ALPHA);parts(h,false);g.disable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthFunc(g.LESS);for(let i=0;i<8;i++)g.disableVertexAttribArray(i)}
// clear skin around the inside
function glass(q){const h=API.slow?manl:man,all=()=>g.drawElements(g.TRIANGLES,h.bl||h.I.length,g.UNSIGNED_INT,0);W.fill(0);g.disable(g.CULL_FACE);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.useProgram(pk);bones(q.J,h);common(UK,{...q,xr:-.238},q.V,q.fit,q.persp||0);use(h);g.clear(g.DEPTH_BUFFER_BIT);g.uniform1f(UK.mode,0);g.colorMask(false,false,false,false);all();g.colorMask(true,true,true,true);g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);all();g.disable(g.BLEND);g.depthFunc(g.LESS);for(let i=0;i<8;i++)g.disableVertexAttribArray(i);bones(q.J,H)}
const API={SHF,sys:SY,ghost,glass,soft:API0.soft,load,more,spot,ID,get H(){return H},get man(){return man},stand,body,go(gl){g=gl;setup();API.ready=1;if(API.full===undefined&&H!==L)API.full=1},setup,ready:0};window.ANA=API;
}
