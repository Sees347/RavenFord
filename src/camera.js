const fieldCam=new T.PerspectiveCamera(FIELD.lens,1,.035,75)
const look=new T.Vector3(),eye=new T.Vector3(),aimPoint=new T.Vector3(),viewDir=new T.Vector3()
let snap=true,armLength=FIELD.distance
function resetCamera(){snap=true;armLength=FIELD.distance}
function officerVisual(dt){
 const a=G.actor,p=hero.root.position
 let y=a.deck?deckHeight():floorAt(a.x,a.z)
 p.set(a.x,y,a.z)
 if(a.transfer){
  const j=a.transfer,t=clamp(1-(j.end-a.clock)/.47,0,1)
  p.lerp(j.from,1-t*t*(3-2*t));p.y+=Math.sin(t*PI)*.48
 }
 hero.root.rotation.y=-a.face
 pose(a,dt)
}
function fieldCamera(dt){
 const a=G.actor
 cam=fieldCam;world.fog=mist
 aimPoint.copy(hero.root.position);aimPoint.y+=.79
 const f=snap?1:1-Math.exp(-dt*23)
 look.lerp(aimPoint,f)
 const c=Math.cos(a.pitch)
 viewDir.set(-Math.sin(a.yaw)*c,Math.sin(a.pitch),Math.cos(a.yaw)*c)
 let length=a.zoom
 // Shorten the boom before a roof or wall. Ease back out once clear.
 for(const o of barriers){
  if(Math.abs(o.x-look.x)>length+o.rx+.1||Math.abs(o.z-look.z)>length+o.rz+.1)continue
  let enter=0,exit=length
  for(const key of ['x','z']){
   const d=viewDir[key]||1e-8,r=o['r'+key]+.105,v=o[key]-look[key]
   enter=Math.max(enter,v/d-r/Math.abs(d));exit=Math.min(exit,v/d+r/Math.abs(d))
  }
  if(exit>enter&&look.y+viewDir.y*enter<o.top+.08)length=Math.min(length,Math.max(.24,enter-.06))
 }
 armLength=snap?length:Math.min(length,armLength+(length-armLength)*(1-Math.exp(-dt*8)))
 eye.copy(look).addScaledVector(viewDir,armLength)
 eye.y=Math.max(eye.y,ground(eye.x,eye.z)+.25)
 cam.position.copy(eye);cam.lookAt(look);snap=false
}
function turnView(x,y){
 const a=G.actor
 a.yaw+=x*.005;a.pitch=clamp(a.pitch+y*.004,-.07,.84);a.looked=true
}
function bindOrbit(){
 stage.addEventListener('wheel',e=>{
  if(dialog||menuOpen||G.map)return
  e.preventDefault()
  G.actor.zoom=clamp(G.actor.zoom+e.deltaY*.0027,FIELD.near,FIELD.far)
 },{passive:false})
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('blur',clearKeys)
}
