const chart=$('mini').getContext('2d')
function renderChart(a,b){
 const ctx=chart,X=x=>220+x*11,Y=z=>103+z*10
 ctx.fillStyle='#384e45';ctx.fillRect(0,0,440,206)
 ctx.lineWidth=2;ctx.strokeStyle='#b4a179';ctx.beginPath()
 for(const j of [0,4])for(let i=j;i<j+4;i++){
  const p=G.nodes[i];if(!p.off)ctx.lineTo(X(p.x),Y(p.z))
  if(i===3){ctx.stroke();ctx.beginPath()}
 }
 ctx.stroke()
 ctx.beginPath()
 for(const s of [1,-1])for(let i=-40;i<=40;i++){
  const x=s*i/2;ctx.lineTo(X(x),Y(river(x)+width(x)*s))
 }
 ctx.closePath();ctx.fillStyle='#217997';ctx.fill();ctx.strokeStyle='#80bdbe';ctx.stroke()
 if(G.level>1){ctx.fillStyle=G.gate?'#ff9863':'#eabb6c';ctx.fillRect(218,72,4,53)}
 for(const m of G.armies){ctx.fillStyle=tokens[m.team];ctx.fillRect(X(m.x)-2,Y(m.z)-2,5,5)}
 for(const p of G.nodes){
  if(p.off||p.fired)continue
  ctx.save();ctx.translate(X(p.x),Y(p.z));if(p===b||p.wave)ctx.rotate(PI/4)
  let r=p===b?10:p.wave?6:p.lv===2?9:7
  ctx.fillStyle=tokens[p.team];ctx.strokeStyle=p===b||p.id===PORT?'#ffe190':'#182834'
  ctx.lineWidth=3;ctx.fillRect(-r,-r,2*r,2*r);ctx.strokeRect(-r,-r,2*r,2*r);ctx.restore()
 }
 if(G.patrol!==null){ctx.fillStyle='#ff846a';ctx.beginPath();ctx.arc(X(G.patrol),Y(river(G.patrol)),6,0,TWO);ctx.fill()}
 ctx.save();ctx.translate(X(a.x),Y(a.z));ctx.rotate(a.yaw)
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,51,-2.16,-.98);ctx.closePath()
 ctx.fillStyle='#fff3c746';ctx.fill();ctx.restore()
 mapArrow(ctx,X(a.x),Y(a.z),a.face,15)
}
function lessonField(a,b,port){
 if(b.team!==1){
  if(G.armies.some(m=>m.to===SHIP))return ['04','等待截船','蓝旗升起后，合兵攻港']
  if(!a.seenMap&&a.walked<.16)return ['01','沿岸出发','WASD 移动 · 拖动鼠标环顾']
  if(!a.looked&&!a.seenMap)return ['02','找到绞盘船','按住鼠标拖动，寻找金色绞盘']
  return ['03','打开战术地图','按 Tab，从西境堡拖到绞盘船']
 }
 if(port.team!==1&&!G.armies.some(m=>m.to===PORT))return ['05','合兵夺港','按 Tab，从西境堡划过南哨再攻港']
 return ['06','等待抵港',port.team===1?'船港已控 · 正在加速交付':'等待援军抵达蓝湾港']
}
function fieldHud(){
 const a=G.actor,b=G.ship,port=G.nodes[PORT],easy=G.level===1
 const q=nearestAlly(a),[p,t]=quickPair()
 const owned=b.team===1
 const nearGate=!G.used&&!easy&&b.x>-5&&(b.x<0||G.patrol!==null&&G.patrol<0)
 const post=G.nodes.slice(9).find(o=>!o.fired)
 const dest=owned&&(a.deck||port.team!==1)?port:b
 const bearing=Math.atan2(dest.x-a.x,a.z-dest.z)-a.yaw
 $('bearing').style.transform='rotate('+bearing+'rad)'
 change($('bearing'),'↑');change($('destination'),dest.name+(dest.n!==undefined?' · '+Math.floor(dest.n)+' 人':''));change($('range'),dist(a,dest).toFixed(1))
 const [step,title,detail]=easy?lessonField(a,b,port):[
  owned?'控制器械':'截获器械',
  !owned?'夺取绞盘船':port.team!==1?'攻占蓝湾港':'守住船与港',
  G.arrived?'交付剩余 '+Math.ceil(G.delivery)+' 秒':G.gate>0?'闭闸 '+Math.ceil(G.gate)+' 秒 · '+(G.gateHit==='未拦到船'?'等待拦截':G.gateHit):nearGate?(b.x<0?'H 远程落闸 · 早截船，晚拦追艇':'按 H 落闸 · 拦截追艇 4 秒'):post&&eta(post.x)<14?post.name+' '+eta(post.x)+' 秒后发兵 '+post.wave+' 人':G.mode==='ready'?'按 Tab 调兵或按 Q 就近派兵':owned?'约 '+eta(15)+' 秒抵港 · 持续增援':'Tab 打开地图 · 拖线截船']
 change($('phase'),easy?'初渡指引　'+step+' / 06':step+'　·　'+(G.mode==='ready'?'待命':G.arrived?'抵港':'第 '+Math.floor(G.time)+' 秒'))
 if($('quest').textContent!==title)$('quest').animate([{opacity:.3},{opacity:1}],{duration:360})
 change($('quest'),title);change($('brief'),detail)
 change($('role'),a.deck?'甲板指挥官　·　'+b.n+' 人':'前线指挥官　·　'+(a.bank>0?'南岸':'北岸'))
 change($('reserve'),easy?'Shift 奔跑　·　滚轮缩放':'守备 '+a.guard+' / '+FIELD.guard+'　·　接应'+(a.assisted?'已用':'就绪'))
 const local=G.nodes.filter(o=>!o.off&&!o.fired&&o!==b&&dist(a,o)<3.25).sort((l,r)=>dist(a,l)-dist(a,r))[0]
 change($('nearby'),!a.deck&&local?local.name+' · '+['中立','友军','敌军'][local.team]+' '+Math.floor(local.n)+' 人'+(dist(a,local)<=FIELD.reach&&!easy?' · 可支援':''):a.deck?'绞盘船 '+b.n+' 人　·　'+(G.patrol===null?'无追艇':'追艇相距 '+Math.max(0,b.x-G.patrol).toFixed(1)):q?q.name+' '+Math.floor(q.n)+' 人　·　距船 '+dist(a,b).toFixed(1):'附近无友军　·　距船 '+dist(a,b).toFixed(1))
 let msg=easy&&!a.seenMap?'拖动鼠标观察　·　Tab 战术地图':''
 if(a.deck){const out=departure(a);msg=out?'F　离船　·　'+(out.bank>0?'南岸':'北岸'):'靠近岸边即可离船'}
 else if(canBoard())msg='F　登上绞盘船'
 else if(!owned)msg=easy?'Tab　打开战术地图':'Q　就近调兵　 /　Tab　全局指挥'
 else if(!easy)msg='拖动鼠标环顾　·　Shift 奔跑'
 if(a.transfer)msg='正在转移'
 if(G.mode==='win')msg='蓝湾港 · 交付完成'
 $('prompt').classList.toggle('live',msg.startsWith('F'))
 change($('prompt'),msg)
 const evt=G.mode==='win'?'蓝湾港接收器械 · 交付成功':G.time<G.until&&G.mode==='play'?G.notice:''
 $('event').style.opacity=evt?'1':'0';if(evt)change($('event'),evt)
 for(const id of ['fast','fieldGate','fieldRush','fieldStrike'])$(id).hidden=easy
 change($('quick'),p&&troops(p)?p.name+' → '+t.name:'无可调部队')
 $('fast').disabled=!p||!troops(p)||!!a.transfer
 $('fieldGate').disabled=G.used||G.arrived
 $('fieldGate').classList.toggle('lit',nearGate)
 change($('fieldGate').lastChild,G.gate>0?'闭闸 '+Math.ceil(G.gate)+'s':G.used?'河闸已用':G.arrived?'已抵港':'远程落闸')
 $('fieldRush').disabled=G.skill>0
 change($('fieldRush').lastChild,G.boost?'急行 '+Math.ceil(G.boost)+'s':G.skill?'冷却 '+Math.ceil(G.skill)+'s':'急行令')
 $('fieldStrike').disabled=!canStrike()
 $('fieldStrike').classList.toggle('lit',canStrike())
 change($('fieldStrike').lastChild,G.strike?'破阵已用':owned?'破阵 ×1':'夺船解锁')
 renderChart(a,b)
}
$('fieldStrike').onclick=()=>toggleStrike()
$('fieldRush').onclick=()=>charge()
$('fast').onclick=()=>quickOrder()
$('switchMap').onclick=()=>switchView(true)
