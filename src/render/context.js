import { fieldRules } from '../config/rules.js';
import { game } from '../core/state.js';
import { $ } from '../ui/dom.js';
import { loadFailure } from '../ui/ornaments.js';
import { panels } from '../ui/state.js';

const Three = THREE;
const stage = $('board');
if (
  !stage.getContext('webgl2', {
    alpha: false,
    antialias: true,
    powerPreference: 'high-performance',
  })
) {
  loadFailure('请在支持 WebGL 2 的浏览器中启用硬件加速，然后重新载入。');
  throw new Error('WebGL 2 required');
}
const renderer = new Three.WebGLRenderer({
  canvas: stage,
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance',
});
renderer.setClearColor(0xadcfc3);
const world = new Three.Scene(),
  over = new Three.OrthographicCamera(-24, 24, 14, -14, 0.2, 140);
let camera = over,
  viewportWidth,
  viewportHeight;

function useCamera(next) {
  camera = next;
}
const mist = new Three.Fog(0xc3d7d3, 10, 35);
let adaptiveScale = 1,
  frameCount = 0,
  frameTime = 0;
// The HUD is a separate full-resolution layer. Only the world buffer changes.

function adaptFrameCost(dt) {
  if (panels.dialog || panels.menuOpen || document.hidden || dt <= 0 || game.mode !== 'play') return;
  frameTime += dt;
  if (++frameCount < 18) return;
  const ms = (frameTime * 1000) / frameCount;
  const next =
    ms > 65
      ? 0.56
      : ms > 37
        ? Math.max(0.62, adaptiveScale - 0.16)
        : ms < 18
          ? Math.min(1, adaptiveScale + 0.08)
          : adaptiveScale;
  frameTime = frameCount = 0;
  if (Math.abs(next - adaptiveScale) > 0.03) {
    adaptiveScale = next;
    resize();
  }
}

function resize() {
  const r = stage.getBoundingClientRect();
  viewportWidth = r.width;
  viewportHeight = r.height;
  renderer.setPixelRatio(Math.min(fieldRules.renderScale, window.devicePixelRatio || 1) * adaptiveScale);
  renderer.setSize(viewportWidth, viewportHeight, false);
  let w = Math.max(41.3, (18.8 * viewportWidth) / viewportHeight),
    h = (w * viewportHeight) / viewportWidth;
  over.left = -w / 2;
  over.right = w / 2;
  over.top = h / 2;
  over.bottom = -h / 2;
  over.position.set(0, 36, 24.5);
  over.lookAt(0, 0.86, 0);
  over.updateProjectionMatrix();
  fieldCam.aspect = viewportWidth / viewportHeight;
  fieldCam.updateProjectionMatrix();
}
const fieldCam = new Three.PerspectiveCamera(fieldRules.lens, 1, 0.035, 75);

export {
  Three,
  adaptFrameCost,
  adaptiveScale,
  camera,
  fieldCam,
  mist,
  over,
  renderer,
  resize,
  stage,
  useCamera,
  viewportHeight,
  viewportWidth,
  world,
};
