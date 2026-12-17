// Keep long scores compressed. Short cues and the crossfaded river loop use Web Audio.
const music=new Audio(),scores=['','ford','siege','beacons']
music.loop=true
let riverLevel,ac,master,scoreGain,scoreName='',muted=false,epoch=0,variant=0,riverOn=false
const samples=new Map(),voices=new Set(),played=new Map()
function unlockAudio(){
 if(!ac){
  const Ctx=window.AudioContext||window.webkitAudioContext
  if(!Ctx)return false
  try{
   ac=new Ctx()
   master=ac.createGain()
   const guard=ac.createDynamicsCompressor()
   guard.threshold.value=-6;guard.knee.value=4;guard.ratio.value=12
   guard.attack.value=.003;guard.release.value=.15
   master.connect(guard).connect(ac.destination)
   scoreGain=ac.createGain()
   scoreGain.gain.value=0
   ac.createMediaElementSource(music).connect(scoreGain).connect(master)
  }catch(e){ac=null;return false}
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{})
 return true
}
function decodeCue(name){
 if(!samples.has(name)){
  const data=Uint8Array.from(atob(AUDIO[name]),ch=>ch.charCodeAt(0))
  samples.set(name,ac.decodeAudioData(data.buffer).catch(()=>null))
 }
 return samples.get(name)
}
function stopCues(){
 epoch++;riverOn=false;played.clear()
 for(const source of voices)source.stop()
 voices.clear()
}
function quietBattle(){
 music.pause()
 if(ac){scoreGain.gain.cancelScheduledValues(ac.currentTime);scoreGain.gain.value=0}
 stopCues()
}
function resetAudio(){
 quietBattle()
 if(scoreName)music.currentTime=0
}
function startMusic(){
 if(muted||G.mode!=='play'||dialog||menuOpen||document.hidden||!unlockAudio())return
 const track=scores[G.level]
 if(scoreName!==track){
  scoreName=track
  music.src='data:audio/mpeg;base64,'+AUDIO[track]
 }
 if(music.paused){
  const now=ac.currentTime
  scoreGain.gain.cancelScheduledValues(now)
  scoreGain.gain.setValueAtTime(0,now)
  scoreGain.gain.linearRampToValueAtTime(.265,now+.48)
  music.play().catch(()=>{})
 }
 if(!riverOn){riverOn=true;cue('river',.06,0,1,true)}
}
function cue(name,volume,delay=0,rate=1,loop=false){
 const token=epoch,at=ac.currentTime+delay
 decodeCue(name).then(buffer=>{
  if(!buffer||muted||token!==epoch||document.hidden||(!loop&&ac.currentTime-at>.5))return
  const src=ac.createBufferSource(),out=ac.createGain()
  src.buffer=buffer;src.playbackRate.value=rate;src.loop=loop
  out.gain.value=volume
  if(loop&&name==='river')riverLevel=out.gain
  src.connect(out).connect(master)
  voices.add(src)
  src.onended=()=>{voices.delete(src);src.disconnect();out.disconnect()}
  src.start(Math.max(ac.currentTime,at))
 })
}
function duckScore(){
 const now=ac.currentTime,g=scoreGain.gain
 g.cancelScheduledValues(now)
 g.setTargetAtTime(.115,now,.04)
 g.setTargetAtTime(.265,now+.65,.26)
}
function sound(kind){
 if(muted||document.hidden||!unlockAudio())return
 if(kind==='win'||kind==='defeat'){
  quietBattle()
  if(kind==='win')cue('victory',.28,.09)
  else cue('defeat',.34,.09)
  return
 }
 const now=ac.currentTime
 const cooldown=({hit:.36,send:.16,join:.3,capture:.35,loss:.52,select:.06,add:.06})[kind]??.12
 if(now-(played.get(kind)??-1)<cooldown)return
 played.set(kind,now)
 if(['seize','loss','gate','arrival','urgent','strike','reserve','raid'].includes(kind))duckScore()
 switch(kind){
 case 'foot':cue('step',.115,0,1.04);break
 case 'running':cue('boot',.145,0,1.16);break
 case 'plank':cue('board',.132,0,1.03);break
 case 'embark':cue('dock',.33);cue('board',.32,.3);break
 case 'ashore':cue('buckle',.23);cue('boot',.25,.3);break
 case 'order':cue('flag',.28);break
 case 'select':cue('pick',.28);break
 case 'add':cue('add',.26,0,1.14);break
 case 'ratio':cue('click',.20);break
 case 'page':cue('page',.23);break
 case 'go':cue('flag',.19);break
 case 'send':
  cue('order',.245);cue('boot',.32,.055);cue('step',.26,.235);break
 case 'join':cue('buckle',.18);cue('board',.24,.08);break
 case 'hit':cue(variant++%2?'steel':'clash',.18);break
 case 'strike':cue('drop',.55,0,.64);cue('clash',.28,.11,.75);cue('dock',.31,.18,.78);break
 case 'gate':
  cue('chain',.33,0,.78);cue('drop',.53,.46,.85);cue('catch',.29,.54);break
 case 'block':cue('dock',.37);cue('chain',.18,.06);break
 case 'rush':cue('gallop',.43,0,1.12);break
 case 'seize':cue('bell',.34,0,.96);cue('bell',.275,.31,1.44);break
 case 'capture':cue('bell',.26,0,1.25);break
 case 'loss':cue('toll',.32,0,.79);cue('dock',.28);break
 case 'reserve':case 'raid':
  cue('gallop',.25,0,.96)
  if(kind==='reserve')cue('bell',.26,.08,1.25)
  else cue('toll',.31,.08,.78)
  break
 case 'arrival':cue('dock',.35);cue('bell',.29,.12);break
 case 'urgent':cue('toll',.31);cue('toll',.25,.42);break
 default:cue('pick',.19,0,.8)
 }
}
function audioToggle(){
 muted=!muted;music.muted=muted
 $('audio').classList.toggle('muted',muted);$('audio').setAttribute('aria-pressed',String(muted))
 if(muted)quietBattle()
 else {startMusic();sound('ratio')}
}
