// All deck coordinates are local to the same moving hull.
const boatHeading=()=>Math.atan((river(G.ship.x+.12)-G.ship.z)/.12)
const deckHeight=()=>FIELD.deckY+.023*Math.sin(G.actor.clock*2.5)
function walkDeck(a,dx,dz){
 const h=boatHeading(),c=Math.cos(h),s=Math.sin(h),x=a.lx,z=a.lz
 let u=clamp(x+dx*c+dz*s,-FIELD.deckX,FIELD.deckX),v=clamp(z-dx*s+dz*c,-FIELD.deckZ,FIELD.deckZ)
 // Keep the central aisle clear of the winch and aft standard.
 if(u>.49&&Math.abs(v)<.58){
  if(x<=.49)u=.49
  else v=Math.sign(z)*.58
 }
 if(u< -1.21&&Math.abs(v)<.24){
  if(x>=-1.21)u=-1.21
  else v=Math.sign(z)*.24
 }
 a.lx=u;a.lz=v
 a.x=G.ship.x+c*u-s*v;a.z=G.ship.z+s*u+c*v
 return Math.hypot(u-x,v-z)
}
function canBoard(){
 const a=G.actor
 return !a.deck&&G.ship.team===1&&dist(a,G.ship)<=FIELD.board
}
function departure(a){
 const bank=Math.abs(a.lz)>.15?Math.sign(a.lz):a.bank
 const q=shoreExit(a.x,bank)
 return q&&dist(q,a)<=FIELD.board?{...q,bank}:null
}
function crossing(a){
 clearKeys()
 a.transfer={from:hero.root.position.clone(),end:a.clock+.47}
 orderPose('Board',.47)
}
function embark(){
 const a=G.actor
 if(!canBoard()||a.transfer)return
 crossing(a);a.deck=a.boarded=true;a.lx=-.45;a.lz=.23*a.bank
 a.face=a.yaw=PI/2+boatHeading();a.pitch=.31
 walkDeck(a,0,0)
 note(G.level===1?'已登船 · 可随船观察战局':'已登船 · 护卫受袭时自动支援','embark')
}
function leave(forced=false){
 const a=G.actor
 if(!a.deck)return
 const q=forced?shoreExit(G.ship.x,a.bank):departure(a)
 if(!q&&!forced)return
 crossing(a);a.deck=false
 const dest=q||{x:-17.46,z:3.79,bank:1}
 a.x=dest.x;a.z=dest.z;a.bank=dest.bank||a.bank
 if(forced){G.aim=false;G.selected=[];a.transfer=null;resetCamera()}
 note(forced?'绞盘船失守 · 已撤回岸上，重新组织截船':'已离船 · 可在岸边再次登船',forced?'loss':'ashore',3)
}
function interact(){
 const a=G.actor
 if(G.map||dialog||menuOpen||a.transfer||!['play','ready'].includes(G.mode))return
 if(a.deck)return leave()
 if(canBoard())return embark()
 note(G.level>1?'靠近蓝船按 F 登船 · 按 H 远程落闸':'先用 Tab 打开战术地图截船')
}
function nearestAlly(a){
 let best=null,d=FIELD.orders
 for(const p of G.nodes){
  if(!source(p)||p===G.ship||p.n<2)continue
  const r=dist(a,p)
  if(r<d){best=p;d=r}
 }
 return best
}
function quickPair(){
 const a=G.actor,b=G.ship,port=G.nodes[PORT],near=nearestAlly(a)
 if(a.deck&&source(b)&&inReach(port)&&troops(b))return [b,port]
 if(!near)return []
 const target=b.team!==1||port.team===1||near===port?b:port
 return [near,target]
}
function quickOrder(){
 if(G.level===1||G.map||G.actor.transfer)return
 const [p,t]=quickPair()
 if(!p||!troops(p)){note('附近兵力不足，按 Tab 调度远处据点');return}
 command([p.id],t.id)
}
function fieldSupport(p,team,count){
 const a=G.actor
 if(!a||G.level===1||a.transfer)return count
 const present=p===G.ship?a.deck:!a.deck&&dist(p,a)<=FIELD.reach
 if(!present)return count
 if(team===2&&p.team===1&&a.guard>0){
  const saved=Math.min(a.guard,count)
  a.guard-=saved;a.spent+=saved
  note('亲自守备 · 抵消 '+saved+' 人，余 '+a.guard,'join')
  return count-saved
 }
 if(team===1&&p!==G.ship&&p.team!==1&&!a.assisted){
  // Only support a real incoming squad. Never create survivors from this bonus.
  const value=Math.min(Math.floor(p.n),FIELD.assist)
  if(value>0){p.n-=value;a.assisted=value;note('临阵接应 · 守军减少 '+value+' 人','order')}
 }
 return count
}
function tutorialHold(){
 return G.level===1&&G.actor&&(G.ship.team!==1||G.nodes[PORT].team!==1&&!G.armies.some(o=>o.to===PORT))
}
