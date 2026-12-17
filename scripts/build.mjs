import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (name, encoding = 'utf8') => readFile(join(root, name), encoding);
const { version } = JSON.parse(await read('package.json'));
const label = version.split('.').slice(0, 2).join('.');
export const output = join(root, 'dist', 'RavenFord_v' + label + '.html');

// 保留 Three.js 内嵌版的授权与代码原文。其余代码封装在局部作用域内。
export async function bundle(entry = 'src/main.js') {
  const result = await build({
    absWorkingDir: root,
    entryPoints: [entry],
    bundle: true,
    platform: 'browser',
    format: 'iife',
    target: 'es2022',
    charset: 'utf8',
    loader: { '.mp3': 'base64', '.glb': 'base64' },
    write: false,
    logLevel: 'error',
    metafile: true,
  });
  checkDependencies(result.metafile.inputs);
  const scripts = [await read('vendor/three.r171.js'), result.outputFiles[0].text];
  const styles = await Promise.all(
    ['base', 'field', 'deck', 'campaign', 'lesson'].map((n) => read('src/styles/' + n + '.css')),
  );
  const atlas = await read('assets/components.png', 'base64');
  const css = styles.join('\n').replace('__UI_ATLAS__', () => atlas);
  const html = (await read('src/index.html'))
    .replaceAll('__VERSION__', label)
    .replace('<!-- STYLE -->', () => '<style>\n' + css + '\n</style>')
    .replace('<!-- SCRIPTS -->', () =>
      scripts.map((js) => '<script>\n' + js + '\n</script>').join('\n'),
    );
  if (!html.includes(atlas) || !html.includes(scripts[1])) throw new Error('HTML 缺少样式或脚本插槽');
  return html;
}

// 入口到叶子只能单向依赖。阻止模拟逻辑重新依赖 DOM、音频或渲染模块。
function checkDependencies(inputs) {
  const seen = new Set();
  const simulation = /^src\/(?:core|config|actor|combat|strategy)\//;
  function visit(name, path = []) {
    if (path.includes(name)) throw new Error('循环依赖 ' + [...path, name].join(' → '));
    if (seen.has(name)) return;
    seen.add(name);
    for (const dep of inputs[name].imports) {
      if (dep.external) continue;
      if (simulation.test(name) && !simulation.test(dep.path) && dep.path !== 'src/deck/state.js') {
        throw new Error('模拟层不能引用视图 ' + name + ' → ' + dep.path);
      }
      visit(dep.path, [...path, name]);
    }
  }
  for (const name of Object.keys(inputs)) visit(name);
}

if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const html = await bundle();
  await mkdir(join(root, 'dist'), { recursive: true });
  await writeFile(output, html);
  console.log(output, Buffer.byteLength(html), 'bytes');
}
