import { chapters, objective, mission } from '../config/chapters.js';
import { updateCompanies } from './companies.js';
import { chosen, titleFor } from '../strategy/tactics.js';
import { voyage } from '../config/rules.js';
import { PORT, SHIP } from '../config/levels.js';
import { pointer } from '../core/controls.js';
import { clamp } from '../core/math.js';
import { game } from '../core/state.js';
import { canStrike, inReach, postPreview, troops, tutorialHold } from '../strategy/orders.js';
import { $ } from './dom.js';
import { fieldHud } from './field.js';
import { lessonPlan } from './lesson.js';
import { change, contents, eta } from './projection.js';
import { ratios } from './state.js';

function updateHud() {
  const b = game.ship,
    port = game.nodes[PORT],
    clock = Math.floor(game.time);
  const pad = (x) => String(x).padStart(2, '0');
  change($('clock'), pad(Math.floor(clock / 60)) + ':' + pad(clock % 60));
  const label = game.mode === 'ready' ? (game.level === 1 ? '开始调兵' : '开始战役') : '暂停战役';
  if ($('start').textContent !== label || !$('start').childElementCount) {
    const ready = game.mode === 'ready';
    $('start').classList.toggle('primary', ready);
    contents('start', label, ready);
  }
  $('strike').hidden = game.level === 1;
  $('strike').disabled = !canStrike();
  $('strike').setAttribute('aria-pressed', String(game.aim));
  change(
    $('dInfo'),
    game.strike ? '本局已使用' : b.team !== 1 ? '夺船解锁' : game.aim ? '点击取消' : '巨人 −5 · 1 次',
  );
  if (game.level === 1) {
    let l = lessonPlan();
    change($('lesson'), l.title);
    change($('guide'), l.tip);
  }
  function skill(id, sub, active, used, fraction, txt) {
    const el = $(id);
    el.disabled = active || used;
    el.classList.toggle('active', active);
    el.classList.toggle('used', used);
    el.style.setProperty('--progress', clamp(fraction, 0, 1));
    change($(sub), txt);
  }
  skill(
    'gate',
    'gInfo',
    game.gate > 0,
    !game.gate && (game.used || game.arrived),
    game.gate / voyage.gateSeconds,
    game.gate > 0
      ? '闭闸剩余 ' + Math.ceil(game.gate) + ' 秒'
      : game.used
        ? '本局已使用'
        : game.arrived
          ? '已抵港'
          : '仅 1 次 · 持续 12 秒',
  );
  skill(
    'rush',
    'eInfo',
    game.boost > 0,
    game.skill > 0 && !game.boost,
    game.boost > 0
      ? game.boost / voyage.boostSeconds
      : game.skill > 0
        ? 1 - game.skill / (voyage.boostCooldown - voyage.boostSeconds)
        : 0,
    game.boost > 0
      ? '加速剩余 ' + Math.ceil(game.boost) + ' 秒'
      : game.skill > 0
        ? '冷却剩余 ' + Math.ceil(game.skill) + ' 秒'
        : '速度翻倍 · 6 秒',
  );
  ratios.forEach((r, i) => r.classList.toggle('pick', i === game.ratio));
  $('trail').style.width = ((b.x + 16) / 31) * 100 + '%';
  change(
    $('routeMsg'),
    game.arrived
      ? '港口坚守　' + Math.ceil(game.delivery) + ' 秒'
      : (b.team === 1 ? '我方控船' : '敌方押运') + '　·　约 ' + eta(15) + ' 秒抵港',
  );
  const urgent=game.arrived && game.mode==='play';
  $('own').classList.toggle('done',b.hp>=15);
  $('port').classList.toggle('done',b.n>0);
  change($('own').lastElementChild,b.hp+'/30');
  change($('port').lastElementChild,b.n+' 人');
  $('trail').className='tm1';
  $('deliver').classList.toggle('urgent',urgent);
  $('routeMsg').classList.toggle('urgent',urgent);
  change($('deliver'),game.mode==='win'?'护航成功':game.mode==='loss'?'船体损毁':urgent?'坚守 '+Math.ceil(game.delivery)+' 秒':'抵港后坚守 20 秒');
  if (!game.map) {
    fieldHud();
    return;
  }
  updateCompanies();
  if (game.level === 1) {
    const step = lessonPlan().step;
    change($('step'), '0' + step + ' / 08');
  }
  if (game.level > 1 && !game.selected.length && game.gate > 0 && game.blocked > 0)
    change(
      $('gInfo'),
      '拦截 ' +
        Math.min(voyage.retreatSeconds, game.blocked).toFixed(1) +
        ' / ' +
        voyage.retreatSeconds +
        ' 秒',
    );
  let hint='拖蓝旗到绞盘船补充驻军 · 船体低于 15 点时蓝卫巨人增援';
  if (!game.used && game.mode === 'play' && b.x > -5 && b.x < 0)
    hint = '按 F 远程落闸 · 早拦绞盘船，晚拦追艇';
  if (!game.used && b.x >= 0 && game.patrol !== null && game.patrol < 0)
    hint = '按 F 远程落闸 · 拦住追艇 4 秒可阻止 16 人增援';
  if (game.nodes.length > 9 && !game.selected.length) {
    const post = game.nodes.slice(9).find((p) => !p.fired);
    if (post && post.team === 2 && (eta(post.x) <= 14 || game.mode === 'ready'))
      hint = '抢占' + post.name + ' · ' + eta(post.x) + ' 秒后将出现敌方巨人';
  }
  if (game.level === 1) hint = lessonPlan().msg;
  if (game.arrived)hint='最后攻势 · 驻军优先承伤，守住绞盘船！';
  if (game.level > 1 && b.team === 1 && !game.arrived && pointer.hover === SHIP)
    hint = '从绞盘船拖向附近据点即可登陆，至少留 1 人护船';
  if (game.time < game.until) hint = game.notice;
  if (game.selected.length) {
    const n = game.selected.reduce((s, i) => s + troops(game.nodes[i]), 0);
    hint =
      '已选 ' +
      game.selected.length +
      ' 处　·　派出 ' +
      n +
      ' 人　　' +
      (pointer.hover >= 0 && !game.selected.includes(pointer.hover)
        ? '松开前往' + game.nodes[pointer.hover].name
        : '拖向目标或空地布防') +
      '　/　右键取消';
  }
  if (game.nodes[pointer.hover]?.wave && !game.nodes[pointer.hover].fired) {
    const p = game.nodes[pointer.hover];
    const dest = game.nodes[p.to].name;
    const { first, timely, count } = postPreview(p, game.selected);
    if (p.team === 1) hint = p.name + '已夺取 · ' + eta(p.x) + ' 秒后我方 ' + p.wave + ' 人增援' + dest;
    else if (!count)
      hint =
        '守军 ' + p.n + ' 人 · ' + eta(p.x) + ' 秒内抢下' + p.name + '，让 ' + p.wave + ' 人驰援' + dest;
    else
      hint =
        '最快约 ' +
        first.toFixed(1) +
        ' 秒 · 预计赶到 ' +
        timely +
        '/' +
        count +
        ' 人 · ' +
        (timely > p.n ? '可夺' + p.name : '需超过 ' + p.n + ' 名守军');
  }
  if (game.selected.includes(SHIP)) {
    const n = troops(b);
    if (!n) hint = '当前无法出兵 · 至少留 1 人护船，请增援或提高比例';
    else if (pointer.hover >= 0 && pointer.hover !== SHIP && !inReach(game.nodes[pointer.hover]))
      hint = '超出登陆范围 · 选择船边高亮的据点';
    else if (!game.nodes[pointer.hover]?.wave)
      hint = '登陆 ' + n + ' 人 · 留船 ' + (b.n - n) + ' 人　选择高亮据点 / 右键取消';
  }
  if(game.war && !game.selected.length && game.time>=game.until && !chosen() && !game.nodes[pointer.hover]?.wave && (game.arrived || game.mode==="ready" || game.war.plan))
    hint = game.mode==='ready' ? '支线 · '+chapters[game.level].brief : game.arrived ? mission(game)+' · 保护绞盘船' : '沿红线布防 · 在路上截援，或夺取正在集结的敌营';
  if (game.aim) {
    hint = '破阵 · 点击巨人或血条，扣除 5 点生命，最低留 1 点　/　Esc 取消';
  }
  const unit = chosen();
  if (unit && !urgent && game.time >= game.until)
    hint = (unit.id+1)+'队 · '+titleFor(unit)+'　点空地驻守 / 巨人迎击 / 船港进驻 · 右键取消';
  if (game.actor.down) hint = '阵亡 · ' + Math.ceil(game.actor.down) + ' 秒后重新集结，仍可指挥';
  $('tip').classList.toggle(
    'focus',
    game.aim || !!unit || game.selected.length > 0 || urgent || game.time < game.until,
  );
  change($('tip'), hint);
}

export { updateHud };
