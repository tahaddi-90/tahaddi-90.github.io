import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS,KHRDracoMeshCompression} from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.decoder':await draco.createDecoderModule(),'draco3d.encoder':await draco.createEncoderModule()});
const [mode,base,out]=process.argv.slice(2);
for(const s of ['male','female']){
 const path=base+'/'+s+'.glb';
 const doc=await io.read(path),root=doc.getRoot(),p=root.listMeshes()[0].listPrimitives()[0];
 const mat=p.getMaterial();
 if(mode==='extract'){
  for(const k of p.listSemantics())write(s+k+'.bin',new Float32Array(p.getAttribute(k).getArray()));
  write(s+'faces.bin',new Uint32Array(p.getIndices().getArray()));
  write(s+'.webp',mat.getBaseColorTexture().getImage());
  write(s+'.json',JSON.stringify(root.listSkins()[0].listJoints().map(n=>n.getName())));
 }else{
  if(s==='female'){
   for(const k of p.listSemantics()){
    const a=new Float32Array(Uint8Array.from(read(s+k+'.bin')).buffer);
    p.getAttribute(k).setArray(k==='JOINTS_0'?new Uint16Array(a):a);
   }
   p.getIndices().setArray(new Uint32Array(Uint8Array.from(read(s+'faces.bin')).buffer));
  }
  mat.getBaseColorTexture().setImage(read(s+'new.webp'));
  doc.createExtension(KHRDracoMeshCompression).setRequired(true).setEncoderOptions({quantizationBits:{POSITION:15,NORMAL:12,TEX_COORD:15,GENERIC:16,COLOR:8}});
  await io.write(out+'/'+s+'.glb',doc);
 }
}
