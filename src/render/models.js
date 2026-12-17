import ASSET from '../../assets/river-kit.glb';
import { Three } from './context.js';
import { add, flat, mesh, needle, std } from './geometry.js';

const maps = {},
  paints = ['#efe2ba', '#178bd4', '#bb382b'],
  tokens = ['#e5dbbf', '#56c5ff', '#ff6555'];

function buildModels() {
  const raw = Uint8Array.from(atob(ASSET), (s) => s.charCodeAt(0)),
    dv = new DataView(raw.buffer),
    n = dv.getUint32(12, true);
  const gl = JSON.parse(new TextDecoder().decode(raw.subarray(20, 20 + n))),
    offset = 28 + n;
  function arr(id) {
    const a = gl.accessors[id],
      v = gl.bufferViews[a.bufferView],
      ty = {
        5123: Uint16Array,
        5125: Uint32Array,
        5126: Float32Array,
        5121: Uint8Array,
      }[a.componentType];
    return new ty(
      raw.buffer,
      offset + (v.byteOffset || 0) + (a.byteOffset || 0),
      a.count *
        {
          VEC2: 2,
          VEC3: 3,
          SCALAR: 1,
        }[a.type],
    );
  }
  const images = gl.images.map((im) => {
    const v = gl.bufferViews[im.bufferView],
      start = offset + v.byteOffset;
    const img = new Image();
    img.src = URL.createObjectURL(
      new Blob([raw.subarray(start, start + v.byteLength)], {
        type: im.mimeType,
      }),
    );
    return img.decode().then(() => {
      URL.revokeObjectURL(img.src);
      let m = new Three.Texture(img);
      m.flipY = false;
      m.colorSpace = Three.SRGBColorSpace;
      m.wrapT = m.wrapS = Three.RepeatWrapping;
      m.needsUpdate = true;
      return m;
    });
  });
  return Promise.all(images).then((tex) => {
    const mats = gl.materials.map((m) => {
      let r = m.pbrMetallicRoughness || {},
        t = std(new Three.Color(...(r.baseColorFactor || [1, 1, 1]).slice(0, 3)), {
          side: Three.DoubleSide,
        });
      t.name = m.name;
      if (r.baseColorTexture) t.map = tex[gl.textures[r.baseColorTexture.index].source];
      if (m.emissiveFactor) t.emissive.setRGB(...m.emissiveFactor);
      return t;
    });
    for (let node of gl.nodes) {
      const g = (maps[node.name] = new Three.Group());
      for (let p of gl.meshes[node.mesh].primitives) {
        let geo = new Three.BufferGeometry();
        for (let [key, prop, k] of [
          ['POSITION', 'position', 3],
          ['NORMAL', 'normal', 3],
          ['TEXCOORD_0', 'uv', 2],
        ]) {
          let a = p.attributes[key];
          if (a !== undefined) geo.setAttribute(prop, new Three.BufferAttribute(arr(a), k));
        }
        geo.setIndex(new Three.BufferAttribute(arr(p.indices), 1));
        if (!geo.attributes.normal) geo.computeVertexNormals();
        mesh(g, geo, mats[p.material]);
      }
    }
  });
}

function model(key, p, x, y, z, s = 1, r = 0) {
  const o = add(p, maps[key].clone(), x, y, z);
  o.scale.setScalar(s);
  o.rotation.y = r;
  if (key.startsWith('Flag')) o.userData.banner = true;
  if (key === 'Brazier') {
    const flame = mesh(o, needle, flameMat, 0, 2.66, 0);
    flame.scale.set(0.38, 0.86, 0.38);
    flame.userData.fire = true;
  }
  return o;
}
const flameMat = flat(0xffb248);

export { buildModels, model, paints, tokens };
