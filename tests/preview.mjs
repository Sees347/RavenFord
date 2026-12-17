import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { bundle } from '../scripts/build.mjs';

const fixtures = JSON.parse(
  await readFile(new URL('./fixtures/routes-v4.5.json', import.meta.url), 'utf8'),
);
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'chrome',
  headless: true,
  args: [
    '--enable-unsafe-swiftshader',
    '--use-angle=swiftshader',
    '--mute-audio',
    '--autoplay-policy=no-user-gesture-required',
  ],
});
const dir = await mkdtemp(join(tmpdir(), 'ravenford-test-'));
const file = join(dir, 'browser.html');
try {
  await writeFile(file, await bundle('tests/entry.js'));
  const p = await browser.newPage({ offline: true, viewport: { width: 1366, height: 768 } });
  const errors = [];
  p.on('pageerror', (e) => {
    errors.push(e.message);
    console.error(e.stack);
  });
  p.setDefaultTimeout(40000);
  await p.goto(pathToFileURL(file).href, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#load', { state: 'hidden' });
  console.log('Chrome/Edge', browser.version(), 'loaded offline');
  const press = (key) => p.keyboard.press(key);

  for(const lv of [3,4,5,6,7,3]){
    await p.evaluate(n=>rfTest.reset(n),lv);
    await p.evaluate(()=>rfTest.overview());
    await p.waitForFunction(()=>rfTest.game.map);
    await p.waitForTimeout(400);
    await p.screenshot({path:join(process.env.RF_SHOTS || dir,'map'+lv+'.png')});
    console.log(lv,await p.evaluate(n=>n===3?rfTest.routes([[3,0],[3,1],[3,2],[3,3]]).map(x=>x.slice(0,10)):rfTest.seven(n),lv));
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
  await unlink(file).catch((e) => {
    if (e.code !== 'ENOENT') throw e;
  });
  for(const lv of [3,4,5,6,7]) await unlink(join(dir,'map'+lv+'.png')).catch(()=>{}); await rmdir(dir);
}

