from fordtest import *
def check(p,e,shot):
 print(e("""()=>{let log=[];for(let [lv,strategy] of [[1,0],[2,0],[3,0],[1,1],[2,1],[3,1],[3,2],[3,3]]){
 reset(lv);start();switchView(true)
 let cur=[]
 for(let k=0;k<6000&&G.mode==='play'&&!duel;k++){
 if(strategy){
 if(k===0)command([0],8)
 if(k===50)command([1],strategy===2?2:3)
 if(k===400&&lv===3&&strategy===3)command([0],9,1,1)
 if(k===740&&lv===3&&strategy===3)command([1],10,1,1)
 if(k===1200&&strategy===2)gate()
 if(k===1420&&lv!==1)command([0],8,1,1)
 if(k===2030&&strategy===3)gate()
 if(k===2600&&lv!==1)command([0,1,2],3,1,1)
 if(k===2800&&lv!==1&&G.ship.team!==1)command([0,1],8,1,1)
 }
 fixedFrame()
 if(k%1200===600&&strategy===1)cur.push([G.towns.map(t=>t.team).join(''),G.ship.team,G.ship.n,G.giants.map(g=>[g.kind,g.x|0,g.z|0,g.hp]),G.armies.length])
 }
 log.push([lv,strategy,G.mode,G.time.toFixed(1),G.ship.team,G.ship.n,G.ship.hp,G.nodes[3].team,G.autoCount,G.slain,cur])
 }return log}"""))
run(check)
