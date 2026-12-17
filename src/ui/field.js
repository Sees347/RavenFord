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
import { fieldLessonUI, lessonField } from './lesson.js';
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
  const dest =
    a.lock ||
    (easy && owned && !a.drilled && !a.deck ? b : owned && (a.deck || port.team !== 1) ? port : b);
  const bearing = Math.atan2(dest.x - a.x, a.z - dest.z) - a.yaw;
  $('bearing').style.transform = 'rotate(' + bearing + 'rad)';
  change($('bearing'), '↑');
  change(
    $('destination'),
    dest.name + (dest.n !== undefined && dest.team === 1 ? ' · ' + Math.floor(dest.n) + ' 人' : ''),
  );
  change($('range'), distance(a, dest).toFixed(1));
  const [step, title, detail] = easy
    ? lessonField(a, b, port)
    : [
        owned ? '控制器械' : '截获器械',
        !owned ? '夺取绞盘船' : port.team !== 1 ? '攻占蓝湾港' : '守住船与港',
        game.arrived
          ? '交付剩余 ' + Math.ceil(game.delivery) + ' 秒'
          : game.gate > 0
            ? '闭闸 ' +
              Math.ceil(game.gate) +
              ' 秒 · ' +
              (game.gateHit === '未拦到船' ? '等待拦截' : game.gateHit)
            : nearGate
              ? b.x < 0
                ? 'H 远程落闸 · 早截船，晚拦追艇'
                : '按 H 落闸 · 拦截追艇 4 秒'
              : post && eta(post.x) < 14
                ? post.name + ' ' + eta(post.x) + ' 秒后' + (post.team === 1 ? '派出援军' : '出现巨人')
                : game.mode === 'ready'
                  ? '按 Tab 调兵或按 Q 就近派兵'
                  : owned
                    ? '约 ' + eta(15) + ' 秒抵港 · 持续增援'
                    : 'Tab 打开地图 · 拖线截船',
      ];
  change(
    $('phase'),
    easy
      ? '初渡指引　' + step + ' / 08'
      : step +
          '　·　' +
          (game.mode === 'ready'
            ? '待命'
            : game.arrived
              ? '抵港'
              : '第 ' + Math.floor(game.time) + ' 秒'),
  );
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
  change($('brief'), game.war ? mission(game) : detail);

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
  if(game.war?.plan) msg = game.war.plan.from.name+' → '+game.war.plan.to.name+' · '+Math.ceil(game.war.nextRaid-game.time)+' 秒后反攻';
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
  if (a.lock)
    change(
      $('prompt'),
      a.lock.wind ? '敌人蓄力　·　向后撤出红圈' : '锁定 ' + a.lock.name + '　·　左键攻击　·　C 换敌',
    );
  else if (a.deck && !a.transfer) change($('prompt'), '移动鼠标转镜　·　中键锁敌　·　C 换敌　·　F 离船');
}

export { fieldHud };
