const fs=require('fs'),vm=require('vm'),engine=fs.readFileSync('src/battle.js','utf8')
function run(plan,log=false,level=2){
 const cues=[]
 const ctx={G:null,sound(name){cues.push(name)},startMusic(){}}
 vm.runInNewContext(engine+';G=initialize(level);this.s=G;this.run={tick,command,charge,gate,start,postPreview,strike}',Object.assign(ctx,{level}))
 const {s:g,run:r}=ctx
 r.start()
 let events=[],old
 for(let frame=0;frame<6000&&g.mode==='play';frame++){
  let sec=frame/60
  if(!(frame%60))plan(g,r,sec)
  r.tick(1/60)
  let status=g.nodes.map(p=>p.team).join('')
  if(old!=status){events.push([sec.toFixed(1),g.nodes.filter(p=>!p.off).map(p=>'_BR'[p.team]+Math.floor(p.n)).join(' ')]);old=status}
 }
 if(log) console.log(events)
 console.log(g.mode,g.why,g.time.toFixed(2),g.gateHit,g.seized?.toFixed(2),g.changes,g.orders,g.nodes.filter(p=>!p.off).map(p=>'_BR'[p.team]+Math.floor(p.n)).join(' '))
 g.cues=cues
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


const tutorial=run((g,r,t)=>{
 if(!t){
  r.gate();r.charge();r.command([0],2)
  assert(!g.used&&!g.boost&&!g.orders&&g.patrol===null)
  r.command([0],8)
 }
 if(t===3)r.command([0,1],3)
},false,1)
assert.equal(tutorial.mode,'win')
assert.equal(tutorial.time.toFixed(2),'18.48')
assert.equal(tutorial.orders,2)
assert.equal(run(()=>{},false,1).mode,'loss')
assert.equal(run(()=>{},false,3).mode,'loss')
function reinforcements(east,west=false,gateTime=33){
 return run((g,r,t)=>{
  if(!t&&west)r.command([1],9)
  if(t===east){
   const ids=[0,1,2]
   const pre=r.postPreview(g.nodes[10],ids)
   console.log('East depart',east,'ETA',pre)
   if(!west&&east===20)assert(pre.timely>12)
   if(!west&&east===45)assert(pre.timely<=12)
   r.command(ids,10)
  }
  ai(g,r,t)
  if(t===gateTime)r.gate()
 },false,3)
}
const skip=reinforcements(-1),early=reinforcements(20),late=reinforcements(45),both=reinforcements(26,true),delay=reinforcements(20,false,22)
assert.deepEqual([skip,early,late,both,delay].map(g=>g.mode),['loss','win','loss','win','win'])
assert.deepEqual([skip,early,late,both,delay].map(g=>g.orders),[9,10,10,11,10])
assert.deepEqual([skip,early,late,both,delay].map(g=>g.ship.n),[21,31,19,7,14])
assert.deepEqual([skip,early,late,both,delay].map(g=>g.nodes[10].team),[2,1,2,1,1])
assert.equal(both.nodes[9].team,1)
for(const g of [skip,early,late,both,delay])assert(g.nodes.slice(9).every(p=>p.fired))
assert.equal(tutorial.cues.filter(c=>c==='seize').length,1)
assert.equal(tutorial.cues.at(-1),'win')
assert.equal(skip.cues.at(-1),'defeat')
assert.equal(skip.cues.filter(c=>c==='urgent').length,1)
assert.equal(both.cues.filter(c=>c==='reserve').length,2)
assert.equal(skip.cues.filter(c=>c==='raid').length,2)
assert.equal(early.cues.filter(c=>c==='gate').length,1)
assert.equal(early.cues.filter(c=>c==='block').length,1)
// Repeat the same failed route. At 55s only vary the vessel orders.
function landing(useSkill,ratio){
 return run((g,r,t)=>{
  ai(g,r,t)
  if(t===33)r.gate()
  if(t!==55)return
  assert.equal(g.ship.n,31)
  assert.equal(g.nodes[3].team,2)
  assert.equal(Math.floor(g.nodes[3].n),20)
  if(useSkill)assert(r.strike(3))
  if(ratio)r.command([8],3,1,ratio)
 },false,3)
}
const variants=[landing(true,0),landing(false,.25),landing(true,.25),landing(false,.5),landing(true,.5)]
assert.deepEqual(variants.map(g=>g.mode),['loss','loss','win','win','win'])
assert.deepEqual(variants.map(g=>g.landed),[0,7,7,15,15])
assert.deepEqual(variants.map(g=>g.time.toFixed(2)),['75.42','75.42','59.22','59.22','57.42'])
assert.equal(variants[2].ship.n,34)
assert.equal(variants[2].strike.after,10)
assert.equal(variants[2].cues.filter(c=>c==='strike').length,1)
console.log('PASS: 18 battles across three levels')
