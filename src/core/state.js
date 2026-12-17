import {useBasin} from './math.js';
import { chapters } from '../config/chapters.js';
// 每次重开都替换 game。其他模块读取 ES 模块的实时绑定，避免缓存上一局对象。

import { SHIP, createNodes } from '../config/levels.js';
import { combatRules, fieldRules, voyage } from '../config/rules.js';

function createOfficer() {
  return {
    x: -17.46,
    z: game.level===4 ? 4.2 : 3.79,
    face: 0.93,
    yaw: 0.93,
    pitch: fieldRules.pitch,
    zoom: fieldRules.distance,
    vx: 0,
    vz: 0,
    speed: 0,
    phase: 0,
    move: 0,
    clock: 0,
    deck: false,
    lx: 0,
    lz: 0,
    hp: combatRules.playerHP,
    lock: null,
    down: 0,
    cd: 0,
    slash: 0,
    hurt: 0,
    held: false,
    manual: false,
    steering: null,
    chain: 0,
    drilled: false,
    defeated: 0,
    spent: 0,
    action: '',
    until: 0,
    transfer: null,
    walked: 0,
    looked: false,
    seenMap: false,
    boarded: false,
    state: 'Idle',
    bank: 1,
    steps: 0,
  };
}

function createGame(level = 1) {
  const nodes = createNodes(level);
  return {
    level,
    speed: level === 1 ? 1 : chapters[level].speed ?? voyage.speed,
    nodes,
    ship: nodes[SHIP],
    armies: [],
    unitId: null,
    redirects: 0,
    time: 0,
    mode: 'ready',
    ratio: 1,
    selected: [],
    skill: 0,
    boost: 0,
    gate: 0,
    used: false,
    landed: 0,
    strike: null,
    aim: false,
    blocked: 0,
    patrol: level === 1 ? null : voyage.startPatrolX,
    gateHit: '未使用',
    delivery: voyage.deliverySeconds,
    arrived: false,
    seq: 0,
    seized: null,
    changes: 0,
    captured: 0,
    orders: 0,
    notice: '',
    noticeCategory: null,
    until: 0,
  };
}
let game = createGame();

function resetState(level) {
  useBasin(level);
  game = createGame(level);
}

export { createGame, createOfficer, game, resetState };
