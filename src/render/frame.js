import { bridgeAt } from '../core/collision.js';
import { boatHeading, deckHeight } from '../actor/navigation.js';
import { SHIP } from '../config/levels.js';
import { distance, river } from '../core/math.js';
import { game } from '../core/state.js';
import { fieldCamera, officerVisual } from './camera.js';
import { camera, over, renderer, useCamera, world } from './context.js';
import { effects, marches } from './effects.js';
import { drawGiants } from './giants.js';
import { tokens } from './models.js';
import { landscapes, hunter, posts, shutter, teamMat, towns, vessel, village, waterFlow } from './world.js';
import { updateMarkers } from '../ui/markers.js';
import { drawCombatOverlay } from '../ui/overlay.js';

function renderWorld(t, dt = 0) {
  const b = game.ship;
  for(const span of landscapes[game.level-1].spans){
    const boat=Math.abs(span.x-b.x);
    const patrol=game.patrol==null?Infinity:Math.abs(span.x-game.patrol)+.55;
    const onBridge=!game.actor.deck && bridgeAt(game.actor.x,game.actor.z)?.x===span.x;
    const hero=game.map || onBridge || Math.abs(game.actor.z-river(span.x))>2.9?Infinity:Math.abs(game.actor.x-span.x)+1.05;
    const alpha=Math.min(1,Math.max(onBridge ? .72 : .22,Math.min(boat,patrol,hero)-1.38));
    for(const material of span.materials){material.opacity=alpha;material.depthWrite=alpha===1;}
  }
  world.userData.dashed.visible = game.map;
  officerVisual(dt);
  if (!game.map) fieldCamera(dt);
  else {
    useCamera(over);
    world.fog = null;
    for (const m of vessel.children[0].children) m.visible = true;
  }
  camera.updateMatrixWorld();
  for (let p of game.nodes.slice(0, SHIP)) {
    village(p);
    if (!p.off) {
      const mark = towns[p.id].mark;
      mark.visible = game.selected.includes(p.id);
      towns[p.id].edge.visible = game.map || distance(p, game.actor) < 4;
    }
  }
  for (let p of game.nodes.slice(9)) {
    const o = posts[p.id - 9];
    if (o.pennants[0].visible !== (p.team === 2)) renderer.shadowMap.needsUpdate = true;
    o.fl.visible = !p.fired;
    o.fl.scale.y = 0.49 + 0.12 * Math.sin(t * 8);
    o.pennants[0].visible = p.team === 2;
    o.pennants[1].visible = p.team === 1;
    o.edge.material.color.set(p.fired ? 0xa1977a : tokens[p.team]);
  }
  vessel.userData.flag.material = teamMat[b.team];
  vessel.position.set(b.x, deckHeight() - 0.592, b.z);
  vessel.userData.halo.visible = game.map;
  vessel.rotation.set(0.009 * Math.sin(t * 3), -boatHeading(), 0.008 * Math.cos(t * 2));
  hunter.visible = game.patrol !== null;
  if (hunter.visible) {
    let x = game.patrol;
    hunter.position.set(x, 0.067 + 0.05 * Math.cos(t * 2.4), river(x));
    hunter.rotation.y = -Math.atan((river(x + 0.1) - river(x)) / 0.1);
  }
  shutter.position.y += (game.gate > 0 ? 1.54 - shutter.position.y : 0.13 - shutter.position.y) * 0.22;
  waterFlow.position.x = 0.24 * Math.sin(t * 1.16);
  drawGiants();
  effects(t);
  marches();
  if (game.map) updateMarkers();
  renderer.render(world, camera);
  drawCombatOverlay();
}

export { renderWorld };
