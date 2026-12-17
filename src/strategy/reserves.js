import { summon } from '../combat/setup.js';
import { notify } from '../core/feedback.js';
import { game } from '../core/state.js';
import { launch } from './orders.js';

function callReserves() {
  for (const post of game.nodes.slice(9)) {
    if (post.fired || game.ship.x < post.x) continue;
    post.fired = true;
    const dest = game.nodes[post.to];
    if (post.team === 2) {
      summon(null, post.id === 9 ? 2 : 0, post.id === 9 ? post.x : 12.1, post.id === 9 ? post.z : game.nodes[3].z);
      notify(post.name + '失守 · ' + (post.id === 9 ? '截击' : '守卫') + '巨人到达', 'raid');
      continue;
    }
    launch(post, dest, post.team, post.wave);
    notify(
      post.name + '发兵 · ' + (post.team === 1 ? '我方' : '敌方') + post.wave + ' 人驰援' + dest.name,
      post.team === 1 ? 'reserve' : 'raid',
      3,
    );
  }
}

export { callReserves };
