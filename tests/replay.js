// Times are 60 Hz frame numbers from the original tests/sim.py.
// Compare the full log including intermediate town ownership, giants and squads.
import { game, resetState } from '../src/core/state.js';
import { fixedFrame, initField } from '../src/core/session.js';
import { setView } from '../src/core/controls.js';
import { start, dispatch, gate } from '../src/strategy/orders.js';
import { deckState } from '../src/deck/state.js';

function orders(k, level, strategy) {
  if (!strategy) return;
  if (k === 0) dispatch([0], 8);
  if (k === 50) dispatch([1], strategy === 2 ? 2 : 3);
  if (k === 400 && level === 3 && strategy === 3) dispatch([0], 9, 1, 1);
  if (k === 740 && level === 3 && strategy === 3) dispatch([1], 10, 1, 1);
  if (k === 1200 && strategy === 2) gate();
  if (k === 1420 && level !== 1) dispatch([0], 8, 1, 1);
  if (k === 2030 && strategy === 3) gate();
  if (k === 2600 && level !== 1) dispatch([0, 1, 2], 3, 1, 1);
  if (k === 2800 && level !== 1 && game.ship.team !== 1) dispatch([0, 1], 8, 1, 1);
}

export function replay(
  level,
  strategy,
  reset = (lv) => {
    resetState(lv);
    initField();
  },
) {
  reset(level);
  start();
  setView(true, true);
  const snapshots = [];
  for (let k = 0; k < 6000 && game.mode === 'play' && !deckState.duel; k++) {
    orders(k, level, strategy);
    fixedFrame();
    if (k % 1200 === 600 && strategy === 1)
      snapshots.push([
        game.towns.map((t) => t.team).join(''),
        game.ship.team,
        game.ship.n,
        game.giants.map((g) => [g.kind, g.x | 0, g.z | 0, g.hp]),
        game.armies.length,
      ]);
  }
  return [
    level,
    strategy,
    game.mode,
    game.time.toFixed(1),
    game.ship.team,
    game.ship.n,
    game.ship.hp,
    game.nodes[3].team,
    game.autoCount,
    game.slain,
    snapshots,
  ];
}
