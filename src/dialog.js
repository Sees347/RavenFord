// The title opens the chapter switcher. Opening a menu freezes the simulation.
const tabs=[...document.querySelectorAll('.chapters button')]
let menuOpen=false,pending=0,panelKind='',backTo=''
function contents(id,text,accent=false){
 const el=$(id);el.textContent=text
 if(accent){
  el.insertAdjacentHTML('afterbegin','<i class="stud"></i>')
  el.insertAdjacentHTML('beforeend','<i class="stud"></i>')
 }
}
function menu(open,resume=true){
 if(menuOpen===open)return
 menuOpen=open;$('chapters').hidden=!open;$('brand').setAttribute('aria-expanded',String(open))
 cancel();clearKeys()
 if(open){quietBattle();sound('page')}
 else {last=performance.now();if(resume&&G.mode==='play')startMusic()}
}
$('brand').onclick=()=>menu(!menuOpen)
document.addEventListener('pointerdown',e=>{
 if(menuOpen&&!e.target.closest('#brand,.chapters')){
  menu(false)
  if(e.target===stage)e.stopPropagation()
 }
},true)
function show(kind,title,txt,main,alt=''){
 menu(false,false);cancel();clearKeys();dialog=true;panelKind=kind
 if(kind!=='win'&&kind!=='loss')quietBattle()
 if(kind==='manual')sound('page')
 $('shade').hidden=false;$('app').querySelector('.dialog').dataset.kind=kind
 for(const sel of ['header','footer','#game'])document.querySelector(sel).inert=true
 change($('en'),{pause:'CAMPAIGN PAUSED',manual:'FIELD MANUAL',reset:'RESET CAMPAIGN',switch:'SELECT CHAPTER',win:'VICTORY',loss:'DEFEAT'}[kind])
 change($('title'),title);$('detail').innerHTML=txt
 contents('ok',main,true);change($('again'),alt);$('again').hidden=!alt
 $('ok').focus({preventScroll:true})
}
function close(){
 last=performance.now();dialog=false;panelKind='';pending=0;backTo='';$('shade').hidden=true
 for(const sel of ['header','footer','#game'])document.querySelector(sel).inert=false
 if(G.mode==='play')startMusic()
}
function applyChapter(){
 switchView(false,true)
 const easy=G.level===1
 document.body.dataset.chapter=String(G.level)
 tabs.forEach((el,i)=>el.setAttribute('aria-pressed',String(i+1===G.level)))
 $('tactics').hidden=easy;$('coach').hidden=!easy
 change($('mid'),easy?'南哨':'河闸')
 change($('gameTitle'),'渡鸦河 · '+chapters[G.level])
 $('brand').title='第 '+G.level+' 关 · '+chapters[G.level]+'　点击切换关卡'
}
function reset(level=G.level){
 menu(false,false);cancel();accum=0;resetAudio()
 for(const {label} of moving.values())label.remove()
 moving.clear()
 G=initialize(level);activateField();flares.length=0;close();applyChapter()
 setLandscape();frame3d(0);lines();hud()
}
function choose(level){
 menu(false,false)
 if(level===G.level){if(G.mode==='play')startMusic();return}
 if(G.mode==='play'){
  pending=level
  show('switch','切换关卡？','切换到第 '+level+' 关「'+chapters[level]+'」会结束当前战局。<p>按 Esc 取消并返回本关。</p>','切换关卡','留在本关')
 }else reset(level)
}
tabs.forEach((button,i)=>button.onclick=()=>choose(i+1))
function resetPrompt(){
 if(panelKind==='reset')return
 backTo=panelKind
 show('reset','重新开始？','本局进度将清空，所有据点和技能将回到初始状态。<p>按 Esc 可取消并返回原界面。</p>','确认重开','取消')
}
function shortcuts(){
 return '<div class="keys rule">'+(G.level===1?'拖线出兵　　划过友军合兵': '<kbd>Q</kbd> '+(G.map?'出兵比例':'就近调兵')+'　<kbd>H</kbd> 远程落闸　<kbd>E</kbd> 急行令　<kbd>G</kbd> 破阵')+'　Tab 前线 / 地图</div>'
}
function pause(){
 if(dialog)return
 const own=G.ship.team===1,port=G.nodes[PORT].team===1
 const task=own?(port?'守住船与港':'尚需夺取蓝湾港'):(port?'尚需截获绞盘船':'尚需夺取船与港')
 const post=G.nodes.slice(9).find(p=>!p.fired)
 const tip=tutorialHold()?'夺船并派兵攻港后自动启航，无需登船。':G.arrived?'在交付倒计时结束前，同时控制船与港。':G.level===1?lessonPlan().tip:post?post.name+'将在约 '+eta(post.x)+' 秒后派出 '+post.wave+' 人增援'+G.nodes[post.to].name+'。':G.used?'岸上据点会自行补兵，船上的护卫需要你派兵增援。':'等绞盘船通过河闸，再拦住追艇 4 秒，可阻止敌方增援。'
 const status=(own?'我方控船':'敌方押运')+'　/　'+task+'　/　'+(G.arrived?'交付剩余 '+Math.ceil(G.delivery)+' 秒':tutorialHold()?'教学停泊':'约 '+eta(15)+' 秒抵港')
 show('pause','战局暂停','<b>'+status+'</b><p>'+tip+'</p>'+shortcuts()+'<p>当前战局计时已停止，按空格继续。</p>','继续战役','重新开始')
}
function help(){
 const easy=G.level===1
 const cards=[
 ['前线指挥官','WASD 移动，Shift 奔跑，鼠标拖动转向。<br>滚轮缩放。Tab 开关战术地图，战局不停。'],
 ['登船与离船','靠近蓝船按 F 登船。走向甲板一侧，按 F 离船。<br>失船时自动撤回原岸。登船为可选操作。'],
 ['调兵与合围','从蓝方据点拖至目标，划过友军可一同出兵。<br>也可先点起点再点目标，右键或 Esc 取消。'],
 ['占领与增援','兵力超过守军即可占领。派往友方据点可增援。<br>与守军人数相等时只会抵消，不能占领。'],
 easy?['截获绞盘船','从西境堡拖向金船，松手派出一半兵力。<br>船旗变蓝，就表示你已夺船。']:['据点与行军','大堡每秒补充 1.5 人，小哨每秒补充 0.75 人。<br>跨河进攻对岸据点会减速，船上不招兵。'],
 easy?['合兵夺港','从西境堡拖过南哨，在蓝湾港松开。<br>每处派出一半兵力，两支部队分别抵达。']:['落闸与追艇','仅能落闸一次，持续 12 秒。可提前截船，<br>或在船过闸后拦住追艇 4 秒，阻断 16 人增援。'],
 easy?['自动入港','教学关的红方只防守。夺下船与港后，<br>绞盘船会加速入港。']:['出兵与急行','Q 切换 25%、50%、100% 的出兵比例。<br>E 使行军速度翻倍 6 秒，冷却 20 秒。'],
 easy?['交付与胜负','抵港时同时控制船与港即可获胜。<br>失去其一还有 18 秒夺回。']:['交付与胜负','无需登船，抵港时同时控制船和港即可获胜。<br>若未同时控制，还有 18 秒夺回。']]
 if(!easy)cards.push(['船上派兵','从蓝船拖向圈内据点，至少留 1 人护船。<br>船上不补兵，需从岸上增援。'],['破阵 · 每局一次','夺船后按 G，点击红方据点使守军减半。<br>至少留 1 名守军，仍需派兵占领。'])
 if(!easy)cards.push(['指挥官支援','守船或距友点 2.42 内，整局共抵消 6 人。<br>接应攻点部队一次，最多额外抵消 3 名守军。'],['现场调度','前线按 Q 调动附近友军，地图按 Q 切换比例。<br>远程落闸可按 H，地图上也可按 F。'])
 if(G.level===3)cards.push(['渡口与援军','西渡援船 16 人，东渡援港 24 人。船经过时，<br>渡口为占领方发兵一次，守军不能调出。'],['抢渡时机','拖向渡口可预估能及时赶到的人数。<br>迟到的部队会转向目标，无法改变援军归属。'])
 const body=cards.map(([title,desc],i)=>'<div><b><em>'+String(i+1).padStart(2,'0')+'</em>'+title+'</b>'+desc+'</div>').join('')
 show('manual','截船与夺港','<div class="manual">'+body+'</div><div class="keys rule">'+(easy?'':'H　远程落闸　 /　')+'Tab　切换视角　 /　 M　静音　 /　 空格　开始或暂停　 /　 R　重开确认</div><div class="credits">第二关配乐 · <a href="https://incompetech.com/music/royalty-free/index.html?Search=Search&amp;isrc=USUAN1100884" target="_blank" rel="noopener noreferrer">Crusade</a> — Kevin MacLeod (incompetech.com) · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · 已剪辑、调音及转码</div>','明白了')
}
function result(){
 const win=G.mode==='win',next=win&&G.level<3
 const row=[['首次夺船',G.seized===null?'未夺船':G.seized.toFixed(1)+' 秒'],G.level===1?['出兵次数',G.orders+' 次']:['落闸结果',G.gateHit],['船只易手',G.changes+' 次'],['战局用时',G.time.toFixed(1)+' 秒']]
 const stats='<div class="stats">'+row.map(([label,v])=>'<div>'+label+'<strong>'+v+'</strong></div>').join('')+'</div>'
 const tips=win?['','下一关按 H 远程落闸。夺船后可以登陆，也可按 G 破阵。','下一关争夺两座渡口，船经过时，守方将派出援军。','三关已完成。再试一次，看看能否让更多护卫抵港。'][G.level]:G.why.includes('岸上')?'保留后方守军，避免一次派出全部兵力。':G.level===1?'先从西境堡截船，再联合南哨夺港。':G.ship.team!==1?'留一队援兵，在追艇靠近前增援绞盘船。':G.level===3?'提前夺下东渡，让 24 名援军帮你守住蓝湾港。':'先夺石桥镇，缩短增援蓝湾港的距离。'
 const voyage=G.level===1?'':'<p>指挥官抵消 '+G.actor.spent+' 人　·　接应削减 '+G.actor.assisted+' 人</p>'+'<p>登陆 '+G.landed+' 人　·　破阵 '+(G.strike?G.nodes[G.strike.id].name:'未使用')+'</p>'
 const extra=G.level===3?'<p>'+G.nodes.slice(9).map(p=>p.name+'　'+(!p.fired?'未发兵':p.team===1?'我方增援':'敌方增援')).join('　　 ')+'</p>':''
 show(win?'win':'loss',win?'交付成功':'交付失败','<b>'+G.why+'。</b>'+stats+tips+voyage+extra,next?'下一关 · '+chapters[G.level+1]:'再战一局','返回布阵')
}
function dismiss(){
 if(panelKind==='reset'){
  if(backTo==='pause')return showPaused()
  if(backTo==='manual')return help()
  if(backTo==='switch')return choose(pending)
  if(['win','loss'].includes(backTo))return result()
 }
 if(['win','loss'].includes(panelKind))reset()
 else close()
}
function showPaused(){dialog=false;pause()}
$('audio').onclick=audioToggle;$('help').onclick=help;$('pause').onclick=pause;$('reset').onclick=resetPrompt
$('follow').onclick=()=>switchView(false)
$('strike').onclick=toggleStrike;$('gate').onclick=$('fieldGate').onclick=gate;$('rush').onclick=charge
const ratios=[...$('ratio').querySelectorAll('button')]
ratios.forEach((b,i)=>b.onclick=()=>{if(G.level!==1){G.ratio=i;sound('ratio')}})
$('start').onclick=()=>G.mode==='ready'?start():pause()
$('again').onclick=()=>panelKind==='pause'?resetPrompt():dismiss()
$('ok').onclick=()=>{
 if(panelKind==='switch')reset(pending)
 else if(panelKind==='reset')reset()
 else if(panelKind==='win'&&G.level<3)reset(G.level+1)
 else if(panelKind==='win'||panelKind==='loss'){reset();start()}
 else close()
}
document.addEventListener('keydown',e=>{
 if(e.code==='Tab'&&!dialog)e.preventDefault()
 if(e.repeat||!$('load').hidden||G.celebrate)return
 if(e.code==='Enter'&&document.activeElement?.tagName==='BUTTON')return
 if(['Space','Enter'].includes(e.code))e.preventDefault()
 if(e.code==='KeyM'){audioToggle();return}
 if(menuOpen){if(e.code==='Escape'||e.code==='Space')menu(false);return}
 if(e.code==='KeyR'){resetPrompt();return}
 if(dialog){
  if(e.code==='Escape')dismiss()
  else if(e.code==='Space'||e.code==='Enter')$('ok').click()
  return
 }
 if(!G.map&&['KeyA','KeyW','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(e.code)){
  if(G.level>1&&!e.code.startsWith('Shift'))start()
  keys.add(e.code);return
 }
 switch(e.code){
 case 'Tab':switchView();break
 case 'KeyQ':if(!G.map){quickOrder();break}if(G.level!==1){G.ratio=(G.ratio+1)%3;sound('ratio')};break
 case 'KeyG':toggleStrike();break
 case 'KeyF':if(G.map)gate();else interact();break
 case 'KeyH':gate();break
 case 'KeyE':charge();break
 case 'Escape':G.aim||G.selected.length?cancel():pause();break
 case 'KeyP':pause();break
 case 'Space':case 'Enter':$('start').click();break
 }
})
document.addEventListener('visibilitychange',clearKeys)
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.mode==='play'&&!dialog&&!menuOpen)pause();else quietBattle()}})
