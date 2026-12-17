import {crossings,end,via,side} from '../config/bridges.js';
import {roads} from '../config/levels.js';
import {game} from '../core/state.js';
import {maps,linksFor} from '../config/maps.js';

import { PI, TWO, groundHeight, river, riverWidth } from '../core/math.js';
import { Three, world } from './context.js';
import { add, block, flat, mesh, needle, pebble, pick, rand, resetSeed, rnd, std } from './geometry.js';
import { paints } from './models.js';

const sun = add(world, new Three.DirectionalLight(0xffefd2, 2.35), -13, 23, 10);
world.add(new Three.HemisphereLight(0xfff6de, 0xb3b4bc, 1.48));

let treeBatch = [],
  rockBatch = [],
  stemBatch = [],
  waveBatch = [];
const tmp = new Three.Object3D();

function instances(
  g,
  list,
  mat = std(0xffffff, {
    flatShading: true,
  }),
) {
  if (!list.length) return;
  let o = new Three.InstancedMesh(g, mat, list.length);
  list.forEach(([x, y, z, w, h, d, t, c, rx = 0, rz = 0], i) => {
    tmp.position.set(x, y, z);
    tmp.rotation.set(rx, t, rz);
    tmp.scale.set(w, h, d);
    tmp.updateMatrix();
    o.setMatrixAt(i, tmp.matrix);
    o.setColorAt(i, new Three.Color(c));
  });
  world.add(o);
  return o;
}

function surface(terrain, easy) {
  const map=maps[game.level];
  resetSeed(map?game.level:0);
  treeBatch = [];
  rockBatch = [];
  stemBatch = [];
  waveBatch = [];
  const layout = game.nodes.map(p=>[p.name,p.x,p.z,p.team,p.n,p.lv]);
  if (easy) {
    layout[1][1] = 0;
    layout[1][2] = 5.8;
  }
  const sites = layout.slice(0, 8).filter((_, i) => !easy || [0, 1, 3].includes(i));
  const cv = document.createElement('canvas');
  cv.width = map?1920:3072;
  cv.height = map?1280:2048;
  const ctx = cv.getContext('2d');
  ctx.scale(cv.width/64, cv.width/64);
  ctx.translate(32, 64 / 3);
  function el(x, z, w, d, c, ang = 0) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, z, w, d, ang, 0, TWO);
    ctx.fill();
  }
  function line(points, color, w, d = []) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.setLineDash(d);
    ctx.lineJoin = ctx.lineCap = 'round';
    for (let [x, z] of points) ctx.lineTo(x, z);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  function shadow(x, z, w, h) {
    el(x + w * 0.29, z - h * 0.29, w, h, '#112b223b', -0.25);
    el(x, z, w * 0.75, h * 0.7, '#112b2231');
  }
  ctx.fillStyle = map?.land ?? '#92aa69';
  ctx.fillRect(-34, -23, 68, 46);
  for (let i = 0; i < 5500; i++)
    el(
      rand(-32, 32),
      rand(-20, 20),
      rand(0.3, 2.4),
      rand(0.24, 1.36),
      pick(['#f2cb6115', '#135e5220', '#ffffbb11', '#468d4e15']),
      rand(-0.8, 0.8),
    );
  for (let i = 0; i < 125; i++) {
    let x = rand(-24, 24),
      z = pick([-1, 1]) * rand(4, 13);
    if (sites.some((a) => Math.hypot(x - a[1], z - a[2]) < 2.6)) continue;
    ctx.save();
    ctx.translate(x, z);
    ctx.rotate(rand(-0.45, 0.45));
    let w = rand(0.9, 2.6),
      h = rand(0.6, 1.4);
    ctx.fillStyle = pick(map?.fields ?? ['#c5aa54', '#c4b662', '#81914e', '#acba6b', '#dbb762']);
    ctx.fillRect(0, 0, w, h);
    for (let t = 0; t < h; t += 0.12)
      line(
        [
          [0, t],
          [w, t],
        ],
        '#57341733',
        0.045,
      );
    ctx.restore();
  }
  function path(a, b) {
    const start=game.nodes[a],target=game.nodes[b];
    if(side(start)!==side(target)){
      const pts=[[start.x,start.z],...via(game.level,start,target).map(q=>[q.x,q.z])];
      line(pts,'#6c613b66',1.17);line(pts,'#ddc18c',1.07);line(pts,map?.road??'#f2d298',.8);return;
    }
    let A = layout[a],
      B = layout[b],
      pts = [];
    for (let i = 0; i <= 28; i++) {
      let t = i / 28;
      pts.push([
        A[1] * (1 - t) + B[1] * t + 0.23 * Math.sin(t * 7),
        A[2] * (1 - t) + B[2] * t + 0.28 * Math.sin(9 * t),
      ]);
    }
    line(pts, '#6c613b66', 1.17);
    line(pts, '#ddc18c', 1.07);
    line(pts, map?.road ?? '#f2d298', 0.8);
    line(pts, '#97754777', 0.05, [0.05, 0.18]);
  }
  if (easy) {
    path(0, 1);
    path(1, 3);
  } else {
    for(const town of game.nodes.slice(0,8)) for(const id of linksFor(game.level,town.id,roads)) if(id>town.id) path(town.id,id);
    if(map?.posts) for(const post of game.nodes.slice(9)){
      const near=game.nodes.slice(0,8).filter(p=>p.z*post.z>0).sort((a,b)=>Math.abs(a.x-post.x)-Math.abs(b.x-post.x))[0];
      path(near.id,post.id);
    }
  }
  for (let [name, x, z, team, num, lv] of sites) {
    let r = lv === 2 ? 2.25 : 1.92;
    el(x, z, r, r * 0.94, '#7d713e');
    el(x, z, r - 0.09, r * 0.94 - 0.09, '#c9ae76');
    el(x, z, r - 0.29, r * 0.94 - 0.29, '#c2ac7b');
    shadow(x + 0.08, z, r * 0.78, r * 0.62);
  }
  for (let i = 0; i < 55000; i++)
    el(
      rand(-29, 29),
      rand(-17, 17),
      rand(0.014, 0.08),
      rand(0.015, 0.04),
      pick(['#fff7b13d', '#243c3b33', '#ffe9b757']),
    );
  for (let [off, col] of [
    [0.8, '#a18f5455'],
    [0.57, '#d2b574'],
    [0.32, '#efd69e'],
    [0.13, '#f3ebbd'],
    [0, '#7fc8b6'],
    [-0.15, '#52afac'],
    [-0.36, '#3399a9'],
    [-0.77, '#24849a'],
    [-1.26, '#247993'],
  ]) {
    ctx.fillStyle = map && off<=-.77 ? map.water : col;
    ctx.beginPath();
    for (let side of [1, -1])
      for (let i = -640; i <= 640; i++) {
        let x = i * 0.05 * side;
        ctx.lineTo(x, river(x) + side * (riverWidth(x) + off + rand(-0.075, 0.075)));
      }
    ctx.fill();
  }
  for (let i = 0; i < 3000; i++) {
    let x = rand(-27, 27),
      z = river(x) + rand(-1, 1) * riverWidth(x);
    el(x, z, rand(0.04, 0.28), 0.014, '#c7f5e532');
  }
  for (let i = 0; i < 105; i++) {
    let x = rand(-25, 25),
      z = river(x) + pick([-1, 1]) * rand(1.93, 2.48),
      s = rand(0.1, 0.4);
    if (Math.abs(x) < 1.7 || s > 0.22) continue;
    rockBatch.push([x, 0.22, z, s, s * 0.9, s * 0.9, rnd() * 5, pick([0xb2a993, 0x909487, 0x737f76])]);
    shadow(x, z, s, s);
  }
  for (let i = 0; i < 72; i++) {
    let x = rand(-29, 29),
      z = pick([-1, 1]) * rand(12.2, 16.2);
    const s = rand(1, 3.5);
    rockBatch.push([
      x,
      0.04,
      z,
      s,
      rand(1, 3.3),
      s * 0.83,
      rnd() * 4,
      pick([0x7e8676, 0x858975, 0x656d61, 0x778278]),
    ]);
    shadow(x, z, s, s);
  }
  for (let i = 0; i < 165; i++) {
    let xx = rand(-27, 27),
      zz = rand(-16, 16);
    for (let j = 0; j < 9; j++) {
      let x = xx + rand(-1.5, 1.5),
        z = zz + rand(-1.5, 1.5);
      if (
        Math.abs(z - river(x)) < riverWidth(x) + 0.85 ||
        (Math.abs(x) < 1.9 && Math.abs(z) < 4.7) ||
        sites.some((s) => Math.hypot(x - s[1], z - s[2]) < (s[5] === 2 ? 2.7 : 2.35))
      )
        continue;
      if (Math.abs(z) < 9.45 && Math.abs(x) < 19.55) continue;
      if (
        !easy &&
        Math.min(Math.hypot(x + 10, z - river(-10) - 3.34), Math.hypot(x - 10, z - river(10) + 3.34)) <
          1.6
      )
        continue;
      let h = rand(0.6, 1.65) * (Math.abs(z) > 9 ? 1.38 : 1),
        y = groundHeight(x, z),
        r = h * rand(0.21, 0.36);
      let col = pick(map?.trees ?? [
        0x265f45, 0x316c48, 0x458349, 0x306446, 0x336d51, 0x719442, 0x57863b, 0x396d41, 0xb78a36,
      ]);
      stemBatch.push([x, y + h * 0.21, z, 0.095, h * 0.48, 0.095, 0, 0x65442e]);
      if (rnd() < 0.77) {
        treeBatch.push(
          [x, y + h * 0.52, z, r, h * 0.74, r, rnd() * 5, col],
          [x, y + h * 0.82, z, r * 0.75, h * 0.67, r * 0.75, rnd() * 4, col],
        );
      } else rockBatch.push([x, y + h * 0.61, z, r * 1.35, h * 0.41, r * 1.45, rnd() * 3, col]);
      shadow(x, z, r * 1.6, r * 1.35);
    }
  }
  if(map) {
    // Small wooded groves beyond the roads. Keep the approach to each node clear.
    for(let k=0;k<110;k++){
      const x=rand(-18,18),z=pick([-1,1])*rand(3.2,8.8);
      if(crossings(game.level).some(b=>Math.abs(x-b)<1.3 && Math.abs(z-river(x))<4.1) || Math.abs(z-river(x))<riverWidth(x)+1 || Math.abs(x)<2 ||
        game.nodes.some(p=>Math.hypot(p.x-x,p.z-z)<(p.wave?2.25:3.2)) ||
        Math.hypot(x+17.46,z-3.79)<1.7)continue;
      const y=groundHeight(x,z),h=rand(.45,1.18),r=h*.32;
      stemBatch.push([x,y+h*.2,z,.08,h*.45,.08,0,0x62422e]);
      treeBatch.push([x,y+h*.62,z,r,h,r,0,pick(map.trees)]);
      shadow(x,z,r*1.8,r*1.6);
    }
  }
  const tex = new Three.CanvasTexture(cv);
  tex.colorSpace = Three.SRGBColorSpace;
  tex.anisotropy = 4;
  let geo = new Three.PlaneGeometry(64, 128 / 3, 224, 152);
  geo.rotateX(-PI / 2);
  for (let i = 0; i < geo.attributes.position.count; i++) {
    let p = geo.attributes.position,
      x = p.getX(i),
      z = p.getZ(i);
    p.setY(i, Math.max(0, groundHeight(x, z)));
  }
  geo.computeVertexNormals();
  mesh(
    terrain,
    geo,
    std(0xffffff, {
      map: tex,
    }),
  );
  terrain.add(instances(needle, treeBatch), instances(pebble, rockBatch), instances(block, stemBatch));
  for (let i = 0; i < 250; i++) {
    let x = rand(-26, 26);
    waveBatch.push([x, 0.022, river(x) + rand(-1.35, 1.35), rand(0.09, 0.6), 0.016, 0.021, 0, 0xc0f4f2]);
  }
  const flow = instances(
    block,
    waveBatch,
    flat(0xffffff, {
      transparent: true,
      opacity: 0.48,
    }),
  );
  terrain.add(flow);
  return flow;
}

function landscapeFX(vessel) {
  const ridge = [],
    meadow = [];
  for (let i = 0; i < 140; i++) {
    const a = i * 2.4,
      r = rand(22, 35),
      h = rand(3, 11);
    ridge.push([
      Math.cos(a) * r * 1.32,
      -0.75,
      Math.sin(a) * r,
      rand(3, 8),
      h,
      rand(4, 8),
      a,
      pick([0x637e75, 0x7c9786, 0x5e827f, 0x668176]),
    ]);
  }
  instances(
    pebble,
    ridge,
    std(0xffffff, {
      flatShading: true,
    }),
  );
  for (let i = 0; i < 370; i++) {
    const x = rand(-20, 20),
      z = rand(-9.5, 9.5);
    if (
      Math.abs(z - river(x)) < riverWidth(x) + 0.48 ||
      (Math.abs(z) > 4.3 && Math.abs(z) < 7.3) ||
      Math.abs(x) < 1.3
    )
      continue;
    for (let j = -2; j < 3; j++) {
      const u = x + j * 0.047,
        v = z + rand(-0.08, 0.08),
        h = rand(0.05, 0.155);
      meadow.push([
        u,
        groundHeight(u, v) + 0.32 * h,
        v,
        0.028,
        h,
        0.035,
        j,
        pick([0x88a248, 0x657b30, 0xc7bd62, 0x9ca339]),
        0,
        0.21 * j,
      ]);
    }
    if (i % 3 === 0) meadow.push([x, groundHeight(x, z) + 0.132, z, 0.04, 0.07, 0.04, 0, 0xffd479]);
  }
  world.userData.meadow=instances(needle, meadow);
  const foam = flat(0xbaf4eb, {
    transparent: true,
    opacity: 0.77,
  });
  for (let j = 0; j < 24; j++) wake.push(mesh(world, block, foam));
  const b = vessel.userData;
  b.cloth = [0, 1, 2].map((i) =>
    std(paints[i], {
      transparent: true,
    }),
  );
  // Static sky colours, with a lighter band at the horizon.
  const sky = new Three.ShaderMaterial({
    side: 1 /* BackSide */,
    depthWrite: false,
    vertexShader:
      'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec3 v;void main(){float h=normalize(v).y;gl_FragColor=vec4(mix(vec3(.88,.89,.77),vec3(.30,.67,.91),smoothstep(-.09,.39,h)),1.);}',
  });
  const dome = mesh(world, new Three.SphereGeometry(45, 32, 16), sky);
  dome.renderOrder = -10;
  world.userData.sky = dome;
}

function refreshEffects() {
  plumes.length = 0;
  flags.length = 0;
  world.traverseVisible((o) => {
    if (o.userData.fire) plumes.push(o);
    if (o.userData.banner) flags.push(o);
  });
}
const plumes = [],
  wake = [],
  flags = [];

export { flags, instances, landscapeFX, plumes, refreshEffects, stemBatch, sun, surface, wake };
