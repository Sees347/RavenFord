// 战斗与移动数值。距离使用场景坐标，时间单位为秒。combatRules 的字段与配置表一致。

// Distances are in the existing map's x/z units, times in seconds.
const fieldRules = Object.freeze({
  walk: 1.85,
  run: 3.55,
  accel: 12,
  turn: 13,
  radius: 0.17,
  edgeX: 18.15,
  edgeZ: 8.65,
  lens: 58,
  pitch: 0.275,
  distance: 2.85,
  near: 1.72,
  far: 5.4,
  board: 4.45,
  reach: 2.42,
  orders: 4.6,
  deckX: 1.44,
  deckZ: 0.78,
  deckY: 0.65,
  step: 1 / 60,
  particles: 72,
  shadow: 1536,
  renderScale: 1.25,
});

// 角色移动时的水平跟随。转速以弧度/秒计，延迟以秒计。
export const followRules = Object.freeze({
  startDelay: 0.14,
  mouseYaw: 0.005,
  mousePitch: 0.004,
  damping: 5.5,
  maxTurnRate: 2.8,
  minSpeed: 0.15,
  positionDamping: 16,
});

// Campaign parameters in world units and seconds. Limit updates to six real giants.
const combatRules = Object.freeze({
  giantHP: 12,
  pace: 0.7,
  reach: 1.8,
  vision: 5,
  wind: 1.05,
  period: 1.85,
  respawn: 30,
  limit: 6,

  // 目标损伤和船体耐久
  garrisonHit: 2,
  wallHit: 3,
  hullHit: 2,
  hull: 30,

  // 指挥官的近战、受击和集结
  playerHP: 10,
  playerHit: 2,
  hurt: 2,
  immune: 0.8,
  revive: 5,
  arc: 100,
  swordRange: 2.2,
  attack: 0.8,
  anticipation: 0.2,
  recover: 0.25,
  targets: 2,

  // 地面小队与据点占领
  search: 4,
  range: 1.5,
  volley: 2.5,
  per: 5,
  cap: 4,
  capture: 3,

  // 船上驻军
  shipRange: 2.7,
  shipRate: 2.5,
  shipPower: 2,

  // 自动推进与手动命令优先时间
  expand: 4,
  threshold: 10,
  keep: 6,
  ratio: 0.3,
  minimum: 3,
  maximum: 10,
  priority: 5,
  breakHit: 5,
});
// 航行、追艇和技能计时。HUD、到达预估和战局逻辑读取同一组参数。
export const voyage = Object.freeze({
  speed: 0.54,
  portX: 15,
  startPatrolX: -21.8,
  gateX: -0.95,
  patrolGateX: -0.58,
  patrolSpeed: 1.38,
  patrolTroops: 16,
  retreatSeconds: 4,
  gateSeconds: 12,
  deliverySeconds: 20,
  tutorialHoldSeconds: 35,
  boostSeconds: 6,
  boostCooldown: 20,
});

const DECK_BONUS = 10,
  MAX_FOES = 8;

export { DECK_BONUS, MAX_FOES, combatRules, fieldRules };
