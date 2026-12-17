const assert=require('node:assert/strict')
const vm=require('node:vm'),fs=require('node:fs')
const source=fs.readFileSync('src/battle.js','utf8')
function setup(level=2){
 const ctx={level,sound(){},startMusic(){}}
 vm.runInNewContext(source+`
 G=initialize(level);G.nextAI=Infinity;G.patrol=null;start()
 this.api={g:G,b:G.ship,port:G.nodes[PORT],tick,command,strike,arrive,postPreview,river}
 `,ctx)
 return ctx.api
}
let passed=0
function test(name,run){run();passed++;console.log('PASS',name)}
for(const [ratio,n] of [[.25,2],[.5,5],[1,9]])test('embarkation reserve at '+ratio,()=>{
 const {b,g,command,tick}=setup()
 b.team=1;b.n=10
 command([8,8],0,1,ratio)
 assert.equal(g.armies[0].n,n);assert.equal(g.armies.length,1)
 for(let i=0;i<180;i++)tick(1/60)
 assert.equal(b.n,10-n);assert(b.x>-16)
})
test('no spare guard or out of range',()=>{
 const {b,g,command}=setup()
 command([8],4);b.team=1;command([8],3)
 b.n=1;command([8],0,1,1)
 assert.equal(g.orders,0)
})
test('exact radius and post preview',()=>{
 const {b,g,command,postPreview}=setup(3)
 b.team=1;g.ratio=2
 assert.equal(postPreview(g.nodes[9],[8]).timely,13)
 assert.equal(postPreview(g.nodes[10],[8]).count,0)
 g.nodes[0].z=b.z;g.nodes[0].x=b.x+9
 command([8],0);assert.equal(b.n,1)
})
test('tutorial locks both actions',()=>{
 const {g,b,command,strike}=setup(1)
 b.team=1;command([8],0);assert.equal(g.orders,0);assert(!strike(3))
})
test('only active opposing garrisons and one use',()=>{
 const {g,b,strike,port,arrive}=setup(3)
 assert(!strike(3));b.team=1
 g.nodes[9].fired=true;g.nodes[4].n=1
 for(const id of [0,2,4,8,9,99])assert(!strike(id))
 port.n=13.75
 assert(strike(3));assert.equal(port.n,6);assert.equal(port.team,2)
 arrive(b,{team:2,n:20});arrive(b,{team:1,n:30})
 assert(!strike(3));assert.equal(port.n,6)
})
test('cancel on recapture without consuming the skill',()=>{
 const {g,b,strike,arrive}=setup(3)
 b.team=1;g.aim=true;g.selected=[8]
 arrive(b,{team:2,n:20})
 assert(!g.aim&&!g.selected.length&&!strike(10))
 arrive(b,{team:1,n:30})
 g.nodes[10].n=2;assert(strike(10));assert.equal(g.nodes[10].n,1)
})
test('gate stalls ship then releases it',()=>{
 const {g,b,tick}=setup()
 b.x=-.95;g.gate=2
 tick(1/60);assert.equal(b.x,-.95)
 g.gate=0;tick(1/60);assert(b.x>-.95)
})
test('enemy sails the whole route, blue captures both after docking',()=>{
 const {g,b,port,tick,arrive}=setup()
 g.nextAI=Infinity;g.patrol=null
 while(!g.arrived&&g.mode==='play')tick(1/60)
 assert(g.arrived&&b.team===2&&g.mode==='play')
 for(let i=0;i<17*60;i++)tick(1/60)
 arrive(port,{team:1,n:100});tick(1/60);assert.equal(g.mode,'play')
 arrive(b,{team:1,n:100});tick(1/60);assert.equal(g.mode,'win')
})
test('port alone cannot deliver after deadline',()=>{
 const {g,b,port,tick}=setup()
 b.x=14.995;port.team=1
 tick(1/60);assert(g.arrived&&g.mode==='play')
 for(let i=0;i<1082;i++)tick(1/60)
 assert.equal(g.mode,'loss')
})
test('loss of all shore bases permits counter-landing',()=>{
 const {g,b,tick,command}=setup()
 b.team=1;b.n=60
 g.nodes[0].team=g.nodes[1].team=2
 tick(1/60);assert.equal(g.mode,'play')
 command([8],0,1,1)
 for(let i=0;i<150;i++)tick(1/60)
 assert.equal(g.nodes[0].team,1)
})
console.log('PASS:',passed,'vessel cases')
