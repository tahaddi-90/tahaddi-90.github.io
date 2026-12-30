from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,os,base64
out=Path(sys.argv[1]);out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 g=b.new_page(viewport={'width':400,'height':810},has_touch=True,is_mobile=True)
 errors=[];g.on('pageerror',lambda e:errors.append(str(e)))
 g.add_init_script("for(const k of['p90-intro','p90-film','p90-hw'])localStorage.setItem(k,'1')")
 g.goto('http://127.0.0.1:8934/')
 g.wait_for_function('window.P90XV&&window.P90AV&&window.ANA&&ANA.full',timeout=60000)
 g.evaluate("P90AV.force=1;P90XV.open('q.gob');0")
 assert g.evaluate('P90AV.info.live')==0
 for sex in ['female','male']:
  g.locator('#exv [data-w='+sex+']').tap()
  g.wait_for_function("P90AV.ready&&document.querySelector('#xvc.av')",timeout=60000)
  print(sex,g.evaluate('P90AV.info'))
  g.evaluate("P90XV.quit();P90AV.col=false;0")
  poses=[('bridge',1.57),('bridge',.55),('squat',1.57),('squat',.66),('jack',1.16),('walk',.9),('squat',3.9),('bridge',4.38),('lunge',.85),('push',.5)] if sex=='female' else [('squat',.70),('jack',1.5),('walk',1),('push',.5)]
  for idx,(pose,angle) in enumerate(poses+poses[:4]):
   g.evaluate('v=>P90AV.col=v',idx>=len(poses))
   z,lift=(1.19,-.94) if pose=='squat' else (1,0)
   data=g.evaluate("""([p,yaw,zoom,lift])=>{
    const c=document.createElement('canvas');c.style.cssText='position:fixed;left:-1800px;width:720px;height:760px';document.body.append(c);
    const a=P90AV.dbg.M.clips.get(P90AV.MAP[p]),t=p==='walk'?0:Demo.at(p,1);
    if(!P90AV.draw(c,p,t,{yaw,zoom,pitch:.10,lift}))throw Error(P90AV.why);
    const x=c.getContext('2d');x.globalCompositeOperation='destination-over';x.fillStyle='#10141c';x.fillRect(0,0,c.width,c.height);
    const url=c.toDataURL();c.remove();return [url.split(',')[1],t,a.duration]}""",[pose,angle,z,lift])
   print(pose,data[1:]);(out/(sex+str(idx).zfill(2)+'-'+pose+'.png')).write_bytes(base64.b64decode(data[0]))
  g.evaluate("P90AV.col=true;P90XV.open('q.gob');0")
 g.locator('#exv [data-w=""]').tap()
 print('closed',g.evaluate('P90AV.info'),errors)
 assert not errors and g.evaluate('P90AV.info.live')==0
 b.close()
