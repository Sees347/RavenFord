const {chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:process.env.SOFT?['--use-angle=swiftshader','--enable-unsafe-swiftshader']:['--enable-gpu','--enable-unsafe-swiftshader']})
 try{
 const p=await browser.newPage({viewport:{width:1920,height:1080}})
 await p.context().setOffline(true)
 p.on('pageerror',e=>console.error(e.message))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/RavenFord_v3.1.html').href)
 await p.waitForFunction(()=>$('load').hidden,null,{timeout:45000})
 console.log(browser.version(),await p.evaluate(()=>{const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');return [ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'WebGL 2',gl.getError()]}))
 await p.evaluate(()=>{reset(2);command([0],8);command([1],2)})
 for(const map of [false,true]){
 console.log(await p.evaluate(async map=>{
  switchView(map)
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  for(let i=0;i<8;i++)await frame()
  const t=await frame(),begin=G.time
  let end=t,n=0
  do{end=await frame();n++}while(n<15||end-t<4500)
  return {map,frames:n,seconds:(end-t)*.001,fps:n*1000/(end-t),sim:G.time-begin,draw:[stage.width,stage.height],calls:renderer.info.render.calls,geometries:renderer.info.memory.geometries}
 },map))
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
