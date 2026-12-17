// World coordinates, links for automatic reinforcements, and local vegetation.
export const maps = {
  3:{ name:'芦湾双桥', hint:'桥头与渡口错开，派两队分别抢渡', bridges:[-6.6, 6.2], land:'#719d78', road:'#ebd998', water:'#257c83',
    trees:[0x20614d,0x418759,0x8ca84a], fields:['#87a969','#517e58','#a5bb68'],
    course:x=>1.02*Math.sin(.39*x)+.42*Math.sin(.19*x),width:x=> .27*Math.cos(.35*x),
    points:[[-15, 6.7], [-3.9, 5.6], [4.6, 6.9], [15, 5.9], [-14, -6.6], [-5.5, -6.8], [2.8, -5.5], [14, -6.9]],
    posts:[-10, 10],links:[[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 5], [1, 5], [2, 6], [3, 6]] },
  4:{ name:'赤壁独桥', hint:'西侧独桥汇集敌军，先在南桥头拦截', bridges:[-8.9], land:'#bc874f', road:'#f0c491', water:'#26647a',
    trees:[0x95492a,0xc4632d,0xde9436],fields:['#c68240','#d89b50','#965940'],
    course:x=>1.45*Math.cos(.24*x)-.23*Math.sin(.48*x),width:x=>-.24*Math.cos(.25*x),
    points:[[-14.3, 5.4], [-6.8, 6.75], [7, 5.1], [15, 4.7], [-12, -6.8], [-3.3, -4.75], [4.9, -6.85], [14, -6.4]],
    links:[[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 4], [1, 5]] },
  5:{name:'雪松三岔', hint:'北哨两侧有桥，东桥可直援松岭堡', bridges:[-11, -3, 9], land:'#b1c5c2',road:'#e4d4ae',water:'#396d93',
    trees:[0x235466,0x477373,0xc7e1de],fields:['#c4d6d3','#95adb0','#dce7e5'],
    course:x=>-1.32*Math.sin(.32*x)*Math.cos(.09*x),width:x=> .32*Math.sin(.27*x),
    points:[[-15.5, 6.65], [-7.4, 5.65], [3, 5.65], [15, 6.4], [-14.8, -5.65], [-2.9, -6.6], [6.7, -6.8], [14, -5.6]],
    links:[[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 5], [2, 5], [2, 6], [3, 7]] },
  6:{name:'金苇长滩', hint:'两桥偏东，争西渡要从南岸提前出发', bridges:[3.6, 11.6], land:'#aca756',road:'#ebca7d',water:'#26787b',
    trees:[0x8f8936,0xca982f,0x6e8536],fields:['#dac15c','#d2a046','#92803e'],
    course:x=>1.18*Math.sin(.45*x)-.44*Math.sin(.21*x),width:x=> .15+.26*Math.cos(.39*x),
    points:[[-15, 6.8], [-4.9, 5.45], [5.8, 6.4], [15, 6.4], [-13.6, -6.7], [-6, -6.35], [2.4, -5.3], [14, -6.8]],
    posts:[-10.6, 8],links:[[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [1, 6], [2, 6], [2, 7], [3, 7]] },
  7:{name:'暮色四桥', hint:'双桥夹住石桥镇，外侧两桥可绕行', bridges:[-13.6, -2.9, 5.8, 13.5], land:'#777f78',road:'#cbb18f',water:'#324e72',
    trees:[0x39445d,0x654153,0x944637],fields:['#86756d','#9b735e','#5e7067'],
    course:x=>-1.5*Math.sin(.27*x)+.23*Math.sin(.58*x),width:x=>-.24*Math.cos(.32*x),
    points:[[-15, 5.9], [-7.4, 6.8], [2.4, 5.1], [15, 6.8], [-14, -6.8], [-4.5, -5.25], [5.95, -6.8], [15, -5.1]],
    posts:[-10.3, 10],links:[[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 5], [2, 5], [2, 6], [2, 7], [3, 7]] },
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
