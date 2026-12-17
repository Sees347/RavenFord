const fs=require('fs'),vm=require('vm'),engine=fs.readFileSync('src/battle.js','utf8')
function run(plan,log=false){
 const ctx={G:null,sound(){},music:{pause(){}},startMusic(){}}
 vm.runInNewContext(engine+';this.s=G;this.run={tick,command,charge,gate,start}',ctx)
 const {s:g,run:r}=ctx
 r.start()
 let events=[],old
 for(let frame=0;frame<6000&&g.mode==='play';frame++){
  let sec=frame/60
  if(!(frame%60))plan(g,r,sec)
  r.tick(1/60)
  let status=g.nodes.map(p=>p.team).join('')
  if(old!=status){events.push([sec.toFixed(1),g.nodes.map(p=>'_BR'[p.team]+Math.floor(p.n)).join(' ')]);old=status}
 }
 if(log) console.log(events)
 console.log(g.mode,g.why,g.time.toFixed(2),g.gateHit,g.seized?.toFixed(2),g.changes,g.orders,g.nodes.map(p=>'_BR'[p.team]+Math.floor(p.n)).join(' '))
 return g
}
let ai=(g,r,t)=>{
 if(t===0)r.command([0],8)
 if(t===1)r.command([1],2)
 if(t===10)r.command([0,1],8)
 if(t===18)r.command([1,2],3,1,1)
 if(t===24)r.command([0,1],8)
 if(t===36)r.command([0,1,2],3,1,.5)
 if(t===41)r.command([0,1,2,3],8,1,.5)
 if(t===50)r.command([0,1,2],3,1,.5)
 if(t===55)r.command([0,1,2,3],8,1,.5)
}
const assert=require('node:assert/strict')
assert.equal(run(()=>{}).mode,'loss')
const runs=[-1,22,33].map(time=>run((g,r,t)=>{ai(g,r,t);if(time===t)r.gate()}))
for(const g of runs){
 assert.equal(g.mode,'win')
 assert.equal(g.orders,9)
 assert.equal(g.ship.team,1)
 assert.equal(g.nodes[3].team,1)
}
assert.deepEqual(runs.map(g=>g.ship.n),[33,43,49])
assert.deepEqual(runs.map(g=>g.time.toFixed(2)),['57.42','63.53','57.42'])
assert.deepEqual(runs.map(g=>g.gateHit),['未使用','拦住绞盘船','逼退追艇'])
const rush=run((g,r,t)=>{if(t===0)r.command([0,1],8,1,1);if(t===30)r.command([0,1],3,1,1)})
assert.equal(rush.mode,'loss')
console.log('PASS: five battles')
