// Local forward is -Z. The mantle pivots independently of the hip and spine.
const mail=std(0x445367),steel=std(0xaabec9,{metalness:.33}),dark=std(0x20293b),trim=std(0xf2ba54),hide=std(0x543527),azure=std(0x1459aa),cloth=std(0x113f80),skin=std(0xc88959)
const jointGeo=new T.DodecahedronGeometry(.5,0)
function gem(parent,m,x,y,z,w,h,d){
 const o=mesh(parent,jointGeo,m,x,y,z);o.scale.set(w,h,d);return o
}
function taper(p,m,y,up,low,h,z=1,count=9){
 const o=mesh(p,new T.CylinderGeometry(up,low,h,count),m,0,y,0);o.scale.z=z;return o
}
function officerModel(){
 const root=group(),hips=group(root,0,.405,0),body=group(hips),head=group(body,0,.36,0)
 const legs=[],arms=[]
 taper(body,cloth,.005,.135,.194,.17,.72)
 taper(body,trim,-.072,.191,.196,.016,.72)
 taper(body,mail,.157,.186,.125,.245,.71)
 taper(body,hide,.057,.147,.15,.065,.8)
 box(body,trim,0,.058,-.118,.074,.047,.023)
 box(body,azure,0,.183,-.112,.145,.187,.026)
 box(body,trim,0,.18,-.13,.056,.056,.01).rotation.z=PI/4
 taper(body,azure,.292,.14,.211,.062,.74)
 taper(body,trim,.267,.208,.21,.012,.74)
 gem(head,skin,0,.022,-.006,.193,.221,.186)
 gem(head,steel,0,.098,0,.271,.249,.254)
 taper(head,mail,.023,.132,.135,.11,.96,12)
 taper(head,trim,.071,.134,.136,.023,1,12)
 box(head,dark,0,.016,-.117,.171,.051,.032)
 box(head,steel,0,-.014,-.14,.028,.108,.024)
 box(head,trim,0,.149,0,.032,.137,.198)
 for(let j=0;j<5;j++){
  const feather=gem(head,j<3?azure:cloth,0,.222+.04*Math.sin(j*.92)-.015*j,.016+j*.046,.068,.12-j*.012,.1)
  feather.rotation.x=.8
 }
 const cape=group(body,0,.285,.104)
 const vs=[],cols=[]
 // Pleats change the silhouette and catch the key light.
 for(let k=0;k<8;k++){
  const edge=i=>[.046*(i-4),.006,.012*(i%2)]
  const hem=i=>[.059*(i-4),-.471+.012*(i%2)+.026*Math.abs(i-4),.065+.028*(i%2)]
  const a=edge(k),b=edge(k+1),c=hem(k),d=hem(k+1)
  vs.push(...a,...c,...b,...b,...c,...d)
  for(let i=0;i<6;i++)cols.push(...new T.Color(k===0||k===7?0xe0aa4a:k%2?0x1764bf:0x1258ae).toArray())
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
 mesh(cape,geo,std(0xffffff,{vertexColors:true,side:T.DoubleSide}))
 // Gilded raven badge
 const crest=group(cape,0,-.17,.055);crest.rotation.x=-.15
 box(crest,trim,0,0,0,.065,.065,.012).rotation.z=PI/4
 for(const s of [-1,1]){
  for(let j=0;j<3;j++)box(crest,trim,s*(.067-.01*j),.014-.033*j,0,.108-.021*j,.021,.013).rotation.z=s*.45
  const leg=group(hips,s*.076,0,0),knee=group(leg,0,-.179,0)
  taper(leg,dark,-.105,.071,.054,.21)
  gem(knee,steel,0,0,-.027,.126,.12,.125)
  taper(knee,hide,-.11,.057,.047,.18)
  taper(knee,trim,-.054,.059,.059,.015)
  box(knee,hide,0,-.188,-.029,.108,.078,.165)
  legs.push({leg,knee,s})
  const arm=group(body,s*.186,.241,0),elbow=group(arm,0,-.154,0)
  gem(arm,steel,0,-.019,0,.175,.167,.216)
  taper(arm,trim,-.055,.091,.085,.029,1.1)
  taper(arm,azure,-.113,.064,.046,.112)
  taper(elbow,mail,-.058,.048,.06,.119)
  taper(elbow,trim,-.116,.061,.061,.016)
  gem(elbow,hide,0,-.155,-.012,.106,.128,.113)
  arms.push({arm,elbow,s})
 }
 const shade=mesh(root,new T.CircleGeometry(.226,16),flat(0x1a2020,{opacity:.35,transparent:true,depthWrite:false}),0,.012,0)
 shade.rotation.x=-PI/2
 return {root,hips,body,head,cape,legs,arms,shade}
}
const hero=officerModel()
function pose(a,dt){
 const {hips,body,head,cape,legs,arms}=hero,t=a.clock,k=a.phase
 const w=a.move,run=clamp((a.speed-FIELD.walk)/1.65,0,1),step=Math.sin(k)*w
 const state=G.mode==='win'?'Victory':a.clock<a.until?a.action:w<.07?'Idle':run>.35?'Run':'Walk'
 a.state=state
 const gesture=state==='Victory'?1:state==='Command'||state==='Interact'?Math.sin(clamp((a.until-t)/.72,0,1)*PI):0
 const smooth=dt?1-Math.exp(-16*dt):1
 hips.position.y=.405+.008*Math.sin(t*3)+(.035+.016*run)*w*Math.sin(k)**2
 body.rotation.x=-w*(.08+.19*run)-(state==='Interact'?.23*gesture:0)
 body.rotation.y=.13*step
 head.rotation.y=-.105*step+.06*Math.sin(t*1.9)
 cape.rotation.x=-.065-w*(.42+.22*run)-(.045+.08*w)*Math.sin(k*2+t*2.2)
 cape.rotation.z=.05*Math.sin(t*3.1)+.05*step
 for(const {leg,knee,s} of legs){
  const lift=Math.max(0,Math.cos(k)*s)*w
  leg.rotation.x=step*s*(.57+run*.21)+.36*lift
  knee.rotation.x=-.065-lift*(.79+run*.51)
 }
 for(const {arm,elbow,s} of arms){
  const signal=s===1||state==='Victory'?gesture:0
  arm.rotation.x+=smooth*(-s*step*(.49+.34*run)+signal*(state==='Victory'?2.65:1.46)-arm.rotation.x)
  arm.rotation.z+=smooth*(s*(.13+(state==='Board'?.62:0)+signal*.22)-arm.rotation.z)
  elbow.rotation.x=.19+.52*w+.13*Math.sin(t*2)*(.5-w)
 }
}
