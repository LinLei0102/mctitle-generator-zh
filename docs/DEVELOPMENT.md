# mctitlegenerator.com 汉化脚本（DOM 覆盖层）

把 [mctitlegenerator.com](https://mctitlegenerator.com/) 的界面英文覆盖成中文，不改动网站任何文件，随时可一键切回英文。

## 交付物

| 文件 | 用途 |
|---|---|
| `dist/mctitle-zh.user.js` | **主交付物**，油猴脚本（也可直接粘进控制台运行） |
| `dist/待翻译条目_已汉化.txt` | 你给的 187 条条目，已逐条回填中文 |
| `zh-dict.json` | 词条表（英 → 中），改词条只动这个文件再 `node build.cjs` |
| `glossary.md` | 术语表：项目名定译、不译清单、必译统一表、标点规范 |
| `template.user.js` + `build.cjs` | 脚本模板与构建脚本（把词条内联进油猴脚本） |
| `shots/` | 五个页面的汉化后截图（验收证据） |

## 安装

**方式一 · 油猴（推荐）**

1. 装 Tampermonkey / Violentmonkey；
2. 新建脚本，把 `dist/mctitle-zh.user.js` 全文粘进去，保存；
3. 打开 https://mctitlegenerator.com/ ，默认即中文。

**方式二 · 临时试用**

打开网站 → F12 → Console → 粘入 `dist/mctitle-zh.user.js` 全文 → 回车。刷新即失效，适合先看效果。

## 开关与快捷键

网站本身没有「设置」面板，所以按油猴脚本的通行做法，把切换入口放在**脚本管理器菜单**里，没有往页面角落塞浮动按钮（那会挡住画布）。

| 操作 | 作用 |
|---|---|
| `Alt + Z` | 中文 ↔ English 切换（选择会记住） |
| `Alt + Shift + Z` | 导出当前页面所有未翻译条目到控制台 + 剪贴板 |
| 油猴菜单「切换 中文 / English」 | 同 Alt+Z |
| 油猴菜单「导出未翻译条目」 | 同 Alt+Shift+Z |
| 控制台 `MCTG_ZH.on()` / `.off()` / `.toggle()` / `.collect()` | 脚本化开关与采集 |

切回英文时是把原文本原样写回（脚本记了每个节点的原文），不是重新请求页面。

## 覆盖范围与验收

词条表 856 条 + 方块名组合词表 382 条：你给的 187 条 **100% 已翻译**；另补齐网站其它页面、编辑器各面板（含展开态、叠加层编辑器、平铺参数、版本选择器）、字体编辑器、致谢页、预设详情页与 EULA 弹窗的界面文案。

可平铺面板里 800 个 Minecraft 方块贴图名，用「词条 + 组合规则」两层覆盖：词条直命中 77 个，组合规则拼出 706 个（如 `White Concrete` → 白色混凝土、`Stripped Acacia Log Top` → 去皮金合欢原木（顶面）），剩下 17 个是贴图包名与作者署名等按术语表不译的内容。

真浏览器（Edge headless）逐页跑过，数据如下（`latin` = 页面中仍含拉丁字母的文本节点数，`未翻` = 采集器判定的未翻译条目）：

| 页面 | 已中文化节点 | 剩余 latin 节点 | 采集器未翻 | 脚本报错 |
|---|---|---|---|---|
| 首页 `/` | 56 | 40（全部是作者 / 预设名） | 34（均为人名） | 0 |
| 生成器 `/app/` | 35 | 2 | 0 | 0 |
| 字体编辑器 `/font-editor/` | 47 | 35（字体名） | 25（均为字体名） | 0 |
| 提交页 `/submit/` | 54 | 1 | 0 | 0 |
| 预设库 `/app/presets` | 54 | 42（预设名 / 用户名） | 32（均为用户内容） | 0 |
| 致谢页 `/credits/` | 794 | 133（作者名 / 字体名 / 库名） | 99（同上） | 0 |
| 预设详情 `/app/presets/1` | 全部界面文案 | 0 | 32（预设名 / 用户名） | 0 |
| 预设浮层（列表点开） | 全部界面文案 | 0 | 32（同上） | 0 |
| Tileables EULA 弹窗 | 7/7 条 | 0 | 0 | 0 |
| 面板展开态（贴图→自定义 / 颜色→渐变与混合 / 造型→整行·当前单词 / 字体上传区） | 33/33 条抽样 | 0 | 0 | 0 |
| 叠加层编辑器 / 字体编辑器拉伸区 / 替换预设确认弹窗 | 25/25 条抽样 | 0 | 0 | 0 |
| 可平铺方块贴图列表（800 条，含滚动加载） | 795 条中文 | 5（贴图包名） | 5（同上） | 0 |
| 平铺参数 / 版本选择器 / 下载提示 | 22/22 条抽样 | 0 | 0 | 0 |
| 日期格式（版本列表 / 预设分享时间） | 16/16 条抽样 | 0 | 0 | 0 |

生成器里 Text / Font / Texture / Colour / Overlays / Form / Transform / Camera / Render 十个面板逐个点开扫过；致谢页的「贡献者 / 授权字体」两个标签页也都扫过，面板内文案已全部中文化，仅剩字体名、贴图包名、用户名、第三方库名（three.js / Vue / opentype.js / Clipper2 / woff2-encoder）、`X` `Y` `Z`、`#ffffff`、`1K–8K` 这些**按术语表刻意不译**的 token。

面板展开后的控件文案（`No font uploaded`、`No texture uploaded`、`Choose an image`、`No file selected`、`Smooth gradient`、`Mix / Short hue / Long hue / Vivid`、`Spread evenly`、`Angle`、`Whole line / Current word`、`Layer words separately`、`3 words, Top Text` 等）也已补齐；`3 words, Top Text` 这类行信息由规则拼装（`N 个单词，顶部文字`）。

致谢页的计数串（`23 fonts, 63 textures, 17 overlays, 2 tileables, 4 shapes` → `23 个字体，63 张贴图，17 个叠加层，2 个可平铺，4 个形状`）、`Based on …`、`By A and B`、`by mrdoob, MIT licence`、`Minecraft Ten texture` 这类组合文案走规则生成，不塞进词条表。

回切验证：在 `/app/` 捕获 37 个文本节点，开→关后与原始快照逐条比对，**0 处差异**。

## 做法要点

- **DOM 覆盖层**：只在 `Text` 节点与 `placeholder / title / aria-label / alt / data-tooltip` 上做替换，不碰站点 JS、不改请求。
- **同步补翻**：`MutationObserver` 回调里立即翻译新增节点，不走 `setTimeout`，避免闪一帧英文；Vue 水合（hydration）重写的文本会被同一次回调再翻回来。
- **幂等保护**：文本里已无拉丁字母、或是单个字母（字符表）、或是 `#rrggbb` / 纯数字，一律跳过，不会来回改。
- **可回滚**：每个被改节点记住原文，`Alt+Z` 关掉时逐字写回。
- **动态文案**：数字/日期/组合标签用 22 条规则处理，例如 `62 people have made…`、`7 textures`、`+32 more`、`Shared 6 November 2026`、`Minecraft (Top Text)`、`Shown as the font's name…`。

## 维护（跟版）

1. 网站改版后，按 `Alt+Shift+Z` 导出未翻译条目（JSON 数组，已复制到剪贴板）；
2. 把英文键 + 中文值加进 `zh-dict.json`；
3. `node build.cjs` 重新生成 `dist/mctitle-zh.user.js`；
4. 想补规则（带数字/日期的句子）就改 `template.user.js` 里的 `RULES` 数组。

需要 Node 18+ 才能跑构建脚本；只装脚本的话不需要 Node。

## 已知不译 / 无法覆盖

- 首页/预设卡片里的**成品图**是渲染出的位图，图内文字属于用户标题内容，自然保持原样。
- 字体名、贴图包名、用户名、预设名按术语表保留原文，便于对号入座和检索。
- `1K / 2K / 4K / 8K`、`X / Y / Z`、`#ffffff` 属于参数 token，保留原文。
- 站点若新增文案，脚本不会崩，只是原样显示——用采集器捞出来补进词条即可。
