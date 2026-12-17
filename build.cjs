// Recovered project. Keep all text files in their original line ending style.
const fs = require('node:fs');
const path = require('node:path');
const read = p => fs.readFileSync(path.join(__dirname,p), 'utf8');
const map = JSON.parse(read('assets/manifest.json'));
function embed(text) {
  return text.replace(/__INLINE_(\d+)__/g, (_,i) => fs.readFileSync(path.join(__dirname,map[i])).toString('base64'));
}
const html = embed(read('src/shell.html'))
  .replace('/*__LIBRARY__*/', () => read('vendor/three.r171.js'))
  .replace('/*__PLAY__*/', () => embed(read('src/resources.txt')) + read('src/game.js'));
const dir = path.join(__dirname, 'dist');
fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir, 'RavenFord.html'),html);
console.log(require('node:crypto').createHash('sha256').update(html).digest('hex'));
