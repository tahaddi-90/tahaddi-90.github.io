import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
import validator from 'gltf-validator';
import {readFileSync as read} from 'node:fs';
import assert from 'node:assert/strict';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.decoder':await draco.createDecoderModule()});
for(const sex of ['male','female']){
 const path='athlete/'+sex+'.glb';
 const sig=r=>r.listAnimations().map(a=>[a.getName(),a.listChannels().map(c=>{
  const s=c.getSampler();return [c.getTargetNode().getName(),c.getTargetPath(),s.getInterpolation(),s.getInput().getArray(),s.getOutput().getArray()]
 })]);
 const a=(await io.read('base/'+path)).getRoot(),b=(await io.read('output/'+path)).getRoot();
 assert.equal(b.listAnimations().length,17);assert.deepEqual(sig(a),sig(b));
 const rig=r=>r.listSkins()[0].listJoints().map(j=>[j.getName(),j.getParentNode()?.getName(),j.getMatrix()]);
 assert.equal(rig(b).length,60);assert.deepEqual(rig(a),rig(b));
 assert.deepEqual(a.listSkins()[0].getInverseBindMatrices().getArray(),b.listSkins()[0].getInverseBindMatrices().getArray());
 const ids=[],openEdges=[];
 const count=r=>r.listMeshes()[0].listPrimitives()[0].getIndices().getCount()/3;
 assert.equal(count(b),count(a)+(sex==='female'?154:0));
 for(const [folder,r] of [['base',a],['output',b]]){
  const file=read(folder+'/'+path),{issues}=await validator.validateBytes(new Uint8Array(file));
  assert.equal(issues.numErrors,0);
  const p=r.listMeshes()[0].listPrimitives()[0],pos=p.getAttribute('POSITION'),n=pos.getCount(),index=p.getIndices().getArray();
  for(const at of p.listAttributes()){assert.equal(at.getCount(),n);assert(at.getArray().every(Number.isFinite))}
  assert(index.every(i=>i<n));assert(p.getAttribute('JOINTS_0').getArray().every(i=>i<60));
  let err=0,zero=0;const muscles=new Set();
  for(let i=0;i<n;i++){
   const w=p.getAttribute('WEIGHTS_0').getElement(i,[]);assert(w.every(v=>v>=0));
   err=Math.max(err,Math.abs(w.reduce((x,y)=>x+y)-1));
   muscles.add(Math.floor(p.getAttribute('TEXCOORD_1').getElement(i,[])[0]*128));
   assert(Math.abs(Math.hypot(...p.getAttribute('NORMAL').getElement(i,[]))-1)<.005);
  }
  ids.push(muscles);assert(err<.001);
  const raw=pos.getArray();
  for(let k=0;k<index.length;k+=3){
   const i=index[k]*3,j=index[k+1]*3,h=index[k+2]*3;
   const u=[0,1,2].map(v=>raw[j+v]-raw[i+v]),v=[0,1,2].map(v=>raw[h+v]-raw[i+v]);
   if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-12)zero++;
  }
  // Count open edges after welding chart splits only when skinning agrees.
  const keyMap=new Map(),edges=new Map();
  const key=Array.from({length:n},(_,i)=>{
   const w=p.getAttribute('WEIGHTS_0').getElement(i,[]);
   const joints=p.getAttribute('JOINTS_0').getElement(i,[]);
   const binding=joints.map((j,k)=>[j,w[k]]).filter(pair=>pair[1]>0).sort((x,y)=>x[0]-y[0]);
   const k=pos.getElement(i,[]).join(',')+'|'+JSON.stringify(binding);
   if(!keyMap.has(k))keyMap.set(k,keyMap.size);
   return keyMap.get(k);
  });
  for(let i=0;i<index.length;i+=3)for(let j=0;j<3;j++){
   const x=key[index[i+j]],y=key[index[i+(j+1)%3]];
   const k=Math.min(x,y)*n+Math.max(x,y);
   edges.set(k,(edges.get(k)||0)+1);
  }
  const boundaries=[...edges.values()].filter(n=>n===1).length;
  openEdges.push(boundaries);
  if(folder==="output")assert.equal(zero,0);
  console.log(sex,folder,{bytes:file.length,boundaries,triangles:index.length/3,zero,weightError:err,muscles:muscles.size,warnings:issues.messages.filter(m=>m.severity===1).map(m=>m.code)});
 }
 assert.equal(openEdges[0]-openEdges[1],sex==='female'?154:0);
 assert.deepEqual(ids[0],ids[1]);console.log('PASS',sex);
}
