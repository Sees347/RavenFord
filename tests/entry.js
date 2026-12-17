import {sevenRoute} from './seven.js';
// Only the browser test bundle imports this entry point.
import '../src/main.js';
import { game } from '../src/core/state.js';
import { panels } from '../src/ui/state.js';
import { fixedFrame } from '../src/core/session.js';
import { arrive } from '../src/strategy/arrival.js';
import { dispatch } from '../src/strategy/orders.js';
import { reset } from '../src/ui/dialogs.js';
import { coords } from '../src/ui/markers.js';
import { switchView } from '../src/ui/view.js';
import { camera, stage, viewportWidth, viewportHeight } from '../src/render/context.js';
import { renderWorld } from '../src/render/frame.js';
import { resetCamera, officerVisual, fieldCamera } from '../src/render/camera.js';
import { updateHud } from '../src/ui/hud.js';
import { hero } from '../src/render/knight.js';
import { walkDeck, deckHeight } from '../src/actor/navigation.js';
import { project } from '../src/ui/projection.js';
import { deckState } from '../src/deck/state.js';
import { advanceFight } from '../src/deck/encounter.js';
import { unlockAudio, decodeCue } from '../src/audio/mixer.js';
import { AUDIO } from '../src/audio/bank.js';
import { replay } from './replay.js';

function runFrames(count) {
  for (let i = 0; i < count; i++) fixedFrame();
}
function checkCamera() {
  const a = game.actor;
  let samples = 0;
  for (const lx of [-1.1, 0, 0.46])
    for (const lz of [-0.75, 0.75])
      for (const zoom of [2.55, 4.32])
        for (const pitch of [-0.06, 0.335])
          for (let i = 0; i < 18; i++) {
            Object.assign(a, { lx, lz, yaw: (i * Math.PI) / 9, zoom, pitch });
            walkDeck(a, 0, 0);
            resetCamera();
            officerVisual(0);
            fieldCamera(0.05);
            camera.updateMatrixWorld();
            const [u, y, depth] = project(a.x, deckHeight() + 0.75, a.z);
            if (
              !camera.isPerspectiveCamera ||
              Math.abs(u / viewportWidth - 0.5) > 0.28 ||
              Math.abs(y / viewportHeight - 0.5) > 0.3 ||
              depth > 1
            )
              throw Error('Invalid deck camera framing');
            samples++;
          }
  return samples;
}
window.rfTest = {
  get game() {
    return game;
  },
  get width() {
    return viewportWidth;
  },
  panels,
  get duel() {
    return deckState.duel;
  },
  seven(lv,active=true){return sevenRoute(lv,active,reset);},
  overview(){switchView(true,true);renderWorld(0);updateHud();}, runFrames,
  checkCamera,
  reset,
  ground(x,z) {
    const [u,v] = project(x,.4,z);
    return [u,v+stage.getBoundingClientRect().top];
  },
  point(id) {
    return [coords[id][2], coords[id][3] + stage.getBoundingClientRect().top];
  },
  checkFollow() {
    const a = game.actor;
    let maxOffset = 0,
      centerError = 0;
    resetCamera();
    for (let i = 0; i < 105; i++) {
      fixedFrame();
      officerVisual(1 / 60);
      fieldCamera(1 / 60);
      camera.updateMatrixWorld();
      const [x, y] = project(a.x, hero.root.position.y + 0.79, a.z);
      centerError = Math.abs(x / viewportWidth - 0.5);
      maxOffset = Math.max(maxOffset, centerError, Math.abs(y / viewportHeight - 0.5));
    }
    return { turn: a.yaw, drift: a.z - 6.3, maxOffset, centerError };
  },
  checkViews() {
    const a = game.actor;
    const before = [a.yaw, a.pitch, a.zoom];
    for (let i = 0; i < 20; i++) switchView();
    return !game.map && before.every((v, i) => v === [a.yaw, a.pitch, a.zoom][i]);
  },
  setupStrike() {
    reset(2);
    dispatch([0], 8);
    runFrames(280);
    switchView(true);
    renderWorld(0);
    updateHud();
  },
  target() {
    const [x, y] = game.giants[0].tag;
    return [x, y + stage.getBoundingClientRect().top];
  },
  boarding() {
    reset(2);
    Object.assign(game.ship, { team: 1, n: 9 });
    game.actor.deck = true;
    arrive(game.ship, { team: 2, n: 25 });
    return [game.ship.hp,game.ship.n,!!deckState.duel];
  },
  practice() {
    const d = deckState.duel;
    d.left = true;
    for (let i = 0; i < 1800 && d.phase === 'fight'; i++) advanceFight(d, 1 / 60);
    return d.kills;
  },
  async audio() {
    unlockAudio();
    const cues = await Promise.all(Object.keys(AUDIO).map((name) => decodeCue(name)));
    return cues.filter((c) => c?.duration > 0).length;
  },
  routes(cases) {
    return cases.map(([level, strategy]) => replay(level, strategy, reset));
  },
};

