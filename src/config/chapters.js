// 前三关维持教学与原有复演。后四关的时间单位均为战役秒。
export const chapters = [
  null,
  {name:'初渡', tip:'守护绞盘船，抵港坚守 20 秒'},
  {name:'拦潮', tip:'控闸、登陆与破阵'},
  {name:'双烽', tip:'争夺两岸渡口', posts:true},
  {name:'回锋', tip:'支线 · 守住西境堡', brief:'赤岩堡反扑西境堡。留兵守家，或抢先拔营。', 
    giant:9, raid:14, force:8, cap:7, bases:[4,6], priority:[0,1,2,3,8], start:[42,27,16], speed:.50},
  {name:'断援', tip:'支线 · 控制松岭堡', brief:'从北哨进军松岭堡，截断河岸增援。', 
    giant:7, raid:12, force:9, cap:8, bases:[6,4,7], priority:[6,5,8,3,1], start:[48,32,18], speed:.48},
  {name:'争渡', tip:'支线 · 夺一渡或赤岩堡', brief:'抢先拿下任一渡口。错过两渡可攻赤岩堡补救。', posts:true,
    giant:5.8, raid:10, force:10, cap:9, bases:[4,6,7], priority:[8,3,2,1,0], start:[54,36,19], speed:.53},
  {name:'合围', tip:'支线 · 石桥镇与北岸堡', brief:'保住石桥镇，并控制赤岩堡或松岭堡。后半程敌军加速。', posts:true,
    giant:5, raid:9, force:11, cap:10, bases:[6,4,7], priority:[2,3,8,6,4,1,0], start:[58,40,21], speed:.46},
];

export function objective(g) {
  const held = i => g.nodes[i].team === 1;
  switch(g.level) {
    case 4: return held(0) ? '' : '夺回西境堡';
    case 5: return held(6) ? '' : '夺取松岭堡';
    case 6: return held(9)||held(10)||held(4) ? '' : g.nodes[10].fired ? '夺取赤岩堡' : '夺一渡或赤岩堡';
    case 7: return [held(2)?'':'石桥镇',held(4)||held(6)?'':'赤岩或松岭'].filter(Boolean).join('＋');
    default: return '';
  }
}
export function mission(g) {
  if(g.arrived)return '最后攻势 · 坚守 '+Math.ceil(g.delivery)+' 秒';
  if(!g.war)return '护船抵港，坚守 20 秒';
  return objective(g)?'支线 · '+objective(g):'支线已达成 · 继续护航';
}
