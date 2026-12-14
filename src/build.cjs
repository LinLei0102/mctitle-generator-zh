const fs = require('fs');
const path = require('path');
const dir = __dirname;

const keys = JSON.parse(fs.readFileSync(path.join(dir,'keys.json'),'utf8'));
const trA = JSON.parse(fs.readFileSync(path.join(dir,'tr_a.json'),'utf8'));
const delta = JSON.parse(fs.readFileSync(path.join(dir,'delta.json'),'utf8'));
const trB = JSON.parse(fs.readFileSync(path.join(dir,'tr_b.json'),'utf8'));
const extra = JSON.parse(fs.readFileSync(path.join(dir,'extra.json'),'utf8'));
const extra2 = JSON.parse(fs.readFileSync(path.join(dir,'extra2.json'),'utf8'));

if (keys.length !== trA.length) throw new Error('A mismatch ' + keys.length + ' vs ' + trA.length);
if (delta.length !== trB.length) throw new Error('B mismatch ' + delta.length + ' vs ' + trB.length);

const dict = {};
const dup = [];
for (let i = 0; i < keys.length; i++) {
  const k = keys[i], v = trA[i];
  if (!v) throw new Error('empty translation for ' + k);
  if (dict[k] !== undefined && dict[k] !== v) dup.push(k);
  dict[k] = v;
}
for (let i = 0; i < delta.length; i++) {
  const k = delta[i], v = trB[i];
  if (!v) throw new Error('empty translation for ' + k);
  if (dict[k] !== undefined && dict[k] !== v) dup.push(k);
  dict[k] = v;
}
for (const k of Object.keys(extra)) dict[k] = extra[k];
for (const k of Object.keys(extra2)) dict[k] = extra2[k];
const extra3 = JSON.parse(fs.readFileSync(path.join(dir,'extra3.json'),'utf8'));
for (const k of Object.keys(extra3)) dict[k] = extra3[k];
const extra4 = JSON.parse(fs.readFileSync(path.join(dir,'extra4.json'),'utf8'));
for (const k of Object.keys(extra4)) dict[k] = extra4[k];
const extra5 = JSON.parse(fs.readFileSync(path.join(dir,'extra5.json'),'utf8'));
for (const k of Object.keys(extra5)) dict[k] = extra5[k];
const extra6 = JSON.parse(fs.readFileSync(path.join(dir,'extra6.json'),'utf8'));
for (const k of Object.keys(extra6)) dict[k] = extra6[k];
const extra7 = JSON.parse(fs.readFileSync(path.join(dir,'extra7.json'),'utf8'));
for (const k of Object.keys(extra7)) dict[k] = extra7[k];
const extra8 = JSON.parse(fs.readFileSync(path.join(dir,'extra8.json'),'utf8'));
for (const k of Object.keys(extra8)) dict[k] = extra8[k];

// 丢掉原样保留（等于没翻）的条目，脚本里少跑一遍
const finalDict = {};
for (const k of Object.keys(dict)) {
  if (dict[k] === k) continue;
  finalDict[k] = dict[k];
}

fs.writeFileSync(path.join(dir,'zh-dict.json'), JSON.stringify(finalDict, null, 1));

const blockTok = require(path.join(dir,'block-tokens.cjs'));
const NO_SINGLE = new Set(['White','Light Gray','Gray','Black','Brown','Red','Orange','Yellow','Lime','Green','Cyan','Light Blue','Blue','Purple','Magenta','Pink','Log','Log Top','Planks','Shelf','Bricks','Brick','Tiles','Tile','Block','Carpet','Wool','Coral','Particle','Stalk','Mosaic','Fence','Slab','Stairs','Button','Sign','Base','Dead','Old','Empty','Occupied','Pale','Moss','Straw']);
const blockSingle = {};
for (const k of Object.keys(blockTok)) {
  if (k.includes(' ') || NO_SINGLE.has(k)) continue;
  if (blockTok[k].startsWith('（')) continue;
  blockSingle[k] = blockTok[k];
}
// 版本号由 package/命令行同步：node build.cjs 1.1.0
const tpl = fs.readFileSync(path.join(dir,'template.user.js'),'utf8');
const out = tpl.replace('__DICT__', JSON.stringify(finalDict)).replace('__BLOCK_TOKENS__', JSON.stringify(blockTok)).replace('__BLOCK_SINGLE__', JSON.stringify(blockSingle));
const outDir = path.join(dir, '..', 'dist');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'mctitle-zh.user.js'), out);

// 回填用户给的原始条目
let lines = ['// 提取数量: ' + keys.length + '（已回填中文，值即译文）'];
keys.forEach((k, i) => {
  lines.push('    ' + JSON.stringify(k) + ': ' + JSON.stringify(trA[i]) + ',');
});
let body = lines.join('\n');
body = body.replace(/,\s*$/, '');
fs.writeFileSync(path.join(outDir, 'entries-zh.txt'), body + '\n');

console.log('dict entries:', Object.keys(finalDict).length, '| identity dropped:', Object.keys(dict).length - Object.keys(finalDict).length);
console.log('dupes with conflicts:', dup.length ? dup.join(' | ') : 'none');
console.log('userscript bytes:', out.length);
