// Set the ship just before arrival and below half health to exercise both waves.
import {chromium} from 'playwright-core';
import {bundle} from '../scripts/build.mjs';
import {writeFile,mkdtemp,unlink,rmdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=await mkdtemp(join(tmpdir(),'rf45-')),file=join(dir,'preview.html');
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
try{
 await writeFile(file,await bundle('tests/entry.js'));
 const p=await b.newPage({viewport:{width:1440,height:810},offline:true});p.on('pageerror',e=>console.error(e.stack));
 await p.goto(pathToFileURL(file).href);
 await p.waitForSelector('#load',{state:'hidden',timeout:18000});
 await p.evaluate(()=>{rfTest.reset(4);rfTest.overview()});
 await p.waitForTimeout(850);
 await p.screenshot({path:'screenshots/escort45.jpg',quality:91});
 await p.evaluate(()=>{const g=rfTest.game;g.ship.hp=14;g.ship.x=14.999;g.ship.n=6;g.patrol=null;g.time=62;g.nextWave=66;g.war.nextGiant=71;g.war.nextRaid=76;});
 await p.click('#start');await p.evaluate(()=>rfTest.runFrames(90));
 await p.waitForTimeout(850);
 await p.screenshot({path:'screenshots/laststand45.jpg',quality:93});
}finally{await b.close();await unlink(file);await rmdir(dir)}
