# Reads the moves out of the running app (serve www first): capture.py moves.json http://localhost:8130/
import sys, json
from playwright.sync_api import sync_playwright
CL = dict(squat='squat', pushup='push', lunge='lunge', running='r_run', jumping_jack='jack', plank='plank', side_plank='side', glute_bridge='bridge', mountain_climber='climber', dead_bug='bug', bird_dog='bird', calf_raise='calf', hamstring_stretch='ham', quad_stretch='quad', side_stretch='sideb', walking='walk')
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']); g = b.new_page(); g.add_init_script("for(const k of['p90-intro','p90-film','p90-hw'])localStorage.setItem(k,'1')"); g.goto(sys.argv[2]); g.wait_for_function('window.ANA&&ANA.full&&window.P90AT&&window.P90ANA', timeout=90000); g.wait_for_timeout(1000)
    r = g.evaluate("""CL=>{const O={clips:{},Q:ANA.H.Q},c=document.createElement('canvas');c.style.cssText='width:120px;height:120px;position:fixed;left:0;top:0';document.body.append(c);const b0=ANA.body;let L=null,T=performance.now();performance.now=()=>T+=.01;for(const f of['drawElements','drawArrays','readPixels'])Demo.g[f]=()=>{};ANA.body=q=>{const r=b0(q);if(q.J&&!q.pick)L=q.J;return r};
     for(const n in CL){const d=Demo.D[CL[n]],N=Math.round(d.t*20),F=[];for(let i=0;i<=N;i++){T+=9000;L=null;const no=Demo.draw(c,CL[n],i===N?0:i/N*d.t,{still:true,yaw:0,pitch:.1,view:()=>{}});if(!L)throw Error(n+' not drawn: '+no);F.push(L.slice(0,30).map(j=>[...j.o,...j.s,...j.u,...j.v].map(v=>+v.toFixed(5))))}O.clips[n]={key:CL[n],t:d.t,F}}ANA.body=b0;c.remove();return O}""", CL); b.close()
json.dump(r, open(sys.argv[1], 'w')); print({k: (v['t'], len(v['F'])) for k, v in r['clips'].items()})
