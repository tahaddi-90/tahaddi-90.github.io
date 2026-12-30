// node experimental/tests/partial-load.cjs [avatar.js] from the site root.
// Control the I/O boundary and clock. Exercise the real draw/set/cancel/fail paths.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||'avatar.js','utf8')
 .replace("import('./athlete/three.js')",'Promise.resolve(three)')
 .replace('R??=stage()','R??=fakeStage()');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const files=['.glb','-id.png','-an.webp','-nr.webp'];
async function test(mode){
 const pending={},disposed=[],timers=[];
 const noop=()=>{},resource=k=>({dispose:()=>disposed.push(k)});
 const loadAsync=url=>new Promise((resolve,reject)=>{
  const k=files.find(k=>url.endsWith(k));
  pending[k]={ok:()=>resolve(k==='.glb'?{scene:{traverse:fn=>fn({
   isMesh:true,geometry:resource(k),material:{dispose:noop}
  })}}:resource(k)),fail:()=>reject(Error(k))};
 });
 class Loader{setDRACOLoader(){return this}loadAsync=loadAsync}
 class Draco{setDecoderPath(){return this}setWorkerLimit(){return this}dispose(){disposed.push('draco')}}
 const plane={geometry:{dispose:noop},material:{dispose:noop}};
 const ctx={setInterval:noop,window:{},performance,Event,dispatchEvent:noop,console:{warn:noop},
  setTimeout:(f,ms)=>{if(ms===30000)timers.push(f)},clearTimeout:noop,
  three:{TextureLoader:Loader,GLTFLoader:Loader,DRACOLoader:Draco},
  fakeStage:()=>({f:plane,pool:plane,d:{dispose:noop},s:{clear:noop},cv:{},
   r:{capabilities:{getMaxAnisotropy:()=>1},dispose:noop,forceContextLoss:noop}})};
 vm.runInNewContext(source,ctx);
 const a=ctx.window.P90AV;
 a.set('female');a.draw({},'squat',0);await tick();
 assert.equal(Object.keys(pending).length,4);
 const stale=mode==='stale',timeout=mode==='timeout';
 const first=timeout?'.glb':'-id.png';
 if(timeout||stale){
  pending[first].ok();await tick();
  if(stale)a.set('male');else timers[0]();
 }else pending[mode].fail();
 await tick();
 const early=disposed.slice();
 for(const k of files)if(k!==mode&&(!(timeout||stale)||k!==first))pending[k].ok();
 await tick();
 assert.deepEqual(disposed.sort(),['draco',...files.filter(k=>k!==mode)].sort());
 if(mode!=='.glb'&&!timeout)assert(!early.includes('draco'),'early DRACO disposal');
 if(stale||timeout)assert(early.includes(first),'retained resource while sibling pending');
 assert.equal(a.who,stale?'male':'');assert.equal(a.ready,false);
 if(timeout)assert.equal(a.why,'load timeout');
}
(async()=>{for(const mode of [...files,'stale','timeout']){
 try{await test(mode);console.log('PASS',mode)}
 catch(e){console.error('FAIL',mode,e.message);process.exitCode=1}
}})();
