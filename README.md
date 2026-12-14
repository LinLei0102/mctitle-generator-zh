# Minecraft Title Generator 汉化 · mctitle-zh

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![ScriptCat 脚本猫](https://img.shields.io/badge/%F0%9F%90%B1-%E8%84%9A%E6%9C%AC%E7%8C%AB-%E5%B7%B2%E4%B8%8A%E6%9E%B6-0aa)](https://scriptcat.org/zh-CN/script-show-page/9622)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-ok-blue)](https://www.tampermonkey.net/)

给 [mctitlegenerator.com](https://mctitlegenerator.com/) 做界面中文化的用户脚本：纯 DOM 覆盖层，不动网站任何文件，**Alt+Z 随时切回英文**。

> 站点是 Ewan Howell 的 Minecraft 风格 3D 标题生成器（字体 / 贴图 / 预设 / 字体编辑器 / 提交系统）。本仓库只做界面文本汉化，不修改站点行为。

![生成器界面](docs/screenshots/app-text.png)

## 一键安装

**脚本猫（ScriptCat）** · 装好扩展后打开下面任意一个链接，脚本猫会弹出安装页，点「安装」即可：

| 线路 | 链接 |
|---|---|
| **脚本猫脚本页（推荐）** | https://scriptcat.org/zh-CN/script-show-page/9622 |
| 脚本猫一键安装 | `https://scriptcat.org/scripts/code/9622/mctitle-zh.user.js` |
| 国内镜像 | `https://ghproxy.net/https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/dist/mctitle-zh.user.js` |
| GitHub Raw | `https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/dist/mctitle-zh.user.js` |
| jsDelivr | `https://cdn.jsdelivr.net/gh/LinLei0102/mctitle-generator-zh@main/dist/mctitle-zh.user.js` |
| 版本锁定（v1.1.0） | [Releases](https://github.com/LinLei0102/mctitle-generator-zh/releases/latest) 里的 `mctitle-zh.user.js` |

镜像站只是转发 GitHub 的文件，脚本内容与仓库里的完全一致（可对比 [dist/mctitle-zh.user.js](dist/mctitle-zh.user.js) 的 SHA-256）。

**Tampermonkey / Violentmonkey**：同样点上面的链接直接安装，或把 [dist/mctitle-zh.user.js](dist/mctitle-zh.user.js) 全文粘进「新建脚本」。

脚本带 `@updateURL` / `@downloadURL`，指向仓库 main 分支的 dist 文件；脚本猫这边还接了仓库 Webhook，push 后商店条目会自动同步新版本（见 [docs/PUBLISH-SCRIPTCAT.md](docs/PUBLISH-SCRIPTCAT.md)）。

**只想看一眼效果**：打开网站 → F12 → Console → 粘入脚本全文 → 回车（刷新即失效）。

## 用法

| 操作 | 作用 |
|---|---|
| `Alt + Z` | 中文 ↔ English 切换（选择会记住） |
| `Alt + Shift + Z` | 导出当前页面未翻译条目到控制台 + 剪贴板 |
| 油猴 / 脚本猫菜单 | 上面两项的等价入口 |
| 控制台 `MCTG_ZH` | `.on()` / `.off()` / `.toggle()` / `.collect()` / `.untranslated()` |

站点本身没有「设置」面板，按脚本管理器的通行做法，切换入口放在**脚本菜单 + 快捷键**，不在页面角落塞浮动按钮（会挡画布）。

切回英文是把每个节点记录的原文逐字写回，不是重新加载页面。

## 覆盖范围

| 页面 | 状态 |
|---|---|
| 首页 / 预设库 / 预设详情 / 致谢页 / 提交页 | 全中文（人名、预设名按术语表保留原文） |
| 生成器：文字 / 字体 / 贴图 / 颜色 / 叠加层 / 造型 / 变换 / 摄像机 / 渲染 | 全中文，含各面板展开态 |
| 叠加层编辑器、平铺参数、混合模式、版本选择器 | 全中文 |
| 可平铺的 800 个 Minecraft 方块贴图名 | 词条 + 组合规则覆盖 783 个，其余为贴图包名 |
| 字体编辑器、EULA 弹窗、替换预设确认框 | 全中文 |

数字/日期/组合文案走规则生成，不堆词条：`23 fonts, 63 textures` → `23 个字体，63 张贴图`；`15 Sept 2026` → `2026 年 9 月 15 日`；`Minecraft (Top Text)` → `Minecraft（顶部文字）`；`3 words, Top Text` → `3 个单词，顶部文字`。

![可平铺方块名](docs/screenshots/tileables.png)
![叠加层与混合模式](docs/screenshots/colour-panel.png)
![致谢页](docs/screenshots/credits.png)

## 不译 / 无法覆盖

- 字体名（Minecraft Ten / Five Bold / Block Serif …）、贴图包名（Mine-Imator Family / Simplacity / Create Mod …）、用户名与预设名：保留原文，便于对号入座。
- `#ffffff`、`1K–8K`、`X/Y/Z` 轴标签、单字母 A–Z（字符表）等参数 token 保留。
- 预设缩略图里的成品图是位图渲染，图内文字属于标题内容，不处理。
- 站点改版新增的文案不会让脚本报错，只是原样显示——用 `Alt+Shift+Z` 捞出来补词条即可。

## 仓库结构

```
dist/mctitle-zh.user.js     构建产物（装这个）
dist/entries-zh.txt         站点原始 187 条条目回填结果
src/template.user.js        脚本源码（规则、DOM 覆盖逻辑、开关）
src/build.cjs               把词条内联进脚本
src/zh-dict.json            词条表（856 条）
src/block-tokens.cjs        方块名组合词表（382 条，覆盖 800 个贴图名）
src/extra*.json             补充词条（按批次）
docs/glossary.md            术语表：定译、不译清单、统一译法、日期与方块名规则
docs/DEVELOPMENT.md         原始开发记录（抓取脚本、验收数据、踩坑）
```

## 自己维护 / 跟版

```bash
git clone https://github.com/LinLei0102/mctitle-generator-zh
cd mctitle-generator-zh
# 1) 改 src/zh-dict.json 或 src/extra*.json 加词条；改 src/template.user.js 的 RULES 加规则
# 2) 重新构建
node src/build.cjs
```

站点改版后：按 `Alt+Shift+Z` 导出未翻译条目 → 加进词条表 → `node src/build.cjs` → 提交。

## 说明

- 脚本只改 `Text` 节点与 `placeholder / title / aria-label / alt / data-tooltip` 属性，不注入网络请求、不读取账号数据。
- 中文译名由社区习惯整理（贴图 / 叠加层 / 描边 / 端点符 / 拉伸区…），术语表见 [docs/glossary.md](docs/glossary.md)。
- 本站与 Minecraft 均为其各自权利人所有；本仓库是非官方汉化，与站点作者无隶属关系。

## License

[MIT](LICENSE) —— 脚本代码可自由使用与修改；站点文本的原著作权归原作者 Ewan Howell。
