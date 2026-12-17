// Real movement in fixed steps. Battle orders match the V2.3 comparison.
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm')
const engine=['tuning','battle','collision','commander','interaction'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')
const plan=fs.readFileSync('tests/play.cjs','utf8').split('let ai=')[1].split('const assert')[0]
function make(level){
 const ctx={level,sound(){},startMusic(){},dialog:false,menuOpen:false,stemBatch:[],resetCamera(){},hero:{root:{position:{clone(){}}}}}
 vm.runInNewContext(engine+`
 const PI=Math.PI,width=x=>1.72+.14*Math.cos(x*.44)+.19*Math.sin(x*.9)
 G=initialize(level);activateField()
 const orders=`+plan+`
 this.api={g:G,a:G.actor,keys,orders,fixedFrame,gate,start,command,interact,arrive,landPoint,safe,shore,shoreExit,canBoard,quickOrder,strike,dist,leave,travel,clearKeys,deltaAngle}
 `,ctx)
 return ctx.api
}
function compare(level,choice,east=-1,west=false,extra=false){
 const r=make(level),{g,a,keys}=r
 let board=false
 r.start()
 for(let f=0;g.mode==='play'&&f<6000;f++){
  let t=f/60
  if(f%60===0){
   if(t===0&&west)r.command([1],9)
   if(t===east)r.command([0,1,2],10)
   r.orders(g,r,t)
   if(extra&&(t===5||t===21))r.command([0],8,1,1)
   if(t===2&&choice==='deck'){r.interact();board=a.deck}
   if(t===choice)r.gate()
  }
  r.fixedFrame()
 }
 const result=[level,choice,board,g.gateHit,g.mode,g.time.toFixed(2),a.spent,g.ship.n,a.x.toFixed(2),a.z.toFixed(2),g.orders]
 console.log(result.join(' | '))
 return {g,a,board}
}
const plans=['shore','deck',22,33]
for(const extra of [false,true]){
 const runs=plans.map(choice=>compare(2,choice,-1,false,extra))
 for(const {g} of runs){assert.equal(g.mode,'win');assert.equal(g.orders,extra?11:9)}
 assert.deepEqual(runs.map(r=>r.g.ship.n),extra?[32,38,42,48]:[33,39,43,49])
 assert.deepEqual(runs.map(r=>r.g.time.toFixed(2)),['57.42','57.42','63.53','57.42'])
 if(extra){assert(runs[1].a.deck);assert.equal(runs[3].g.changes,3);assert(!runs[3].a.boarded)}
}
for(const args of [[3,33,20],[3,33,26,true],[3,'deck',20]]){
 const {g,a}=compare(...args);assert.equal(g.mode,'win')
 if(args[1]===33)assert(!a.boarded)
}
{
 const r=make(1);r.start()
 for(let i=0;i<5000;i++)r.fixedFrame()
 assert.equal(r.g.ship.x,-16);assert.equal(r.g.mode,'play')
 r.command([0],8)
 for(let i=0;i<600;i++)r.fixedFrame()
 assert.equal(r.g.ship.team,1);assert(!r.g.actor.boarded)
 for(let i=0;i<60;i++)r.fixedFrame()
 r.command([0,1],3)
 for(let i=0;i<2500;i++)r.fixedFrame()
 assert.equal(r.g.mode,'win')
}
for(const level of [1,2,3]){
 const r=make(level),{a,g,keys}=r
 for(let i=0;i<=124;i++)for(const bank of [-1,1]){
  const q=r.shoreExit(-16+i*.25,bank)
  assert(q&&r.safe(q)&&bank*(q.z-r.shore(q.x,bank))>=-1e-6)
 }
 // Walk into the west keep, then exercise shore and outer limits.
 a.x=-15;a.z=3.7;a.yaw=Math.PI;keys.add('KeyW');keys.add('ShiftLeft')
 for(let i=0;i<100;i++)r.travel(1/60)
 assert(a.z<5.05&&a.z>4.4)
 for(let i=0;i<5600;i++){
  a.yaw=Math.floor(i/350)*Math.PI/4
  r.travel(1/60)
  assert(r.safe(a)&&Math.abs(a.x)<=18.15&&a.z<=8.65&&a.z>=r.shore(a.x,1))
 }
}
{
 const r=make(2),{a,g}=r
 r.start()
 const remote=make(2);remote.gate();assert(remote.g.used&&remote.g.gate===12)
 remote.fixedFrame();remote.gate();assert(remote.g.gate<12)
 g.ship.team=1;g.ship.n=50
 for(let j=0;j<8;j++){
  r.interact();assert(a.deck)
  for(let i=0;i<35;i++)r.travel(1/60)
  r.interact();assert(!a.deck)
  for(let i=0;i<35;i++)r.travel(1/60)
 }
 assert.equal(g.ship.n,50);assert.equal(a.guard,6)
 r.interact();for(let i=0;i<40;i++)r.travel(1/60)
 r.arrive(g.ship,{team:2,n:7});assert.equal(g.ship.n,49)
 r.arrive(g.ship,{team:2,n:7});assert.equal(g.ship.n,42)
 r.arrive(g.ship,{team:2,n:43});assert(!a.deck&&!r.strike(3)&&r.safe(a))
 const port=g.nodes[3];a.x=port.x;a.z=port.z+1.9;a.transfer=null
 r.arrive(port,{team:1,n:1});assert.equal(port.n,8);assert.equal(a.assisted,3)
 r.arrive(port,{team:1,n:1});assert.equal(port.n,7)
}
console.log('PASS: 12 campaigns, 750 shore samples, keep and boundary sweeps, repeated boarding and limited support')
