// Put the officer on the south approach to the fourth chapter's bridge for a camera check.
import {chromium} from 'playwright-core';
import {bundle} from '../scripts/build.mjs';
import {writeFile,mkdtemp,unlink,rmdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=await mkdtemp(join(tmpdir(),'rf44-')), file=join(dir,'preview.html');
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
try{
 await writeFile(file,await bundle('tests/entry.js'));
 const p=await b.newPage({viewport:{width:1366,height:768},offline:true});
 await p.goto(pathToFileURL(file).href);
 await p.waitForSelector('#load',{state:'hidden'});
 await p.evaluate(()=>{
   rfTest.reset(4);
   Object.assign(rfTest.game.actor,{x:-8.9,z:2.35,yaw:0,face:0,pitch:.42,zoom:3.75});
   rfTest.overview();
 });
 await p.keyboard.down('w');
 await p.waitForFunction(()=>rfTest.game.actor.z<-.1);
 await p.keyboard.up('w');
 await p.keyboard.press('Tab');
 await p.waitForFunction(()=>document.querySelector('#role').textContent.includes('桥面'));
 await p.waitForTimeout(500);
 await p.screenshot({path:'screenshots/bridge44.jpg',quality:92});
}finally{await b.close();await unlink(file);await rmdir(dir)}

