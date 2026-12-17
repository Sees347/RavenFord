// Reproduce an opening skirmish with real wheel input and the normal fixed step.
import { chromium } from 'playwright-core';
import { bundle } from '../scripts/build.mjs';
import { writeFile, mkdtemp, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const dir=await mkdtemp(join(tmpdir(),'rf43-'));
const file=join(dir,'preview.html');
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
try {
  await writeFile(file,await bundle('tests/entry.js'));
  const p=await browser.newPage({viewport:{width:1440,height:810},offline:true});
  await p.goto(pathToFileURL(file).href);
  await p.waitForSelector('#load',{state:'hidden'});
  await p.mouse.move(560,335);
  await p.mouse.wheel(0,1200);
  await p.waitForFunction(()=>rfTest.game.map);
  await p.evaluate(()=>{
    // Freeze after the first registered hit, before the arc fades.
    const raf=window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame=fn=>raf(ts=>{
      if(!rfTest.game.autoHits) fn(ts);
      else window.captured=true;
    });
  });
  await p.keyboard.down('d');
  await p.waitForFunction(()=>window.captured,null,{timeout:15000});
  await p.keyboard.up('d');
  await p.screenshot({path:'screenshots/tactical43.jpg',quality:92});
}finally{
  await browser.close();await unlink(file);await rmdir(dir);
}
