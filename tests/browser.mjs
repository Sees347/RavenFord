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
  const locked = async (id) => {
    await p.waitForFunction((expected) => (document.pointerLockElement?.id ?? null) === expected, id, {
      timeout: 6000,
    });
    if (id)
      assert.equal(await p.locator('#' + id).evaluate((el) => getComputedStyle(el).cursor), 'none');
  };
  const angles = () =>
    p.evaluate(() => {
      const a = rfTest.duel?.view ?? rfTest.game.actor;
      return [a.yaw, a.pitch];
    });
  const checkMouse = async (x, y) => {
    const [yaw, pitch] = await angles();
    await p.mouse.move(x, y);
    const [next, tilt] = await angles();
    assert.ok(next > yaw && tilt > pitch, JSON.stringify({ yaw, pitch, next, tilt }));
  };
  assert.equal(await p.locator('#board').evaluate((el) => getComputedStyle(el).cursor), 'none');
  await p.mouse.move(495, 310);
  await checkMouse(525, 326);
  await p.evaluate(() => rfTest.reset(1));
  await press('v');
  await p.waitForFunction(() => document.getElementById('reserve').textContent.includes('自由视角'));
  await press('v');
  await p.waitForFunction(() => document.getElementById('reserve').textContent.includes('跟随视角'));
  await p.evaluate(() => Object.assign(rfTest.game.actor, { x: 2, z: 6.3, yaw: 0, face: 0 }) && true);
  await p.keyboard.down('d');
  await locked('board');
  const follow = await p.evaluate(() => rfTest.checkFollow());
  await p.keyboard.up('d');
  assert.ok(follow.turn > 1.5 && Math.abs(follow.drift) < 0.015, JSON.stringify(follow));
  assert.ok(follow.centerError < 0.03 && follow.maxOffset < 0.15, JSON.stringify(follow));
  console.log('Pass: world direction and follow framing', follow);
  await checkMouse(575, 342);
  const held = await angles();
  await p.mouse.down({ button: 'right' });
  await p.mouse.move(620, 362);
  await p.mouse.up({ button: 'right' });
  assert.deepEqual(await angles(), held);
  await press('p');
  await locked(null);
  assert.ok(await p.evaluate(() => rfTest.panels.dialog));
  await p.mouse.move(570, 311);
  assert.deepEqual(await angles(), held);
  await press('Space');
  await locked('board');
  await press('Escape');
  await locked(null);
  await p.mouse.move(680, 360);
  await p.waitForFunction(() => document.getElementById('reserve').textContent.includes('鼠标已释放'));
  assert.deepEqual(await angles(), held);
  assert.notEqual(await p.locator('#board').evaluate((el) => getComputedStyle(el).cursor), 'none');
  await p.evaluate(() => rfTest.reset(1));
  console.log('Pass: button-free mouse look, right drag ignored, pause and Esc release');
  await p.mouse.move(630,330);
  await p.mouse.wheel(0,120);
  await p.waitForFunction(()=>rfTest.game.actor.zoom>3 && !rfTest.game.map);
  await p.mouse.wheel(0,1500);
  await p.waitForFunction(()=>rfTest.game.map);
  await locked(null);
  assert.equal(await p.evaluate(()=>rfTest.game.mode),'ready');
  await p.evaluate(()=>{
    const {actor,giants}=rfTest.game;
    Object.assign(actor,{x:2,z:6.3,yaw:2.7});
    Object.assign(giants[0],{x:3.7,z:6.3});
  });
  await p.keyboard.down('d');
  await p.waitForFunction(()=>rfTest.game.actor.x>2.25 && rfTest.game.autoHits>0);
  await p.keyboard.up('d');
  await p.keyboard.down('a');
  await p.waitForFunction(()=>rfTest.game.actor.x<2);
  await p.keyboard.up('a');
  await p.mouse.wheel(0,-120);
  await p.waitForFunction(()=>!rfTest.game.map && rfTest.game.actor.zoom<5.4);
  await p.evaluate(()=>rfTest.reset(1));
  console.log('Pass: wheel zoom, tactical A/D, automatic melee and wheel return');
  await p.evaluate(()=>{
    rfTest.reset(4);
    Object.assign(rfTest.game.actor,{x:-8.9,z:2.35,yaw:2.6});
    rfTest.overview();
  });
  await p.keyboard.down('w');
  await p.waitForFunction(()=>rfTest.game.actor.z<.65);
  await p.keyboard.up('w');
  await p.keyboard.down('d');
  await p.waitForFunction(()=>rfTest.game.actor.x>-8.36);
  await p.evaluate(()=>rfTest.runFrames(35));
  await p.keyboard.up('d');
  assert.ok(await p.evaluate(()=>rfTest.game.actor.x<=-8.339));
  await press('Tab');
  await p.waitForFunction(()=>document.getElementById('role').textContent.includes('桥面'),null,{timeout:5000});
  await press('Tab');
  await p.keyboard.down('s');
  await p.waitForFunction(()=>rfTest.game.actor.z>2.25);
  await p.keyboard.up('s');
  await p.evaluate(()=>rfTest.reset(1));
  console.log('Pass: W/S on deck, rail collision, camera switch and return to shore');
  const point = (id) => p.evaluate((i) => rfTest.point(i), id);
  await press('Tab');
  await p.waitForFunction(() => rfTest.game.map);
  await locked(null);
  assert.notEqual(await p.locator('#board').evaluate((el) => getComputedStyle(el).cursor), 'none');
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
  await locked('board');
  await press('f');
  await p.evaluate(() => rfTest.runFrames(36));
  assert.ok(await p.evaluate(() => rfTest.game.actor.deck));
  await p.mouse.move(510, 315);
  await checkMouse(680, 599);
  assert.ok(await p.evaluate(() => rfTest.game.actor.looked));
  await p.mouse.wheel(0, 2400);
  await p.waitForFunction(() => rfTest.game.actor.zoom === 4.32 && rfTest.game.map);
  await locked(null);
  await press('Tab');
  await locked('board');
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
  await press('Tab');
  await locked(null);
  await p.mouse.move(550, 330);
  await p.evaluate(() => rfTest.reset(1));
  await p.mouse.down({ button: 'middle' });
  await p.mouse.up({ button: 'middle' });
  await locked('board');
  assert.ok(await p.evaluate(() => !!rfTest.game.actor.lock));
  await p.mouse.move(578, 343);
  assert.ok(await p.evaluate(() => !!rfTest.game.actor.lock));
  await p.keyboard.down('w');
  await p.mouse.down();
  await p.evaluate(() => rfTest.runFrames(280));
  await p.mouse.up();
  await p.keyboard.up('w');
  assert.ok(await p.evaluate(() => rfTest.game.hits > 0));
  await p.evaluate(() => rfTest.setupStrike());
  await press('g');
  await locked(null);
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
  await locked('deckMode');
  await p.mouse.move(480, 320);
  await checkMouse(530, 334);
  await p.keyboard.down('k');
  await p.waitForFunction(() => rfTest.duel.player.block);
  await p.keyboard.up('k');
  await press('q');
  await press('p');
  await locked(null);
  assert.equal(await p.evaluate(() => rfTest.duel.phase), 'pause');
  await p.click('#dYes');
  await locked('deckMode');
  assert.equal(await p.evaluate(() => rfTest.practice()), 6);
  await locked(null);
  console.log('Pass: deck mouse look, K guard, resume, release at result');
  await p.click('#dYes');
  assert.equal(await p.evaluate(() => rfTest.audio()), 25);
  console.log('Pass: melee, strike, pause, deck practice, 25 audio clips');
  assert.deepEqual(await p.evaluate(() => rfTest.boarding()), [14,0,false]);
  assert.deepEqual(await p.evaluate(() => [rfTest.game.ship.team, rfTest.game.actor.deck]), [1, true]);
  await press('r');
  await p.click('#ok');
  assert.equal(await p.evaluate(() => rfTest.game.mode), 'ready');
  console.log('Pass: direct ship damage and restart');
  await p.evaluate(()=>{rfTest.reset(5);rfTest.overview();rfTest.game.ship.x=14.999;rfTest.game.ship.hp=14;});
  await p.click('#start');
  await p.waitForFunction(()=>rfTest.game.finalWave && rfTest.game.relief && rfTest.game.delivery<20);
  assert.deepEqual(await p.evaluate(()=>[rfTest.game.allies.length,rfTest.game.giants.filter(g=>g.final).length]),[2,4]);
  await p.waitForFunction(()=>document.getElementById('deliver').textContent.includes('坚守'));
  console.log('Pass: final offensive and allied giants rendered');
  const log = await p.evaluate((rows) => rfTest.routes(rows), fixtures);
  assert.deepEqual(log.filter(r=>r[0]<3), fixtures.filter(r=>r[0]<3));
  assert.deepEqual(log.filter(r=>r[0]===3).map(r=>r[2]),['loss','win','win','win']);
  console.log('Pass: 8 campaign routes with scene collisions');
  await p.evaluate(() => {
    rfTest.reset(1);
    document.getElementById('board').requestPointerLock = () =>
      Promise.reject(new DOMException('Pointer lock unavailable', 'NotAllowedError'));
  });
  await p.mouse.move(440, 290);
  await press('w');
  await locked(null);
  await checkMouse(500, 320);
  await press('Escape');
  const frozen = await angles();
  await p.mouse.move(540, 338);
  assert.deepEqual(await angles(), frozen);
  await p.mouse.click(540, 338);
  assert.equal(await p.evaluate(() => rfTest.game.actor.slash), 0);
  await checkMouse(565, 352);
  console.log('Pass: mouse look and click to resume without pointer lock');
  await p.evaluate(() => rfTest.reset(3));
  await press('Tab');
  await p.waitForFunction(()=>rfTest.game.map);
  const ground = (x,z)=>p.evaluate(([a,b])=>rfTest.ground(a,b),[x,z]);
  await press('x');
  assert.equal(await p.evaluate(()=>rfTest.game.ratio),2);
  await press('x');
  const deploy=async (id,x,z)=>{
    await p.mouse.move(...await point(id));
    await p.mouse.down();
    await p.mouse.move(...await ground(x,z),{steps:3});
    await p.mouse.up();
  };
  await deploy(0,-10,5.5);
  await p.waitForFunction(()=>rfTest.game.unitId===0);
  await press('Escape');
  await deploy(1,-1,5.2);
  await p.waitForFunction(()=>rfTest.game.unitId===1);
  await press('q');
  assert.equal(await p.evaluate(()=>rfTest.game.unitId),0);
  await press('e');
  assert.equal(await p.evaluate(()=>rfTest.game.unitId),1);
  assert.equal(await p.evaluate(()=>rfTest.game.skill),0);
  await p.mouse.click(...await ground(-2.9,-4.4));
  assert.ok(await p.evaluate(()=>rfTest.game.armies.find(a=>a.id===1).flag.z<0));
  if(process.env.RF_PREVIEW) await p.screenshot({path:process.env.RF_PREVIEW});
  await press('t');
  assert.ok(await p.evaluate(()=>rfTest.game.skill>0));
  await p.mouse.click(...await p.evaluate(()=>{
    const [x,y]=rfTest.game.giants[0].tag;
    return [x,y+document.querySelector('#board').getBoundingClientRect().top];
  }));
  assert.ok(await p.evaluate(()=>rfTest.game.armies.find(a=>a.id===1).hunt?.hp));
  await p.mouse.click(...await point(8));
  assert.equal(await p.evaluate(()=>rfTest.game.armies.find(a=>a.id===1).to),8);
  await p.mouse.click(...await ground(0,0),{button:'right'});
  assert.equal(await p.evaluate(()=>rfTest.game.unitId),null);
  await p.locator('#companies [data-unit="0"]').click();
  assert.equal(await p.evaluate(()=>rfTest.game.unitId),0);
  await press('Tab');
  assert.ok(await p.evaluate(()=>!rfTest.game.map && rfTest.game.unitId===null && rfTest.game.armies[0].flag));
  console.log('Pass: deployment, selection, redirection, intercept, ship, hotkeys and return');
  await p.evaluate(()=>rfTest.reset(1));
  await p.click('#brand');
  assert.equal(await p.locator('#chapters button').count(),7);
  assert.ok(await p.evaluate(()=>Array.from(document.querySelectorAll('#chapters button')).every(b=>{
    const r=b.getBoundingClientRect();
    return r.top>0 && r.bottom<=innerHeight && b.contains(document.elementFromPoint(r.left+20,r.top+r.height/2));
  })));
  if(process.env.RF_SHOTS) await p.screenshot({path:process.env.RF_SHOTS+'/menu.png'});
  await p.locator('#chapters button').nth(6).click();
  assert.equal(await p.evaluate(()=>rfTest.game.level),7);
  await press('Tab');
  await p.click('#start');
  await p.evaluate(()=>rfTest.runFrames(320));
  await p.waitForSelector('#warClock.alert');
  if(process.env.RF_SHOTS) await p.screenshot({path:process.env.RF_SHOTS+'/map.png'});
  for(const lv of [4,5,6,7]){
    const idle=await p.evaluate(n=>rfTest.seven(n,false),lv);
    const run=await p.evaluate(n=>rfTest.seven(n),lv);
    console.log('Chapter',idle,run);
    assert.equal(idle[1],'loss');
    assert.equal(run[1],'win');
    await p.waitForSelector('#shade:not([hidden])');
    if(process.env.RF_SHOTS && lv===7) await p.screenshot({path:process.env.RF_SHOTS+'/end.png'});
    await p.click('#ok');
    assert.equal(await p.evaluate(()=>rfTest.game.level),Math.min(7,lv+1));
  }
  // Use the actual highlighted flags. Wait for the moving label to reproject
  // after advancing the simulation, even on low frame-rate WebGL devices.
  const readOrder = name => p.waitForFunction(title => document.querySelector('#orderTitle').textContent===title,name);
  async function clickGuide(type) {
    const target=p.locator('.pin[data-guide="'+type+'"]');
    await target.waitFor({state:'visible'});
    const r=await target.boundingBox(), card=await p.locator('#scroll').boundingBox();
    assert.ok(r.y>card.y+card.height || r.x>card.x+card.width || r.x+r.width<card.x, '军令遮住了旗标');
    await p.mouse.click(r.x+r.width/2,r.y+r.height/2);
  }
  await p.evaluate(()=>rfTest.reset(1));
  await readOrder('护送绞盘船');
  await press('i');
  assert.ok(await p.locator('#scroll').isHidden());
  assert.ok(await p.evaluate(()=>document.querySelector('#orderToggle').getBoundingClientRect().top >
     document.querySelector('#objective').getBoundingClientRect().bottom));
  await p.click('#orderToggle');
  await p.click('#orderAction');
  await readOrder('征调守军');
  await clickGuide('flag');
  await readOrder('增援绞盘船');
  assert.equal(await p.evaluate(()=>rfTest.game.time),0);
  await clickGuide('ship');
  await p.waitForFunction(()=>rfTest.game.escort.landed===18);
  await p.evaluate(()=>rfTest.runFrames(210));
  await readOrder('随船护卫');
  const shipFlag=await p.locator('.pin.ship').boundingBox();
  const letter=await p.locator('#scroll').boundingBox();
  assert.ok(shipFlag.x+shipFlag.width<letter.x || shipFlag.y>letter.y+letter.height);
  await p.evaluate(()=>rfTest.runFrames(400));
  await readOrder('南岸接防');
  await clickGuide('flag');
  await readOrder('增援绞盘船');
  await clickGuide('ship');
  await p.waitForFunction(()=>rfTest.game.escort.waves===2);
  await p.evaluate(()=>rfTest.runFrames(1150));
  await p.waitForSelector('#chainWork:not([hidden])');
  assert.ok(await p.evaluate(()=>rfTest.game.delivery>0 && rfTest.game.delivery<=20));
  await press('p');
  await p.waitForSelector('#shade:not([hidden])');
  await press('Space');
  await p.evaluate(()=>rfTest.runFrames(1220));
  await p.waitForSelector('#shade:not([hidden])');
  assert.equal(await p.evaluate(()=>rfTest.game.mode),'win');
  await p.click('#ok');
  assert.equal(await p.evaluate(()=>rfTest.game.level),2);
  assert.ok(await p.locator('#orders').isHidden());
  assert.equal(await p.locator('[data-guide]').count(),0);
  console.log('Pass: optional tutorial, two reinforcements, hold, victory and chapter switch');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await unlink(file).catch((e) => {
    if (e.code !== 'ENOENT') throw e;
  });
  await rmdir(dir);
}
