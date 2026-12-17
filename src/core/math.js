// 地形与几何计算。场景中的位置统一使用 x、z 坐标。
const river = (x) => 0.95 * Math.sin((x + 1.4) * 0.33) - 0.38 * Math.cos(x * 0.6);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

function groundHeight(x, z) {
  const edge = Math.abs(z - river(x)) - riverWidth(x);
  return (
    -0.27 +
    clamp((edge + 0.08) * 1.6, 0, 1) * 0.65 +
    clamp((edge - 0.7) * 0.4, 0, 1) *
      (0.085 * Math.sin(x * 1.3 - z) + 0.09 * Math.sin(z * 1.6 + 0.1 * x))
  );
}

function riverWidth(x) {
  return 1.72 + 0.14 * Math.cos(x * 0.44) + 0.19 * Math.sin(x * 0.9);
}
const PI = Math.PI,
  TWO = 2 * PI;

export { PI, TWO, clamp, distance, groundHeight, river, riverWidth };

export function deltaAngle(v) {
  return Math.atan2(Math.sin(v), Math.cos(v));
}
