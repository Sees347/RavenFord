import sys

from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
errors=[]
def run(test):
 with sync_playwright() as pp:
  b=pp.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required'])
  p=b.new_page(viewport={'width':1366,'height':768})
  p.on('pageerror',lambda e:(errors.append(e),print('ERROR',e.stack[:400],flush=True)))
  p.on('console',lambda msg:print('err',msg.text[:300],flush=True) if msg.type=='error' else None)
  p.set_default_timeout(18000)
  p.goto(Path('RavenFord_v3.2.html').resolve().as_uri())
  p.wait_for_selector('#load',state='hidden',timeout=30000)
  def shot(n):
   p.screenshot(path='./'+n+'.png',timeout=16000)
   im=Image.open('./'+n+'.png');im.thumbnail((990,610));im.save('./'+n+'.jpg',quality=93)
   print(n,flush=True)
  test(p,p.evaluate,shot)
  b.close()
 assert not errors
