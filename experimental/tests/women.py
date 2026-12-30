# The programme for women shows the woman everywhere, the men's programme the man. women.py new|card|pages|hand|go|cam [url]
import sys,json,datetime; from playwright.sync_api import sync_playwright
part=sys.argv[1] if len(sys.argv)>1 else 'card';U=sys.argv[2] if len(sys.argv)>2 else 'http://localhost:8130/';bad=0;D0=datetime.date.today();iso=lambda n:(D0-datetime.timedelta(days=n)).isoformat()
def ok(c,t):
    global bad;bad+=not c;print('ok ' if c else 'BAD',t,flush=True)
D=lambda s:{'plan':{'main':{'start':iso(20)}},'log':{},'tr':{'v':1,'p':{'eq':['db'],'d':[6,1,3],'sx':[],'cd':[],'lim':[],'goal':'mus','age':35,'sex':s,'exp':0,'time':20,'rf':[],'act':0},'s':{},'n':8,'rec':0,'t':[],'ld':iso(0),'set':{'w':0,'r':0,'snd':1,'say':1,'rec':1},'from':1},'fx':{'plan':{'fl':[],'k':['flex']},'log':{}}}
# which figure the app asked for on every canvas that can be seen
SPY="""()=>{if(window.SEEN)return;window.SEEN=new Map();const d=P90AV.draw;P90AV.draw=(c,p,...a)=>{const r=d(c,p,...a);SEEN.set((c.id||c.dataset.t9||c.dataset.pro||c.dataset.pose||c.dataset.fx||c.className)+':'+p,[P90AV.who,r,[...c.classList].join('.')]);return r}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    g=b.new_context(locale='ar-TN',viewport={'width':390,'height':844},has_touch=True,is_mobile=True,permissions=['camera']).new_page();g.on('pageerror',lambda e:ok(False,'page error '+str(e)))
    g.add_init_script("for(const k of['p90-intro','p90-film','p90-hw'])localStorage.setItem(k,'1');"+('' if part=='new' else "localStorage.getItem('p90-data')||localStorage.setItem('p90-data',%s)"%json.dumps(json.dumps(D('m' if part in('card','hand') else 'f')))))
    go=lambda:(g.goto(U),g.wait_for_function('window.P90XV&&window.P90AV&&window.P90AT&&window.ANA&&ANA.full',timeout=60000),g.evaluate('P90AV.force=1;0'),g.evaluate(SPY))
    go();who=lambda:g.evaluate('P90AV.who')
    tap=lambda s:(g.evaluate("s=>{const e=[...document.querySelectorAll(s)].find(e=>e.offsetParent);if(!e)throw Error('no '+s);e.click()}",s),g.wait_for_timeout(400))
    def seen(n,want,t=9000):
        g.evaluate('SEEN.clear();0');g.wait_for_timeout(t);s=g.evaluate('[...SEEN]');v=[x for x in s if x[1][1]];print('   ',n,len(s),'canvases, drawn',[x[0] for x in v][:12]);ok(v and all(x[1][0]==want for x in v),f'{n}: every picture is {want}');g.screenshot(path=f'/tmp/w/wo_{part}_{n}.png')
    if part=='new':
        ok(who()=='','at first the anatomical man');tap('[data-wm^=f]');ok(who()=='female','one press on the women card: the woman');go();ok(who()=='female','still after closing the app')
        tap('[data-wm^=m]');ok(who()=='','the men card: the man again')
    if part=='card':
        ok(who()=='','men programme: the man');g.evaluate("P90.open('vpl')");g.wait_for_timeout(600)
        g.evaluate("(document.querySelector('[data-wm^=f]')).click()");g.wait_for_timeout(600);ok(who()=='female','the women card');ok(g.evaluate("JSON.parse(localStorage['p90-data']).tr.p.sex")=='f','and the programme is saved');seen('day','female')
        g.evaluate("P90.open('vpl')");g.wait_for_timeout(500);seen('home','female');ok(all('body-f' in x for x in g.evaluate("[...document.querySelectorAll('img[src^=card-body]')].map(i=>i.src)")),'the measurements picture too')
        g.evaluate("(document.querySelector('[data-wm^=m]')).click()");g.wait_for_timeout(600);ok(who()=='','back to the men programme: the man')
    if part=='pages':
        ok(who()=='female','a saved women programme opens with the woman');K=g.evaluate("Object.keys(P90F.X)");J=['q.gob','k.goblet']
        KS=g.evaluate("['bcurl','row','press','wall','sitst','i_bsq','i_pull','x_bo2','m_jab','hams'].map(p=>Object.keys(P90F.X).find(k=>(P90F.X[k].p||k.replace(/^\\w+\\./,''))===p)).filter(Boolean)")
        for k in KS:
            g.evaluate("k=>{P90XV.open(k);0}",k)
            try:g.wait_for_function("P90AV.ready&&document.getElementById('xvc').classList.contains('av')",timeout=30000);c=True
            except Exception:c=False
            ok(c and who()=='female',f'{k} in the exercise screen');g.evaluate('P90XV.quit();0')
        i=g.evaluate('P90AV.info');print('   ',i)
        g.evaluate("P90.open('vmain')");seen('main','female')
    if part=='hand':
        k=g.evaluate("Object.keys(P90F.X).find(k=>(P90F.X[k].p||k.replace(/^\\w+\\./,''))==='squat')");g.evaluate("k=>{P90XV.open(k);0}",k);g.wait_for_timeout(800);g.locator('#exv [data-w=female]').tap();g.wait_for_timeout(500);g.evaluate('P90XV.quit();0');g.evaluate("document.body.click()");g.wait_for_timeout(200)
        ok(who()=='female','a choice made by hand stays with the men programme');go();ok(who()=='female','and after closing the app')
    if part in('go','cam'):
        g.evaluate("P90.open('vmain')");g.wait_for_timeout(1200);g.evaluate("j=>[...document.querySelectorAll('[data-a=\"'+j+'\"]')].find(e=>e.offsetParent).click()",part);g.wait_for_timeout(5000);seen('workout','female',7000);ok(g.evaluate("[...SEEN.keys()].some(k=>k.startsWith('dcv:'))"),'she stands on the workout screen itself')
    print('problems',bad);b.close()
