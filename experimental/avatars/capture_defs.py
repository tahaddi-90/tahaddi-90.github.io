# What each move of the app holds or stands on (dumbbell, band, bar, chair ...), read from the running app. capture_defs.py OUT/D.json [url]
import json,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);g=b.new_page();g.goto(sys.argv[2] if len(sys.argv)>2 else 'http://localhost:8130/');g.wait_for_function('window.ANA&&ANA.ready',timeout=60000)
    d=g.evaluate("()=>{const o={};for(const k in Demo.D){const{P,...r}=Demo.D[k];o[k]={n:P?.length,...JSON.parse(JSON.stringify(r))}}return o}")
    json.dump(d,open(sys.argv[1],'w'),ensure_ascii=False);print(len(d));b.close()
