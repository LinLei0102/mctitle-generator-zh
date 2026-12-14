// ==UserScript==
// @name         Minecraft Title Generator 汉化
// @name:en      Minecraft Title Generator Chinese
// @namespace    https://github.com/LinLei0102/mctitle-generator-zh
// @version      1.1.0
// @description  mctitlegenerator.com 界面中文化（DOM 覆盖层，随时可切回英文）
// @author       LinLei0102
// @license      MIT
// @icon         https://mctitlegenerator.com/favicon.svg
// @homepageURL  https://github.com/LinLei0102/mctitle-generator-zh
// @supportURL   https://github.com/LinLei0102/mctitle-generator-zh/issues
// @updateURL    https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/dist/mctitle-zh.user.js
// @downloadURL  https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/dist/mctitle-zh.user.js
// @match        https://mctitlegenerator.com/*
// @match        https://*.mctitlegenerator.com/*
// @run-at       document-end
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @noframes
// ==/UserScript==

/*
 * 用法
 *   1) 装到 Tampermonkey / Violentmonkey 里，打开 mctitlegenerator.com 即生效。
 *   2) 也可以直接把整段代码粘到开发者工具 Console 里跑（不依赖 GM_* API）。
 *
 * 开关与工具（网站本身没有设置面板，所以走脚本管理器菜单 + 快捷键）
 *   Alt+Z          中文 / English 切换
 *   Alt+Shift+Z    导出当前页面所有未翻译条目到控制台与剪贴板
 *   控制台 API     window.MCTG_ZH.on() / .off() / .toggle() / .collect() / .untranslated()
 */

(function () {
  'use strict';

  if (window.__MCTG_ZH_INSTALLED__) return;
  window.__MCTG_ZH_INSTALLED__ = true;

  /* ------------------------------------------------------------------ 词典 */
  var DICT = __DICT__;

  /* ------------------------------------------- 方块贴图名的组合词表 */
  var BLOCK_TOKENS = __BLOCK_TOKENS__;
  var BLOCK_SINGLE = __BLOCK_SINGLE__;

  function composeBlock(s) {
    var w = s.split(' ');
    if (w.length === 1) return BLOCK_SINGLE[s] || null;
    if (w.length > 6) return null;
    var out = [], i = 0;
    while (i < w.length) {
      var m = false;
      for (var n = Math.min(5, w.length - i); n >= 1; n--) {
        var key = w.slice(i, i + n).join(' ');
        if (BLOCK_TOKENS[key]) { out.push(BLOCK_TOKENS[key]); i += n; m = true; break; }
      }
      if (!m) {
        if (/^\d+$/.test(w[i])) { out.push(' ' + w[i]); i++; continue; }
        return null;
      }
    }
    return out.join('');
  }

  /* ------------------------------------------------------------ 规则与常量 */
  var PLACEMENTS = {
    'Top Text': '顶部文字',
    'Front Text': '正面文字',
    'Bottom Text': '底部文字',
    'Side Text': '侧面文字',
    'Small Text': '小号文字',
    'Edition Text': '版本文字',
    'Blank': '空白'
  };

  var UNITS = {
    'texture': '张贴图', 'textures': '张贴图',
    'overlay': '个叠加层', 'overlays': '个叠加层',
    'tileable': '个可平铺', 'tileables': '个可平铺',
    'variant': '种变体', 'variants': '种变体',
    'file': '个文件', 'files': '个文件',
    'shape': '个形状', 'shapes': '个形状',
    'font': '个字体', 'fonts': '个字体',
    'preset': '个预设', 'presets': '个预设',
    'title': '个标题', 'titles': '个标题',
    'person': '个人', 'people': '个人',
    'style': '种样式', 'styles': '种样式',
    'word': '个单词', 'words': '个单词'
  };

  var KIND = { 'font': '字体', 'texture': '贴图', 'shape': '形状' };

  // 月份：全称 + 缩写都要覆盖（站点用的是 "Sept" 这种 4 字母缩写）
  var MONTHS = {
    jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
    may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8,
    sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11,
    dec: 12, december: 12
  };

  function monthNum(name) {
    if (!name) return 0;
    return MONTHS[String(name).toLowerCase().replace(/\.$/, '')] || 0;
  }

  function formatDate(day, name, year) {
    var mon = monthNum(name);
    if (!mon) return null;
    return year + ' 年 ' + mon + ' 月 ' + Number(day) + ' 日';
  }

  // 判定「是不是已经是中文」用：这些词允许残留英文
  var KEEP = /Minecraft|Blockbench|Discord|GitHub|Mojang|Microsoft|Java|GTA|Pixel|SMP|Wiki|Lagoona|Gurgles|MINI|Boxy|BlocParty|Cubeoidal|Serif|Daydream|Ten|Five|Seven|Mine-Imator|PNG|SVG|ID|JSON/g;

  var RULES = [
    // 组合标签：Minecraft (Top Text) / Minecraft Ten (Blank) (Top Text)
    [/^(.*?)\s*\((Top Text|Front Text|Bottom Text|Side Text|Small Text|Edition Text|Blank)\)$/, function (m) {
      var head = translate(m[1].trim()) || m[1].trim();
      return head + '（' + (PLACEMENTS[m[2]] || m[2]) + '）';
    }],
    // 页面标题
    [/^(.+?) \| Minecraft Title Generator$/, function (m) {
      return (translate(m[1].trim()) || m[1].trim()) + ' | Minecraft 标题生成器';
    }],
    [/^Minecraft Title Generator - (.+)$/, function (m) {
      return 'Minecraft 标题生成器 - ' + (translate(m[1].trim()) || m[1].trim());
    }],
    // 预设缩略图 alt
    [/^A preview of the (.+) title$/, function (m) { return '「' + m[1] + '」标题的预览'; }],
    // 投票 / 使用量 / 分享
    [/^[Ff]rom (\d+) votes$/, function (m) { return '来自 ' + m[1] + ' 个投票'; }],
    [/^(\d[\d,]*) uses in total, (\d[\d,]*) in the last 7 days$/, function (m) {
      return '共使用 ' + m[1] + ' 次，最近 7 天 ' + m[2] + ' 次';
    }],
    [/^(\d+) of (\d+) shares left today$/, function (m) { return '今天还剩 ' + m[1] + '/' + m[2] + ' 次分享'; }],
    [/^Shared (\d{1,2}) ([A-Za-z.]+) (\d{4})$/, function (m) {
      var d = formatDate(m[1], m[2], m[3]);
      return d ? '分享于 ' + d : null;
    }],
    // 计数型文案
    [/^(\d[\d,]*) people have made the fonts, textures and shapes in the generator\.$/, function (m) {
      return '生成器里有 ' + m[1] + ' 个人制作了字体、贴图和形状。';
    }],
    [/^Height and width count squares, and one click paints one square\. Square size is how many pixels each square is\. Each character is (\d+) pixels tall and (\d+) wide\.$/, function (m) {
      return '高度和宽度以方格计数，点一下涂一格。方格大小是每个方格等于多少像素。每个字符高 ' + m[1] + ' 像素、宽 ' + m[2] + ' 像素。';
    }],
    [/^(\d+) still blank$/, function (m) { return '还有 ' + m[1] + ' 个空白'; }],
    [/^\+(\d+) more$/, function (m) { return '还有 ' + m[1] + ' 个'; }],
    [/^(\d[\d,]*(?:\.\d+)?) (textures?|variants?|files?|shapes?|fonts?|presets?|titles?|people|person|overlays?|tileables?)$/, function (m) {
      return m[1] + ' ' + (UNITS[m[2]] || m[2]);
    }],
    // 致谢页：多人多资源的计数串，如 23 fonts, 63 textures, 17 overlays
    [/^\d+ [a-zA-Z]+(?:, \d+ [a-zA-Z]+)+$/, function (m) {
      return m[0].split(', ').map(function (part) {
        var mm = part.match(/^(\d[\d,]*) (.+)$/);
        return mm ? mm[1] + ' ' + (UNITS[mm[2]] || mm[2]) : part;
      }).join('，');
    }],
    [/^By (.+)$/, function (m) { return '作者：' + m[1].replace(/ and /g, ' 和 '); }],
    [/^by (.+), (.+) licence$/, function (m) { return '由 ' + m[1] + ' 制作，' + m[2] + ' 许可'; }],
    [/^Based on (.+)$/, function (m) { return '基于 ' + (translate(m[1].trim()) || m[1].trim()); }],
    [/^(Minecraft [A-Za-z ]+): (.+)$/, function (m) {
      return m[1] + '：' + (translate(m[2].trim()) || m[2].trim());
    }],
    [/^(.+?) (texture|overlay|tileable|shape)$/, function (m) {
      var head = translate(m[1].trim()) || m[1].trim();
      var role = { texture: '贴图', overlay: '叠加层', tileable: '可平铺', shape: '形状' }[m[2]];
      return head + (/[）)]$/.test(head) ? '' : ' ') + role;
    }],
    [/^(.+?) \((.+)\)$/, function (m) {
      return (translate(m[1].trim()) || m[1].trim()) + '（' + (translate(m[2].trim()) || m[2].trim()) + '）';
    }],
    [/^Downloading (.+)$/, function (m) { return '正在下载 ' + m[1]; }],
    [/^Snapshots? (\d[\w.]*)$/, function (m) { return '快照 ' + m[1]; }],
    [/^(\d{1,2}) ([A-Za-z.]{3,9}) (\d{4})$/, function (m) { return formatDate(m[1], m[2], m[3]); }],
    [/^Editing ["“](.+)[”"]$/, function (m) { return '正在编辑「' + (translate(m[1].trim()) || m[1].trim()) + '」'; }],
    [/^Blend mode: (.+)$/, function (m) { return '混合模式：' + (translate(m[1].trim()) || m[1].trim()); }],
    [/^Replace your current title with (.+)\?$/, function (m) { return '用「' + m[1] + '」替换当前标题？'; }],
    [/^(\d+) rows? marked\.$/, function (m) { return '已标记 ' + m[1] + ' 行。'; }],
    [/^Marked rows are the ones that stretch when text is arced, so choose straight parts that won't look odd taller\. Shift-click marks every row from the last one you clicked\. (\d+) rows? marked\.$/, function (m) {
      return '勾选的行就是文字弯曲时会拉伸的行，所以要选那些拉高也不会显得别扭的平直部分。按住 Shift 点击，可以标记从上次点击到这里的每一行。已标记 ' + m[1] + ' 行。';
    }],
    [/^(\d+) words?, (.+)$/, function (m) {
      return m[1] + ' 个单词，' + (translate(m[2].trim()) || m[2].trim());
    }],
    [/^(\d+) words?$/, function (m) { return m[1] + ' 个单词'; }],
    [/^Only changes (.+), on top of the shape of the whole line\.$/, function (m) {
      return '只改变 ' + m[1] + '，叠加在整行的造型之上。';
    }],
    [/, on top of the shape of the whole line\.$/, function () { return '，叠加在整行的造型之上。'; }],
    [/^Version (\d+) ([A-Z])$/, function (m) { return '版本 ' + m[1] + ' ' + m[2]; }],
    [/^Add all (\d+)$/, function (m) { return '全部添加 ' + m[1]; }],
    [/^Reset to (\d+)$/, function (m) { return '重置为 ' + m[1]; }],
    // 生成器里同构的提交文案
    [/^Shown as the (font|texture|shape)'s name in the generator\.$/, function (m) {
      return '在生成器中显示为该' + KIND[m[1]] + '的名称。';
    }],
    [/^Shown as the (font|texture|shape)'s authors\. List everyone who worked on it\. If you're porting someone else's work with their permission, list both yourself and them\.$/, function (m) {
      return '显示为该' + KIND[m[1]] + '的作者。请列出所有参与制作的人。如果你是在他人许可下移植别人的作品，请同时列出你自己和对方。';
    }],
    [/^Sign in to send a (font|texture|shape)\. Your submission is linked to your account so you can follow its review\.$/, function (m) {
      return '登录后才能发送' + KIND[m[1]] + '。你的提交会关联到你的账号，方便你跟进审核进度。';
    }],
    // 免责声明（可能是整段，也可能是两段相邻）
    [/^Not an official Minecraft product\. Not approved by or associated with Mojang or Microsoft\.$/, function () {
      return '非 Minecraft 官方产品。未经 Mojang 或 Microsoft 批准，也与之无关联。';
    }],
    // 方块贴图名：Cobblestone / White Concrete / Acacia Log Top …
    [/^[A-Za-z0-9 .&()'-]+$/, function (m) { return composeBlock(m[0]); }]
  ];

  // 兜底：整句里出现这些长片段时替换（只在没命中词条/规则时启用）
  var FRAG = [
    ['Not an official Minecraft product.', '非 Minecraft 官方产品。'],
    ['Not approved by or associated with Mojang or Microsoft.', '未经 Mojang 或 Microsoft 批准，也与之无关联。'],
    ['Minecraft Title Generator', 'Minecraft 标题生成器']
  ];

  /* ------------------------------------------------------------------ 工具 */
  function hasLatin(s) {
    var stripped = s.replace(KEEP, '');
    return /[A-Za-z]/.test(stripped);
  }

  function translate(raw) {
    var t = String(raw).replace(/\s+/g, ' ').trim();
    if (!t) return null;
    if (!/[A-Za-z]/.test(t)) return null;            // 已是中文，幂等保护
    if (/^[A-Za-z]$/.test(t)) return null;           // 单字母（字符表）不翻
    if (/^#[0-9a-fA-F]{3,8}$/.test(t)) return null;  // 颜色值
    if (/^\d+$/.test(t)) return null;               // 纯数字
    if (/^\d+px$/i.test(t)) return null;             // 像素尺寸

    if (Object.prototype.hasOwnProperty.call(DICT, t)) {
      var v = DICT[t];
      return v === t ? null : v;
    }

    for (var i = 0; i < RULES.length; i++) {
      var m = t.match(RULES[i][0]);
      if (m) {
        var r = RULES[i][1](m);
        if (r && r !== t) return r;
      }
    }

    var out = t;
    for (var j = 0; j < FRAG.length; j++) {
      if (out.indexOf(FRAG[j][0]) !== -1) out = out.split(FRAG[j][0]).join(FRAG[j][1]);
    }
    if (out !== t && !hasLatin(out)) return out;
    return null;
  }

  /* --------------------------------------------------------------- 存储 */
  var store = {
    get: function (k, d) {
      try { if (typeof GM_getValue === 'function') { var g = GM_getValue(k, undefined); if (g !== undefined) return g; } } catch (e) {}
      try { var v = localStorage.getItem('mctg-zh:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { if (typeof GM_setValue === 'function') { GM_setValue(k, v); return; } } catch (e) {}
      try { localStorage.setItem('mctg-zh:' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var enabled = store.get('enabled', true) !== false;

  /* --------------------------------------------------------- DOM 翻译核心 */
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CANVAS: 1, CODE: 1, PRE: 1, SVG: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt', 'data-tooltip'];

  var texts = new Map();   // TextNode -> { orig, out }
  var attrs = new Map();   // Element -> { attr: { orig, out } }

  function shouldSkip(el) {
    if (!el) return false;
    if (el.closest && el.closest('[data-mctg-skip]')) return true;
    if (el.isContentEditable) return true;
    if (el.closest && el.closest('[contenteditable="true"]')) return true;
    return false;
  }

  function applyText(node) {
    if (!node || node.nodeType !== 3) return;
    var cur = node.nodeValue;
    if (!cur) return;
    var rec = texts.get(node);
    if (rec && cur === rec.out) return;               // 自己刚写过，别回环

    var trimmed = cur.trim();
    if (!trimmed) return;

    var parent = node.parentNode;
    if (parent && parent.nodeType === 1) {
      if (SKIP_TAGS[parent.tagName]) return;
      if (shouldSkip(parent)) return;
    }

    var res = translate(trimmed);
    if (res === null) return;

    var lead = cur.slice(0, cur.indexOf(trimmed));
    var tail = cur.slice(cur.indexOf(trimmed) + trimmed.length);
    var next = lead + res + tail;
    if (next === cur) return;

    texts.set(node, { orig: rec ? rec.orig : cur, out: next });
    node.nodeValue = next;
  }

  function applyAttrs(el) {
    var rec = attrs.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      var val = el.getAttribute(a);
      if (!val) continue;
      var r = rec && rec[a];
      if (r && val === r.out) continue;
      var res = translate(val);
      if (res === null) continue;
      if (!rec) { rec = {}; attrs.set(el, rec); }
      rec[a] = { orig: (r && r.orig) || val, out: res };
      el.setAttribute(a, res);
    }
  }

  function walk(root) {
    if (!enabled || !root) return;
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && SKIP_TAGS[root.tagName]) return;

    var doc = root.ownerDocument || root;
    var walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, batch = [];
    while ((n = walker.nextNode())) batch.push(n);
    for (var i = 0; i < batch.length; i++) applyText(batch[i]);

    if (root.nodeType === 1) applyAttrs(root);
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label],[alt],[data-tooltip]') : [];
    for (var j = 0; j < els.length; j++) applyAttrs(els[j]);

    if (doc.title) {
      var t = translate(doc.title);
      if (t) doc.title = t;
    }
  }

  function restoreAll() {
    texts.forEach(function (rec, node) {
      try { if (node.nodeValue === rec.out) node.nodeValue = rec.orig; } catch (e) {}
    });
    attrs.forEach(function (rec, el) {
      Object.keys(rec).forEach(function (a) {
        try { if (el.getAttribute(a) === rec[a].out) el.setAttribute(a, rec[a].orig); } catch (e) {}
      });
    });
    texts.clear(); attrs.clear();
  }

  /* --------------------------------------------------------- MutationObserver */
  var observer = new MutationObserver(function (records) {
    if (!enabled) return;
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === 'characterData') applyText(r.target);
      else if (r.type === 'childList') {
        for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
      } else if (r.type === 'attributes' && r.target && r.target.nodeType === 1) {
        applyAttrs(r.target);
      }
    }
  });

  function start() {
    enabled = true; store.set('enabled', true);
    walk(document.documentElement);
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true, attributes: true,
      attributeFilter: ATTRS
    });
  }

  function stop() {
    enabled = false; store.set('enabled', false);
    observer.disconnect();
    restoreAll();
  }

  function toggle() { enabled ? stop() : start(); return enabled; }

  /* --------------------------------------------------------------- 采集器 */
  function untranslated() {
    var out = [], seen = new Set();
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentNode;
      if (!p || p.nodeType !== 1) continue;
      if (SKIP_TAGS[p.tagName] || shouldSkip(p)) continue;
      var t = (n.nodeValue || '').replace(/\s+/g, ' ').trim();
      if (!t || !/[A-Za-z]/.test(t) || t.length < 2) continue;
      if (/[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/.test(t)) continue;  // 已是译文，别再报
      if (seen.has(t)) continue;
      if (translate(t) !== null) continue;
      if (!hasLatin(t)) continue;
      seen.add(t); out.push(t);
    }
    return out;
  }

  function collect() {
    var list = untranslated();
    var json = JSON.stringify(list, null, 2);
    console.log('%c[MCTG-ZH] 未翻译条目 ' + list.length + ' 条', 'color:#5ad;font-weight:bold');
    list.forEach(function (s) { console.log(s); });
    try {
      if (typeof GM_setClipboard === 'function') GM_setClipboard(json, 'text');
      else navigator.clipboard.writeText(json);
    } catch (e) {}
    return list;
  }

  /* --------------------------------------------------------------- 开关 UI */
  function bindHotkeys() {
    window.addEventListener('keydown', function (e) {
      if (!e.altKey) return;
      if (e.code === 'KeyZ' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault(); toggle();
      } else if (e.code === 'KeyZ' && e.shiftKey) {
        e.preventDefault(); collect();
      }
    }, true);
  }

  function menu() {
    if (typeof GM_registerMenuCommand !== 'function') return;
    try {
      GM_registerMenuCommand('切换 中文 / English（Alt+Z）', function () { toggle(); });
      GM_registerMenuCommand('导出未翻译条目（Alt+Shift+Z）', function () { collect(); });
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ 启动 */
  window.MCTG_ZH = { on: start, off: stop, toggle: toggle, collect: collect, untranslated: untranslated, dict: DICT };

  function boot() {
    bindHotkeys(); menu();
    if (enabled) start();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
