import { bridgeAt } from '../core/collision.js';
import { maps } from '../config/maps.js';
import { chapters, mission } from '../config/chapters.js';
import { cursorReleased } from '../input/mouse-look.js';
import { canBoard, departure } from '../actor/boarding.js';
import { PORT } from '../config/levels.js';
import { fieldRules } from '../config/rules.js';
import { viewOptions } from '../core/controls.js';
import { distance,river,riverWidth } from '../core/math.js';
import { game } from '../core/state.js';
import { canStrike, troops } from '../strategy/orders.js';
import { nearestAlly, quickPair } from '../strategy/quick.js';
import { $ } from './dom.js';
import { fieldLessonUI, lessonActive } from './lesson.js';
import { renderChart } from './minimap.js';
import { change, eta } from './projection.js';

function fieldHud() {
  const a = game.actor,
    b = game.ship,
    port = game.nodes[PORT],
    easy = game.level === 1;
  const q = nearestAlly(a),
    [p, t] = quickPair();
  const owned = b.team === 1;
  const nearGate =
    !game.used && !easy && b.x > -5 && (b.x < 0 || (game.patrol !== null && game.patrol < 0));
  const post = game.nodes.slice(9).find((o) => !o.fired);
  const dest=a.lock||b;
  const bearing = Math.atan2(dest.x - a.x, a.z - dest.z) - a.yaw;
  $('bearing').style.transform = 'rotate(' + bearing + 'rad)';
  change($('bearing'), '↑');
  change(
    $('destination'),
    dest.name + (dest.n !== undefined && dest.team === 1 ? ' · ' + Math.floor(dest.n) + ' 人' : ''),
  );
  change($('range'), distance(a, dest).toFixed(1));
  const title=game.arrived?'最后攻势 · 守住船体':'绞盘船护航';
  const detail=game.arrived?'坚守 '+Math.ceil(game.delivery)+' 秒':'约 '+eta(15)+' 秒抵港 · 抵港后坚守 20 秒';
  change($('phase'),'船体 '+b.hp+'/30　驻军 '+b.n+' 人');
  const heading=maps[game.level] && game.mode==='ready' ? maps[game.level].name+' · '+chapters[game.level].name : title;
  if ($('quest').textContent !== heading)
    $('quest').animate(
      [
        {
          opacity: 0.3,
        },
        {
          opacity: 1,
        },
      ],
      {
        duration: 360,
      },
    );
  change($('quest'), heading);
  change($('brief'),detail);

  change(
    $('role'),
    a.deck ? '甲板指挥官　·　' + b.n + ' 人' : '前线指挥官　·　' + (bridgeAt(a.x,a.z)?'桥面':Math.abs(a.z-river(a.x))<riverWidth(a.x)?'河床':a.bank>0?'南岸':'北岸'),
  );
  change(
    $('reserve'),
    cursorReleased()
      ? '鼠标已释放 · 单击画面或按 WASD 继续转镜'
      : a.lock
        ? '已锁定 · 左键攻击 · C 换敌'
        : (a.deck ? 'F 离船 · 中键锁敌' : '左键攻击 · 中键锁敌') +
          (viewOptions.follow ? ' · V 跟随视角' : ' · V 自由视角'),
  );
  const local = game.nodes
    .filter((o) => !o.off && !o.fired && o !== b && distance(a, o) < 3.25)
    .sort((l, r) => distance(a, l) - distance(a, r))[0];
  change(
    $('nearby'),
    !a.deck && local
      ? local.name +
          ' · ' +
          ['中立', '友军', '敌军'][local.team] +
          ' ' +
          Math.floor(local.n) +
          ' 人' +
          (distance(a, local) <= fieldRules.reach && !easy ? ' · 前线' : '')
      : a.deck
        ? '绞盘船 ' +
          b.n +
          ' 人　·　' +
          (game.patrol === null ? '无追艇' : '追艇相距 ' + Math.max(0, b.x - game.patrol).toFixed(1))
        : q
          ? q.name + ' ' + Math.floor(q.n) + ' 人　·　距船 ' + distance(a, b).toFixed(1)
          : '附近无友军　·　距船 ' + distance(a, b).toFixed(1),
  );
  let msg = easy && !a.seenMap ? '移动鼠标观察　·　Tab 战术地图' : '';
  if (a.deck) {
    const out = departure(a);
    msg = out ? 'F　离船　·　' + (out.bank > 0 ? '南岸' : '北岸') : '靠近岸边即可离船';
  } else if (canBoard()) msg = 'F　登上绞盘船';
  else if (!owned) msg = easy ? '滚轮拉远或 Tab 打开战术地图' : 'Q　就近调兵　 /　Tab　全局指挥';
  else if (!easy) msg = '移动鼠标环顾　·　Shift 奔跑';
  if(maps[game.level] && game.mode==='ready') msg='滚轮拉远或 Tab 调兵 · '+maps[game.level].hint;
  if(game.war?.plan && !game.arrived) msg = game.war.plan.from.name+' → '+game.war.plan.to.name+' · '+Math.ceil(game.war.nextRaid-game.time)+' 秒后反攻';
  if(game.arrived)msg='最后攻势 · '+Math.ceil(game.delivery)+' 秒 · 蓝卫 '+game.allies.filter(o=>o.hp).length+' 名';
  if (a.transfer) msg = '正在转移';
  if (game.mode === 'win') msg = '蓝湾港 · 交付完成';
  $('prompt').classList.toggle('live', !a.deck && !a.lock && msg.startsWith('F'));
  change($('prompt'), msg);
  const evt =
    game.mode === 'win'
      ? '蓝湾港接收器械 · 交付成功'
      : game.time < game.until && game.mode === 'play'
        ? game.notice
        : '';
  $('event').style.opacity = evt ? '1' : '0';
  if (evt) change($('event'), evt);
  for (const id of ['fast', 'fieldGate', 'fieldRush', 'fieldStrike']) $(id).hidden = easy;
  change($('quick'), p && troops(p) ? p.name + ' → ' + t.name : '无可调部队');
  $('fast').disabled = !p || !troops(p) || !!a.transfer;
  $('fieldGate').disabled = game.used || game.arrived;
  $('fieldGate').classList.toggle('lit', nearGate);
  change(
    $('fieldGate').lastElementChild,
    game.gate > 0
      ? '闭闸 ' + Math.ceil(game.gate) + 's'
      : game.used
        ? '河闸已用'
        : game.arrived
          ? '已抵港'
          : '远程落闸',
  );
  $('fieldRush').disabled = game.skill > 0;
  change(
    $('fieldRush').lastElementChild,
    game.boost
      ? '急行 ' + Math.ceil(game.boost) + 's'
      : game.skill
        ? '冷却 ' + Math.ceil(game.skill) + 's'
        : '急行令',
  );
  $('fieldStrike').disabled = !canStrike();
  $('fieldStrike').classList.toggle('lit', canStrike());
  change($('fieldStrike').lastElementChild, game.strike ? '破阵已用' : owned ? '破阵 ×1' : '夺船解锁');
  renderChart(a, b);
  fieldLessonUI();
  if (easy && lessonActive() && !a.deck && !a.transfer && !game.arrived) {
    $('prompt').classList.remove('live');
    change($('prompt'), a.held ? '红圈亮起时，后退避开巨人' : 'WASD 移动　·　左键挥剑　·　中键锁敌');
  }
  if (a.lock)
    change(
      $('prompt'),
      a.lock.wind ? '敌人蓄力　·　向后撤出红圈' : '锁定 ' + a.lock.name + '　·　左键攻击　·　C 换敌',
    );
  else if (a.deck && !a.transfer) change($('prompt'), '移动鼠标转镜　·　中键锁敌　·　C 换敌　·　F 离船');
}

export { fieldHud };
