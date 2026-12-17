import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { bundle } from '../scripts/build.mjs';

const fixtures = JSON.parse(
  await readFile(new URL('./fixtures/routes-v3.5.json', import.meta.url), 'utf8'),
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
  await press('v');
  await p.waitForFunction(() => document.getElementById('reserve').textContent.includes('自由视角'));
  await press('v');
  await p.waitForFunction(() => document.getElementById('reserve').textContent.includes('跟随视角'));
  await p.evaluate(() => Object.assign(rfTest.game.actor, { x: 2, z: 6.3, yaw: 0, face: 0 }) && true);
  await p.keyboard.down('d');
  const follow = await p.evaluate(() => rfTest.checkFollow());
  await p.keyboard.up('d');
  assert.ok(follow.turn > 1.5 && Math.abs(follow.drift) < 0.015, JSON.stringify(follow));
  assert.ok(follow.centerError < 0.03 && follow.maxOffset < 0.15, JSON.stringify(follow));
  console.log('Pass: world direction and follow framing', follow);
  await p.evaluate(() => rfTest.reset(1));
  const point = (id) => p.evaluate((i) => rfTest.point(i), id);
  await press('Tab');
  await p.waitForFunction(() => rfTest.game.map);
  for (const auto of [false, true]) {
    await p.mouse.click(...(await point(0)), { button: 'right' });
    assert.equal(await p.evaluate(() => rfTest.game.nodes[0].auto), auto);
  }
  await p.mouse.move(...(await point(0)));
  await p.mouse.down();
  await p.mouse.move(...(await point(8)), { steps: 4 });
  await p.mouse.up();
  assert.equal(await p.evaluate(() => rfTest.game.orders), 1);
  await p.evaluate(() => rfTest.runFrames(480));
  await press('Tab');
  await press('f');
  await p.evaluate(() => rfTest.runFrames(36));
  assert.ok(await p.evaluate(() => rfTest.game.actor.deck));
  await p.mouse.move(510, 315);
  await p.mouse.down({ button: 'right' });
  await p.mouse.move(680, 599, { steps: 2 });
  await p.mouse.up({ button: 'right' });
  await p.mouse.wheel(0, 2400);
  await p.waitForFunction(() => rfTest.game.actor.zoom === 4.32);
  assert.ok(await p.evaluate(() => rfTest.game.actor.pitch <= 0.335 && rfTest.checkViews()));
  for (const [width, height] of [
    [1280, 720],
    [1920, 1080],
    [1920, 810],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForFunction((w) => rfTest.width === w, width);
    assert.equal(await p.evaluate(() => rfTest.checkCamera()), 432);
  }
  console.log('Pass: dispatch, boarding, 20 view switches, 1296 camera positions');
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.evaluate(() => rfTest.reset(1));
  await p.mouse.click(550, 330, { button: 'middle' });
  assert.ok(await p.evaluate(() => !!rfTest.game.actor.lock));
  await p.keyboard.down('w');
  await p.mouse.down();
  await p.evaluate(() => rfTest.runFrames(280));
  await p.mouse.up();
  await p.keyboard.up('w');
  assert.ok(await p.evaluate(() => rfTest.game.hits > 0));
  await p.evaluate(() => rfTest.setupStrike());
  await press('g');
  await p.mouse.click(...(await p.evaluate(() => rfTest.target())));
  assert.deepEqual(
    await p.evaluate(() => [rfTest.game.strike?.before, rfTest.game.strike?.after]),
    [12, 7],
  );
  await press('Escape');
  assert.ok(await p.evaluate(() => rfTest.panels.dialog));
  await press('Escape');
  await p.evaluate(() => rfTest.reset(1));
  await p.click('#practice');
  await p.click('#dYes');
  assert.equal(await p.locator('#battleTitle strong').textContent(), '甲板演练');
  assert.equal(await p.evaluate(() => rfTest.practice()), 6);
  await p.click('#dYes');
  assert.equal(await p.evaluate(() => rfTest.audio()), 25);
  console.log('Pass: melee, strike, pause, deck practice, 25 audio clips');
  assert.equal(await p.evaluate(() => rfTest.boarding()), 6);
  await p.click('#dNo');
  assert.deepEqual(await p.evaluate(() => [rfTest.game.ship.team, rfTest.game.actor.deck]), [2, false]);
  await press('r');
  await p.click('#ok');
  assert.equal(await p.evaluate(() => rfTest.game.mode), 'ready');
  console.log('Pass: boarding encounter, retreat and restart');
  const log = await p.evaluate((rows) => rfTest.routes(rows), fixtures);
  assert.deepEqual(log, fixtures);
  assert.deepEqual(errors, []);
  console.log('Pass: 8 V3.5 routes with scene collisions');
} finally {
  await browser.close();
  await unlink(file).catch((e) => {
    if (e.code !== 'ENOENT') throw e;
  });
  await rmdir(dir);
}
