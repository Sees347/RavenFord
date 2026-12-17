const combatCanvas=document.createElement('canvas')
combatCanvas.id='fieldFX';stage.after(combatCanvas)
let pointerNow=null
stage.addEventListener('pointermove',e=>{if(G.map)pointerNow=locate(e)})
const ctxF=combatCanvas.getContext('2d')
function warHUD(){
 const a=G.actor,b=G.ship,c=ctxF,u=clamp(W/1440,.72,1.55)
 if(combatCanvas.width!==Math.round(W)||combatCanvas.height!==Math.round(H)){combatCanvas.width=Math.round(W);combatCanvas.height=Math.round(H)}
 c.clearRect(0,0,W,H)
 function label(x,y,msg,col='#ffe4a3',size=17){
  c.save();c.textAlign='center';c.textBaseline='middle';c.font='bold '+size*u+'px Microsoft YaHei, sans-serif';c.lineWidth=3*u;c.strokeStyle='#141b26';c.strokeText(msg,x,y);c.fillStyle=col;c.fillText(msg,x,y);c.restore()
 }
 function plate(x,y,w,h){
  c.fillStyle='#0c1d2bee';c.strokeStyle='#dfb46e';c.lineWidth=1.2*u;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,4*u);c.fill();c.stroke()
 }
 function meter(x,y,w,f,col){
  c.fillStyle='#160f16';c.fillRect(x-w*.5-1,y-1,w+2,8*u+2)
  c.fillStyle=col;c.fillRect(x-w*.5,y,w*clamp(f,0,1),8*u)
 }
 if(!G.map){
  if(a.hurt>.45){const z=c.createRadialGradient(W/2,H/2,H*.17,W/2,H/2,W*.55);z.addColorStop(0,'#ff482000');z.addColorStop(1,'#d633279c');c.fillStyle=z;c.fillRect(0,0,W,H)}
  if(a.slash){
   let q=1-a.slash/(cfg.anticipation+cfg.recover)
   if(q>.23&&q<.88){
    c.save();c.beginPath();c.strokeStyle='#fff6b3';c.lineWidth=5*u;c.shadowColor='#f80';c.shadowBlur=12
    for(let i=0;i<24;i++){
     const r=a.face+(a.chain%2?1:-1)*(q*4-1.35-i*.062)
     const [x,y]=project(a.x+Math.sin(r)*1.18,hero.root.position.y+.73+.22*Math.cos(r-a.face),a.z-Math.cos(r)*1.18)
     c.lineTo(x,y)
    }
    c.stroke();c.restore()
   }
  }
 }else{
  for(const ar of G.arrows){
   const [x,y]=project(ar.x,.62,ar.z),[xx,yy]=project(ar.to.x,.62,ar.to.z)
   c.save();c.strokeStyle='#d7f6ffbb';c.lineWidth=2*u;c.setLineDash([4*u,7*u]);c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke();c.restore()
  }
  for(const p of G.towns){
   const [x,y]=project(p.x,.8,p.z+1.65)
   if(p.progress)label(x,y,'占领 '+Math.ceil(p.progress/cfg.capture*100)+'%','#ffed94',16)
   else if(p.team===1)label(x,y,(p.auto?'推进':'驻守')+' · '+p.hp+'/'+p.max,p.threat>G.time?'#ffab72':'#c2e8fa',14)
   else if(p.revive)label(x,y,'重生 '+Math.ceil(p.revive-G.time)+'s','#ffd4ad',14)
  }
 }
 const marks=[]
 for(const g of living().sort((l,r)=>dist(a,l)-dist(a,r))){
  const d=dist(a,g),locked=a.lock===g
  if(!G.map&&d>17)continue
  let [x,y,z]=project(g.x,g.hp?floorAt(g.x,g.z)+(G.map?1:2.65):1,g.z)
  if(!G.map&&(z>1||z<0||x<0||x>W)){
   if(d<5.8){const side=Math.sin(Math.atan2(g.x-a.x,a.z-g.z)-a.yaw)>0;label(side?W-46*u:46*u,H*.52,(side?'▶':'◀')+(g.wind?' 危':' 敌'),g.wind?'#ff8151':'#ffe693',19)}
   continue
  }
  if(G.map){
   if(g.focus){
    const [tx,ty]=project(g.focus.x,.75,g.focus.z)
    c.save();c.setLineDash([5,4]);c.strokeStyle='#f46242';c.lineWidth=2.4*u;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();c.restore()
   }
   g.mx=x;g.my=y
   const exclude=coords.filter(p=>p?.[5])
   const positions=[[0,-46],[93,0],[-93,0],[0,58],[120,-52],[-120,52],[126,59],[-120,-56]].map(([dx,dy])=>[x+dx*u,y+dy*u])
   const fits=([xx,yy])=>xx>65*u&&xx<W-65*u&&yy>55*u&&yy<H-72*u&&!exclude.some(p=>Math.abs(p[0]-xx)<145*u&&Math.abs(p[1]-yy)<53*u)&&!marks.some(p=>Math.abs(p[0]-xx)<120*u&&Math.abs(p[1]-yy)<47*u)
   const pick=positions.find(fits)||positions[0]
   x=pick[0];y=pick[1]
   c.beginPath();c.moveTo(x,y);c.lineTo(g.mx,g.my);c.strokeStyle='#ffd39b';c.lineWidth=1.3*u;c.stroke()
  }else{
   x=clamp(x,79*u,W-79*u);y=clamp(y-33*u,48*u,H-107*u);if(y<100*u&&Math.abs(x-W/2)<213*u)x=W/2+208*u
   if(y<190*u&&x<394*u)x=394*u;if(y<200*u&&x>W-325*u)x=W-325*u
  }
  const w=(G.map?112:148)*u
  for(let i=0;i<6&&marks.some(q=>Math.abs(q[0]-x)<w&&Math.abs(q[1]-y)<43*u);i++)y+=45*u
  marks.push([x,y]);g.tag=[x,y]
  const msg=G.aim?'破阵 · '+g.hp+' HP':giantNames[g.kind]+(g.wind?' ! ':G.map?' ':'巨人  ')+g.hp+'/10'
  plate(x,y,w,39*u);label(x,y-6*u,msg,g.wind||G.aim?'#ffad7a':locked?'#fff4ac':'#ffe2bf',G.map?14:16)
  meter(x,y+6*u,w-14*u,g.hp/cfg.giantHP,g.wind?'#ffbc48':'#ec6250')
  if(g.wind){meter(x,y+20*u,w,1-g.wind/cfg.wind,'#ffdc65');if(!G.map)label(x,y+42*u,'！蓄力','#ffb464',17)}
  if(locked&&!G.map)label(x,Math.max(17*u,y-34*u),'◆ 锁定','#ffde84',14)
  if(G.map&&g===G.giants.find(o=>o.hp&&o.tag&&Math.abs(o.tag[0]-((pointerNow?.x)||-500))<w/2&&Math.abs(o.tag[1]-((pointerNow?.y)||-500))<25*u)&&!G.aim){
   const f=g.focus
   label(x,y+37*u,g.mode+' · '+(f===a?'指挥官':f?.name??(f?'小队':'巡逻')),'#ffdfa4',15)
  }
  if(G.map&&G.aim)label(x,y-32*u,'▼','#ffe77b',18)
 }
 for(const f of G.fx){
  const [x,y,z]=project(f.x,f.height+.8-f.life,f.z)
  if(z<1&&z>0)label(x,y+23*u,f.msg,f.color,23)
 }
 if(G.map){
  plate(W*.5,26*u,440*u,37*u)
  label(W*.5,26*u,a.down?'重新集结 '+Math.ceil(a.down)+' 秒　·　可继续调兵':'船体 '+b.hp+'/30　　巨人 '+living().length+'　　右键蓝旗切换推进 / 驻守',a.down?'#ffac84':'#ffdfa0',16)
 }else{
  const x=125*u,y=H-56*u
  plate(x,y,211*u,78*u)
  label(x,y-20*u,'指挥官   '+a.hp+' / 10     '+(a.cd?'恢复':'就绪'),'#fff0c0',16)
  meter(x,y-6*u,177*u,a.hp/cfg.playerHP,'#dd5c49')
  label(x,y+21*u,'绞盘船    '+b.hp+' / 30','#aee1f9',15)
 }
}
function strikeAt(p){
 const g=living().filter(g=>g.tag).find(g=>(Math.abs(g.tag[0]-p.x)<W*.048&&Math.abs(g.tag[1]-p.y)<H*.044)||Math.hypot(g.mx-p.x,g.my-p.y)<W*.028)
 breakGiant(g)
}
function toggleTown(e){
 const t=G.nodes[locate(e).id]
 if(t?.team===1&&t.id<SHIP){t.auto=!t.auto;note(t.name+' · '+(t.auto?'自动推进':'原地驻守'),'order');return true}
 return false
}
function lessonStage(){
 const a=G.actor,b=G.ship,port=G.nodes[PORT],enemy=living().find(g=>!g.home)
 if(!a.seenMap&&b.team!==1){
  if(!a.walked&&!G.hits&&enemy)return [1,'击退河岸巨人','按 W 靠近前方巨人，按住左键挥剑。','中键锁敌　·　右键拖动转镜　·　Shift 奔跑',[]]
  if(enemy)return [2,'协助友军作战','攻击距离 2.2，红圈蓄力时后退。','左键连击　·　每次 2 点伤害　·　Tab 随时调兵',[]]
  return [3,'打开战术地图','士兵会自动推进，截船由你下令。','Tab　打开战术地图',[]]
 }
 if(b.team!==1){
  const src=G.nodes[0].n>=G.nodes[1].n?0:1
  if(G.armies.some(t=>t.to===8))return [4,'等待船旗变蓝','部队正向绞盘船进发。','守军耗尽后，多余兵力将接管船只。',[]]
  return [4,'截获绞盘船','从'+G.nodes[src].name+'拖到船，派出一半兵力。','沿金线派兵　·　兵力须超过船上守军',[src,8]]
 }
 if(a.deck&&!a.looked&&!G.map)return [5,'巡视甲板','右键拖动环顾，滚轮调远近。','中键锁定巨人　·　C 换敌　·　F 离船',[]]
 if(port.team!==1){
  if(G.armies.some(t=>t.to===3)||port.progress)return [7,'支援蓝湾港','清理守卫巨人，士兵进驻 3 秒即占领。','可继续派兵增援　·　抵港须同时控制船与港',[]]
  return [6,'合兵夺港','从西境堡拖过南哨，松开在蓝湾港。',G.map?'划过两处蓝旗合兵　·　消灭守卫后占领蓝湾港':a.deck?'Tab　打开地图调兵　·　F 离船':'Tab　调兵夺港　·　F 可选登船',[0,1,3]]
 }
 return [8,'护送入港','船与港都已夺下，护航至终点。',a.deck?'F 离船　·　右键拖动转镜':'F 可选登船　·　无需登船也能完成护送',[]]
}
