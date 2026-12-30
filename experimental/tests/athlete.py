# The realistic athletes in the exercise screen: load, move, pause, replay, turn, muscle colours, camera view, fall back, memory after many openings. athlete.py [ui|lang|mem|fall|race|cam|guided] [url] [male|female] [part 0-7]
import sys; from playwright.sync_api import sync_playwright
part = sys.argv[1] if len(sys.argv) > 1 else 'ui'; url = sys.argv[2] if len(sys.argv) > 2 else 'http://localhost:8130/'; bad = 0
def ok(c, t):
    global bad; bad += not c; print('ok ' if c else 'BAD', t, flush=True)
PIC = """i=>{const c=document.getElementById(i),k=document.createElement('canvas');k.width=k.height=60;const x=k.getContext('2d');x.drawImage(c,0,0,60,60);return[...x.getImageData(0,0,60,60).data]}"""
diff = lambda a, b: sum(abs(x-y) for x, y in zip(a, b))
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--js-flags=--expose-gc'])
    g = b.new_context(locale='ar-TN', viewport={'width': 360, 'height': 780}, has_touch=True, is_mobile=True, permissions=['camera']).new_page(); er = []; g.on('pageerror', lambda e: er.append(e.stack[:300] if e.stack else str(e)))
    lang = 'ar'; g.add_init_script("if(!localStorage.getItem('p90-lang'))localStorage.setItem('p90-lang','ar');for(const k of['p90-intro','p90-film','p90-hw'])localStorage.setItem(k,'1')")
    if part == 'fall': g.route('**/athlete/female.glb', lambda r: r.abort())
    g.goto(url); g.wait_for_function('window.P90XV&&window.P90AV&&window.P90AT&&window.ANA&&ANA.full', timeout=60000); g.evaluate("P90AV.force=1;0")
    KEYS = g.evaluate("Object.keys(P90AV.MAP).map(p=>[p,Object.keys(P90F.X).find(k=>(P90F.X[k].p||k.replace(/^\\w+\\./,''))===p)])"); print(KEYS); K = dict(KEYS)
    T = lambda s: (g.locator(f'#exv {s}').tap(), g.wait_for_timeout(500)); W = lambda: g.wait_for_function("P90AV.ready&&document.getElementById('xvc').classList.contains('av')", timeout=40000)
    I = lambda: g.evaluate('P90AV.info')
    if part == 'ui':
        g.evaluate(f"P90XV.open('{K['squat']}');0"); g.wait_for_timeout(900); ok(not g.evaluate("document.getElementById('xvc').classList.contains('av')") and g.locator('#xva').is_visible(), 'the anatomical man is first, the choice is seen'); ok(I()['made'] == 0, 'nothing of the athlete is loaded before it is chosen'); g.locator('#exv').screenshot(path='/tmp/w/a_anat.png')
        if len(sys.argv) > 4: K = {q: k for i, (q, k) in enumerate(K.items()) if i % 8 == int(sys.argv[4])}
        for w in (sys.argv[3:4] or ('female', 'male')):
            T(f'[data-w={w}]'); W(); g.wait_for_timeout(500)
            for q, k in K.items():
                g.evaluate(f"P90XV.quit();P90XV.open('{k}');0"); W(); g.wait_for_timeout(500); A = [g.evaluate(PIC, 'xvc')]
                for _ in range(4): g.wait_for_timeout(350); A.append(g.evaluate(PIC, 'xvc'))
                ok(min(diff(x, y) for x, y in zip(A, A[1:])) > (0 if q in ('plank', 'side') else 300), f'{w} {q} moves {[diff(x, y) for x, y in zip(A, A[1:])]}'); T('[data-k=play]'); g.wait_for_timeout(200); x = g.evaluate(PIC, 'xvc'); g.wait_for_timeout(500); ok(diff(x, g.evaluate(PIC, 'xvc')) == 0, 'pause stands still')
                for v in ('side', 'front', 'back9', 'q34'): T(f'[data-k={v}]'); y = g.evaluate(PIC, 'xvc'); ok(diff(x, y) > 3000, v); x = y; g.locator('#xvc').screenshot(path=f'/tmp/w/a_{w}_{q}_{v}.png')
                T('[data-k=mus]'); y = g.evaluate(PIC, 'xvc'); ok(diff(x, y) > 500, f'colours off {diff(x, y)}'); T('[data-k=mus]'); ok(diff(x, g.evaluate(PIC, 'xvc')) < 50, 'colours on again'); T('[data-k=p1]') if g.locator('#exv [data-k=p1]').is_visible() else None; T('[data-k=re9]'); a = g.evaluate(PIC, 'xvc'); g.wait_for_timeout(400); ok(diff(a, g.evaluate(PIC, 'xvc')) > (0 if q in ('plank', 'side') else 200), 'replay moves')
                bx = g.locator('#xvc').bounding_box(); g.evaluate('P90AV.dbg.R.pool.visible=P90AV.dbg.R.f.visible=false;0'); T('[data-k=play]'); x = g.evaluate(PIC, 'xvc'); g.evaluate("""()=>{const c=document.getElementById('xvc'),f=(t,x)=>c.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:200,pointerId:1,isPrimary:true,bubbles:true}));c.setPointerCapture=()=>{};f('pointerdown',100);f('pointermove',220);f('pointerup',220)}"""); g.wait_for_timeout(400); ok(diff(x, g.evaluate(PIC, 'xvc')) > 3000, 'a finger turns'); a = g.evaluate(PIC, 'xvc'); ink = lambda q: sum(v > 20 for v in q[3::4]); edge = lambda q: sum(q[(y*60+x)*4+3] > 120 for i in range(60) for y, x in ((0, i), (i, 0), (i, 59)))
                ok(edge(a) == 0, 'nothing is cut off at the edge')
                g.evaluate("""()=>{const c=document.getElementById('xvc'),t=(i,x,y)=>new Touch({identifier:i,target:c,clientX:x,clientY:y}),f=(n,l)=>c.dispatchEvent(new TouchEvent(n,{touches:l,targetTouches:l,changedTouches:l,bubbles:true,cancelable:true}));f('touchstart',[t(1,150,250),t(2,210,250)]);f('touchmove',[t(1,110,250),t(2,250,250)]);f('touchend',[])}"""); g.wait_for_timeout(300); y = g.evaluate(PIC, 'xvc'); ok(ink(y) > 1.6*ink(a), f'two fingers: nearer {ink(a)} {ink(y)}')
            ok(not g.locator('#gdb').count(), 'no alarm'); g.evaluate("document.getElementById('xvs').scrollTop=0"); g.screenshot(path=f'/tmp/w/a_{w}.png')
        o = g.evaluate("document.getElementById('exv').scrollWidth<=innerWidth"); ok(o, 'fits the width'); T('[data-w=""]'); g.wait_for_timeout(500); ok(not g.evaluate("document.getElementById('xvc').classList.contains('av')") and I()['live'] == 0, f'back to the anatomical man, graphics given back {I()}')
        g.evaluate("P90XV.quit();P90XV.open(Object.keys(P90F.X).find(k=>!P90AV.MAP[P90F.X[k].p||k.replace(/^\\w+\\./,'')]));0"); g.wait_for_timeout(500); ok(g.locator('#xva').is_hidden(), 'no choice where no athlete is ready')
    if part == 'lang':
        for l in ('en', 'fr', 'es'):
            g.evaluate(f"localStorage.setItem('p90-lang','{l}');localStorage.setItem('p90-avatar','female')"); g.reload(); g.wait_for_function('window.P90XV&&window.P90AV&&window.ANA&&ANA.full', timeout=60000); g.evaluate(f"P90AV.force=1;P90XV.open('{K['squat']}');0"); W(); g.wait_for_timeout(600); t = g.inner_text('#xvw'); ok(not any('\u0600' <= c <= '\u06ff' for c in t), l+': '+t.replace('\n', ' | '))
    if part == 'mem':
        g.evaluate("P90AV.set('female');0"); C = b.contexts[0].new_cdp_session(g); H = []
        for i in range(24):
            q = list(K)[i % 3]; w = ('female', 'male')[i//3 % 2]; g.evaluate(f"P90AV.set('{w}');P90XV.open('{K[q]}');0"); W(); g.wait_for_timeout(250); r = I(); g.evaluate('P90XV.quit()'+(';P90AV.free()' if i % 4 == 3 else ''))
            if i % 6 == 5: C.send('HeapProfiler.collectGarbage'); H.append((round(g.evaluate('performance.memory.usedJSHeapSize')/1e6), r['live'], r['geo'], r['tex'], g.evaluate("document.querySelectorAll('canvas').length"))); print(H[-1], 'heap MB, contexts, geometries, textures, canvases')
        ok(H[-1][0] < H[0][0]*1.15+5, 'heap does not grow'); ok(all(h[1] == 1 for h in H), 'one more WebGL context at most'); ok(H[-1][2:] == H[1][2:] and H[-2][2:] == H[0][2:], 'same number of buffers, textures and canvases'); g.evaluate("P90AV.rest();0"); g.wait_for_timeout(15600); ok(I()['live'] == 0, 'given back 15 s after closing'); ok(not g.evaluate('Demo.g.isContextLost()') and not g.evaluate('Demo.pic'), 'the anatomical man keeps his graphics')
    if part == 'fall':
        D = lambda: g.evaluate(PIC, 'xvc'); g.evaluate(f"P90XV.open('{K['squat']}');0"); g.wait_for_timeout(500); T('[data-w=female]'); g.wait_for_timeout(2500); a = D(); g.wait_for_timeout(600); ok(I()['who'] == '' and g.locator('#xvz').is_visible(), 'missing file: said so, '+g.inner_text('#xvz')); ok(diff(a, D()) > 300, 'the anatomical man goes on'); T('[data-w=male]'); W(); ok(1, 'the other athlete still works')
        g.evaluate("P90AV.dbg.R.r.forceContextLoss();0"); g.wait_for_timeout(1200); a = D(); g.wait_for_timeout(600); ok(I()['who'] == '' and I()['live'] == 0 and diff(a, D()) > 300, 'graphics lost: the anatomical man goes on'); T('[data-w=male]'); W(); ok(1, 'and the athlete can be opened again')
        g.evaluate("P90AV.force=0;{const G=P90AV.dbg.R.r.getContext(),o=G.readPixels.bind(G);G.readPixels=(...a)=>{const t=performance.now();while(performance.now()-t<120);return o(...a)}}0"); g.wait_for_function('P90AV.info.light===1', timeout=20000); ok(1, 'slow: light drawing first'); g.wait_for_function("P90AV.info.off===1", timeout=60000); g.wait_for_timeout(500); a = D(); g.wait_for_timeout(600); ok(diff(a, D()) > 300, 'still slow: the anatomical man goes on'); g.evaluate("P90XV.quit();0"); g.evaluate(f"P90XV.open('{K['push']}');0"); g.wait_for_timeout(700); ok(I()['live'] == 0 and g.locator('#xvc.av').count() == 0, f'and is not tried again {I()}')
    if part == 'fall':
        g.evaluate("localStorage.setItem('p90-avatar','male')"); g.reload(); g.wait_for_function('window.P90AV&&window.P90XV&&window.ANA&&ANA.full', timeout=60000); g.evaluate("{const o=WebGL2RenderingContext.prototype.readPixels;window.RP=0;WebGL2RenderingContext.prototype.readPixels=function(...a){RP++;const t=performance.now();while(performance.now()-t<900);return o.apply(this,a)}}P90XV.open('%s');0" % K['walk']); g.wait_for_function('P90AV.info.off===1', timeout=30000); ok(g.evaluate('RP') < 5, f"very slow: given up after {g.evaluate('RP')} pictures")
    if part == 'guided':
        for w in ('', 'female', 'male'):
            g.evaluate(f"P90AV.set('{w}');P90XV.open('{K['squat']}');document.querySelector('#exv [data-k=go]').click();0"); g.wait_for_timeout(500)
            if w: g.wait_for_function("document.getElementById('f1c').classList.contains('av')", timeout=30000)
            g.wait_for_timeout(400); a = g.evaluate(PIC, 'f1c'); g.wait_for_timeout(700); ok(diff(a, g.evaluate(PIC, 'f1c')) > 300, f'guided count {w or "anatomical"} moves'); ok(g.evaluate("document.getElementById('f1c').classList.contains('av')") == bool(w), 'the chosen person'); g.screenshot(path=f'/tmp/w/a_guided_{w}.png'); g.evaluate("document.getElementById('fe').click();0"); g.wait_for_timeout(300)
        g.wait_for_timeout(21000); ok(I()['live'] == 0, 'given back after the count')
    if part == 'race':      # an old load that fails late must not touch the new one (test by Codex)
        g.evaluate(f"P90XV.open('{K['squat']}');0"); g.evaluate("async()=>{const{GLTFLoader}=await import('./athlete/three.js'),l=GLTFLoader.prototype.loadAsync;GLTFLoader.prototype.loadAsync=function(){GLTFLoader.prototype.loadAsync=l;return new Promise((_,n)=>window.stale=()=>n(Error('stale')))}}")
        T('[data-w=female]'); g.wait_for_function('!!window.stale'); T('[data-w=""]'); T('[data-w=female]'); W(); g.evaluate('stale()'); g.wait_for_timeout(400); r = I(); ok(r['live'] == 1 and r['who'] == 'female' and not r['why'], f'late failure of an old load is ignored {r}'); T('[data-w=""]'); ok(I()['live'] == 0, 'given back')
    if part == 'cam':
        g.evaluate(f"P90AV.set('female');P90XV.open('{K['squat']}');0"); W(); T('[data-k=cam]'); g.wait_for_timeout(5000); v = g.evaluate("(()=>{const v=document.getElementById('xvv'),r=document.getElementById('xvd').getBoundingClientRect();return[v.videoWidth,r.width,r.height,P90V.mode]})()"); a = g.evaluate(PIC, 'xvd'); g.wait_for_timeout(900); ok(v[0] > 0 and v[1] > 100 and v[2] > 100, f'camera picture beside the athlete {v}'); ok(diff(a, g.evaluate(PIC, 'xvd')) > 300, 'the athlete moves beside the camera'); g.screenshot(path='/tmp/w/a_cam.png'); g.evaluate("P90XV.quit();0")
    ok(not er, f'no error in the page {er[:3]}'); b.close()
print('problems', bad)
