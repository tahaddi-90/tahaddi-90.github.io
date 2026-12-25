// Energy used in training, worked out from what is already logged. Nothing extra is stored.
// Exercises: MET x 3.5 x kg / 200 per minute (Compendium of Physical Activities). Runs and walks: ACSM oxygen equations on flat ground.
{
const all=()=>{try{return JSON.parse(localStorage.getItem('p90-data'))||{}}catch{return{}}},W=()=>+P90IB.S.p.w||0,off=()=>P90IB.S.p.fe||P90IB.S.p.age&&P90IB.S.p.age<18;
const met=(m,min)=>m*3.5*W()/200*min,ef=[3.8,3,3.5,4.3,5,6],one=l=>l?.done?met(ef[l.e]||3.8,l.min||10):0;
const run=x=>{const min=x.s/60,v=min>0?x.m/min:0;if(!(v>0)||v>400)return 0;return(v<134?3.5+.1*v:3.5+.2*v)*W()/200*min};
const day=d=>{const o=all(),s=o.plan?.main?.start,f=o.fx?.log?.[d]||{};let k=0;if(s){const n=Math.round((new Date(d+'T12:00')-new Date(s+'T12:00'))/864e5)+1,L=t=>{const x=new Date(t);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};let q=0;for(const v of Object.values(o.log||{}))if(v?.at&&L(v.at)===d){k+=one(v);q=1}const w=o.log?.['d'+String(n).padStart(2,'0')];if(!q&&w&&!w.at)k+=one(w)}for(const x of o.rn?.log||[])if(x.d===d)k+=run(x);for(const x of window.P90PL?.on(d)||[])k+=P90PL.kc(x);k+=met(2.3,(f.f||0)*6)+met(2.8,(f.r||0)*9)+met(2.8,(f.n||0)*15)+met(5.5,f.mom||0);return Math.round(k/5)*5};
const say=k=>off()||!W()?'':'نحو '+Math.max(5,Math.round(k/5)*5)+' سعرة محروقة';
window.P90BURN={day,off,W,main:l=>{const t=say(one(l));return t?'، و'+t:''},run:x=>{const t=say(run(x));return t&&`<small style="display:block" class="mut">${Math.round(run(x)/5)*5} سعرة</small>`},min:(m,t)=>say(met(m,t))};
}
