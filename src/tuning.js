// Distances are in the existing map's x/z units, times in seconds.
const FIELD=Object.freeze({
 walk:1.85,run:3.55,accel:12,turn:13,radius:.17,edgeX:18.15,edgeZ:8.65,
 lens:58,pitch:.275,distance:2.85,near:1.72,far:5.4,
 board:4.45,reach:2.42,orders:4.6,guard:6,assist:3,
 deckX:1.44,deckZ:.78,deckY:.65,step:1/60,particles:72,
 shadow:1536,renderScale:1.25
})
function newOfficer(){
 return {x:-17.46,z:3.79,face:.93,yaw:.93,pitch:FIELD.pitch,zoom:FIELD.distance,
 vx:0,vz:0,speed:0,phase:0,move:0,clock:0,deck:false,lx:0,lz:0,guard:FIELD.guard,
 spent:0,assisted:0,action:'',until:0,transfer:null,walked:0,looked:false,seenMap:false,boarded:false,
 state:'Idle',bank:1,steps:0}
}
