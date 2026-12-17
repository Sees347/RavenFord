import { beginWaves } from '../strategy/counter.js';
// 战役固定步长入口。地图视角不暂停战役，独立甲板战暂停战役。

import { travel } from '../actor/movement.js';
import { walkDeck } from '../actor/navigation.js';
import { initCampaign } from '../combat/setup.js';
import { fieldRules } from '../config/rules.js';
import { fieldLayout } from './collision.js';
import { clearKeys } from './controls.js';
import { presentation } from './presentation.js';
import { createOfficer, game } from './state.js';
import { deckState } from '../deck/state.js';
import { tickStrategy } from '../strategy/tick.js';

function initField(treeStems = []) {
  game.actor = createOfficer();
  game.map = false;
  clearKeys();
  fieldLayout(treeStems);
  presentation.resetCamera();
  initCampaign();
  beginWaves();
}

function fixedFrame() {
  if (deckState.duel) return;
  if (game.mode === 'play' || game.mode === 'ready') {
    travel(fieldRules.step);
    tickStrategy(fieldRules.step);
    if (game.actor.deck) walkDeck(game.actor, 0, 0);
  }
}

export { fixedFrame, initField };
