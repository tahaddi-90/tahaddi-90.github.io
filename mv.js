// Any exercise can be checked against the 3D model itself: the angles seen in the picture are compared with the angles of the model seen from the same side.
(()=>{
const DG=180/Math.PI,NEED=[11,12,13,14,15,16,23,24,25,26,27,28];
// what each feature is: a joint angle, or the lean of a body part from the vertical
const JT={elL:[11,13,15],elR:[12,14,16],shL:[13,11,23],shR:[14,12,24],hpL:[11,23,25],hpR:[12,24,26],knL:[23,25,27],knR:[24,26,28]},VT={tr:[23,24,11,12],thL:[25,23],thR:[26,24],uaL:[13,11],uaR:[14,12],sL:[27,25],sR:[28,26]};
const SAY={el:['افرد كوعك أكثر','اثنِ كوعك أكثر'],kn:['افرد ركبتك أكثر','اثنِ ركبتك أكثر'],hp:['افتح وركك أكثر','اثنِ من الورك أكثر'],sh:['ارفع ذراعك أكثر','أنزل ذراعك قليلاً'],tr:['مِل بجذعك مثل المجسم','عدّل جذعك مثل المجسم'],th:['ارفع رجلك أكثر','أنزل رجلك قليلاً'],ua:['ارفع ذراعك أكثر','أنزل ذراعك قليلاً'],s:['اجعل ساقك مثل المجسم','اجعل ساقك مثل المجسم']};
const ang=(a,b,c)=>{const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]],l=Math.hypot(...u)*Math.hypot(...v);return l?Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/l)))*DG:180},up=(a,b)=>Math.atan2(Math.abs(b[0]-a[0]),b[1]-a[1])*DG,mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
// q: point i -> [x, y up]. Foreshortened limbs give no reliable angle, so their length is returned too
function feats(q,T0){const o={},T1=Math.hypot(...[0,1].map(i=>(q(11)[i]+q(12)[i]-q(23)[i]-q(24)[i])/2))||1,T=T0||T1;o._tr=T1/T;for(const k in JT){const[a,b,c]=JT[k].map(q);o[k]=ang(a,b,c);o['_'+k]=Math.min(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(c[0]-b[0],c[1]-b[1]))/T}o.tr=up(mid(q(23),q(24)),mid(q(11),q(12)));for(const k of['thL','thR','uaL','uaR','sL','sR']){const[a,b]=VT[k].map(q);o[k]=up(a,b);o['_'+k]=Math.hypot(a[0]-b[0],a[1]-b[1])/T}return o}
const swap=k=>/L$/.test(k)?k.slice(0,-1)+'R':/R$/.test(k)?k.slice(0,-1)+'L':k,base=k=>k.replace(/[LR]$/,'');
// model joints as the same numbered points
function pts(J){const j=i=>J[i].o,m={11:4,12:12,13:5,14:13,15:6,16:14,23:9,24:17,25:10,26:18,27:11,28:19},w={};for(const i in m)w[i]=j(m[i]);return w}
const view=(w,yaw)=>i=>[w[i][0]*Math.cos(yaw)-w[i][2]*Math.sin(yaw),w[i][1]];
// the two ends of the movement seen from the side or from the front, whichever shows more
function ref(k,D=Demo.D,joints=Demo.joints){const d=D[k];if(!d)return null;if(STEP.test(k)&&d.cyc)return steps(k,d,joints);const n=(d.seq||d.P).length,W=(d.seq||d.P).map((_,i)=>pts(joints(k,(D===Demo.D&&Demo.keyT?Demo.keyT(k,i):d.t*i/n)+1e-6)));let best=null;
 for(const[v,yaw]of[['s',0],['f',Math.PI/2]]){const Fq=W.map(w=>feats(view(w,yaw),.5));if(d.P.length===1){Fq.push(Fq[0])}if(Fq.some(f=>f._tr<.6))continue;let far=1,mx=0;for(let i=1;i<Fq.length;i++){let s=0;for(const f in Fq[0])if(f[0]!=='_'&&(Fq[0]['_'+f]??1)>.2)s+=Math.max(0,Math.abs(Fq[i][f]-Fq[0][f])-6);if(s>mx){mx=s;far=i}}
  const a=Fq[0],b=Fq[far],K=[],G=[];for(const f in a){if(f[0]==='_')continue;const vis=Math.min(a['_'+f]??1,b['_'+f]??1);if(vis<.4)continue;const df=Math.abs(b[f]-a[f]);if(df>=16)K.push(f);else if(df<9&&!/^s[LR]$/.test(f))G.push(f)}const lie=Math.max(a.tr,b.tr)>55;const r={k,v,yaw,a,b,K,G,m:mx,lie,n:Fq.length};if(!best||r.m>best.m*1.15)best=r}return best}
// steps on the spot: seen from the side the camera mixes up the two legs, so only the leg that is up is followed, and every step counts
const STEP=/^(walk|hknee|r_a)$/;
function steps(k,d,joints){const at=i=>feats(view(pts(joints(k,d.t*i/d.seq.length+1e-6)),0),.5),m=at(1),b=at(0),a={},K=['hpL','knL','thL'];for(const f of K)a[f]=/^th/.test(f)?Math.min(m[f],m[swap(f)]):Math.max(m[f],m[swap(f)]);const q=Object.fromEntries(K.map(f=>[f,b.thL>b.thR?b[f]:b[swap(f)]]));return{k,v:'s',yaw:0,a:{...m,...a},b:{...b,...q},K,G:['tr'],m:99,lie:false,n:d.seq.length,step:1}}
// one person, one exercise. hold: seconds to stay, otherwise repetitions
class Judge{constructor(r,o={}){this.r=r;this.hold=!!o.hold;this.sl=r.step?.2:o.min||.7;this.win=r.step?.16:.35;this.dm=r.step?.18:.35;[this.i0,this.i1,this.o1]=r.step?[.42,.48,.4]:[.22,.34,.25];this.R=[];this.h={g:0,b:0};this.er={};this.B=[];this.s='a';this.pk=0;this.t0=null;this.sw=null;this.V=[0,0]}
 // left and right in the picture may be the other way round than in the model
 pick(x){if(this.r.step)return x.thR>x.thL?1:0;const e=z=>{let s=0,n=0;for(const f of[...this.r.K,...this.r.G]){const u=x[z?swap(f):f],a=this.r.a[f],b=this.r.b[f];s+=Math.max(0,Math.min(a,b)-u,u-Math.max(a,b));n++}return n?s/n:0};this.V[0]=this.V[0]*.97+e(0);this.V[1]=this.V[1]*.97+e(1);const w=this.V[1]<this.V[0]*.85?1:this.V[0]<this.V[1]*.85?0:this.sw;if(w!=null)this.sw=w;return this.sw||0}
 push(p,asp,t){const q=i=>[p[i].x*asp,-p[i].y],ok=i=>(p[i].visibility??1)>.3;if(![11,12,23,24].every(ok))return null;const x=feats(q),z=this.pick(x),g=f=>x[z?swap(f):f],see=f=>{const n=z?swap(f):f,L=JT[n]||VT[n];return L.every(ok)};this.B.push({t,x:Object.fromEntries([...this.r.K,...this.r.G].map(f=>[f,see(f)?g(f):null]))});while(this.B.length&&this.B[0].t<t-this.win)this.B.shift();const med=f=>{const a=this.B.map(b=>b.x[f]).filter(v=>v!=null).sort((m,n)=>m-n);return a.length?a[a.length>>1]:null};
  const{a,b,K,G}=this.r;if(this.hold){let w=null,s=0,n=0;for(const f of[...K,...G]){const v=med(f);if(v==null)continue;const d=v-b[f],l=Math.abs(d);s+=l;n++;if(!w||l>Math.abs(w.d))w={f,d}}if(n<3)return null;const good=s/n<16&&Math.abs(w.d)<34,dt=Math.min(.4,t-(this.lt??t));this.lt=t;this.h[good?'g':'b']+=dt;this.bad=good?0:(this.bad||0)+dt;if(this.bad>1.4){this.bad=-2;return this.miss(w)}return null}
  let s=0,q2=0,wk=null;for(const f of K){const v=med(f);if(v==null)continue;const d=b[f]-a[f];s+=(v-a[f])*d;q2+=d*d}if(!q2)return null;const u=this.u=s/q2;
  if(u>this.pk){this.pk=u;this.at=null;for(const f of K){const v=med(f);if(v==null)continue;const l=Math.abs(v-b[f]);if(!wk||l>Math.abs(wk.d))wk={f,d:v-b[f]}}this.wk=wk;let o=null;for(const f of G){const v=med(f);if(v==null)continue;const d=v-(a[f]+b[f])/2;if(Math.abs(d)>30&&(!o||Math.abs(d)>Math.abs(o.d)))o={f,d}}this.of=o}
  if(this.s==='a'){if(u<this.i0)this.t0=t;if(u>this.i1){this.s='b';this.pk=u}else if(u<this.i0-.02)this.pk=0;return null}
  if(u<this.o1){this.s='a';const d=t-(this.t0??t),e=[];const pk=this.pk;this.pk=0;if(d<this.dm)return null;if(pk<.74&&this.wk)e.push(this.msg(this.wk));if(this.of)e.push(this.msg(this.of));if(d<this.sl)e.push('أبطأ قليلاً');const r={t,d,e,c:e.length?'b':'c'};this.R.push(r);e.forEach(m=>this.er[m]=(this.er[m]||0)+1);return r}return null}
 msg(w){return SAY[base(w.f)]?.[w.d<0?0:1]||'طابق وضع المجسم'}
 miss(w){const m=this.msg(w);this.er[m]=(this.er[m]||0)+1;return{e:[m],c:'b',hold:1}}
 sum(){const n=this.R.length,c=this.R.filter(r=>!r.e.length).length,t=this.h.g+this.h.b;return{n,c,h:this.h,er:this.er,q:this.hold?t>2?Math.round(100*this.h.g/t):null:n?Math.round(100*c/n):null}}}
const api={feats,ref,pts,view,Judge,SAY,swap};if(typeof window!=='undefined')window.P90MV=api;if(typeof module!=='undefined')module.exports=api;
})();
