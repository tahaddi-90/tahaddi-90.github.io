// The training screens: a small body from the front and the back with the working muscles, and a ring around the countdown.
{
const $=i=>document.getElementById(i),HOST={f1c:'fl',dcv:'live'},mine=(c,k,...a)=>{const h=c&&HOST[c.id];if(h==='fl'){const v=!$(h).hidden&&!!window.P90AV?.draw(c,k,a[0],a[1]);if(c.classList.contains('av')!==v)c.classList.toggle('av',v);if(v){if(!$(h).hidden&&window.ANA?.ready){const w=h+k+c.clientWidth;if(w!==key&&!busy){busy=1;key=w;setTimeout(()=>{busy=0;try{mini(h,k)}catch{}},30)}}return}}if(h&&!$(h).hidden&&window.ANA?.ready){const w=h+k+c.clientWidth;if(w!==key&&!busy){busy=1;key=w;setTimeout(()=>{busy=0;try{mini(h,k)}catch{}},30)}}return D0(c,k,...a)};let D0=Demo.draw,key='',busy=0;
const box=id=>{let m=$('mb-'+id);if(m)return m;m=document.createElement('div');m.id='mb-'+id;m.className='mbx';m.setAttribute('aria-hidden','true');m.innerHTML='<canvas></canvas><canvas></canvas>';if(id==='fl'){const s=$('fs'),r=document.createElement('div');r.id='frow';s.before(r);r.append(m,s)}else $('ldemo').append(m);return m};
const mini=(id,k)=>{const R=SCI.role(k),m=box(id),st={};if(!R||!window.P90X||!ANA.ready||Demo.pic){m.hidden=true;return}m.hidden=false;const w=SCI.X[k]?.[1][0]==='S';for(const i in R)if(R[i].r!=='b')st[i]={a:w?2+(R[i].r==='p'?.9:.45):R[i].r==='p'?1:.42};const lite=ANA.slow;[...m.children].forEach((c,j)=>P90X.stand(c,{yaw:(j?1:-1)*Math.PI/2,pitch:.02,zoom:1.04,x:0,y:.9,st,all:false,lite:true,calm:.95}));ANA.slow=lite};
// the 3D body takes over Demo.draw when it has loaded, so stay around the current one
const wrap=()=>{if(Demo.draw!==mine){D0=Demo.draw;Demo.draw=mine}};wrap();setInterval(wrap,700);
// the ring empties with the seconds of the step: a number that grows, or a new word, starts a new step
let top=0,was='';const ring=()=>{const f=$('fs');if(!f)return;const n=parseInt(f.textContent)||0,w=$('fw')?.textContent;if(n>top||w!==was){top=n;was=w}f.style.setProperty('--p',(top?100*n/top:0).toFixed(1))};
const seek=setInterval(()=>{const f=$('fs');if(!f||f.closest('[hidden]'))return;box('fl');ring();clearInterval(seek);new MutationObserver(ring).observe(f,{childList:true,characterData:true,subtree:true})},250);
window.P90ST={mini};
}
