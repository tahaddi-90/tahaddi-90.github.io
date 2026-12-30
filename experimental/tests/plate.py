# The plate photo in the app itself: a sure answer, an unsure one (the person chooses), and pictures without food. plate.py [url] [ar|en|fr|es]
import sys,time;from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8130/';lang=sys.argv[2] if len(sys.argv)>2 else 'ar';W=__file__.rsplit('/',2)[0]+'/www/';bad=0
def ok(c,t):
    global bad;bad+=not c;print('ok ' if c else 'BAD',t,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);g=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page();g.on('pageerror',lambda e:ok(False,str(e)));g.add_init_script("localStorage.setItem('p90-lang','%s');for(const k of['p90-intro','p90-film','p90-hw'])localStorage.setItem(k,'1')"%lang)
    g.goto(U);g.wait_for_function('window.P90SEE&&window.P90FD',timeout=60000);g.evaluate("P90.open('vnu')")
    # every food the reader can name is in the list with its numbers, and every food has sane numbers
    miss=g.evaluate("fetch('vendor/food/labels2.json').then(r=>r.json()).then(c=>[...new Set(c.own)].filter(n=>n!=='-'&&!P90FD.DB.some(x=>x.n===n)))");ok(not miss,f'names without numbers {miss}')
    odd=g.evaluate("P90FD.DB.filter(x=>![x.g,x.k,x.p,x.c,x.f].every(Number.isFinite)||x.g<=0||x.p+x.c+x.f>101||Math.abs(x.p*4+x.c*4+x.f*9-x.k)>Math.max(25,x.k*.2)).map(x=>[x.n,x.k,Math.round(x.p*4+x.c*4+x.f*9)])");ok(not odd,f'calories that do not fit protein, carbohydrate and fat: {odd}');ok(len(set(g.evaluate('P90FD.DB.map(x=>x.n)')))==g.evaluate('P90FD.DB.length'),'no food twice')
    def shot(f):
        t=time.time();g.set_input_files('#fin2',W+f);g.wait_for_function("document.querySelector('#plt,#fpk')||(document.getElementById('fws')&&window.DONE)",timeout=60000);return time.time()-t
    t=shot('card-food.webp');s=g.evaluate("[...document.querySelectorAll('.plh h2,#fpk button')].map(x=>x.textContent)");ok(s,f'a plate of food, {t:.1f} s: {s}');g.screenshot(path='/tmp/w/plate_%s.png'%lang)
    # an unsure answer: made here, so that the page is always tested
    g.evaluate("()=>{P90APP.shut();document.querySelectorAll('#plt').forEach(e=>e.remove());window.L0=P90SEE.look;P90SEE.look=async()=>({none:false,ok:false,p:.4,names:P90FD.DB.slice(60,68).map(x=>x.n),r:[]});P90SEE.parts=async()=>[]}");shot('card-food.webp');g.wait_for_timeout(400);ok(lang=='ar' or not g.evaluate("/[\\u0600-\\u06ff]/.test(document.getElementById('pg').innerText)"),'the choice page is translated');ok(g.locator('#fpk button').count()==5 and not g.locator('#plt').count(),'not sure: five choices, nothing counted');g.screenshot(path='/tmp/w/plate2_%s.png'%lang)
    g.locator('#fpk button').nth(1).tap();g.wait_for_timeout(300);n=g.evaluate("[P90FD.DB[61].k*P90FD.DB[61].g/100,+document.querySelector('#plt strong').textContent]");ok(abs(n[0]-n[1])<2,f'the choice is counted {n}')
    g.locator('#pls').tap();g.wait_for_timeout(300);ok(g.evaluate("JSON.parse(localStorage['p90-data']).fd.d[P90IB.ago(0)].length")==1,'and saved in the day')
    for f in('hero-m.webp','card-stats.webp'):ok(g.evaluate("async f=>{const i=new Image;i.src=f;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);const r=await L0(c);return r.none}",f),f'{f} is not food')
    if lang!='ar':ok(not g.evaluate("/[\u0600-\u06ff]/.test(document.getElementById('fdb').innerText)"),'no Arabic left')
    print('problems',bad);b.close()
