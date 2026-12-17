// 只读取实际战局。军令不会强制暂停、修改寻路、发兵或更改胜负条件。
import { game } from '../core/state.js';
import { SHIP } from '../config/levels.js';
import { combatRules } from '../config/rules.js';
import { canDispatch, troops } from './orders.js';
import { canBoard } from '../actor/boarding.js';
import { chosen } from './tactics.js';

export function lessonPlan() {
  const { actor: a, ship: b, escort, arrived, map, time, selected } = game;
  const unit = chosen();
  const pending = game.armies.filter((m) => !m.done && m.team === 1 && !m.auto && m.to === SHIP && m.n);
  const marching = pending.reduce((n, m) => n + m.n, 0);
  const nearPort = b.x >= 9;
  const guards = b.n;
  const sources = game.towns.filter((p) => canDispatch(p) && troops(p) > 0);
  const source = sources.sort((p, q) => Math.abs(p.x - b.x) - Math.abs(q.x - b.x))[0];
  const from = selected.map((id) => game.nodes[id]).filter((p) => canDispatch(p) && troops(p) > 0);
  const available = from.reduce((n, p) => n + troops(p), 0);
  const first = !escort.waves;
  const phase = arrived
    ? 5
    : first
      ? map || a.seenMap || marching
        ? 2
        : 1
      : b.x >= -6 || escort.waves >= 2
        ? 4
        : 3;
  const finalTime = Math.ceil(game.delivery);
  const urgent = arrived || !!game.relief;
  const role = '河卫队长 · 罗兰';
  const power = guards ? combatRules.shipPower + Math.min(2, Math.floor(guards / 15)) : 0;
  const report = guards
    ? '驻军 ' + guards + ' 人 · 每轮反击 ' + power + ' 点'
    : '驻军耗尽 · 船体直接承伤';
  function note(title, tip, key, action, options = {}) {
    return {
      step: phase,
      title,
      tip,
      key,
      action,
      role,
      report,
      urgent,
      target: null,
      path: [],
      ...options,
    };
  }
  const next = () =>
    note(
      '展开战术地图',
      '岸上的蓝旗能募集新兵，船上却没有补员。把守军调到绞盘船上。',
      'Tab',
      '打开战术地图',
    );
  const relief = game.relief && time - game.relief.at < 3.5;
  const warning = relief ? '蓝卫巨人已赶到两岸，替我们拦敌。' : '';
  const defend = '坚守蓝湾港';
  const title = arrived ? defend : relief ? '蓝卫驰援' : nearPort ? '整军迎战' : '南岸接防';
  const shipAction = '点绞盘船的金框';
  const flag = source?.name;
  const goToShip = map && (unit || from.length);
  const watch = arrived
    ? '号角已响，守住船体就能升起铁索。无需占领港口。'
    : nearPort
      ? '号角一响，巨人就会从两岸赶来。趁船还在河上，提前增兵。'
      : '再调一队卫兵上船。他们会替船工抵挡巨人的重击。';

  if (game.mode === 'win') return note('铁索升起', '港口已封住水道，河谷的百姓安全了。', '', '护航成功');
  if (game.mode === 'loss') return note('绞盘船沉没', '下次提前从岸上派兵支援。', '', '护航失败');
  if (map && selected.length && !from.length) {
    return note(
      '等候补员',
      '这面旗下还凑不出一支队伍。按 Esc 取消选择，换一座蓝旗据点。',
      'Esc',
      '取消选择',
    );
  }
  if (goToShip && unit?.to !== SHIP) {
    const count = unit ? unit.n : available;
    return note(
      unit ? '改令驰援' : '增援绞盘船',
      (unit ? '第 ' + (unit.id + 1) + ' 队' : from.map((p) => p.name).join('、')) +
        '的 ' +
        count +
        ' 名卫兵听候调遣。请点船旗，命他们登船。',
      '左键',
      shipAction,
      { target: SHIP, path: unit ? [] : [from[0].id, SHIP] },
    );
  }
  if (a.down && map && !arrived)
    return note(
      '倒地仍可指挥',
      '指挥官，' + Math.ceil(a.down) + ' 秒后重整旗鼓。现在仍能从战术地图调兵。',
      source ? '左键' : '待命',
      source ? '点选' + flag : '等候集结',
      { target: source?.id },
    );
  if (arrived && finalTime <= 5)
    return note(
      '铁索将起',
      '就快升起来了！只要倒数结束时船还浮在水上，我们就赢了。',
      '坚守',
      '护住绞盘船',
      { target: map ? SHIP : null },
    );
  if (marching) {
    return note(
      '援军在路上',
      '还有 ' + marching + ' 人正赶往绞盘船。留意船上的驻军人数，卫兵登船后才算到位。',
      '行军',
      '等候援军登船',
      { target: SHIP },
    );
  }
  if (relief)
    return note(
      '蓝卫驰援',
      warning + '船体只剩 ' + b.hp + ' 点，立刻调兵！',
      map ? '左键' : 'Tab',
      map ? (flag ? '点选' + flag : '查看战况') : '打开战术地图',
      { target: map ? source?.id : null },
    );
  if (time - escort.lastAt < 2.8 && !arrived) {
    return note(
      '援军登船',
      '已有 ' + escort.landed + ' 名援军登船。驻军先挡伤害，达到 15 人、30 人时，船上反击更强。',
      '✓',
      '军令已执行',
      { success: true },
    );
  }
  if (!map && first && !arrived && !nearPort) {
    if (a.deck)
      return note(
        '甲板点兵',
        '指挥官已登船。船上的卫兵不会自行补充，快向岸上要人。',
        'Tab',
        '打开战术地图',
      );
    if (game.mode === 'ready')
      return note(
        '护送绞盘船',
        '指挥官，巨人追来了！护送绞盘船到蓝湾港。抵港后守住二十秒，船工就能升起拦江铁索。',
        'Tab',
        '展开战术地图',
        { intro: true },
      );
    return next();
  }
  if (!first && phase === 3 && guards >= 8) {
    if (map)
      return note(
        '随船护卫',
        '指挥官，援兵已就位。你可以回前线亲自迎敌，也可留在战图上指挥。',
        'Tab',
        '返回前线',
        { target: SHIP },
      );
    if (a.deck)
      return note(
        '守住甲板',
        '中键锁定巨人，靠近后按住左键挥剑。看见红圈，立刻退开。',
        'Tab',
        '查看护航路线',
      );
    if (canBoard() || !a.drilled)
      return note(
        '登船随护',
        '船长为你备好了跳板。可登船迎敌，也可留在岸边护送。',
        'F',
        canBoard() ? '登上绞盘船' : '接引登船',
      );
    return note(
      '沿岸护送',
      '按住 Shift 奔跑，靠近绞盘船后按 F 登船。留在岸上也能掩护船队。',
      'Tab',
      '查看护航路线',
    );
  }
  if (!map) return note(title, watch, 'Tab', '调兵守船');
  if (!source)
    return note('守住船舷', '眼下无兵可调。用 WASD 赶到船边，近身时会自动迎战。', 'WASD', '靠近巨人');
  if (game.relief && !arrived)
    return note('保护船体', '蓝卫在岸上迎敌。驻军已经告急，请立刻派兵支援。', '左键', '点选' + flag, {
      target: source.id,
    });
  if (!first && !arrived && escort.waves >= 2 && guards >= 15) {
    return note(
      nearPort ? '备战港口' : '船阵已固',
      nearPort ? watch : '已有两队以上的援军登船。士兵会自行反击，继续留意驻军人数。',
      '守备',
      '可继续派兵上船',
      { target: SHIP },
    );
  }
  return note(
    arrived ? defend : first ? '征调守军' : title,
    first && !arrived
      ? '船上有 ' + guards + ' 名卫兵。' + flag + '可调 ' + troops(source) + ' 人，余下的留守城门。'
      : watch,
    '左键',
    '点选' + flag + '蓝旗',
    { target: source.id, path: [source.id, SHIP] },
  );
}
