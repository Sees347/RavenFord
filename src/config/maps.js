// World coordinates, links for automatic reinforcements, and local vegetation.
export const maps = {
  3:{ name:'芦湾双渡', hint:'先守近渡，再从石桥镇赶往东渡', land:'#719d78', road:'#ebd998', water:'#257c83',
    trees:[0x20614d,0x418759,0x8ca84a], fields:['#87a969','#517e58','#a5bb68'],
    course:x=>1.26*Math.sin(.365*x), width:x=>.39*Math.sin(.23*x)**2,
    points:[[-15.4,6.3],[-4.6,4.65],[5.9,6.8],[15,4.3],[-15,-5.55],[-6.7,-6.6],[3.3,-4.9],[14,-6.45]],
    posts:[-9.3,9.1], links:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,5],[2,6],[3,7]] },
  4:{ name:'赤壁回湾', hint:'赤岩堡直逼西境堡，西岸先留守军', land:'#bc874f', road:'#f0c491', water:'#26647a',
    trees:[0x95492a,0xc4632d,0xde9436],fields:['#c68240','#d89b50','#965940'],
    course:x=>1.54*Math.sin(.234*x),width:x=>-.22*Math.sin(.33*x)**2,
    points:[[-14.4,5.25],[-7.7,4.55],[3.7,6.4],[15,4.65],[-12.5,-6.15],[-2.9,-6.55],[6.7,-4.6],[15.6,-5.8]],
    links:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,4],[2,5],[3,7]] },
  5:{name:'雪松隘口',hint:'北哨与松岭堡相邻，沿北岸截断增援',land:'#b1c5c2',road:'#e4d4ae',water:'#396d93',
    trees:[0x235466,0x477373,0xc7e1de],fields:['#c4d6d3','#95adb0','#dce7e5'],
    course:x=>-1.34*Math.sin(.294*x),width:x=>.38*Math.sin(.31*x)**2,
    points:[[-15.5,5.25],[-5.3,6.8],[6.5,4.5],[15,6.4],[-14,-6.4],[-3.45,-4.35],[3.5,-6.5],[12,-5.65]],
    links:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[1,5],[2,6],[3,7]] },
  6:{name:'金苇长滩',hint:'西渡更早发兵，东渡靠近河闸',land:'#aca756',road:'#ebca7d',water:'#26787b',
    trees:[0x8f8936,0xca982f,0x6e8536],fields:['#dac15c','#d2a046','#92803e'],
    course:x=>1.24*Math.sin(.48*x)+.31*Math.sin(.22*x),width:x=>.46*Math.sin(.27*x)**2,
    points:[[-16,5.85],[-5.7,5.1],[2.85,6.6],[15,6.1],[-14,-6.6],[-5,-6.7],[2,-4.7],[13.65,-5.5]],
    posts:[-11.1,7.25],links:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,5],[2,7],[3,7]] },
  7:{name:'暮色铁峡',hint:'两条北岸援路汇向石桥镇，先拔掉一座敌堡',land:'#777f78',road:'#cbb18f',water:'#324e72',
    trees:[0x39445d,0x654153,0x944637],fields:['#86756d','#9b735e','#5e7067'],
    course:x=>-1.54*Math.sin(.26*x)*Math.cos(.107*x),width:x=>-.27*Math.sin(.25*x)**2,
    points:[[-15,6.7],[-8.2,6.45],[3.65,4.75],[15,5.65],[-12,-5.8],[-4.4,-4.45],[6.4,-6.7],[15.5,-5]],
    posts:[-10.9,10.85],links:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,4],[2,5],[2,6],[2,7],[3,7]] },
};
export const oldRiver=x=>.95*Math.sin((x+1.4)*.33)-.38*Math.cos(x*.6);
export function channel(level,x){return maps[level]?.course(x)??oldRiver(x)}
export function widthAt(level,x){
  return maps[level] ? 1.82+maps[level].width(x) : 1.72+.14*Math.cos(x*.44)+.19*Math.sin(x*.9);
}
export function linksFor(level,i,defaults) {
  const links=maps[level]?.links;
  return links ? links.filter(e=>e.includes(i)).map(([a,b])=>a===i?b:a) : defaults[i];
}
