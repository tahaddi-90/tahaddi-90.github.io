// Turns the free MakeHuman base mesh (CC0) into human.gz: a man in shorts, skinned to the page's own skeleton, with muscle areas.
import fs from 'fs';import zlib from 'zlib';
const [,,MH,OUT='.']=process.argv,rd=f=>fs.readFileSync(MH+'/'+f,'utf8');
const V=[],FC={};let gr='';for(const l of rd('3dobjs/base.obj').split('\n')){if(l.startsWith('v '))V.push(l.split(' ').slice(1,4).map(Number));else if(l[0]==='g')(FC[gr=l.slice(2).trim()]??=[]);else if(l.startsWith('f '))FC[gr].push(l.trim().split(' ').slice(1).map(x=>parseInt(x)-1))}
const tg=(n,w)=>{for(const l of rd('targets/macrodetails/'+n+'.target').split('\n')){if(!l||l[0]==='#')continue;const a=l.trim().split(/\s+/).map(Number);for(let i=0;i<3;i++)V[a[0]][i]+=a[i+1]*w}};
tg('caucasian-male-young',1);tg('universal-male-young-maxmuscle-averageweight',1.45);
const K=.104,Y0=.94-1.152*K;for(let i=0;i<V.length;i++){const[x,y,z]=V[i];V[i]=[z*K,y*K+Y0,x*K]}
const sk=JSON.parse(rd('rigs/default.mhskel')),J={};for(const k in sk.joints){const v=sk.joints[k];J[k]=[0,1,2].map(a=>v.reduce((s,i)=>s+V[i][a],0)/v.length)}
// helpers and old muscle shapes come from body.js
const bj=fs.readFileSync('body.js','utf8'),L=new Function('Demo',bj.slice(bj.indexOf('const D='),bj.indexOf('let G=null'))+';return{R,S,F,near,field,prim,MG,ss,add,sub,mul,nor,dot,len,mix,cross,orth,at,clamp}')({D:{}});
const{R,F,near,field,prim,MG,ss,add,sub,mul,nor,dot,len,mix,cross,orth,clamp}=L,h=n=>J[n+'____head'],t=n=>J[n+'____tail'];
const Q=[],LS=[];const set=(i,o,s,u,k=1)=>{Q[i]=F(o,s,u);LS[i]=k};
const sh=h('upperarm01.L'),el=h('lowerarm01.L'),wr=h('wrist.L'),hp=h('upperleg01.L'),kn=h('lowerleg01.L'),an=h('foot.L');
set(0,[0,.94,0],[0,1,0],[1,0,0]);set(1,[0,1.19,0],[0,1,0],[1,0,0]);const S0=[sh[0]-.005,sh[1],0];
const kT=.5/(S0[1]-.94);Q[0].o=[hp[0],.94,0];Q[1].o=[(hp[0]+S0[0])/2,(.94+S0[1])/2,0];LS[0]=LS[1]=LS[2]=kT;Q[2]=F(S0,[0,1,0],[1,0,0]);Q[3]=F(S0,[0,1,0],[1,0,0]);LS[3]=1;
const av=(...n)=>n.map(x=>h(x)).reduce((a,b)=>add(a,b)).map(v=>v/n.length),k1=av('finger2-1.L','finger3-1.L','finger4-1.L','finger5-1.L'),k2=av('finger2-2.L','finger3-2.L','finger4-2.L','finger5-2.L'),k3=[2,3,4,5].map(i=>t(`finger${i}-3.L`)).reduce((a,b)=>add(a,b)).map(v=>v/4);
const ua=nor(sub(el,sh)),fa=nor(sub(wr,el)),hd=nor(sub(k1,wr)),uu=orth(sub(fa,mul(ua,dot(fa,ua))),ua),fu=nor(sub(mul(fa,dot(ua,fa)),ua)),across=sub(h('finger5-1.L'),h('finger2-1.L'));
let pn=nor(cross(hd,across));const th=sub(t('finger1-3.L'),k1);if(dot(pn,sub(k3,k1))<0)pn=mul(pn,-1);
set(4,sh,ua,uu,.30/len(sub(el,sh)));set(5,el,fa,fu,.27/len(sub(wr,el)));set(6,wr,hd,pn);set(7,k1,sub(k2,k1),pn);set(8,k2,sub(k3,k2),pn,1);
set(9,hp,sub(kn,hp),[1,0,0],.448/len(sub(kn,hp)));set(10,kn,sub(an,kn),[1,0,0],.427/len(sub(an,kn)));set(11,an,[1,0,.12],[0,1,0]);
const pr=orth(Q[6].v,Q[5].s),tw=Math.atan2(dot(cross(Q[5].v,pr),Q[5].s),dot(Q[5].v,pr));Q[20]=F(el,fa,add(mul(Q[5].u,Math.cos(tw/2)),cross(Q[5].s,Q[5].u),Math.sin(tw/2)));LS[20]=LS[5];Q[22]=F(sh,ua,uu);LS[22]=1;
const m3=p=>[p[0],p[1],-p[2]];for(let i=4;i<12;i++){const f=Q[i];Q[i+8]=F(m3(f.o),m3(f.s),m3(f.u));LS[i+8]=LS[i]}for(const i of[20,22]){const f=Q[i];Q[i+1]=F(m3(f.o),m3(f.s),m3(f.u));LS[i+1]=LS[i]}
console.log('twist',tw.toFixed(2),'scales',LS.map(x=>x.toFixed(2)).join(' '));
// bone map
const bm=n=>{const r=/\.R$/.test(n)?1:0,b=n.replace(/\.[LR]$/,''),a=i=>({[i<20?i+8*r:i+r]:1});if(/^(root|pelvis)/.test(b))return{0:1};if(b==='spine05')return{0:.35,1:.65};if(b==='spine04')return{1:1};if(b==='spine03')return{1:.55,2:.45};if(/^(spine0[12]|breast)/.test(b))return{2:1};if(b==='clavicle')return{2:.86,[22+r]:.14};if(b==='shoulder01')return{[22+r]:1};if(b==='neck01')return{2:.6,3:.4};if(b==='neck02')return{2:.25,3:.75};
 if(b==='upperarm01')return{[4+8*r]:.75,[22+r]:.25};if(b==='upperarm02')return a(4);if(b==='lowerarm01')return{[5+8*r]:.6,[20+r]:.4};if(b==='lowerarm02')return{[20+r]:.6,[6+8*r]:.4};if(/^(wrist|metacarpal|finger1)/.test(b))return a(6);if(/^finger.-1/.test(b))return a(7);if(/^finger/.test(b))return a(8);if(/^upperleg/.test(b))return a(9);if(/^lowerleg/.test(b))return a(10);if(/^(foot|toe)/.test(b))return a(11);return{3:1}};
const W=V.map(()=>({})),wj=JSON.parse(rd('rigs/default_weights.mhw')).weights;for(const n in wj){const m=bm(n);for(const[i,w]of wj[n])for(const b in m)W[i][b]=(W[i][b]||0)+w*m[b]}
{const B=[];FC.body.flat().forEach(i=>{if(V[i][1]>.6&&V[i][1]<1.2)B[i]=1});const bi=Object.keys(B).map(Number);for(const i of new Set(FC['helper-tights'].flat())){const p=V[i];if(p[1]<.65||p[1]>1.15)continue;let b=-1,d=9;for(const j of bi){const q=V[j],e=(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2;if(e<d){d=e;b=j}}W[i]=W[b]}}
// output vertices: skin (0), eyes (1), shorts (2)
const tri=[],P=[],SRC=[],KD=[],idx={},off=[];const vid=(i,k,o)=>idx[k+'_'+i]??=(P.push(o||V[i]),SRC.push(i),KD.push(k),P.length-1);
const HEM=.70,WST=1.075,inS=p=>p[1]>HEM&&p[1]<WST&&Math.abs(p[2])<.26;
const tights=FC['helper-tights'].filter(f=>f.every(i=>inS(V[i]))),nT=V.map(()=>[0,0,0]),acc=(f,n)=>{const a=V[f[0]],b=V[f[1]],c=V[f[2]],d=V[f[3]??f[0]],q=cross(sub(c,a),sub(d,b));for(const i of f)n[i]=add(n[i],q)};FC['helper-tights'].forEach(f=>acc(f,nT));
let c0=0;for(const f of tights){const p=V[f[0]];if(Math.abs(p[2])>.09)c0+=Math.sign(dot(nT[f[0]],[p[0],0,p[2]-Math.sign(p[2])*.09]))}const sg=c0>0?1:-1;
const nB=V.map(()=>[0,0,0]);FC.body.forEach(f=>acc(f,nB));const sB=Math.sign(nB.reduce((a,q,i)=>a+(V[i][1]>1.2&&V[i][1]<1.4&&Math.abs(V[i][2])<.1?Math.sign(dot(q,[V[i][0],0,V[i][2]])):0),0));
const quad=(f,k,o)=>{const v=f.map(i=>vid(i,k,o&&o(i)));tri.push(v[0],v[1],v[2]);if(v.length>3)tri.push(v[0],v[2],v[3])};
const cov=p=>p[1]>.79&&p[1]<1.035&&Math.abs(p[2])<.235;
for(const f of FC.body)if(!f.every(i=>cov(V[i])))quad(f,0,i=>{const p=V[i];return p[1]>.7&&p[1]<1.1&&Math.abs(p[2])<.26?add(p,nor(nB[i]),-sB*.012*ss(.755,.79,p[1])*ss(1.066,1.04,p[1])):p});for(const e of['l','r'])for(const f of FC[`helper-${e}-eye`])quad(f,1);
for(const f of tights)quad(f,2,i=>{const p=V[i],n=nor(mul(nT[i],sg)),k=.006+.011*ss(.92,.74,p[1])+.004*ss(1.0,1.05,p[1]);return add(p,n,k)});
const n=P.length;console.log('verts',n,'tris',tri.length/3,'shorts',tights.length);
const N=P.map(()=>[0,0,0]);for(let i=0;i<tri.length;i+=3){const[a,b,c]=[tri[i],tri[i+1],tri[i+2]],q=cross(sub(P[b],P[a]),sub(P[c],P[a]));for(const j of[a,b,c])N[j]=add(N[j],q)}
let s=0;P.forEach((p,i)=>{if(KD[i]===0&&p[1]>1.2&&Math.abs(p[2])<.1)s+=Math.sign(dot(N[i],[p[0],0,p[2]]))});const fl=s>0?1:-1;for(let i=0;i<n;i++)N[i]=nor(mul(N[i],KD[i]===2?(dot(N[i],nT[SRC[i]])*sg>0?1:-1):fl));
// ambient light: rays against a voxel copy of the body
const H=.012,G=new Set(),key=(x,y,z)=>x*1e6+y*1e3+z,vx=p=>p.map(v=>Math.floor((v+1)/H));for(let i=0;i<tri.length;i+=3){const[a,b,c]=[P[tri[i]],P[tri[i+1]],P[tri[i+2]]],m=Math.ceil(Math.max(len(sub(a,b)),len(sub(a,c)),len(sub(b,c)))/H*1.5)||1;for(let u=0;u<=m;u++)for(let v=0;v<=m-u;v++)G.add(key(...vx(add(add(a,sub(b,a),u/m),sub(c,a),v/m))))}
const DR=[];for(let i=0;i<64;i++){const y=1-(i+.5)/32,r=Math.sqrt(1-y*y),a=i*2.39996;DR.push([r*Math.cos(a),y,r*Math.sin(a)])}
const AO=P.map((p,i)=>{let o=0,w=0;for(const d of DR){const c=dot(d,N[i]);if(c<.15)continue;w+=c;let hit=0;for(let k=2.4;k<15;k++){if(G.has(key(...vx(add(p,d,k*H))))){hit=1-k/22;break}}o+=c*(1-hit)}return o/w});
// muscle areas: put the vertex in the old rest pose and ask the old muscle shapes
const old=[...R];old[20]=R[5];old[21]=R[13];old[22]=R[4];old[23]=R[12];
const tr=(b,p)=>{const f=Q[b],g=old[b],d=sub(p,f.o);return add(add(add(g.o,g.s,dot(d,f.s)*LS[b]),g.u,dot(d,f.u)),g.v,dot(d,f.v))};
const tops=i=>{let e=Object.entries(W[SRC[i]]).map(([b,w])=>[+b,w]).sort((a,b)=>b[1]-a[1]).slice(0,4);const T=e.reduce((a,x)=>a+x[1],0)||1;return e.map(x=>[x[0],x[1]/T])};
const BI=[],BW=[],M=MG.map(()=>new Uint8Array(n));
for(let i=0;i<n;i++){const e=tops(i);if(!e.length)e.push([3,1]);let q=[0,0,0],r=255;for(let j=0;j<4;j++){BI.push(e[j]?.[0]||0);const w=Math.round((e[j]?.[1]||0)*255);BW.push(w);r-=w}BW[4*i]+=r;for(const[b,w]of e)q=add(q,tr(b,P[i]),w);if(KD[i]===1||q[1]>1.56)continue;q[2]=Math.abs(q[2]);const l=near(...q,.09),m={};for(const s of l)if(s.m){const d=prim(s,...q);if(!(m[s.m]<d))m[s.m]=d}const v=Math.min(9,...Object.values(m)),f=l.length?field(l,...q):0;MG.forEach((k,j)=>{if(m[k]!==undefined)M[j][i]=Math.round(255*ss(.013,.001,m[k]-Math.min(v,f+.004))*ss(.05,.03,m[k]))})}
// smooth the areas along the surface
const nb=P.map(()=>new Set());for(let i=0;i<tri.length;i+=3)for(let j=0;j<3;j++){nb[tri[i+j]].add(tri[i+(j+1)%3]);nb[tri[i+(j+1)%3]].add(tri[i+j])}
const sm=(A,k)=>{for(let q=0;q<k;q++){const B=Float32Array.from(A);for(let i=0;i<n;i++){let s=B[i]*2,w=2;for(const j of nb[i]){s+=B[j];w++}A[i]=s/w}}};for(const a of M)sm(a,3);const ao=Float32Array.from(AO);sm(ao,1);
const head=Buffer.from(JSON.stringify({n,t:tri.length,m:MG,Q,LS,hl:[len(sub(k1,wr)),len(sub(k2,k1))],eye:h('eye.L'),nip:t('breast.L')})),hl=Buffer.alloc(4);hl.writeUInt32LE(head.length);
const pos=new Int16Array(3*n);P.forEach((p,i)=>p.forEach((v,j)=>pos[3*i+j]=Math.round(v*16000)));const nn=new Int8Array(3*n);N.forEach((p,i)=>p.forEach((v,j)=>nn[3*i+j]=Math.round(v*127)));
const parts=[hl,head,Buffer.from(pos.buffer),Buffer.from(new Uint16Array(tri).buffer),Buffer.from(nn.buffer),Buffer.from(Uint8Array.from(BI)),Buffer.from(Uint8Array.from(BW)),Buffer.from(Uint8Array.from(ao,v=>Math.round(clamp(v)*255))),Buffer.from(Uint8Array.from(KD)),...M.map(a=>Buffer.from(a))];
const z=zlib.gzipSync(Buffer.concat(parts),{level:9});fs.writeFileSync(OUT+'/human.gz',z);console.log('bytes',z.length);
const eye=[h('eye.L'),t('eye.L')];console.log('eye',eye.map(e=>e.map(v=>v.toFixed(3))),'top',Math.max(...P.map(p=>p[1])).toFixed(3));

const me=fs.readFileSync(process.argv[1],'utf8'),part=n=>{const a='/*'+n+'\n';return me.slice(me.lastIndexOf(a)+a.length,me.indexOf('*/',me.lastIndexOf(a)))};
// the page script: body.js with the new mesh, skin shader and four extra joints
let j=bj;const rep=(a,b)=>{if(!j.includes(a))throw Error('missing '+a.slice(0,60));j=j.replace(a,()=>b)};
const cut=(a,b,x)=>{const i=j.indexOf(a),k=j.indexOf(b,i);if(i<0||k<0)throw Error('cut '+a.slice(0,40));j=j.slice(0,i)+x+j.slice(k)};
cut('// Anatomical 3D','{\n','// Realistic 3D man. Mesh: MakeHuman base mesh (CC0), prepared by build/human.mjs into human.gz. Working muscles are painted on the skin.\n');
cut('// shapes: capsule','for(const p of D.child',"");cut('const MG=[','let G=null','');
cut('function build(){','// renderer',part('LOAD'));
cut('const FS=`','const sh=(t,s)',part('SKIN'));
rep('uniform vec4 B[60]','uniform vec4 B[72]');rep('attribute float ao,ac;','attribute float ac;attribute vec2 ao;');rep('varying float va,vo;varying vec3 vw;','varying float va,vo,vk;varying vec3 vw,vm;');rep('vr=p;va=ac;vo=ao;','vr=p;va=ac;vo=ao.x;vk=ao.y;vm=N;');
rep("mat=new Float32Array(240)","mat=new Float32Array(288)");rep('m[b]=p.s[a]*r.s[b]+','m[b]=p.s[a]*r.s[b]*(LS[i]||1)+');
rep("if(g)setTimeout(init,30);\nfunction init(){","if(g&&window.DecompressionStream){const od=Demo.draw,back=e=>{if(Demo.draw===nop){Demo.draw=od;Demo.ms=1;console.warn('3D figure off',e)}},nop=()=>{};Demo.draw=nop;load().then(init).catch(back);setTimeout(back,9000)}else Demo.ms=1;\nfunction init(){");
rep("G=build();if(G.n>65535)throw Error('mesh '+G.n);",'');rep("ptr(4,buf.ao,1)","ptr(4,buf.ao,2)");rep('g.vertexAttrib1f(4,1)','g.vertexAttrib2f(4,1,0)');
rep('setB(i,J[i],R[i])','setB(i,J[i],Q[i])');rep('i<20;i++)setB','i<24;i++)setB');rep('g.uniform4f(U.hem,...R[9].s,0)','g.uniform4f(U.hem,...G.eye,0);g.uniform3f(g.getUniformLocation(pr,"nip"),...G.nip)');
rep('J[b+3]=bend(J[b+2],at(J[b+2],[.088,0,0]),cr);J[b+4]=bend(J[b+3],at(J[b+3],[.042,0,0]),cr*1.15)','J[b+3]=bend(J[b+2],at(J[b+2],[G.hl[0],0,0]),cr*.8);J[b+4]=bend(J[b+3],at(J[b+3],[G.hl[1],0,0]),cr*1.3);{const f=J[b+1],p=orth(J[b+2].v,f.s),w=Math.atan2(dot(cross(f.v,p),f.s),dot(f.v,p))/2;J[20+q]=F(f.o,f.s,add(mul(f.u,Math.cos(w)),cross(f.s,f.u),Math.sin(w)));const c=J[2],r=Q[4+8*q],k=v=>add(add(mul(c.u,v[0]),c.s,v[1]),c.v,v[2]);J[22+q]=F(sh,add(k(r.s),J[b].s,.75),add(k(r.u),J[b].u,.75))}');
fs.writeFileSync(OUT+'/human.js',j);

// One-time changes to coach.js, pro.js and index.html: eating systems, shopping list, InBody reader, new 3D man.
const C=[
["${sel('st','نمط الأكل',[['bal','متوازن'],['low','كربوهيدرات أقل']])}", ""],
["['fd','دواء للسكري", "['fc','كوليسترول عالٍ أو مرض قلب أو نقرس أو حصى في الكلى أو المرارة'],['fd','دواء للسكري"],
["+`<div id=\"fo\"></div>`;", "+band('<h2>اختر نظامك</h2><p>أفضل نظام هو الذي تستمر عليه. الفرق في نقص الوزن بين الأنظمة صغير عندما تتساوى السعرات والبروتين.</p><div id=\"dtb\"></div>')+`<div id=\"fo\"></div>`;"],
["oo:['زيت زيتون',0,100,0,1,40]", "...DIET.F,oo:['زيت زيتون',0,100,0,1,40]"],
["note=[];let g=p.goal||'keep';", "note=[],[sk,sw]=DIET.safe(p),dt=DIET.D[sk];let g=p.goal||'keep';if(sw)note.push(sw);"],
["P=Math.round(rw*(g==='keep'?1.6:1.8)),low=p.st==='low';if(low)note.push('مع كربوهيدرات أقل تزيد حصة الدهون عن 30% التي توصي بها منظمة الصحة. اجعلها من زيت الزيتون والسمك والمكسرات.');const Fp=low?.42:.29,F=Math.round(K*Fp/9),C=Math.max(60,Math.round((K-P*4-F*9)/4));", "P=Math.round(Math.min(rw*(dt.p+(g==='keep'||dt.p>1.9?0:.2)),K*.35/4)),F=dt.c==null?Math.round(K*dt.f/9):Math.round((K-P*4-dt.c*4)/9),C=dt.c==null?Math.max(60,Math.round((K-P*4-F*9)/4)):dt.c;"],
["return{B:Math.round(B)", "return{k:sk,v:dt.v,r:dt.r,B:Math.round(B)"],
["const[a,c,f,x]=src,g={[a]:0,[c]:0,[f]:0}", "const[a,c,f,x]=src,g=c?{[a]:0,[c]:0,[f]:0}:{[a]:0,[f]:0}"],
["g[c]=Math.min(MX(c),Math.max(0,(C-o(c,3))/FD[c][3]*100));", "if(c)g[c]=Math.min(MX(c),Math.max(0,(C-o(c,3))/FD[c][3]*100));"],
["const fr=150,vg=200,Pn=N.P-1.2-vg*n*.015,Cn=N.C-21-vg*n*.045,Fn=N.F-.5;", "const fr=N.r,vg=N.v,DM=DIET.M[N.k]||{},kt=!N.v,Pn=N.P-fr*.008-vg*n*.015,Cn=N.C-fr*.14-vg*n*.045,Fn=N.F-.5;"],
["const L=j===0&&n>2?BF:t==='وجبة خفيفة'?SN:MA,", "const L=j===0&&n>2?DM.b||BF:t==='وجبة خفيفة'?DM.s||SN:DM.m||MA,"],
["Math.max(8,Cn*sp[j])", "Math.max(kt?0:8,Cn*sp[j])"],
["veg:t==='وجبة خفيفة'?null:VG", "veg:t==='وجبة خفيفة'||!vg?null:VG"],
["fruit:j===(n===2?1:n===4?2:0)", "vg,fr,fruit:fr&&j===(n===2?1:n===4?2:0)"],
["const N=need(),o=$('fo');", "const N=need(),o=$('fo');$('dtb').innerHTML=DIET.cards(S.p.st);"],
["if(m.veg){T[1]+=3;T[3]+=9}if(m.fruit){T[1]+=1.2;T[2]+=.5;T[3]+=21}", "if(m.veg){T[1]+=m.vg*.015;T[3]+=m.vg*.045}if(m.fruit){T[1]+=m.fr*.008;T[2]+=.5;T[3]+=m.fr*.14}"],
["<small>أغلبها حول التمرين</small>", "<small>${N.C>60?'أغلبها حول التمرين':N.C?'من الخضار':'لا نشويات في هذا النظام'}</small>"],
["<small>أغلبها غير مشبعة</small>", "<small>${N.v?'أغلبها غير مشبعة':'اختر السمك الدهني أكثر من الدهن الحيواني'}</small>"],
["<b>200 غ</b>", "<b>${m.vg} غ</b>"],
["<span>حبة فاكهة</span><b>150 غ</b>", "<span>فاكهة</span><b>${m.fr} غ</b>"],
[" +band(`<h2>وجبات اليوم</h2>", " +band(DIET.about(N.k,N))+band(`<h2>وجبات اليوم</h2>"],
["+band(`<h2>سجّل يومك</h2>${CK.map(", "+band(`<h2>قائمة مشتريات الأسبوع</h2><p>لشخص واحد، والأوزان بعد الطبخ. الأرز والبقول تزن قبل الطبخ نحو الثلث، واللحم يحتاج نحو ثلث أكثر.</p><ul class=\"shop\">${shop(N)}</ul>`)+band(`<h2>سجّل يومك</h2>${CK.filter(c=>c[0]!=='v'||N.k!=='carn').map("],
["class=\"mut\"></p>`)+plate();", "class=\"mut\"></p>`,1)+(N.v?plate():'');"],
["const CK=[[", "const shop=N=>{const q={};for(let i=0;i<7;i++)dayPlan(N,i).forEach(m=>{m.l.forEach(([k,g])=>q[FD[k][0]]=(q[FD[k][0]]||0)+g);if(m.veg)q['خضار متنوعة']=(q['خضار متنوعة']||0)+m.vg;if(m.fruit)q['فاكهة']=(q['فاكهة']||0)+m.fr});return Object.entries(q).sort((a,b)=>b[1]-a[1]).map(([k,g])=>`<li><span>${k.replace(/، مصف.*|، مشوي$| مشوي$| مطبوخ[ة]?$| مسلوق[ة]?$/,'')}</span><b>${k==='بيض مسلوق'?Math.round(g/50)+' بيضة':g>=1000?(g/1000).toFixed(1)+' كغ':g+' غ'}</b></li>`).join('')};\nconst CK=[["],
["$('vnu').addEventListener('change'", "$('vnu').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b){const y=scrollY;S.p.st=b.dataset.st;save();food();scrollTo(0,y);document.querySelector(`[data-st=${b.dataset.st}]`).focus({preventScroll:true})}});\n$('vnu').addEventListener('change'"],
["<h2>أضف نتيجة InBody</h2><p>انقل الأرقام من ورقة الجهاز. اترك ما لا تجده فارغاً.</p>", "<h2>أضف نتيجة InBody</h2><div id=\"ibx\"></div><h3 style=\"margin-top:20px\">أو اكتبها بيدك</h3><p>اترك ما لا تجده في الورقة فارغاً.</p>"],
["$('ms').onclick=e=>", "window.P90IB={S,save,put,draw:()=>draw(),LIM,ago};$('ms').onclick=e=>"],
["l=meal(s,Pn*sp[j],Fn*sp[j],Math.max(kt?0:8,Cn*sp[j]),n===2?1.6:1);", "l=full(s,Pn*sp[j],Fn*sp[j],Math.max(kt?0:8,Cn*sp[j]),n===2?1.6:1,DM.z);"],
["const tot=l=>", "// strict systems need more fat than one spoon of oil can give: top up with nuts, avocado or cheese, then balance the meal again\nfunction full(s,P,F,C,cap,z){let l=meal(s,P,F,C,cap);const ad=[];for(const k of z||[]){const h=F-ad.reduce((q,[a,g])=>q+FD[a][2]*g/100,0)-l.filter(e=>!ad.includes(e)).reduce((q,[a,g])=>q+FD[a][2]*g/100,0);if(h<6)break;if(l.some(e=>e[0]===k))continue;const st=FD[k][4],g=Math.round(Math.min(FD[k][5]*cap,h/FD[k][2]*100)/st)*st;if(!g)continue;ad.push([k,g]);const o=i=>ad.reduce((q,[a,w])=>q+FD[a][i]*w/100,0);l=[...meal(s,Math.max(5,P-o(1)),Math.max(0,F-o(2)),Math.max(0,C-o(3)),cap),...ad]}return l}\nconst tot=l=>"]
];
const put=(f,done,L)=>{let s=fs.readFileSync(f,'utf8');if(s.includes(done))return;for(const[a,b]of L){if(!s.includes(a))throw Error(f+' missing '+a.slice(0,50));s=s.replace(a,()=>b)}fs.writeFileSync(f,s)};
put('coach.js','DIET.safe',C);
put('pro.js','learning section.\n{\n',[['{setTimeout(()=>{Demo.ms=Demo.ms||1},600);','{']]);
put('index.html','human.js',[['<script src="body.js" defer></script><script src="pro.js" defer></script><script src="coach.js" defer></script>','<script src="human.js" defer></script><script src="pro.js?v=2" defer></script><script src="diets.js" defer></script><script src="coach.js?v=2" defer></script><script src="ocr.js" defer></script>']]);
/*LOAD
let Q=R,LS=[];
async function load(){const q=await fetch('human.gz');if(!q.ok)throw Error('human '+q.status);const a=await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),l=new DataView(a).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,l))),n=h.n;let o=4+l;const T=(C,k)=>{const b=k*C.BYTES_PER_ELEMENT,v=new C(a.slice(o,o+b));o+=b;return v};
 const P=Float32Array.from(T(Int16Array,3*n),v=>v/16000),I=T(Uint16Array,h.t),N=Float32Array.from(T(Int8Array,3*n),v=>v/127),BI=T(Uint8Array,4*n),BW=Float32Array.from(T(Uint8Array,4*n),v=>v/255),A=T(Uint8Array,n),K=T(Uint8Array,n),O=new Float32Array(2*n);for(let i=0;i<n;i++){O[2*i]=A[i]/255;O[2*i+1]=K[i]}
 Q=h.Q;LS=h.LS;MG=h.m;G={n,P,I,N,BI,BW,O,M:h.m.map(()=>Float32Array.from(T(Uint8Array,n),v=>v/255)),hl:h.hl,eye:h.eye,nip:h.nip}}
let MG=[];
*/
/*SKIN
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
*/
