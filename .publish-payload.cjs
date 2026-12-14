const fs = require('fs');
const code = fs.readFileSync(__dirname + '/dist/mctitle-zh.user.js', 'utf8');
const readme = fs.readFileSync(__dirname + '/README.md', 'utf8');
const payload = {
  name: 'Minecraft Title Generator 汉化',
  description: 'mctitlegenerator.com 界面中文化（DOM 覆盖层，Alt+Z 随时切回英文）',
  content: readme,
  code,
  version: '1.1.1',
  tags: ['minecraft', '汉化', 'i18n', '工具'],
  type: 1,
  public: 1,
  unwell: 2,
  changelog: '首个发布版本：856 条词条 + 方块名组合词表，覆盖首页 / 生成器各面板 / 字体编辑器 / 预设库 / 致谢页 / EULA。'
};
fs.writeFileSync('/tmp/sc_payload.json', JSON.stringify(payload));
console.log('payload bytes', JSON.stringify(payload).length, 'code bytes', code.length);
