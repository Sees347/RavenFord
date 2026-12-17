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

function lessonStage() {
  const a = game.actor,
    b = game.ship,
    port = game.nodes[PORT],
    enemy = livingGiants().find((g) => !g.home);
  if (!a.seenMap && b.team !== 1) {
    if (!a.walked && !game.hits && enemy)
      return [
        1,
        '击退河岸巨人',
        '按 W 靠近前方巨人，按住左键挥剑。',
        '移动鼠标转镜　·　滚轮拉远进入地图　·　中键锁敌',
        [],
      ];
    if (enemy)
      return [
        2,
        '协助友军作战',
        '攻击距离 2.2，红圈蓄力时后退。',
        '左键连击　·　每次 2 点伤害　·　Tab 随时调兵',
        [],
      ];
    return [3, '打开战术地图', '士兵会自动推进，截船由你下令。', '滚轮拉远或 Tab 打开战术地图', []];
  }
  if (b.team !== 1) {
    const src = game.nodes[0].n >= game.nodes[1].n ? 0 : 1;
    if (game.armies.some((t) => t.to === 8))
      return [4, '等待船旗变蓝', '部队正向绞盘船进发。', '守军耗尽后，多余兵力将接管船只。', []];
    return [
      4,
      '截获绞盘船',
      '从' + game.nodes[src].name + '拖到船，派出一半兵力。',
      '沿金线派兵　·　兵力须超过船上守军',
      [src, 8],
    ];
  }
  if (a.deck && !a.looked && !game.map)
    return [5, '巡视甲板', '移动鼠标环顾，滚轮调远近。', '中键锁定巨人　·　C 换敌　·　F 离船', []];
  if (port.team !== 1) {
    if (game.armies.some((t) => t.to === 3) || port.progress)
      return [
        7,
        '支援蓝湾港',
        '清理守卫巨人，士兵进驻 3 秒即占领。',
        '可继续派兵增援　·　抵港须同时控制船与港',
        [],
      ];
    return [
      6,
      '合兵夺港',
      '从西境堡拖过南哨，松开在蓝湾港。',
      game.map
        ? '划过两处蓝旗合兵　·　消灭守卫后占领蓝湾港'
        : a.deck
          ? 'Tab　打开地图调兵　·　F 离船'
          : 'Tab　调兵夺港　·　F 可选登船',
      [0, 1, 3],
    ];
  }
  return [
    8,
    '护送入港',
    '船与港都已夺下，护航至终点。',
    a.deck ? 'F 离船　·　移动鼠标转镜' : 'F 可选登船　·　无需登船也能完成护送',
    [],
  ];
}

export { fieldLessonUI, lessonField, lessonPlan };
