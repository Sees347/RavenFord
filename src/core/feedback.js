import { presentation } from './presentation.js';
import { game } from './state.js';

function notify(s, fx = 'notify', seconds = 2.35, category = null) {
  game.noticeCategory = category;
  game.notice = s;
  game.until = game.time + seconds;
  presentation.sound(fx);
}

export { notify };
