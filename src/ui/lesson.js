import { canBoard } from '../actor/boarding.js';
import { livingGiants } from '../combat/giants.js';
import { PORT } from '../config/levels.js';
import { game } from '../core/state.js';
import { $ } from './dom.js';
import { change } from './projection.js';

function lessonField() {
  const [step, title, detail] = lessonStage();
  return [String(step).padStart(2, '0'), title, detail];
}

function lessonPlan() {
  const [step, title, tip, msg, path] = lessonStage();
  return {
    step,
    title,
    tip,
    msg,
    path,
  };
}

function fieldLessonUI() {
  const easy = game.level === 1,
    a = game.actor;
  $('practice').hidden = !easy;
  $('embarkKey').hidden = $('skipDeck').hidden =
    !easy || game.ship.team !== 1 || a.drilled || a.deck || a.boarded;
  $('switchMap').classList.remove('teach');
  if (!easy) return;
  const [s, title, desc, msg] = lessonStage();
  change($('embarkKey'), canBoard() ? 'F　登上绞盘船' : 'F　接引登船');
  $('switchMap').classList.toggle('teach', s === 3 || s === 4 || s === 7);
  $('practice').hidden = s === 5 || s === 6 || a.deck;
  const bar = $('lessonBar');
  if (bar.dataset.step !== String(s)) {
    bar.dataset.step = s;
    bar.innerHTML = Array.from(
      {
        length: 8,
      },
      (_, i) => '<i class="' + (i < s - 1 ? 'done' : i === s - 1 ? 'now' : '') + '"></i>',
    ).join('');
  }
  if (!a.transfer && s < 8 && !a.lock && !a.deck) change($('prompt'), msg);
}

function lessonStage(){
 const b=game.ship;
 if(game.arrived)return [8,'守住绞盘船','坚守 '+Math.ceil(game.delivery)+' 秒','敌军总攻 · 赶快给船补兵',[]];
 if(game.relief && b.hp<15)return [7,'蓝卫救援','蓝卫巨人会主动拦截敌方巨人。','蓝卫已出动 · 继续补充驻军',[]];
 if(b.x>10)return [6,'准备总攻','抵港将吹响号角，随后坚守 20 秒。','从附近蓝旗向船上增兵',[]];
 if(b.x>2)return [5,'夺港补给','占港可以就近增援，胜负只看船体。','主角可走桥，也可直接涉水',[]];
 if(b.x>-6)return [4,'中段护航','船上不能自动生产驻军。','Tab 调兵 · 靠近船按 F 登船',[]];
 if(game.orders)return [3,'掩护船队','抵港后保持船体存活 20 秒。','WASD 移动 · 地图自动迎击巨人',[]];
 if(!game.map)return [1,'保护绞盘船','船已归我方，驻军先承伤。','滚轮拉远或 Tab 打开战术地图',[]];
 return [2,'补充驻军','从西境堡拖向绞盘船。','沿金线派兵 · 驻军优先承伤',[0,8]];
}
export { fieldLessonUI, lessonField, lessonPlan };
