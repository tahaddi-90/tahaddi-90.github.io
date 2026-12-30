# real browser: partial_browser.py female.glb female-nr.webp ... one file missing at a time; the anatomical man goes on moving, no graphics context stays, the next try works
import sys
from playwright.sync_api import sync_playwright
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
    for f in sys.argv[1:]:
        g=b.new_page(viewport={'width':360,'height':780});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script("for(const k of['p90-intro','p90-film','p90-hw'])localStorage.setItem(k,'1')")
        g.goto('http://localhost:8131/');g.wait_for_function('window.P90XV&&window.P90AV&&window.ANA&&ANA.ready',timeout=60000);g.route('**/'+f,lambda r:r.abort())
        g.evaluate("P90AV.force=1;P90AV.set('female');P90XV.open('q.gob');0");g.wait_for_function("P90AV.why!==''",timeout=40000);g.wait_for_timeout(1500);w=g.evaluate("P90AV.info")
        pic="()=>{const c=document.getElementById('xvc'),k=document.createElement('canvas');k.width=k.height=50;const x=k.getContext('2d');x.drawImage(c,0,0,50,50);return[...x.getImageData(0,0,50,50).data]}"
        a=g.evaluate(pic);g.wait_for_timeout(900);d=sum(abs(i-j)>12 for i,j in zip(a,g.evaluate(pic)))
        g.unroute('**/'+f);g.evaluate("P90AV.set('female');0")
        try:g.wait_for_function('P90AV.ready',timeout=40000);r=True
        except Exception:r=False
        ok=d>8 and w['live']==0 and r and not er;bad+=not ok;print('ok ' if ok else 'BAD',f,'why',w['why'],'live',w['live'],'moves',d,'next try',r,er);g.close()
    b.close()
print('problems',bad)
