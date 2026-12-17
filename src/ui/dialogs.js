import { maps } from '../config/maps.js';
import { chapters, mission } from '../config/chapters.js';
import { syncMouseLook } from '../input/mouse-look.js';
import { frameClock } from '../app/clock.js';
import { quietBattle, resetAudio, sound, startMusic } from '../audio/mixer.js';
import { PORT, chapterNames } from '../config/levels.js';
import { clearKeys, clearSelection } from '../core/controls.js';
import { initField } from '../core/session.js';
import { game, resetState } from '../core/state.js';
import { flares } from '../render/effects.js';
import { renderWorld } from '../render/frame.js';

import { landscapes, moving, setLandscape } from '../render/world.js';
import { tutorialHold } from '../strategy/orders.js';
import { $ } from './dom.js';
import { updateHud } from './hud.js';
import { lessonPlan } from './lesson.js';
import { change, contents, eta } from './projection.js';
import { drawRoutes } from './routes.js';
import { panels } from './state.js';
import { switchView } from './view.js';

// The title opens the chapter switcher. Opening a menu freezes the simulation.
const tabs = [...document.querySelectorAll('.chapters button')];

const starsKey='ravenford.seven.v43.stars';
let best={};
try { const data=JSON.parse(localStorage.getItem(starsKey)); if(data && typeof data==='object') best=data; } catch {}
function refreshStars(){
  tabs.forEach((btn,i)=>{
    const n=Math.min(3,Math.max(0,Number(best[i+1])||0));
    btn.dataset.stars='★'.repeat(n)+'☆'.repeat(3-n);
    if(maps[i+1]) btn.querySelector('small').textContent=maps[i+1].name;
    btn.title=chapters[i+1].tip+' · 交付、耐久至少24、亲自命中巨人各一星';
  });
}
refreshStars();
function menu(open, resume = true) {
  if (panels.menuOpen === open) return;
  panels.menuOpen = open;
  syncMouseLook();
  $('chapters').hidden = !open;
  $('brand').setAttribute('aria-expanded', String(open));
  clearSelection();
  clearKeys();
  if (open) {
    quietBattle();
    sound('page');
  } else {
    frameClock.last = performance.now();
    if (resume && game.mode === 'play') startMusic();
  }
}

function show(kind, title, txt, main, alt = '') {
  menu(false, false);
  clearSelection();
  clearKeys();
  panels.dialog = true;
  syncMouseLook();
  panels.panelKind = kind;
  if (kind !== 'win' && kind !== 'loss') quietBattle();
  if (kind === 'manual') sound('page');
  $('shade').hidden = false;
  $('app').querySelector('.dialog').dataset.kind = kind;
  for (const sel of ['header', 'footer', '#game']) document.querySelector(sel).inert = true;
  change(
    $('en'),
    {
      pause: 'CAMPAIGN PAUSED',
      manual: 'FIELD MANUAL',
      reset: 'RESET CAMPAIGN',
      switch: 'SELECT CHAPTER',
      win: 'VICTORY',
      loss: 'DEFEAT',
    }[kind],
  );
  change($('title'), title);
  $('detail').innerHTML = txt;
  contents('ok', main, true);
  change($('again'), alt);
  $('again').hidden = !alt;
  $('ok').focus({
    preventScroll: true,
  });
}

function close() {
  frameClock.last = performance.now();
  panels.dialog = false;
  syncMouseLook(panels.panelKind === 'pause');
  panels.panelKind = '';
  panels.pending = 0;
  panels.backTo = '';
  $('shade').hidden = true;
  for (const sel of ['header', 'footer', '#game']) document.querySelector(sel).inert = false;
  if (game.mode === 'play') startMusic();
}

function applyChapter() {
  switchView(false, true);
  const easy = game.level === 1;
  document.body.dataset.chapter = String(game.level);
  tabs.forEach((el, i) => el.setAttribute('aria-pressed', String(i + 1 === game.level)));
  $('tactics').hidden = easy;
  $('coach').hidden = !easy;
  change($('mid'), easy ? '南哨' : '河闸');
  change($('gameTitle'), '渡鸦河 · ' + chapterNames[game.level]);
  $('brand').title = '第 ' + game.level + ' 关 · ' + chapterNames[game.level] + '　点击切换关卡';
}

function reset(level = game.level) {
  menu(false, false);
  clearSelection();
  frameClock.accum = 0;
  resetAudio();
  for (const { label } of moving.values()) label.remove();
  moving.clear();
  resetState(level);
  setLandscape();
  initField(landscapes[level-1].stems);
  flares.length = 0;
  close();
  applyChapter();

  renderWorld(0);
  drawRoutes();
  updateHud();
}

function choose(level) {
  menu(false, false);
  if (level === game.level) {
    if (game.mode === 'play') startMusic();
    return;
  }
  if (game.mode === 'play') {
    panels.pending = level;
    show(
      'switch',
      '切换关卡？',
      '切换到第 ' +
        level +
        ' 关「' +
        chapterNames[level] +
        '」会结束当前战局。<p>按 Esc 取消并返回本关。</p>',
      '切换关卡',
      '留在本关',
    );
  } else reset(level);
}

function resetPrompt() {
  if (panels.panelKind === 'reset') return;
  panels.backTo = panels.panelKind;
  show(
    'reset',
    '重新开始？',
    '本局进度将清空，所有据点和技能将回到初始状态。<p>按 Esc 可取消并返回原界面。</p>',
    '确认重开',
    '取消',
  );
}

function shortcuts() {
  return (
    '<div class="keys rule">' +
    (game.level === 1
      ? '拖线出兵　　划过友军合兵'
      : (game.map ? '<kbd>X</kbd> ' : '<kbd>Q</kbd> ') +
        (game.map ? '出兵比例' : '就近调兵') +
        '　<kbd>H</kbd> 远程落闸　<kbd>' + (game.map ? 'T' : 'E') + '</kbd> 急行令　<kbd>G</kbd> 破阵') +
    '　Tab 前线 / 地图</div>'
  );
}

function pause() {
  if (panels.dialog) return;
  const own = game.ship.team === 1,
    port = game.nodes[PORT].team === 1;
  const task = own
    ? port
      ? '守住船与港'
      : '尚需夺取蓝湾港'
    : port
      ? '尚需截获绞盘船'
      : '尚需夺取船与港';
  const post = game.nodes.slice(9).find((p) => !p.fired);
  const tip = tutorialHold()
    ? lessonPlan().tip
    : game.arrived
      ? '在交付倒计时结束前，同时控制船与港。'
      : game.level === 1
        ? lessonPlan().tip
        : post
          ? post.name +
            '将在约 ' +
            eta(post.x) +
            ' 秒后派出 ' +
            (post.team === 1 ? post.wave + ' 人增援' + game.nodes[post.to].name : '截击或守卫巨人') +
            '。'
          : game.used
            ? '岸上据点会自行补兵，船上的护卫需要你派兵增援。'
            : '等绞盘船通过河闸，再拦住追艇 4 秒，可阻止敌方增援。';
  const status =
    (own ? '我方控船' : '敌方押运') +
    '　/　' +
    task +
    '　/　' +
    (game.arrived
      ? '交付剩余 ' + Math.ceil(game.delivery) + ' 秒'
      : tutorialHold()
        ? '教学停泊'
        : '约 ' + eta(15) + ' 秒抵港');
  show(
    'pause',
    '战局暂停',
    '<b>' + status + '</b><p>' + (game.war ? mission(game)+' · '+chapters[game.level].brief : tip) + '</p>' + shortcuts() + '<p>当前战局计时已停止，按空格继续。</p>',
    '继续战役',
    '重新开始',
  );
}

function help() {
  const easy = game.level === 1;
  const cards = [
    [
      '指挥官',
      'WASD 移动，Shift 奔跑，移动鼠标转镜，滚轮拉远至战术地图，向前滚返回。<br>中键锁敌，C 换敌，V 切换视角，Esc 释放鼠标。',
    ],
    [
      '近身攻击',
      '按住左键挥剑，每击 2 点，最多击中两个巨人。<br>红圈亮起时后退。阵亡后可指挥，5 秒后集结。',
    ],
    ['地图指挥官', 'A / D 左右移动，按住 Shift 奔跑。近身自动迎击巨人，不追击。<br>自动命中不计入亲自命中星。Tab 也能切换视角。'],
    ['出兵与合围', 'Tab 打开实时地图，从蓝旗拖向目标。<br>划过蓝旗合兵，拖到空地设岸防旗。'],
    ['小队改令', '地图点兵数或 Q / E 切队，再点地面驻守、点巨人迎击。<br>点船或据点进驻，右键或 Esc 取消选择。'],
    ['推进与驻守', '右键点击蓝旗切换驻守。自动部队消耗驻军。<br>手动派兵后，该据点暂停自动推进 5 秒。'],
    ['占领地区', '小队会主动围攻巨人。清理守卫后，<br>至少一名士兵进驻 3 秒才能占领。'],
    ['绞盘船', '派出超过守军的人数截船。靠近蓝船按 F 登离。<br>船体 30 点，守军耗尽后巨人会破坏船体。'],
    [
      '交付蓝湾港',
      '抵港时同时控制船与港。失去其一有 18 秒夺回。<br>不强制登船，船上不增兵，记得从岸上增援。',
    ],
    easy
      ? ['甲板试练', '独立试练保留剑盾连斩，不影响战局。<br>正式战役按左键迎击巨人。']
      : ['急行令与破阵', '前线 E、地图 T 加速 6 秒。控船后 G 点击巨人，<br>扣 5 点生命，至少留 1 点。每局一次。'],
  ];
  if (!easy)
    cards.push(
      ['落闸与追艇', 'H 远程闭闸 12 秒。可挡船，或等船过闸后<br>再挡追艇 4 秒，阻止敌方增援 16 人。'],
      ['指挥与增援', '前线 Q 快捷派兵，地图 X 切换出兵比例。<br>从船拖向圈内据点即可登陆，至少留一人。'],
    );
  if (game.nodes.length > 9)
    cards.push([
      '东西渡口',
      '船经过时，西渡援船 16 人，东渡援港 24 人。<br>若为红方控制，则出现截击或守卫巨人。',
    ]);
    cards.unshift(['桥梁与河床','指挥官和巨人能直接走过河床。步兵自动绕桥，登船时先到船旁岸边。<br>旗名下的细条显示补兵进度。红方以同级蓝旗 70% 的速度补兵并自动出击。']);
  if(game.war) cards.unshift(
    ['本关交付',chapters[game.level].brief+'<br>抵港后仍须同时控制船与港。'],
    ['敌营反攻','红线提前 4 秒标出反攻目标。拖兵到路上拦截。<br>占领发兵营地可取消集结，减缓巨人增援。']);
  const body = cards
    .map(
      ([title, desc], i) =>
        '<div><b><em>' + String(i + 1).padStart(2, '0') + '</em>' + title + '</b>' + desc + '</div>',
    )
    .join('');
  show(
    'manual',
    '截船与夺港',
    '<div class="manual">' +
      body +
      '</div><div class="keys rule">' +
      (easy ? '' : 'H　远程落闸　 /　') +
      'Tab　切换视角　 /　 M　静音　 /　 空格　开始或暂停　 /　 R　重开确认</div><div class="credits">第二关配乐 · <a href="https://incompetech.com/music/royalty-free/index.html?Search=Search&amp;isrc=USUAN1100884" target="_blank" rel="noopener noreferrer">Crusade</a> — Kevin MacLeod (incompetech.com) · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · 已剪辑、调音及转码</div>',
    '明白了',
  );
}

function result() {
  const win = game.mode === 'win',
    next = win && game.level < tabs.length;
  const stars=win ? 1+Number(game.ship.hp>=24)+Number(game.hits>0) : 0;
  if(win){
    best[game.level]=Math.max(best[game.level]||0,stars);
    refreshStars();
    try {localStorage.setItem(starsKey,JSON.stringify(best));}catch{}
  }
  const row = [
    ['首次夺船', game.seized === null ? '未夺船' : game.seized.toFixed(1) + ' 秒'],
    game.level === 1 ? ['出兵次数', game.orders + ' 次'] : ['落闸结果', game.gateHit],
    ['船只易手', game.changes + ' 次'],
    ['战局用时', game.time.toFixed(1) + ' 秒'],
  ];
  const stats =
    '<div class="stats">' +
    row.map(([label, v]) => '<div>' + label + '<strong>' + v + '</strong></div>').join('') +
    '</div>';
  const tips = win
    ? [
        '',
        '下一关按 H 远程落闸。夺船后可以登陆，也可按 G 破阵。',
        '下一关争夺两座渡口，船经过时，守方将派出援军。',
        '下一关敌营开始集结反攻。赤岩堡集结时，可在西境堡前插旗截援。',
        '下一关北哨已归我方，趁敌军集结抢下松岭堡。',
        '下一关尽早抢渡。若两渡都错过，可改攻赤岩堡。',
        '终局要守石桥镇，还要拿下一座北岸堡。第 32 秒后增援加快。',
        '七关战役终章交付成功。可从选关菜单挑战更高的船体耐久。',
      ][game.level]
    : game.why.includes('岸上')
      ? '保留后方守军，避免一次派出全部兵力。'
      : game.level === 1
        ? '先从西境堡截船，再联合南哨夺港。'
        : game.ship.team !== 1
          ? '留一队援兵，在追艇靠近前增援绞盘船。'
          : game.nodes.length > 9
            ? '提前夺下东渡，让 24 名援军帮你守住蓝湾港。'
            : '先夺石桥镇，缩短增援蓝湾港的距离。';
  const voyage =
    '<p>击退巨人 ' +
    game.slain +
    ' 名　·　改令 ' + game.redirects + ' 次　·　自动派兵 ' +
    game.autoCount +
    ' 次　·　船体 ' +
    game.ship.hp +
    ' / 30</p>';
  const extra =
    game.nodes.length > 9
      ? '<p>' +
        game.nodes
          .slice(9)
          .map((p) => p.name + '　' + (!p.fired ? '未发兵' : p.team === 1 ? '我方增援' : '敌方增援'))
          .join('　　 ') +
        '</p>'
      : '';
  show(
    win ? 'win' : 'loss',
    win ? '交付成功　'+'★'.repeat(stars)+'☆'.repeat(3-stars) : '交付失败',
    '<b>' + game.why + '。</b>' + (win?'<p>交付 ✓　耐久 ≥ 24 '+(game.ship.hp>=24?'✓':'—')+'　前线手动命中巨人 '+(game.hits?'✓':'—')+'</p>':'') + stats + (game.war && !win ? chapters[game.level].brief : tips) + voyage + extra + (game.war ? '<p>巨人增援 '+game.war.wave+' 名　敌方反攻 '+game.war.raids+' 次　阻击 '+game.war.stopped+' 次</p>' : ''),
    next ? '下一关 · ' + chapterNames[game.level + 1] : '再战一局',
    '返回布阵',
  );
}

function dismiss() {
  if (panels.panelKind === 'reset') {
    if (panels.backTo === 'pause') return showPaused();
    if (panels.backTo === 'manual') return help();
    if (panels.backTo === 'switch') return choose(panels.pending);
    if (['win', 'loss'].includes(panels.backTo)) return result();
  }
  if (['win', 'loss'].includes(panels.panelKind)) reset();
  else close();
}

function showPaused() {
  panels.dialog = false;
  pause();
}

export { applyChapter, choose, close, dismiss, help, menu, pause, reset, resetPrompt, result, tabs };
