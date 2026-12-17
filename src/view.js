const wood=std(0x754526),oak=std(0xbc8754),iron=std(0x383331),cream=std(0xffe7b3),gold=std(0xffb92e),teamMat=paints.map(c=>std(c)),baseM=std(0x65573f)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=2
renderer.shadowMap.autoUpdate=false
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-27,right:27,top:22,bottom:-22,near:.5,far:80})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00038;sun.shadow.normalBias=.028
function shadows(obj){
 obj.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})
 renderer.shadowMap.needsUpdate=true
}
const towns=[],moving=new Map(),roof=[std(0x866036),std(0x234479),std(0x9a2820)]
let vessel,hunter,shutter,waterFlow,locks,forts
const landscapes=[],posts=[]
function ring(p,r,width,m,y){
 const ob=mesh(p,new T.RingGeometry(r-width,r,64),m,0,y,0)
 ob.rotation.x=-PI/2;return ob
}
function village(p){
 let obj=towns[p.id]
 if(p.off){if(obj)obj.root.visible=false;return}
 if(!obj){
  let root=group(world,p.x,.42,p.z),a=group(root)
  obj={root,a,team:-1};towns[p.id]=obj
  const radius=p.lv===2?2.1:1.76
  obj.edge=ring(root,radius,.13,flat(0xffffff),.13)
  ring(root,radius-.16,.036,flat(0xffedbd),.136)
  obj.mark=ring(root,radius+.14,.11,flat(0xffd05a),.14)
  mesh(root,new T.CylinderGeometry(radius-.18,radius-.06,.3,18),baseM,0,-.12,0)
  mesh(root,new T.CylinderGeometry(radius-.24,radius-.24,.12,18),std(0xc5ad80),0,.04,0)
  a.position.y=.09
 }
 obj.root.visible=true;obj.root.position.set(p.x,.42,p.z)
 obj.root.scale.setScalar(G.level===1?1.18:1)
 if(obj.team===p.team)return
 obj.a.clear();obj.edge.material.color.set(tokens[p.team]);obj.team=p.team
 let g=obj.a,blue=p.team===1,red=p.team===2,flag=blue?'FlagBlue':'FlagRed'
 function tower(x,z,scale){model(blue?'TowerBlue':'TowerRed',g,x,0,z,scale)}
 if(p.id===PORT){
  model('StoneQuay',g,0,-.05,-.76,.27)
  model('TimberPier',g,-.2,-.13,-1.84,.33)
  model('WharfHouse',g,.46,.1,.05,.29,-.32)
  tower(-.86,.06,.161)
  model(flag,g,.86,.1,-.58,.45)
 }else if(p.lv===2&&p.id!==2){
  model('Battlement',g,0,0,.61,.43)
  model('Battlement',g,0,0,-.75,.43)
  model('Battlement',g,-1.25,0,-.1,.27,PI/2)
  model('Battlement',g,1.25,0,-.1,.27,PI/2)
  tower(-1.12,.55,.156);tower(1.12,.55,.156);tower(0,-.47,.231)
  box(g,wood,0,.38,.92,.48,.75,.23);model('Brazier',g,-.55,.04,1.15,.27);model('Brazier',g,.55,.04,1.15,.27)
 }else{
  model('Palisade',g,-.4,0,-.86,.385)
  model('Palisade',g,-1.08,0,-.1,.36,PI/2)
  if(p.id===2||p.id===7){
   model('WharfHouse',g,-.18,.005,.12,p.id===2?.337:.265,.19)
   model('Brazier',g,.82,0,.79,.275)
  }else if(red)model('Lookout',g,0,0,0,.35)
  else if(blue)tower(-.1,.1,.16)
  else {model('Battlement',g,0,0,.47,.359);box(g,wood,.21,.44,-.22,.91,.84,.84);mesh(g,needle,cream,.21,1.07,-.22).scale.set(.84,.7,.84)}
  if(p.team)model(flag,g,.76,0,-.27,.47)
  else box(g,oak,.76,.22,-.27,.46,.44,.44)
 }
 g.traverse(o=>{if(o.material?.name==="Art_ClothDark_blue")o.material=roof[p.team]})
 shadows(obj.root)
}
function boat(small){
 const g=group(),hull=group(g)
 const mat=small?teamMat[2]:gold
 const body=mesh(hull,new T.CylinderGeometry(1,.78,.5,8,1,false,PI/8),wood,0,.28,0)
 body.scale.set(1.75,1,.83)
 box(hull,oak,0,.52,0,2.44,.15,1.33)
 for(let side of [-1,1]){box(hull,mat,0,.66,.67*side,2.48,.19,.12);box(hull,iron,-.12,.38,.714*side,2.29,.08,.08)}
 box(hull,wood,-.88,1.43,0,.09,1.98,.09)
 const pennant=box(hull,mat,-.48,2.2,0,.83,.46,.06);if(!small)g.userData.flag=pennant
 box(hull,cream,-.5,2.22,.035,.11,.36,.021)
 if(!small){
  box(hull,iron,.19,.7,0,1.26,.24,.98)
  for(let i of [-1,1]){let drum=mesh(hull,new T.CylinderGeometry(.44,.44,.11,12),gold,.16,1.1,.38*i);drum.rotation.x=PI/2}
  mesh(hull,new T.CylinderGeometry(.34,.34,.76,16),oak,.16,1.1,0).rotation.x=PI/2
  box(hull,iron,.16,1.1,0,.16,.16,1.03)
  for(let i=-3;i<=3;i++){mesh(hull,new T.TorusGeometry(.335,.033,5,18),wood,.16,1.1,.088*i)}
  for(let i of [-1,1]){
   for(let j=0;j<7;j++)box(hull,wood,-1.12+j*.37,.65,.687*i,.045,.28,.055)
   box(hull,iron,.16,1,.51*i,.13,.64,.095)
  }
  ring(g,2.08,.065,flat(0xffdf81),.07).scale.y=.63
 }else box(hull,teamMat[2],.23,1.29,0,1.15,1.08,.23).rotation.z=.2
 for(let i of [-1,1])box(hull,flat(0xd0eee0,{transparent:true,opacity:.8}),-1.2,.063,.77*i,1.6,.025,.065).rotation.y=.32*i
 if(small)g.scale.setScalar(.67)
 return g
}
function setLandscape(){
 const easy=G.level===1,id=easy?0:1
 if(!landscapes[id]){
  let g=group()
  landscapes[id]={g,flow:surface(g,easy)}
 }
 landscapes.forEach((l,k)=>l.g.visible=k===id)
 waterFlow=landscapes[id].flow
 forts.visible=locks.visible=!easy
 vessel.scale.setScalar(easy?1.18:1)
 posts.forEach(o=>o.root.visible=G.level===3)
 shutter.position.y=.13
 shadows(world)
}
function buildPost(p){
 const root=group(world,p.x,.41,p.z),side=p.id===9?1:-1
 mesh(root,new T.CylinderGeometry(1.22,1.39,.31,12),baseM,0,-.06,0)
 model('StoneQuay',root,0,.02,-side*.58,.18)
 model('Lookout',root,0,.11,0,.31,.2)
 model('Brazier',root,-.7,.18,.47,.28)
 const pennants=['FlagRed','FlagBlue'].map(k=>model(k,root,.76,.12,.35,.5))
 const edge=ring(root,1.44,.12,flat(0xffffff),.16)
 const fl=mesh(root,needle,flat(0xffb530),-.7,1.04,.47);fl.scale.set(.17,.45,.17)
 posts.push({root,pennants,edge,fl})
}
function scenery(){
 locks=group();forts=group()
 for(let p of initialize(3).nodes.slice(9))buildPost(p)
 for(const p of G.nodes.slice(0,SHIP))village(p)
 for(let s of [-1,1]){
  let z=river(0)+s*2.24
  model('StoneQuay',locks,0,.1,z,.19,PI/2)
  model('Battlement',locks,0,.31,z,.32,PI/2)
  for(let x of [-.54,.54]){box(locks,wood,x,1.14,z,.26,2.48,.29);model('Brazier',locks,x,2.37,z,.23)}
  model('Lookout',locks,1.1,.42,z+s*.84,.39,1.4)
  for(let x of [-10,10]){const z=river(x)+s*2.04;model('TimberPier',world,x,.05,z,.245);model('Brazier',world,x-.52,.18,z,.27)}
 }
 shutter=group(locks,0,0,river(0))
 for(let i=-7;i<=7;i++)box(shutter,wood,0,-.86,.284*i,.19,2,.19)
 for(let y of [0,-.76,-1.47])box(shutter,iron,0,y,0,.26,.16,4.65)
 for(let i of [-1,1]){
  model('TowerRed',forts,-19.55,.24,-7+i*1.83,.208)
  model('Battlement',forts,-19.55,.25,-7,.56,PI/2)
  model('Brazier',forts,14+i*1.62,.35,3.53,.36)
 }
 model('KeepRed',forts,-14.5,.35,-9.7,.31)
 model('TowerRed',forts,-10.78,.36,-9.67,.185)
 model('TowerRed',forts,-18.25,.36,-9.67,.185)
 shadows(world)
 vessel=boat(false);hunter=boat(true);setLandscape()
 const ln=flat(0xfff0bf,{transparent:true,opacity:.75})
 for(let i=-42;i<=36;i++){
  let x=i*.41
  if(Math.abs(x)<.65)continue
  let d=mesh(world,block,ln,x,.056,river(x));d.scale.set(.15,.018,.045)
  d.rotation.y=-Math.atan((river(x+.1)-river(x))/.1)
 }
}
function marches(){
 for(const id of moving.keys())if(!G.armies.some(a=>a.id===id)){
  let item=moving.get(id);world.remove(item.g);item.label.remove();moving.delete(id)
 }
 for(const a of G.armies){
  let t=G.nodes[a.to],item=moving.get(a.id)
  if(!item){
   let g=group(),label=document.createElement('span')
   label.className='army tm'+a.team;label.textContent=a.n;$('markers').appendChild(label)
   for(let k=0;k<Math.min(7,a.n);k++){
    let u=group(g,((k%3)-1)*.31,0,Math.floor(k/3)*.37)
    box(u,teamMat[a.team],0,.2,0,.22,.36,.23)
    box(u,iron,0,.46,0,.225,.19,.225)
    box(u,cream,0,.41,0,.24,.06,.237)
    if(k===1){box(u,wood,0,.65,0,.042,1.1,.042);box(u,teamMat[a.team],.17,1.09,0,.38,.26,.052)}
   }
   moving.set(a.id,item={g,label})
  }
  let g=item.g;g.position.set(a.x,Math.max(.035,ground(a.x,a.z)),a.z);g.rotation.y=Math.atan2(a.x-t.x,a.z-t.z)
  g.children.forEach((o,i)=>o.position.y=.08*Math.abs(Math.sin(14*G.time+i)))
  place(item.label,a.x,g.position.y+1.48,a.z)
 }
}
function frame3d(t){
 const b=G.ship
 if(follow){
  cam=chase;cam.position.set(b.x-7.55,5.0,b.z+3.0);cam.lookAt(b.x+1.6,.48,b.z)
  world.fog=mist
 }else{cam=over;world.fog=null}
 cam.updateMatrixWorld()
 for(let p of G.nodes.slice(0,SHIP)){
  village(p);if(!p.off)towns[p.id].mark.visible=G.selected.includes(p.id)
 }
 for(let p of G.nodes.slice(9)){
  const o=posts[p.id-9]
  if(o.pennants[0].visible!==(p.team===2))renderer.shadowMap.needsUpdate=true
  o.fl.visible=!p.fired;o.fl.scale.y=.49+.12*Math.sin(t*8)
  o.pennants[0].visible=p.team===2;o.pennants[1].visible=p.team===1
  o.edge.material.color.set(p.fired?0xa1977a:tokens[p.team])
 }
 vessel.userData.flag.material=teamMat[b.team]
 vessel.position.set(b.x,.058+.056*Math.sin(t*2.8),b.z)
 vessel.rotation.set(.04*Math.sin(t*3),-Math.atan((river(b.x+.12)-b.z)/.12),.024*Math.cos(t*2))
 hunter.visible=G.patrol!==null
 if(hunter.visible){let x=G.patrol;hunter.position.set(x,.067+.05*Math.cos(t*2.4),river(x));hunter.rotation.y=-Math.atan((river(x+.1)-river(x))/.1)}
 shutter.position.y+=(G.gate>0?1.54-shutter.position.y:.13-shutter.position.y)*.22
 waterFlow.position.x=.24*Math.sin(t*1.16)
 marches();updateMarkers();renderer.render(world,cam)
}
const mist=new T.Fog(0xadcfc3,17,44)
function resize(){
 const r=stage.getBoundingClientRect();W=r.width;H=r.height
 renderer.setPixelRatio(Math.min(1.7,window.devicePixelRatio||1))
 renderer.setSize(W,H,false)
 let w=Math.max(41.3,18.8*W/H),h=w*H/W
 over.left=-w/2;over.right=w/2;over.top=h/2;over.bottom=-h/2
 over.position.set(0,36,24.5);over.lookAt(0,.86,0)
 over.updateProjectionMatrix();chase.aspect=W/H;chase.updateProjectionMatrix()
}
