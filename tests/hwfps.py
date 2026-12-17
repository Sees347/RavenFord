import sys,json

from playwright.sync_api import sync_playwright
from pathlib import Path
records={}
with sync_playwright() as w:
 for channel in ['chrome','msedge']:
  b=w.chromium.launch(channel=channel,headless=True)
  p=b.new_page(viewport={'width':1920,'height':1080},offline=True)
  p.set_default_timeout(40000)
  errors=[]
  p.on('pageerror',lambda er:errors.append(str(er)))
  p.goto(Path('RavenFord_v3.2.html').resolve().as_uri())
  p.wait_for_selector('#load',state='hidden')
  p.keyboard.press('Tab')
  p.wait_for_function("G.map")
  p.keyboard.press('Tab')
  metrics=p.evaluate("""async()=>{
   let gl=renderer.getContext(),card=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
   let rows=[]
   for(let level of [2,3]){
    reset(level);command([0],8);command([1],3)
    if(level===3)switchView(true)
    let frame=()=>new Promise(requestAnimationFrame)
    for(let k=0;k<45;k++)await frame()
    let first=await frame(),prev=first,times=[]
    for(let k=0;k<100;k++){let current=await frame();times.push(current-prev);prev=current}
    rows.push([level,Math.round(1000000/(prev-first))/10,adaptiveScale,Math.round(times.sort((x,y)=>x-y)[94]),G.time,G.ship.team])
   }
   return [card,rows]
  }""")
  print(channel,b.version,metrics,errors,flush=True)
  records[channel]=[b.version,metrics,errors];b.close()
  Path('work/hwfps.json').write_text(json.dumps(records))

