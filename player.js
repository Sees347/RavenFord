function selectGiant(cycle=false){
 const a=G.actor
 if(a.down||G.map||a.transfer)return
 if(a.lock&&!cycle){a.lock=null;return}
 const options=living().filter(g=>dist(a,g)<11&&Math.abs(deltaAngle(Math.atan2(g.x-a.x,a.z-g.z)-a.yaw))<1.48)
 const weight=g=>dist(a,g)+Math.abs(deltaAngle(Math.atan2(g.x-a.x,a.z-g.z)-a.yaw))*3
 options.sort((g,h)=>weight(g)-weight(h))
 a.lock=options[(options.indexOf(a.lock)+1)%options.length]||null
 if(a.lock){a.learnLock=true;sound('select');start()}
 else{start();note('前方没有可锁定的巨人')}
}
function swingStart(){
 const a=G.actor
 if(G.map||a.down||a.transfer||a.cd||!['ready','play'].includes(G.mode))return
 start()
 const q=a.lock||near(a,living().filter(g=>Math.cos(Math.atan2(g.x-a.x,a.z-g.z)-a.yaw)>.18),cfg.swordRange+.42)
 a.face=q?Math.atan2(q.x-a.x,a.z-q.z):a.yaw
 a.cd=cfg.attack;a.slash=cfg.anticipation+cfg.recover;a.doneHit=false;a.chain++
 sound('order')
}
function playerStep(dt){
 const a=G.actor
 for(const k of ['cd','hurt','manual'])a[k]=Math.max(0,a[k]-dt)
 if(a.down){
  a.down=Math.max(0,a.down-dt)
  if(!a.down){
   const sites=G.towns.filter(t=>t.team===1)
   const home=near(a,sites.filter(t=>!near(t,living(),3.6)))||near(a,sites)||{x:-15,z:5}
   const bank=Math.sign(home.z),q=landPoint(home.x,home.z-bank*2.5,bank)
   Object.assign(a,q,{bank,hp:cfg.playerHP,hurt:cfg.immune,yaw:1.4,face:1.4,zoom:FIELD.distance,pitch:FIELD.pitch})
   G.respawns++;switchView(false,true);resetCamera();note('重新集结 · '+(home.name||'西岸'),'join')
  }
  return
 }
 if(a.lock&&(!a.lock.hp||dist(a,a.lock)>12))a.lock=null
 if(a.lock&&!G.map){
  const aim=Math.atan2(a.lock.x-a.x,a.z-a.lock.z)
  a.yaw+=clamp(deltaAngle(aim-a.yaw)*(1-Math.exp(-10*dt)),-5*dt,5*dt)
  a.face+=deltaAngle(aim-a.face)*(1-Math.exp(-19*dt))
  a.pitch+=(.129-a.pitch)*(1-Math.exp(-4*dt))
 }
 if(a.held&&!a.cd)swingStart()
 if(a.slash){
  a.slash=Math.max(0,a.slash-dt)
  if(!a.doneHit&&a.slash<=cfg.recover){
   a.doneHit=true
   if(!G.map&&!a.transfer){
    const targets=living().filter(g=>dist(a,g)<=cfg.swordRange&&Math.cos(Math.atan2(g.x-a.x,a.z-g.z)-a.face)>=Math.cos(cfg.arc*PI/360))
    targets.sort((g,h)=>dist(a,g)-dist(a,h))
    for(const g of targets.slice(0,cfg.targets))hurtGiant(g,cfg.playerHit,a)
   }
  }
 }
}
function combatPose(){
 const a=G.actor
 hero.root.visible=!a.down
 if(a.down)return
 const u=a.slash?1-a.slash/(cfg.anticipation+cfg.recover):0,s=Math.sin(PI*u),side=a.chain%2?1:-1
 hero.body.rotation.y+=side*s*(1.32-u*2.74)
 hero.body.rotation.x+=Math.max(0,a.hurt-.56)*1.32
 hero.arms[0].arm.rotation.x+=s*1.48
 hero.arms[0].arm.rotation.z-=s*.94
 hero.sword.rotation.x=.68-1.83*s
 hero.sword.rotation.y=side*s*(1.85-4.2*u)
 hero.shield.rotation.y=-.6
 hero.shield.rotation.x=-.46
}
function suitCamera(dt){
 const a=G.actor
 const facing=Math.sin(a.yaw),lat=Math.cos(a.yaw)
 const tight=a.lock?clamp((3.6-dist(a,a.lock))/2,0,1):0
 const side=(a.deck||a.lock) ? .43+.61*tight:.13
 a.shoulder=snap?side:(a.shoulder||0)+(side-(a.shoulder||0))*(1-Math.exp(-dt*8))
 const spacing=Math.min(a.shoulder,armLength*.42)
 eye.x+=lat*spacing;eye.z+=facing*spacing
 const focus=look.clone()
 focus.x+=lat*spacing*.5+facing*.36;focus.z+=facing*spacing*.5-lat*.36
 if(a.lock)focus.y+=.13
 cam.position.copy(eye);cam.lookAt(focus)
 const dx=eye.x-a.x,dz=eye.z-a.z
 for(const o of vessel.children[0].children){
  const mast=o===vessel.userData.flag||o===vessel.userData.mast||o===vessel.userData.braid
  if(!mast&&Math.abs(o.position.x-1.13)>.001)continue
  o.visible=true
  if(!a.deck||G.map)continue
  const x=(mast?-1.57:1.13)-a.lx,z=-a.lz,h=boatHeading()
  const ax=x*Math.cos(h)-z*Math.sin(h),az=x*Math.sin(h)+z*Math.cos(h)
  const k=clamp((ax*dx+az*dz)/(dx*dx+dz*dz||1),0,1)
  if(k>.025&&Math.hypot(ax-k*dx,az-k*dz)<(mast?.47:.55))o.visible=false
 }
}
function paintGiant(){
 const root=group(),hips=group(root,0,.95,0),chest=group(hips,0,.04,0),head=group(chest,0,1.04,-.08)
 const red=std(0x962723),trim=std(0xe5ae55),skin=std(0x99513d),hair=std(0x4d2821),plate=std(0x3b4656),visor=flat(0xffcf76),bone=std(0xffe6bc)
 const limbs=[],legs=[]
 // Reuse the game's faceted components and metal palette.
 taper(chest,red,.36,.55,.39,.9,.73,9)
 gem(chest,plate,0,.57,-.11,1.18,.79,.74)
 taper(chest,wood,.04,.46,.43,.19,.84)
 box(chest,trim,0,.04,-.39,.22,.165,.08)
 for(const s of [-1,1]){
  const leg=group(hips,.243*s,-.09,0)
  gem(leg,red,0,-.19,0,.45,.67,.45)
  taper(leg,plate,-.55,.197,.21,.47,1)
  box(leg,wood,0,-.76,-.08,.36,.23,.49)
  gem(leg,trim,0,-.39,-.165,.23,.24,.13)
  legs.push(leg)
  const arm=group(chest,.59*s,.7,0),elbow=group(arm,0,-.5,0)
  gem(arm,plate,0,0,0,.65,.57,.69)
  taper(arm,trim,-.08,.32,.31,.075,1)
  taper(arm,skin,-.35,.19,.185,.46)
  taper(elbow,plate,-.18,.21,.25,.4)
  taper(elbow,trim,-.39,.255,.24,.075)
  gem(elbow,skin,0,-.54,-.035,.46,.42,.53)
  limbs.push({arm,elbow})
  const horn=mesh(head,new T.ConeGeometry(.118,.5,6),bone,s*.315,.165,.02)
  horn.rotation.z=-s*.72
  const strap=box(chest,trim,.14*s,.53,-.454,.4,.066,.06)
  strap.rotation.z=s*.54
 }
 gem(head,skin,0,-.04,0,.63,.61,.56)
 gem(head,hair,0,-.225,-.17,.58,.43,.45)
 taper(head,plate,.14,.24,.363,.33,.91)
 taper(head,trim,.064,.365,.365,.063,.92)
 box(head,dark,0,-.023,-.273,.55,.115,.07)
 for(let s of [-1,1])box(head,visor,.124*s,-.024,-.313,.112,.04,.025).rotation.z=s*.17
 box(head,plate,0,.01,-.318,.075,.238,.048)
 const plume=gem(head,red,0,.33,0,.145,.34,.51)
 const tell=ring(root,1,.055,flat(0xff4829,{transparent:true,opacity:.91,depthWrite:false}),.085)
 const shadow=mesh(root,new T.CircleGeometry(.64,18),flat(0x2b1a16,{transparent:true,opacity:.27,depthWrite:false}),0,.039,0)
 shadow.rotation.x=-PI/2
 return {root,hips,chest,head,limbs,legs,red,plate,trim,plume,tell}
}
const giantPool=[]
function drawGiants(){
 for(const o of giantPool)o.root.visible=false
 let slot=0
 for(const g of G.giants){
  const o=giantPool[slot]??(giantPool[slot]=paintGiant());slot++
  const t=G.time,w=g.moving?Math.sin(g.walk):0,r=g.wind?1-g.wind/cfg.wind:0
  const hit=g.cd>cfg.period-cfg.wind-.33&&g.cd<=cfg.period-cfg.wind&&!g.wind?Math.sin((cfg.period-cfg.wind-g.cd)/.33*PI):0
  o.root.visible=true
  o.root.position.set(g.x,floorAt(g.x,g.z),g.z)
  o.root.rotation.y=-g.face
  o.root.scale.setScalar(g.hp?1:clamp(g.dead*2.3,0,1))
  o.hips.rotation.x=g.hp?0:-(1-g.dead/.8)*1.48
  o.hips.position.y=.95+.049*Math.abs(w)+Math.sin(t*2.2+g.id)*.017
  o.chest.rotation.x=r*.27-hit*.65+g.flash*.92
  o.chest.rotation.y=w*.15
  o.plate.emissive.set(g.flash>0?0xf1bd8c:g.wind?0x841f0d:0)
  o.red.emissive.set(g.flash>0?0xffbe7d:g.wind?0x9a2b0c:0)
  o.trim.color.set([0xffcc61,0xe9e7da,0xff7333][g.kind])
  o.plume.visible=g.kind!==0
  for(let i=0;i<2;i++){
   let {arm,elbow}=o.limbs[i],s=i?1:-1
   o.legs[i].rotation.x=w*s*.53
   arm.rotation.x=.18-w*s*.52+(g.wind?1.4+r*1.24:hit*1.2)
   arm.rotation.z=s*(.19+.37*r)
   elbow.rotation.x=.36+.42*r
  }
  o.tell.visible=!!g.wind&&!!g.hp
  o.tell.scale.setScalar((g.radius||1)*(.74+r*.26))
 }
}

