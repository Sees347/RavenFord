import { cursorReleased } from '../input/mouse-look.js';
import { PI, clamp, distance } from '../core/math.js';
import { followCamera } from './camera.js';
import { deckState } from './state.js';
import { Three, renderer, viewportHeight, viewportWidth } from '../render/context.js';
import { pose } from '../render/knight.js';
import { $ } from '../ui/dom.js';
import { change } from '../ui/projection.js';

function drawThreats(d, ctx, U, screen) {
  const v = d.view,
    p = d.player,
    markers = [0, 0, 0];
  for (const e of d.foes) {
    if (!e.hp) continue;
    const x = e.x - p.x,
      z = e.z - p.z,
      side = x * Math.cos(v.yaw) + z * Math.sin(v.yaw),
      front = x * Math.sin(v.yaw) - z * Math.cos(v.yaw);
    const q = screen(e, 1.15);
    if (front < -0.34 || q[0] < 8 || q[0] > viewportWidth - 8 || q[2] > 1) {
      const idx = front < 0 && -front > Math.abs(side) * 0.74 ? 1 : side < 0 ? 0 : 2;
      markers[idx] = Math.max(markers[idx], e.wind > 0 ? 3 : distance(p, e) < 2.35 ? 2 : 1);
    }
  }
  markers.forEach((m, i) => {
    if (!m) return;
    const x = i === 1 ? viewportWidth * 0.5 : i === 0 ? viewportWidth * 0.044 : viewportWidth * 0.956,
      y = i === 1 ? viewportHeight * 0.81 : viewportHeight * 0.52;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(U, U);
    ctx.rotate([PI, PI / 2, 0][i]);
    ctx.fillStyle = m === 3 ? '#ff4322' : m === 2 ? '#ff9654' : '#ffde92';
    ctx.shadowColor = '#180800';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-9, -11);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-9, 11);
    ctx.closePath();
    ctx.fill();
    if (m === 3) {
      ctx.strokeStyle = '#fff1bb';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  });
}

function deckTrail(d, ctx, screen, u, side, U) {
  const p = d.player;
  if (p.swing < 0.035 && !p.block) return;
  ctx.save();
  ctx.lineJoin = 'round';
  const point = (a, r, h) =>
    screen(
      {
        x: p.x + Math.sin(a) * r,
        z: p.z - Math.cos(a) * r,
      },
      h,
    );
  if (p.block) {
    const [x, y] = point(p.face, 0.48, 0.72);
    ctx.strokeStyle = '#bffaff';
    ctx.fillStyle = '#8ddaff22';
    ctx.shadowColor = '#35b2ff';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(x, y, Math.min(90 * U, viewportHeight * 0.104), 0, PI * 2);
    ctx.lineWidth = 2 * U;
    ctx.fill();
    ctx.stroke();
  } else {
    const m = p.face + side * (-2.04 + Math.min(1, u * 1.32) * 4.08);
    for (let k = 0; k < 30; k++) {
      const a = m - side * k * 0.073,
        f = 1 - k / 30;
      const [x, y] = point(a, 1.54, 0.69 + 0.16 * Math.cos(a - p.face)),
        [x1, y1] = point(a - side * 0.073, 1.54, 0.69 + 0.16 * Math.cos(a - side * 0.073 - p.face));
      ctx.globalAlpha = f * Math.min(1, p.swing * 8);
      ctx.strokeStyle = '#ffbe4a';
      ctx.lineWidth = (3 + f * 11) * U;
      ctx.shadowColor = '#fc9424';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      ctx.strokeStyle = '#fff9ce';
      ctx.lineWidth = (1 + f * 3) * U;
      ctx.shadowBlur = 0;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function renderFight(d) {
  const { camera, scene, knight, pool } = deckState.arena,
    p = d.player;
  followCamera(d);
  knight.root.position.set(p.x, 0, p.z);
  knight.root.rotation.y = -p.face;
  pose(p, 0, knight);
  const roll = p.roll ? 1 - p.roll / 0.43 : 0;
  const tuck = Math.sin(roll * PI);
  knight.hips.rotation.x = -roll * PI * 2;
  knight.hips.position.y += tuck * 0.11;
  for (const { leg, knee } of knight.legs) {
    leg.rotation.x += tuck * 0.98;
    knee.rotation.x -= tuck * 1.38;
  }
  knight.cape.rotation.x -= tuck * 0.6;
  const u = 1 - p.swing / 0.294,
    hit = Math.sin(u * PI),
    side = p.seq % 2 ? 1 : -1;
  knight.body.rotation.y += side * hit * 0.55;
  knight.arms[0].arm.rotation.x = 0.34 + hit * 1.12;
  knight.arms[0].arm.rotation.z = -0.19 - 0.53 * hit;
  knight.sword.rotation.x = 0.76 - 1.86 * hit;
  knight.sword.rotation.y = side * hit * (1.8 - 4.9 * u);
  knight.arms[1].arm.rotation.x = p.block ? 1.2 : 0.36;
  knight.shield.rotation.y = p.block ? -0.07 : -0.81;
  knight.shield.rotation.x = p.block ? -1.35 : -0.52;
  knight.body.rotation.x += Math.max(0, p.hurt - 0.36) * 0.96;
  for (const r of pool) r.root.visible = false;
  for (const e of d.foes) {
    const r = e.rig;
    r.root.visible = true;
    r.root.position.set(e.x, e.hp ? Math.sin(e.age * 5) * 0.015 : 0.14, e.z);
    r.root.rotation.y = -e.face;
    const gap = distance(e, camera.position);
    const depth = (e.x - p.x) * Math.sin(d.view.yaw) - (e.z - p.z) * Math.cos(d.view.yaw);
    const axisX = camera.position.x - p.x,
      axisZ = camera.position.z - p.z;
    const len = Math.hypot(axisX, axisZ);
    const along = ((e.x - p.x) * axisX + (e.z - p.z) * axisZ) / len;
    const sideGap = Math.abs((e.x - p.x) * axisZ - (e.z - p.z) * axisX) / len;
    r.root.visible = gap > 0.84;
    // Fade the handful of enemies directly between the lens and the hero.
    if (!r.fade) {
      r.fade = [];
      r.root.traverse((o) => {
        if (o.isMesh && o !== r.tele && !o.material.transparent) {
          const original = o.material,
            faded = original.clone();
          faded.transparent = true;
          faded.depthWrite = false;
          faded.opacity = 0.16;
          r.fade.push({
            o,
            original,
            faded,
          });
        }
      });
    }
    const obscure = depth < -0.21 && along > 0.32 && along < len + 0.1 && sideGap < 0.58;
    for (const f of r.fade) f.o.material = obscure ? f.faded : f.original;
    r.root.scale.setScalar(e.hp ? Math.min(1, 0.4 + e.age * 4) : clamp(e.fall * 4, 0.02, 1));
    r.chest.rotation.x = e.hp ? (e.wind ? 0.24 : e.flash > 0 ? 0.36 : 0) : 1 - e.fall;
    r.coat.emissive.set(e.flash > 0 ? 0xffbb72 : e.wind > 0 ? 0x8a1400 : 0);
    r.arm.rotation.x = e.wind ? 2.33 : e.slash ? e.slash * 5 : 0.16;
    r.legs[0].rotation.x = 0.48 * Math.sin(e.walk);
    r.legs[1].rotation.x = -r.legs[0].rotation.x;
    r.tele.visible = e.wind > 0 && e.hp > 0;
  }
  renderer.render(scene, camera);
  const ink = $('deckInk'),
    ctx = ink.getContext('2d');
  if (ink.width !== Math.round(viewportWidth) || ink.height !== Math.round(viewportHeight)) {
    ink.width = Math.round(viewportWidth);
    ink.height = Math.round(viewportHeight);
  }
  ctx.clearRect(0, 0, viewportWidth, viewportHeight);
  if (d.phase !== 'fight') return;
  const px = viewportHeight / 4,
    U = Math.max(0.7, Math.min(1.45, viewportWidth / 1370, viewportHeight / 760));
  const screen = (o, h) => {
    let v = new Three.Vector3(o.x, h, o.z).project(camera);
    return [((v.x + 1) * viewportWidth) / 2, ((1 - v.y) * viewportHeight) / 2, v.z];
  };
  ctx.save();
  ctx.textAlign = 'center';
  ctx.lineCap = 'round';
  if (p.hurt > 0.26) {
    const g = ctx.createRadialGradient(
      viewportWidth / 2,
      viewportHeight / 2,
      0,
      viewportWidth / 2,
      viewportHeight / 2,
      viewportWidth * 0.57,
    );
    g.addColorStop(0.32, '#ff3e1300');
    g.addColorStop(1, '#bc210958');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, viewportWidth, viewportHeight);
  }
  for (let e of d.foes)
    if (e.hp) {
      const [x, y, z] = screen(e, 1.12),
        w = clamp(244 / (distance(p, e) + 3), 35, 73) * U;
      if (
        z > 1 ||
        z < 0 ||
        y < 0.125 * viewportHeight ||
        y > 0.83 * viewportHeight ||
        (e.x - p.x) * Math.sin(d.view.yaw) - (e.z - p.z) * Math.cos(d.view.yaw) < -0.34
      )
        continue;
      if (d.view.lock && e === d.view.target) {
        ctx.save();
        ctx.translate(x, y + 18 * U);
        ctx.rotate(PI / 4);
        ctx.lineWidth = 2 * U;
        ctx.strokeStyle = '#68400f';
        ctx.fillStyle = '#fff5c4';
        ctx.fillRect(-4 * U, -4 * U, 8 * U, 8 * U);
        ctx.strokeRect(-4 * U, -4 * U, 8 * U, 8 * U);
        ctx.restore();
      }
      ctx.fillStyle = '#341721';
      ctx.fillRect(x - w / 2 - 2, y - 2, w + 4, 5 * U + 4);
      ctx.fillStyle = e.flash > 0 ? '#fffdf0' : '#ff7159';
      ctx.fillRect(x - w / 2, y, (w * e.hp) / 10, 5 * U);
      ctx.fillStyle = '#341721';
      ctx.fillRect(x - 0.7, y, 1.4, 5 * U);
      if (e.wind > 0) {
        const fill = 1 - e.wind / (d.training ? 1.45 : 1.1);
        ctx.fillStyle = '#382320';
        ctx.fillRect(x - w / 2 - 2, y - 9 * U, w + 4, 6 * U);
        ctx.fillStyle = '#ffd975';
        ctx.fillRect(x - w / 2, y - 8 * U, w * fill, 4 * U);
        ctx.font = 'bold ' + 20 * U + 'px Georgia';
        ctx.strokeStyle = '#731e18';
        ctx.lineWidth = 4;
        ctx.strokeText('!', x, y - 14 * U);
        ctx.fillText('!', x, y - 14 * U);
      }
    }
  drawThreats(d, ctx, U, screen);
  deckTrail(d, ctx, screen, u, side, U);
  for (const f of d.fx) {
    const t = f.age / f.max;
    let [cx, cy, z] = screen(f, f.y);
    if (z > 1 || z < 0) continue;
    ctx.globalAlpha = Math.min(1, 2 * (1 - t));
    ctx.fillStyle = f.color;
    if (f.txt) {
      ctx.font = 'bold ' + Math.round(U * (24 + 7 * Math.sin(t * PI))) + 'px Georgia, "Microsoft YaHei"';
      ctx.strokeStyle = '#3a1d19';
      ctx.lineWidth = 4;
      ctx.strokeText(f.txt, cx, cy - 58 * U * t);
      ctx.fillText(f.txt, cx, cy - 58 * U * t);
    } else {
      ctx.beginPath();
      ctx.moveTo(cx + f.vx * px * f.age, cy + (f.vz - f.vy + 3 * f.age) * px * f.age);
      ctx.lineTo(
        cx + f.vx * px * (f.age + 0.042),
        cy + (f.vz - f.vy + 3 * f.age) * px * (f.age + 0.042),
      );
      ctx.strokeStyle = f.color;
      ctx.lineWidth = 3 * U;
      ctx.stroke();
    }
  }
  ctx.restore();
  change($('life'), p.hp + ' / 10');
  Array.from($('hearts').children).forEach((el, i) => el.classList.toggle('full', i < p.hp));
  change($('remaining'), d.total - d.kills + ' / ' + d.total);
  change($('kills'), '击退 ' + d.kills + ' 人　·　格挡 ' + d.blocked + ' 次');
  change($('dChain'), d.t - d.contact < 1.42 && d.combo >= 2 ? d.combo + ' 连击' : '');
  const warn = d.foes.some((e) => e.wind > 0);
  change($('lockRead'), cursorReleased() ? '单击画面继续转镜' : d.view.lock ? '锁定跟随' : '自由视角');
  change(
    $('duelHint'),
    p.block
      ? '举盾中　·　松开防御，再按住 J 反击'
      : warn
        ? '红圈蓄力　·　按住 K 格挡，或走出红圈'
        : d.training && !d.kills
          ? '试着按住 J 连斩，或等敌人蓄力时按 K 格挡'
          : '靠近敌群，按住 J 连斩　·　金色箭头提示视野外的敌人',
  );
}

export { renderFight };
