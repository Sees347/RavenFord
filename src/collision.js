// Independent field colliders. No obstacle is consulted by the marching simulation.
let barriers=[]
function fieldLayout(){
 barriers=[]
 function addWall(x,z,rx,rz,top){barriers.push({x,z,rx,rz,top})}
 for(const p of G.nodes){
  if(p.off||p===G.ship)continue
  const k=G.level===1?1.18:1
  const part=(x,z,w,d,h)=>addWall(p.x+k*x,p.z+k*z,k*w,k*d,.55+h*k)
  if(p.wave)part(0,0,.41,.41,1.95)
  else if(p.id===PORT){
   part(.46,.05,.79,.73,1.9);part(-.86,.06,.45,.45,2.1)
  }else if(p.lv===2&&p.id!==2){
   part(0,-.11,1.49,1.07,1.35)
   part(0,-.47,.63,.63,2.81)
   for(const x of [-1.12,1.12])part(x,.55,.44,.44,1.89)
  }else{
   part(-.4,-.86,.8,.1,1.05);part(-1.08,-.1,.11,.73,1)
   if(p.id===2||p.id===7)part(-.18,.12,.87,.76,2)
   else part(0,.03,.52,.56,2)
  }
 }
 if(G.level>1)for(const s of [-1,1]){
  addWall(1.1,river(0)+s*3.08,.48,.48,2.73)
  addWall(0,river(0)+s*2.24,.71,.32,2.55)
 }
 for(const [x,y,z] of stemBatch)if(Math.abs(z)<9&&Math.abs(x)<18.6) addWall(x,z,.077,.077,y*1.85)
}
function shore(x,bank){return river(x)+bank*(width(x)+.46)}
function landPoint(x,z,bank,r=FIELD.radius){
 x=clamp(x,-FIELD.edgeX,FIELD.edgeX)
 z=bank*clamp(bank*z,bank*shore(x,bank),FIELD.edgeZ)
 for(let k=0;k<4;k++){
  let hit=false
  for(const ob of barriers){
   let dx=x-ob.x,dz=z-ob.z,px=ob.rx+r-Math.abs(dx),pz=ob.rz+r-Math.abs(dz)
   if(px<=0||pz<=0)continue
   hit=true
   if(px<pz)x+=(dx<0?-1:1)*(px+.0001)
   else z+=(dz<0?-1:1)*(pz+.0001)
  }
  x=clamp(x,-FIELD.edgeX,FIELD.edgeX);z=bank*clamp(bank*z,bank*shore(x,bank),FIELD.edgeZ)
  if(!hit)break
 }
 return {x,z}
}
function safe(q){
 return !barriers.some(o=>Math.abs(q.x-o.x)<o.rx+FIELD.radius-.00001&&Math.abs(q.z-o.z)<o.rz+FIELD.radius-.00001)
}
function shoreExit(x,bank){
 let best=null,cost=Infinity
 for(let i=0;i<=16;i++)for(let sign of [-1,1]){
  const u=x+.2*i*sign,q=landPoint(u,shore(u,bank)+bank*.19,bank)
  const d=Math.hypot(q.x-x,q.z-river(x))
  if(d<cost&&safe(q)){best=q;cost=d}
 }
 return best
}
function floorAt(x,z){
 let y=Math.max(.04,ground(x,z))
 for(const p of G.nodes){
  if(p.off||p===G.ship)continue
  const r=p.wave?1.29:(p.lv===2?1.91:1.59)*(G.level===1?1.18:1)
  const mix=clamp((r+.18-Math.hypot(x-p.x,z-p.z))/.25,0,1)
  y=Math.max(y,y+(.558-y)*mix)
 }
 return y
}
