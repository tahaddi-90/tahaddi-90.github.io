// Athlete and skeleton side by side in the same moment (P90DUO), and the page of 30 pelvis cards (pelvis-data.js) with its safety questions first.
// Nothing is stored here and no plan is changed. No squeeze is shown on the bodies: only the drawing below shows the pelvic floor.
{
// three movements the athletes did not have yet: two lying face down, one on the back
const pr={H:[-.2,.1,0],S:[.3,.13,0],hd:[.54,.15,0],hl:[.5,.04,.24],hr:[.5,.04,-.24],fl:[-1.07,.07,.12]},su={H:[0,.1,0],S:[-.5,.11,0],hd:[-.74,.13,0],hl:[.03,.04,.3],hr:[.03,.04,-.3],fl:[.42,.06,.13],fr:[.42,.06,-.13]};
Object.assign(Demo.D,{curlleg:{yaw:.4,t:4,ep:[-1,-.2,.2],kp:[0,-1,0],toe:'d',P:[{...pr,fr:[-1.07,.07,-.12]},{...pr,fr:[-.7,.5,-.12]}]},
extend:{yaw:.4,t:4,ep:[-1,-.2,.2],kp:[0,-1,0],toe:'d',P:[{...pr,fr:[-1.07,.07,-.12]},{...pr,fr:[-1.05,.32,-.12]}]},
fallout:{yaw:1.05,t:4,ep:[-.2,0,1],kp:[0,1,0],P:[{...su},{...su,fr:[.42,.06,-.15],kpr:[0,.5,-1]}]}});
if(window.SCI)Object.assign(SCI.X,{curlleg:['kf','CE','ham','bfs gasM gasL','core',0,0],extend:['hg','CE','gmax','ham','core ere mult',0,0],fallout:['abd','CE','gmed rotl','gmax','core',0,0],kclam:['abd','CE','gmed rotl','gmax gmin','core',0,0]});
if(Demo.A)Object.assign(Demo.A,{curlleg:'ham|calf',extend:'glu|ham ere',fallout:'gmed|abs',kclam:'gmed|glu'});

// ---------- the athlete beside the skeleton. The figure chosen elsewhere in the app comes back when this is closed ----------
const A=()=>window.P90AV;let prev=null,version=0,quiet=0,dead=0,n=0;
// counted in quiet seconds, not by the clock: a slow phone can stand still for longer than that while the athlete loads
setInterval(()=>{if(prev!==null&&++quiet>3){const p=prev;prev=null;dead=0;if(A().choiceVersion===version)A().show(p)}},1e3);
// true when the athlete is in the picture c; false: the skeleton stays alone and takes the whole place
const ath=(c,key,t,sex,o={})=>{const a=A(),w=sex==='f'?'female':'male';if(!a?.show||dead||Demo.pic||Demo.heavy||!a.ok(key))return false;quiet=0;
 if(a.who!==w){if(prev!==null&&!a.who&&a.why){dead=1;return false}if(prev===null){prev=a.who;version=a.choiceVersion}a.show(w)}
 if(!c.clientWidth)return!!c.dataset.on;n++;if(c.dataset.on&&a.info.ms>14&&n%2)return true;const ok=a.draw(c,key,t,{plain:true,...o});if(ok)c.dataset.on=1;return ok||!!c.dataset.on&&!a.why};
// box: the frame of both pictures, c: the athlete's canvas
const side=(box,c,key,t,sex,flip,o)=>{if(!c)return;const on=ath(c,key,t,sex,o);if(!on)delete c.dataset.on;if(box.classList.contains('d2')!==on)box.classList.toggle('d2',on);const f=flip?'scaleX(-1)':'';if(c.style.transform!==f)c.style.transform=f};
window.P90DUO={side,ath,get dead(){return dead}};

// ---------- the page ----------
const V=window.P90PVD;let el=null,cur=null,raf=0,cy=null,yaw=0,on=true,T=0,t0=0,o={b:.3,f:0},ps='',route='',sx='';
const W={title:['تمارين الحوض وكيغل','Pelvic floor & Kegels','Périnée et Kegel','Suelo pélvico y Kegel'],pause:['إيقاف الحركة','Pause','Pause','Pausar'],go:['تشغيل الحركة','Play','Lecture','Reproducir'],ath:['الرياضي','Athlete','Athlète','Atleta'],sk:['الهيكل العظمي','Skeleton','Squelette','Esqueleto'],an:['الحجاب الحاجز وقاع الحوض','Diaphragm and pelvic floor','Diaphragme et plancher pelvien','Diafragma y suelo pélvico'],
 plan:['خطة 21 يوماً','21-day plan','Plan de 21 jours','Plan de 21 días'],spin:['اسحب لتدوير الاثنين معاً.','Drag to turn both.','Glissez pour tourner les deux.','Arrastra para girar los dos.'],kind:['رسم تعليمي، وليس قياساً لنشاط العضلات.','Teaching picture, not a measurement of muscle activity.','Schéma éducatif, pas une mesure de l’activité musculaire.','Dibujo educativo, no una medición de la actividad muscular.'],
 cards:['تمريناً','exercises','exercices','ejercicios']};
const LG=['ar','en','fr','es'],lg=()=>LG.includes(window.P90L?.lg)?P90L.lg:'ar',L=k=>W[k][LG.indexOf(lg())],u=k=>V.ui[k][lg()],x9=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),sex=()=>(sx||window.P90KG?.S.sex)==='f'?'f':'m',B=(k,t,c='')=>`<button data-v="${k}" class="${c}">${x9(t)}</button>`;
// the catalogue names three pictures for the three positions of the squeezes; the app has a sitting and a standing pose of its own
const POS={lie:'lie',laq:'ksit',lunge:'kstand'},STILL={bug:1},PIT={fallout:.62},pose=(c,p)=>c.group<2&&!c.loop&&POS[p]||p,iso=c=>V.cards.indexOf(c)<6;
const stop=()=>{cy=null;const s=el?.querySelector('#pvph');if(s){s.textContent=u('soft');el.querySelector('[data-v=start]')?.removeAttribute('disabled')}};
const home=()=>`<div class="t9c"><p class="pvw">${x9(u('urgent'))}</p>${B('r:em',u('em'),'t9b t9o')}${B('r:risk',u('risk'),'t9b t9o')}${B('r:clear',u('clear'),'t9b cta')}</div><p class="mut">${x9(u('warning'))}</p>`;
const list=()=>{if(route==='em')return`<div class="t9c"><p class="pvw" role="alert">${x9(u('urgent'))}</p>${B('check',u('check'),'t9b t9o')}</div>`;const air=V.cards.find(c=>c.id==='air');if(route==='risk')return`<div class="t9c"><p class="pvw">${x9(u('hold'))}</p><h2>${x9(air.title[lg()])}</h2><p>${x9(air.steps[lg()])}</p>${B('check',u('check'),'t9b t9o')}</div>`;
 return[0,1,2].map(g=>`<h2 class="pvh">${x9(u('g'+g))}</h2><div class="pvl">${V.cards.filter(c=>c.group===g).map(c=>{const m='pelvis/'+(sex()==='f'?'female':'male')+'-'+c.pose+'.webp';return`<button data-v="c:${c.id}"><img src="${m}" alt="" loading="lazy"><span>${x9(c.title[lg()])}</span></button>`}).join('')}</div>`).join('')+`${B('check',u('check'),'t9b t9o')}<p class="mut">${x9(u('warning'))}</p><details class="t9c pvs"><summary>${x9(u('sources'))}</summary>${V.refs.map((r,i)=>`<a href="${r}" target="_blank" rel="noopener" dir="ltr">${i+1} · ${new URL(r).hostname}</a>`).join('')}</details>`};
const card=c=>{const i=iso(c),cyc=['slow','quick','knack'].includes(c.id),op=a=>a.map(v=>`<option>${v}</option>`).join('');
 return`<h2 class="pvh">${x9(c.title[lg()])}</h2><div class="pvp" role="group">${B('s:m',u('male'))}${B('s:f',u('female'))}</div><div class="pvd" id="pvd"><figure class="pva"><canvas id="pva" role="img" aria-label="${x9(L('ath')+', '+c.title[lg()])}"></canvas><img id="pvi" alt="${x9(c.title[lg()])}" hidden></figure><figure><canvas id="pvk" role="img" aria-label="${x9(L('sk')+', '+c.title[lg()])}"></canvas></figure><canvas id="pvn" role="img" aria-label="${x9(L('an'))}"></canvas></div>
 ${i?`<div class="pvp" role="group">${['lie','laq','lunge'].map(p=>B('p:'+p,u(p))).join('')}</div>`:''}<div class="pvp">${B('play',L(on?'pause':'go'))}</div><p class="mut">${x9(L('spin'))} ${x9(L('kind'))}</p>
 <div class="t9c"><p>${x9(c.steps[lg()])}</p><p>${x9(c.coaching[lg()])}</p></div>${i?`<div class="t9c"><div id="pvph" role="status">${x9(u('soft'))}</div>${cyc?`<div class="pvt"><label>${x9(u('time'))}<select id="pvw">${op(c.id==='slow'?[2,1,3]:[1])}</select></label><label>${x9(u('rest'))}<select id="pvr">${op([6,8,10,15,20])}</select></label></div>${B('start',u('start'),'t9b cta')}${B('halt',u('stop'),'t9b t9o')}`:''}<p class="mut">${x9(u('hint'))}</p></div>`:''}
 <p class="mut">${x9(u('sources'))}: ${c.refs.map(r=>`<a href="${V.refs[r]}" target="_blank" rel="noopener">${r+1}</a>`).join(' · ')}</p><p class="mut">${x9(u('warning'))}</p>`};
const marks=()=>{for(const b of el.querySelectorAll('[data-v]')){const v=b.dataset.v;if(v[1]===':'&&'sp'.includes(v[0]))b.setAttribute('aria-pressed',String(v==='s:'+sex()||v==='p:'+ps))}};
// without 3D the ready pictures of the pack move instead; the skeleton picture stays beside them
const frame=()=>{raf=0;if(!el?.isConnected||!cur||document.getElementById('pg').hidden)return stop();raf=requestAnimationFrame(frame);const now=performance.now(),dt=Math.min(.1,(now-t0)/1000);if(dt<.03)return;t0=now;if(document.getElementById('kpic')?.getClientRects().length)return;const c=cur,k=pose(c,ps),q=s=>el.querySelector(s),box=q('#pvd');if(!box)return;const live=c.loop&&on;if(live)T+=dt;else if(!c.loop&&on)T+=dt*.5;
 let b,f=0,t=c.loop?T:STILL[k]?0:Demo.at?Demo.at(k,.5-.5*Math.cos(T*1.57)):0;if(c.loop){const w=Demo.clock?.(k,T),m=w?w.i%2?1-w.e:w.e:.5-.5*Math.cos(T/2*6.283);b=1-m;f=c.group===2?.5*m:-.35*b}else{b=.5-.5*Math.cos(T*1.57);f=c.group?-.35*b:0}
 if(cy){const s=(now-cy.t)/1000;if(s>=cy.w+cy.r||document.hidden)stop();else{const up=s<cy.w;f=up?1:0;b=up?.25:b;const m=u(up?'lift':'soft')+' · '+Math.ceil((up?cy.w:cy.w+cy.r)-s),e=q('#pvph');if(e.textContent!==m)e.textContent=m}}
 const z=Math.min(1,dt*5);o.b+=(b-o.b)*z;o.f+=(f-o.f)*z;P90KG.anat(q('#pvn'),o.b,o.f);const y=Demo.D[k].yaw+yaw,pt=PIT[k]??.2;Demo.draw(q('#pvk'),k,t,{still:true,xr:.12+.88*Math.max(0,o.f),floor:[.05,.13,.17],yaw:y,pitch:pt});side(box,q('#pva'),k,t,sex(),false,{yaw:y,pitch:pt});
 const im=q('#pvi'),no=!!(Demo.pic||Demo.heavy||dead);if(im.hidden===no){im.hidden=!no;q('#pva').hidden=no;box.classList.toggle('pic',no)}if(no){const s='pelvis/'+(sex()==='f'?'female':'male')+'-'+ps+(live?'-loop':'')+'.webp';if(!im.src.endsWith('/'+s))im.src=s}};
const draw=(e,a)=>{stop();el=e;cur=null;yaw=0;if(a?.startsWith?.('c:')&&route==='clear')cur=V.cards.find(c=>c.id===a.slice(2))||null;if(!a)route='';const t=document.getElementById('pgt');if(t)t.textContent=L('title');el.dir=lg()==='ar'?'rtl':'ltr';el.className='pv9';el.innerHTML=!route?home():cur?card(cur):list();document.getElementById('pg').scrollTop=0;
 if(cur){ps=cur.pose;T=0;marks();const d=el.querySelector('#pvd');let g=null;d.style.touchAction='pan-y';d.onpointerdown=v=>{g={x:v.clientX,y:yaw};d.setPointerCapture?.(v.pointerId)};d.onpointermove=v=>{if(g)yaw=g.y+(v.clientX-g.x)*.012};d.onpointerup=d.onpointercancel=()=>{g=null};if(!raf)raf=requestAnimationFrame(frame)}
 el.onclick=v=>{const b=v.target.closest('[data-v]');if(!b)return;const k=b.dataset.v,s=k.slice(2);if(k[1]===':'){if(k[0]==='r'){route=s;P90APP.page('pelvis','list')}else if(k[0]==='c')P90APP.page('pelvis',k);else if(k[0]==='s'){sx=s;marks()}else if(k[0]==='p'){ps=s;stop();marks()}}
  else if(k==='check'){P90APP.shut()}else if(k==='play'){on=!on;b.textContent=L(on?'pause':'go')}else if(k==='halt')stop();else if(k==='start'){cy={t:performance.now(),w:+el.querySelector('#pvw').value,r:+el.querySelector('#pvr').value};b.setAttribute('disabled','')}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
document.addEventListener('DOMContentLoaded',()=>{const PG=window.P90APP?.PG;if(!PG||!V)return;PG.pelvis={t:W.title[0],draw};for(const b of document.querySelectorAll('[data-pelvis]')){b.textContent=L('title')+' · 30 '+L('cards');b.onclick=()=>P90APP.page('pelvis')}});
}
