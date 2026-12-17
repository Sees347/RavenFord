// 启动入口。接入浏览器反馈、注册输入，再装配场景并开始绘制。

import { loop } from './app/loop.js';
import { riverVolume, sound, startMusic } from './audio/mixer.js';
import { presentation } from './core/presentation.js';
import { initField } from './core/session.js';
import { offerDeck } from './deck/encounter.js';
import { renderFight } from './deck/render.js';
import { deckState } from './deck/state.js';
import { bindActions } from './input/actions.js';
import { bindDeck } from './input/deck.js';
import { bindKeyboard } from './input/keyboard.js';
import { bindMap } from './input/map.js';
import { bindOrbit } from './input/orbit.js';
import { resetCamera } from './render/camera.js';
import { resize } from './render/context.js';
import { flashAt } from './render/effects.js';
import { renderWorld } from './render/frame.js';
import { hero } from './render/knight.js';
import { buildModels } from './render/models.js';
import { stemBatch } from './render/terrain.js';
import { buildWorld } from './render/world.js';
import { applyChapter } from './ui/dialogs.js';
import { $ } from './ui/dom.js';
import { updateHud } from './ui/hud.js';
import { loadFailure } from './ui/ornaments.js';
import { viewChanged } from './ui/view.js';

Object.assign(presentation, {
  sound,
  startMusic,
  flashAt,
  offerDeck,
  resetCamera,
  viewChanged,
  riverVolume,
  officerPosition: () => hero.root.position.clone(),
});
bindDeck();
bindActions();
bindMap();
bindKeyboard();
addEventListener('resize', () => {
  resize();
  if (deckState.duel) renderFight(deckState.duel);
});
buildModels()
  .then(() => {
    buildWorld();
    bindOrbit();
    initField(stemBatch);
    applyChapter();
    resize();
    renderWorld(0);
    updateHud();
    $('load').hidden = true;
    requestAnimationFrame(loop);
  })
  .catch((e) => {
    console.error(e);
    loadFailure('资源载入失败，请检查文件完整性并重新载入。');
  });
