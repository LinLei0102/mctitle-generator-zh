// ==UserScript==
// @name         Minecraft Title Generator 汉化
// @name:en      Minecraft Title Generator Chinese
// @namespace    https://github.com/LinLei0102/mctitle-generator-zh
// @version      1.1.1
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
  var DICT = {"Turns a .ttf, .otf, .woff or .woff2, a Minecraft ascii.png, or a resource pack font JSON chosen together with its PNGs, into pixels ready for you to edit. You choose the size next, with a preview. The font file is kept as its template, so each character can go back to its imported shape and characters you add start from it.":"把 .ttf、.otf、.woff 或 .woff2 文件、Minecraft 的 ascii.png，或连同其 PNG 一起选择的资源包字体 JSON，转换成可直接编辑的像素。接下来你会带着预览来选择字号。字体文件会保留为模板，所以每个字符都能回到导入时的形状，而你新增的字符就从它开始。","The Blockbench plugin is an older version of the title generator, and is missing a lot of what the website can do. It builds your title as a real model though, so for now it is still the more customisable option. You can move any letter, paint over the textures, and render it in high quality from any angle.":"Blockbench 插件是标题生成器的旧版本，缺少网站能做的大部分功能。不过它会把你的标题构建成真正的模型，所以目前仍是可定制性更强的选择。你可以移动任意字母、在贴图上作画，并从任意角度以高质量渲染。","Height and width count squares, and one click paints one square. Square size is how many pixels each square is. Each character is 40 pixels tall and 24 wide.":"高度和宽度以方格计数，点一下涂一格。方格大小是每个方格等于多少像素。每个字符高 40 像素、宽 24 像素。","Shown as the texture's authors. List everyone who worked on it. If you're porting someone else's work with their permission, list both yourself and them.":"显示为该贴图的作者。请列出所有参与制作的人。如果你是在他人许可下移植别人的作品，请同时列出你自己和对方。","62 people have made the fonts, textures and shapes in the generator. Made one yourself? Submit it, and once it's accepted it shows up for everyone.":"生成器里有 62 个人制作了字体、贴图和形状。你自己做了一个？提交上来，通过审核后就会对所有人显示。","Draw every letter one square at a time, or import a font file and tidy it up. Use it in your titles straight away, or submit it so everyone can.":"一次一格地画出每个字母，或导入字体文件再整理它。你可以立刻在标题里使用，也可以提交出来让大家都能用。","Most of them were made by the community. You can also make your own gradient, or tile any block texture from any version of Minecraft.":"它们大多由社区制作。你也可以自己做渐变，或平铺任意版本 Minecraft 的任意方块贴图。","Draw every character yourself, or start from something that already exists. Your font stays in this browser until you download it.":"自己画出每个字符，或从已有的东西开始。你的字体会一直留在这个浏览器里，直到你下载它。","Made a font, texture or shape? Send it here, and once it's accepted it shows up in the generator for everyone.":"做了字体、贴图或形状？把它发到这里，通过审核后就会在生成器里对所有人显示。","Choose a JSON from this editor, a font.png, or both. Whatever's missing is worked out or left at its default.":"从这个编辑器选一个 JSON、一个 font.png，或两者都要。缺少的部分会自动推算，或保持默认。","Sign in to send a texture. Your submission is linked to your account so you can follow its review.":"登录后才能发送贴图。你的提交会关联到你的账号，方便你跟进审核进度。",". It can be the same size or a whole number of times bigger, up to 4096 pixels on each side.":"。它可以与原来同样大小，也可以是整数倍放大，每边最大 4096 像素。","Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.":"非 Minecraft 官方产品。未经 Mojang 或 Microsoft 批准，也与之无关联。","Titles other people have shared. Open any of them in the generator and make it your own.":"其他人分享的标题。在生成器里打开任意一个，改成你自己的。","Overlays that come with it when someone picks it, up to 8 of each kind.":"有人选中它时自带叠加层，每种最多 8 个。","Some of the people who made the generator's fonts, textures and shapes":"参与制作生成器字体、贴图和形状的部分作者","Make your own Minecraft style 3D titles, right in your browser!":"在浏览器里直接制作你自己的 Minecraft 风格 3D 标题！","Copies its characters and settings into a new font of your own.":"把它的字符和设置复制成一个属于你的新字体。","Colours the faces start with when someone picks this texture.":"有人选中该贴图时，各面初始使用的颜色。","Drop a font file, an ascii.png, or a font JSON with its PNGs":"拖入一个字体文件、一个 ascii.png，或一个带 PNG 的字体 JSON","The Minecraft Title Generator logo as a model in Blockbench":"《Minecraft 标题生成器》标志的 Blockbench 模型","The font editor, drawing the M of a copy of Minecraft Ten":"字体编辑器正在绘制 Minecraft Ten 副本的字母 M","By FloideN_ & Ewan Howell, based on Minecraft Ten":"作者 FloideN_ 与 Ewan Howell，基于 Minecraft Ten","Paint over a font's template to fill its letters.":"在字体模板上作画，填出它的字母。","Shown as the texture's name in the generator.":"在生成器中显示为该贴图的名称。","Minecraft Title Generator Font Editor":"Minecraft 标题生成器 字体编辑器","Drop a font JSON, a font.png, or both":"拖入字体 JSON、font.png，或两者都要",", with fonts, textures and shapes by":"，字体、贴图与形状由","Submit | Minecraft Title Generator":"提交 | Minecraft 标题生成器","This texture has default overlays":"该贴图有默认叠加层","Over 100 textures to start from":"超过 100 种贴图可选","open it trust me it not laggy":"打开它，信我，不卡","Minecraft Five Bold: Cyrillic":"Minecraft Five Bold：西里尔","Submit to the title generator":"提交到标题生成器","Minecraft Title Generator":"Minecraft 标题生成器","Get the Blockbench plugin":"获取 Blockbench 插件","Minecraft: Java Edition":"Minecraft：Java 版","Minecraft Ten: Cyrillic":"Minecraft Ten：西里尔","Minecraft Ten: Japanese":"Minecraft Ten：日文","Minecraft Ten: Simlish":"Minecraft Ten：模拟语","Notes for the reviewer":"给审核者的备注","Made by the community":"由社区制作","Paint over the font's":"在字体的","Open the font editor":"打开字体编辑器","Use it in Blockbench":"在 Blockbench 中使用","Make your own title!":"制作你自己的标题！","Sign in with Discord":"使用 Discord 登录","Default face colours":"默认各面颜色","Top and bottom faces":"顶面与底面","Target pixel height":"目标像素高度","Sign in with GitHub":"使用 GitHub 登录","Open the generator":"打开生成器","Browse all presets":"浏览全部预设","Make your own font":"制作你自己的字体","Import a font file":"导入字体文件","Drop your PNG here":"把 PNG 拖到这里","Popular this week":"本周热门","Blockbench plugin":"Blockbench 插件","Open a saved font":"打开已保存的字体","Start from a font":"从字体开始","Terms of Service":"服务条款","Choose font file":"选择字体文件","Submit your own":"提交你自己的","See the credits":"查看致谢名单","Kind of texture":"贴图种类","Send for review":"发送审核","Privacy Policy":"隐私政策","By Ewan Howell":"作者：Ewan Howell","I agree to the":"我同意","Submit a font":"提交字体","the community":"社区","Default width":"默认宽度","Start drawing":"开始绘制","Choose a file":"选择文件","Border colour":"边框颜色","A new texture":"新贴图","13.2 million":"1320 万","Pixel height":"像素高度","Choose files":"选择文件","By Logan2020":"作者：Logan2020","Font editor":"字体编辑器","Titles made":"已制作标题","Make a font":"制作字体","Square size":"方格大小","Inner faces":"内侧各面","Blank font":"空白字体","Add a name":"添加名称","Side faces":"侧面","This week":"本周","Generator":"生成器","Community":"社区","Add it as":"添加为","A variant":"一个变体","+32 more":"还有 32 个","Increase":"增加","Decrease":"减少","Tileable":"可平铺","template":"模板","Optional":"可选","Presets":"预设","Sign in":"登录","Credits":"致谢","Licence":"许可","Texture":"贴图","Overlay":"叠加层","Submit":"提交","Footer":"页脚","Height":"高度","Credit":"署名","Legal":"法律","Shape":"形状","Strip":"条纹","Make":"制作","Main":"主导航","Menu":"菜单","Font":"字体","Name":"名称","File":"文件","Edit":"编辑","Share":"分享","Camera":"摄像机","Render":"渲染","Report":"举报","Top Text":"顶部文字","Text":"文字","Colour":"颜色","Overlays":"叠加层","Form":"造型","Transform":"变换","Words":"单词","Each word gets its own texture. Highlight part of a word and press + to split it off.":"每个单词都有自己的贴图。选中单词的一部分，按 + 把它拆出来。","Placement":"位置","Update Text":"更新文字","Edition Text":"版本文字","Rows":"行","Stack more lines of the same placement by giving each its own row.":"给同一位置的每一行单独设置，就能堆叠更多行。","Row":"行","Not an official Minecraft product.":"非 Minecraft 官方产品。","Not approved by or associated with Mojang or Microsoft.":"未经 Mojang 或 Microsoft 批准，也与之无关联。","Add text":"添加文字","Add shape":"添加形状","Hide":"隐藏","Duplicate":"复制","Delete":"删除","Type your title":"输入你的标题","Add word":"添加单词","Orbit the camera":"环绕摄像机","New title":"新建标题","Open...":"打开…","Save":"保存","Save preset":"保存预设","Undo":"撤销","Redo":"重做","Minecraft (Top Text)":"Minecraft（顶部文字）","text":"文字","Reset":"重置","Row spacing":"行间距","text (Top Text)":"文字（顶部文字）","Minecraft Ten (Blank)":"Minecraft Ten（空白）","Premade":"成品","Custom":"自定义","Dungeons Skull":"地下城骷髅","Cube":"方块","Heart":"心形","Preset":"预设","Shallow":"浅浮雕","Front orthographic":"正面正交","Pitch":"俯仰角","How far below the text the camera sits, in degrees. Negative looks down from above.":"摄像机位于文字下方多远，单位为度。负值表示从上往下看。","Yaw":"偏航角","How far round to the side the camera sits, in degrees.":"摄像机绕到侧面多远，单位为度。","Tilt":"倾斜","Turns the camera up or down on the spot after aiming it at the text, in degrees.":"对准文字后原地上下转动摄像机，单位为度。","Field of view":"视野","0 is orthographic.":"0 表示正交投影。","Fixed camera distance":"固定摄像机距离","The camera normally moves with the top text's width so its ends always lean the same. This keeps it still instead, so longer text leans more at the ends":"摄像机通常会跟着顶部文字的宽度移动，这样两端始终保持同样的倾斜。开启后摄像机保持不动，文字越长，两端倾斜越明显。","Minecraft Ten (Blank) (Top Text)":"Minecraft Ten（空白）（顶部文字）","32 to 50":"32 到 50","Height and width count squares, and one click paints one square. Square size is how many pixels each square is. Each character is 44 pixels tall and 24 wide.":"高度和宽度以方格计数，点一下涂一格。方格大小是每个方格等于多少像素。每个字符高 44 像素、宽 24 像素。","Reset to 10":"重置为 10","Characters":"字符","Textures":"贴图","Kerning":"字距","Alternates":"替换字符","70 still blank":"还有 70 个空白","Density":"密度","Depth":"深度","Flip":"翻转","Clear":"清除","Topline":"顶线","Baseline":"基线","Stretch zone":"拉伸区","Preview":"预览","Stretch":"拉伸","Terminators":"端点符","Nothing to show yet. Draw the characters in your preview text.":"暂时没有可显示的内容。先在预览文字里画出这些字符。","Rendering...":"渲染中…","Width":"宽度","Rows above topline":"顶线上方的行数","Rows below baseline":"基线下方的行数","Height is set for the whole font. For tall or hanging characters, add rows here instead.":"高度对整个字体统一设置。遇到偏高或下垂的字符，改在这里增加行数。","Stretch zones":"拉伸区","Marked rows are the ones that stretch when text is arced, so choose straight parts that won't look odd taller. Shift-click marks every row from the last one you clicked. No rows marked, so they're marked automatically when you submit the font.":"勾选的行就是文字弯曲时会拉伸的行，所以要选那些拉高也不会显得别扭的平直部分。按住 Shift 点击，可以标记从上次点击到这里的每一行。当前没有标记任何行，提交字体会自动标记。","Mark automatically":"自动标记","1 still blank":"还有 1 个空白","Add a character":"添加字符","Pencil":"铅笔","Eraser":"橡皮擦","Rectangle":"矩形","Fill":"填充","Mirror":"镜像","Flip left to right":"左右翻转","Flip upside down":"上下翻转","Fit to view":"适应视图","Preview text":"预览文字","Character width":"字符宽度","New font":"新建字体","Export":"导出","About":"关于","Shown in the font list and the credits.":"显示在字体列表和致谢名单中。","Lowercase letters, numbers and dashes. Made from the name until you change it.":"小写字母、数字和连字符。会先按名称自动生成，之后你可以修改。","Authors":"作者","Everyone who worked on the font, shown in the credits. If you're porting someone else's font with their permission, list both yourself and them.":"参与制作该字体的所有人，会显示在致谢名单里。如果你是在他人许可下移植别人的字体，请同时列出你自己和对方。","Based on font":"基于字体","None":"无","The font yours was made from, so its authors are credited too.":"你的字体是从哪个字体改来的，这样原作者也会一并署名。","Description":"描述","A short line shown under the font's name in the generator.":"在生成器里显示在字体名称下方的一行短说明。","Thumbnail text":"缩略图文字","The 3 characters drawn on the font's thumbnails. Leave it empty to use the text shown in the box, and only change it when that doesn't show the font well.":"字体缩略图上绘制的 3 个字符。留空就使用方框里显示的文字，只有它不能很好地展示该字体时才需要修改。","Template font":"模板字体","No template font":"无模板字体","Choose a font file":"选择字体文件","A .ttf, .otf, .woff or .woff2, a Minecraft ascii.png, or a resource pack font JSON chosen together with its PNGs, that characters you add are drawn from to start with. Each character can also go back to its shape in it. It's saved inside the font's JSON.":".ttf、.otf、.woff 或 .woff2 字体文件、Minecraft 的 ascii.png，或连同其 PNG 一起选择的资源包字体 JSON；新增字符会从它里面取形状开始绘制。每个字符也都能回到它在其中的形状。它会保存在字体的 JSON 里。","Size":"尺寸","Letter case":"字母大小写","Both cases":"大小写都保留","Uppercase":"大写","Lowercase":"小写","Titles use one case, drawn with capital letters. Switching keeps the letters you hide, so switching back brings them back, but only the letters you can see are downloaded or submitted.":"标题只使用一种大小写，且以大写字母绘制。切换会保留你隐藏的字母，切回来时它们会回来，但只有看得见的字母会被下载或提交。","Require the default characters":"保留默认字符","Every letter, number and symbol a new font needs is always in the list, and can't be deleted.":"新字体需要的每个字母、数字和符号都会一直在列表里，无法删除。","Spacing and shape":"间距与形状","These are in pixels, not squares.":"这里的单位是像素，不是方格。","Space width":"空格宽度","Letter spacing":"字间距","Border":"边框","Options":"选项","Space beside terminators":"端点符旁的空隙","Leaves a gap between the ┫ ┣ end pieces and the text.":"在 ┫ ┣ 端点与文字之间留出空隙。","Terminator space width":"端点符空宽","In pixels. Leave empty to use the normal space width of 8.":"单位为像素。留空则使用正常空格宽度 8。","Always use terminators":"始终使用端点符","Every line gets the ┫ ┣ end pieces, and the option to turn them off is hidden.":"每一行都会带上 ┫ ┣ 端点，关闭它的选项会被隐藏。","Automatic border frame":"自动边框","Draws a filled frame around the whole line, for outline style fonts.":"为整行绘制一个实心外框，适合描边风格的字体。","Flat font":"扁平字体","Update Text won't get its usual 30 extra depth.":"「更新文字」不会再额外增加它惯常的 30 层厚度。","All faces":"所有面","Inner and side faces are on by default, with no fade.":"默认开启内侧面和侧面，且不做渐隐。","Forced overlay":"强制叠加层","Draws a forced-overlay.png over the letters on every texture except premade sheets. This editor doesn't make that file: you add it to the font's folder yourself, on the same layout as the font's flat.png.":"在除成品贴图以外的所有贴图上，把 forced-overlay.png 盖到字母上。这个编辑器不会生成该文件：需要你按字体 flat.png 的同样布局，自己把它放进字体的文件夹。","Marks the stretch zones of every character automatically, replacing the ones marked now. Each character can still be changed on the Characters tab. Characters left with no marks are marked the same way when you submit the font.":"自动标记每个字符的拉伸区，替换掉当前已标记的。每个字符仍然可以在「字符」标签页里单独修改。提交字体时，没有标记的字符会按同样方式自动标记。","Mark every character":"标记每个字符","Your own textures":"你自己的贴图","Textures made for your font alone are painted onto a copy of its letters, like the ones every published font has. They're made outside the font editor, starting from a blank texture. Strip textures repeat along each line instead, starting from a blank strip.":"只为你这个字体制作的贴图会画在它字母的副本上，和所有已发布字体都有的那种贴图一样。它们要在字体编辑器之外制作，从一张空白贴图开始。条状贴图则是从一条空白条开始，沿每一行重复。","Download a blank texture":"下载空白贴图","Download a blank strip":"下载空白条","Shared strips":"共享条","Strip textures that several fonts share. Each strip lines up with the top, middle or base of your font.":"由多个字体共用的条状贴图。每条会与你字体的顶部、中部或底部对齐。","Your pairs":"你的字距对","Each pair is pulled closer together by its amount, in pixels.":"每一对按设定值拉近，单位为像素。","Add pair":"添加字距对","None yet. Add some from the suggestions, or type your own.":"还没有。可以从建议里添加，也可以自己输入。","Suggested":"建议","Pairs whose shapes leave room to move closer. Click one to add it.":"形状上还留有空间可以靠得更近的字距对。点击即可添加。","Everything":"全部","Letters":"字母","Numbers":"数字","Symbols":"符号","Add all 0":"全部添加 0","No suggestions here.":"这里没有建议。","Search pairs":"搜索字距对","Filter by characters, eg minecraft":"按字符筛选，例如 minecraft","Pair to add":"要添加的字距对","Any two characters":"任意两个字符","Default":"默认","7 textures":"7 张贴图","Always used":"始终使用","24 textures":"24 张贴图","Use":"使用","Try Minecraft Ten":"试试 Minecraft Ten","Your font doesn't use these strips yet, so this is only a test.":"你的字体还没使用这些条，所以这只是一次试画。","Nothing to show yet. Draw the characters in your text.":"暂时没有可显示的内容。先在文字里画出这些字符。","Grass":"草地","6 variants":"6 种变体","Atmosphere":"氛围","Winter":"冬季","Flames":"火焰","2 variants":"2 种变体","Glow Squid":"发光鱿鱼","Deep Dark (Wild Update)":"深暗之域（荒野更新）","Cherry Blossom":"樱花","Beach":"沙滩","Enderman":"末影人","Fruit":"水果","Blueprint":"蓝图","Oak Planks":"橡木木板","13 variants":"13 种变体","Dock":"码头","Amethyst":"紫水晶","Dungeons Terracotta":"地下城陶瓦","Bricks":"砖块","3 variants":"3 种变体","Terracotta":"陶瓦","Bee":"蜜蜂","Sniffer":"嗅探兽","Hay Bale":"干草捆","Creeper":"苦力怕","Test text":"测试文字","Sign in to send a font. Your submission is linked to your account so you can follow its review.":"登录后才能发送字体。你的提交会关联到你的账号，方便你跟进审核进度。","Shown as the font's name in the generator.":"在生成器中显示为该字体的名称。","Shown as the font's authors. List everyone who worked on it. If you're porting someone else's work with their permission, list both yourself and them.":"显示为该字体的作者。请列出所有参与制作的人。如果你是在他人许可下移植别人的作品，请同时列出你自己和对方。","Drop your font's JSON file here":"把字体的 JSON 文件拖到这里","A new font":"新字体","Make the font in the":"在","font editor":"字体编辑器","and send the JSON it downloads. A variant is another version of a font that is already here, listed under it with its own textures, eg the same letters for another alphabet. Anything else is a new font":"里制作字体，然后发送它下载的 JSON。变体是已有字体的另一个版本，会列在该字体下面并带有自己的贴图，比如同一套字母用于另一种文字。其它情况都算新字体",", like F8thful, Block Serif and Minecraft Earth":"，比如 F8thful、Block Serif 和 Minecraft Earth","Textures, overlays and strips for this font":"该字体的贴图、叠加层和条","Optional. A flat texture replaces the plain one the font gets otherwise. Paint flat textures, textures and overlays over the font's":"可选。扁平贴图会替换字体原本的纯色贴图。扁平贴图、贴图和叠加层都是在字体的","blank texture, from the Textures tab of the font editor":"空白贴图上绘制，来自字体编辑器的「贴图」标签页",", at its size or a whole number of times bigger.":"，尺寸与它相同或为其整数倍。","Up to 24 files.":"最多 24 个文件。","These are kept simple. For variants, default overlays and colours, or overlay strips, submit them as textures once the font is added.":"这些会保持简单。变体、默认叠加层与颜色、以及叠加条，请在字体添加之后作为贴图提交。","The primary texture is what top and small lines start with, and the secondary is what bottom lines start with. Without a secondary, bottom lines use the primary, and without a primary, every line starts flat. Set one texture as both to keep the bottom line on the primary.":"主贴图是顶部行和小号行开始使用的，副贴图是底部行开始使用的。没有副贴图时，底部行使用主贴图；没有主贴图时，每一行都从扁平状态开始。把同一个贴图同时设为主副，就能让底部行一直使用主贴图。","Flat texture":"扁平贴图","This uses someone else's files or artwork, and their licence allows it to be used here":"这里使用了别人的文件或美术素材，且其许可允许在此使用","Leave this off if you only made it to look like something else, like a logo. Say what it's based on in the description instead.":"如果你只是仿照别的东西（比如某个标志）制作的，请不要勾选。改为在描述里写明它基于什么。","Sign in to send a shape. Your submission is linked to your account so you can follow its review.":"登录后才能发送形状。你的提交会关联到你的账号，方便你跟进审核进度。","Shown as the shape's name in the generator.":"在生成器中显示为该形状的名称。","Shown as the shape's authors. List everyone who worked on it. If you're porting someone else's work with their permission, list both yourself and them.":"显示为该形状的作者。请列出所有参与制作的人。如果你是在他人许可下移植别人的作品，请同时列出你自己和对方。","Kind of shape":"形状种类","Model":"模型","A PNG whose solid pixels make the shape and whose colours paint it. Pick the strips it uses, the same as a font.":"用一个 PNG 的实心像素构成形状、用它的颜色为其上色。像字体一样选择它使用的条。","The solid pixels make the shape, from 8 to 64 pixels tall and up to 128 wide. The PNG paints its front, and its top and bottom edges take the colours next to them.":"实心像素构成形状，高度 8 到 64 像素，最宽 128 像素。PNG 为它的正面着色，上下边缘则取相邻像素的颜色。","Minecraft Title Generator - Make Minecraft Style 3D Titles":"Minecraft 标题生成器 - 制作 Minecraft 风格 3D 标题","Title Generator":"标题生成器","Make a Title":"制作标题","Make a title":"制作标题","Open":"打开","Open this page on mctitlegenerator.com":"在 mctitlegenerator.com 上打开此页面","Hide this notice":"隐藏此提示","Type your text, pick a font and texture, and render your own Minecraft style 3D title as a PNG or SVG.":"输入文字、选择字体和贴图，把你的 Minecraft 风格 3D 标题渲染成 PNG 或 SVG。","Create your own Minecraft style fonts for the title generator, right in your browser!":"在浏览器里为标题生成器制作你自己的 Minecraft 风格字体！","Make your own Minecraft style 3D titles and logos, right in your browser. Pick fonts and textures, browse shared presets, and save your title as an image.":"在浏览器里制作你自己的 Minecraft 风格 3D 标题和标志。挑选字体和贴图，浏览共享预设，再把标题保存成图片。","My presets":"我的预设","Random":"随机","Needs votes":"待投票","Search presets":"搜索预设","Search names, text or user:name":"搜索名称、文字或 user:name","Upvote":"赞","Downvote":"踩","By":"作者：","Open in editor":"在编辑器中打开","Save to My presets":"保存到我的预设","Copy link":"复制链接","Close this preset":"关闭此预设","Popular all time":"历史最热","Top rated":"评分最高","Newest":"最新","All":"全部","You have no presets yet. Use File > Save preset to save the current title here.":"你还没有预设。用「文件 > 保存预设」把当前标题保存到这里。","Sign in to keep your presets under your account. The presets saved in this browser, and anything shared from it, move to your account when you do.":"登录后可以让预设保存在你的账号下。你在这个浏览器里保存的预设，以及从这里分享出去的内容，都会在登录后转移到你的账号。","Search your presets":"搜索你的预设","by":"由","All fonts":"全部字体","Google Fonts":"Google 字体","Variants":"变体","Cyrillic":"西里尔","Simlish":"模拟语","Japanese":"日文","Alternate characters":"替换字符","Creeper A":"苦力怕 A","Split a word off to set these for just part of the text.":"把单词拆出来，就能只给文字的一部分单独设置。","Line terminators":"行端点符","Adds the end pieces either side of the text":"在文字两侧加上端点","Spacing":"间距","Character spacing":"字符间距","Word spacing":"单词间距","Source":"来源","Tileables":"可平铺","Gradient":"渐变","Cracked":"裂纹","Flat":"纯色","Bevelled Gold":"斜角金","Bubbles":"气泡","Neon":"霓虹","Midnight":"午夜","Fired":"烧制","Netherite":"下界合金","Inner Shadow":"内阴影","Ice":"冰","Story Mode":"故事模式","Haunted":"闹鬼","Earth":"大地","Smooth":"平滑","Copper":"铜","Cake":"蛋糕","Pride":"骄傲","Create Casing":"机械外壳","Sunset":"日落","Planks":"木板","Flat Coloured":"纯色","Iron Block":"铁块","Smooth Bevelled":"平滑斜角","Dunes":"沙丘","End Crystal":"末影水晶","Bamboo":"竹子","Barrel":"木桶","Cracked Left":"裂纹（左）","Cracked Right":"裂纹（右）","Cracked Old":"旧版裂纹","Cracked Old (Pixelated)":"旧版裂纹（像素化）","Crystal (Caves & Cliffs)":"水晶（洞穴与山崖）","Mangrove (Wild Update)":"红树（荒野更新）","Filters":"滤镜","Hue":"色相","Saturation":"饱和度","Brightness":"亮度","Contrast":"对比度","Tint":"着色","Multiply":"正片叠底","Opacity":"不透明度","Custom colour":"自定义颜色","Fade into the outline":"向描边渐隐","Outline colour":"描边颜色","Face overlays":"面叠加层","The overlays this texture comes with. Editing switches to Custom.":"该贴图自带的叠加层。一旦编辑就会切换到「自定义」。","Generated":"生成","Shine":"光泽","Shine (Random)":"光泽（随机）","Outline":"描边","Outline Fade":"描边渐隐","Bottom Highlight":"底部高光","Top Highlight":"顶部高光","Right Highlight":"右侧高光","Left Highlight":"左侧高光","Outline Fade (Inverted)":"描边渐隐（反向）","Two-Tone Outline":"双色描边","Cracked Edges":"裂纹边缘","Wave":"波浪","Corner Dots":"角点","Meteors":"流星","Edge overlays":"边缘叠加层","Paints the top and bottom faces around each letter.":"为每个字母周围的顶面和底面着色。","Highlight":"高光","Outline (No Front)":"描边（无正面）","Rounded":"圆角","Depth and outline":"深度与描边","Outline width":"描边宽度","See through holes":"镂空可见","Cuts away anything behind a gap that is fully closed in":"把完全封闭的空隙后面的东西裁掉","Arc":"弧形","Move":"移动","Stretches the outer characters more than the inner ones.":"外侧字符比内侧拉伸得更多。","Top":"顶部","Bottom":"底部","Only stretch the stretchable parts":"只拉伸可拉伸的部分","Centre":"居中","0 is the left end and 100 is the right end.":"0 表示最左端，100 表示最右端。","Ribbon":"飘带","Tips characters forwards or backwards, more the further they are from the centre.":"让字符前后倾，离中心越远倾得越多。","Amount":"数值","Wrap":"环绕","Wraps characters round a curve, turning them more the further they are from the centre.":"让字符沿曲线环绕，离中心越远转得越多。","Fan":"扇形","Fans characters out sideways, tilting them more the further they are from the centre.":"让字符向两侧展开，离中心越远倾得越多。","Position":"位置","Rotation":"旋转","Scale":"缩放","Scale the outline too":"描边也一起缩放","Framing":"取景","Normal":"常规","Square":"方形","Background":"背景","Padding":"留白","Second outline":"第二层描边","Goes around the whole title":"围绕整个标题","Image":"图片","Resolution":"分辨率","The longer side of the title, in pixels. The final size may differ slightly.":"标题较长边的像素数。最终尺寸可能略有差别。","Antialiasing":"抗锯齿","Smoother edges, renders take longer":"边缘更平滑，渲染更慢","Render image":"渲染图片","Save SVG":"保存 SVG","Render layers":"渲染分层","A zip with each line as its own image":"打包成 zip，每一行各一张图","Back to editor":"返回编辑器","Loading":"加载中","Font info and characters":"字体信息与字符","Search fonts":"搜索字体","Browse fonts":"浏览字体","Search textures":"搜索贴图","Link X and Y":"链接 X 与 Y","No gizmo":"无操纵器","Rotate":"旋转","62 people have made the fonts, textures and shapes in the generator. Thank you to every one of them!":"生成器里有 62 个人制作了字体、贴图和形状。感谢他们每一位！","Contributors":"贡献者","Licensed Fonts":"授权字体","Nothing matches this search.":"没有匹配的内容。","Collaboration":"合作","Adapted for the title generator from":"为标题生成器改编自","the original":"原版","licence":"许可","Show all":"显示全部","These fonts are adapted from someone else's work and shared under their own licence. Check a font's licence before using a title made with it.":"这些字体改编自他人的作品，并按各自的许可共享。用它们制作标题之前，请先查看该字体的许可。","Built with":"基于以下项目构建","Search the credits":"搜索致谢名单","Search people, fonts, textures and shapes":"搜索人物、字体、贴图和形状","Strip texture":"条状贴图","Cracks":"裂纹","Edition":"版本","Neon Glow":"霓虹光","Bevel":"斜角","Story Mode (Season 2)":"故事模式（第 2 季）","Season 2":"第 2 季","Marketplace":"市场","Drop Shadow":"投影","Drop Shadow (Right)":"投影（右）","Drop Shadow (Left)":"投影（左）","Mob Vote":"生物投票","Mob Vote Icon":"生物投票图标","Dots":"圆点","Diamond":"钻石","Diagonal Up":"对角向上","Checkerboard":"棋盘格","Shadow":"阴影","Shadow (Hardcore)":"阴影（硬核）","Flat (Coloured)":"纯色（彩色）","Coloured":"彩色","Tempered":"钢化","Early":"早期","Old":"旧","Small":"小","Thin":"细","Left":"左","Right":"右","Zombie":"僵尸","Dungeons":"地下城","Hardcore":"硬核","Red":"红色","Grass Side":"草地侧面","Grass Side Flowers":"草地侧面花","Borders":"边框","Borders (Thin)":"边框（细）","Highlights (Bottom)":"高光（底）","Highlights (Top)":"高光（顶）","Highlights (Left)":"高光（左）","Highlights (Right)":"高光（右）","Highlights":"高光","Highlight Top":"高光（顶）","Highlight Bottom":"高光（底）","Pixel":"像素","Cartoon":"卡通","Brass":"黄铜","Half Gradient":"半渐变","Half Highlights":"半高光","Colourful":"多彩","Gilded Netherite":"镀金下界合金","Glass":"玻璃","Glass (Tempered)":"玻璃（钢化）","Glass (Old)":"玻璃（旧）","Map":"地图","Menu Button":"菜单按钮","Achievement":"成就","Hotbar":"快捷栏","Smile":"微笑","Steve":"史蒂夫","Bedrock Button":"基岩按钮","Bedrock Button Unpressed":"基岩按钮（未按下）","Frozen":"冰冻","Frozen Hardcore":"冰冻硬核","Heartless":"无情","Heartless Hardcore":"无情硬核","Poisoned":"中毒","Poisoned Hardcore":"中毒硬核","Sea Heart":"海洋之心","Vehicle":"载具","Vehicle Hardcore":"载具硬核","Withered":"凋零","Withered Hardcore":"凋零硬核","Yellow Hardcore":"黄色硬核","Coconut":"椰子","Furnace":"熔炉","Gradient (Early)":"渐变（早期）","Chambered":"分格","Bottom Bevel Highlight":"底部斜角高光","Top Bevel Highlight":"顶部斜角高光","Texture Highlight":"贴图高光","Texture Highlight (Offset)":"贴图高光（偏移）","Offset":"偏移","Tiles":"瓷砖","Flowers":"花","Pale Oak Planks":"苍白橡木木板","Transfeminine":"跨性别女性","Transmasculine":"跨性别男性","Gold":"金色","Netherite Skull":"下界合金骷髅","Sand":"沙子","Andesite Casing":"安山岩外壳","Twisted Wood":"扭曲木","Lightness":"明度","Shields":"盾牌","Mint And Black":"薄荷绿与黑","Pink And Black":"粉与黑","White And Black":"白与黑","White And Red":"白与红","Cherry Blossom (Small)":"樱花（小）","by Angus Johnson, ported by Jeremy Tribby, BSL-1.0 licence":"由 Angus Johnson 制作，Jeremy Tribby 移植，BSL-1.0 许可","Mangrove":"红树","Wild Update":"荒野更新","Wiki (Old)":"Wiki（旧）","Bricks (Bare Bones)":"砖块（Bare Bones）","Minecraft EULA":"Minecraft 最终用户许可协议","The Minecraft textures in Tileables are the game's own block textures, downloaded straight from Mojang. To use them, you need to agree to the":"「可平铺」里的 Minecraft 贴图是游戏自带的方块贴图，直接从 Mojang 下载。要使用它们，你需要同意","Minecraft End User License Agreement (EULA)":"Minecraft 最终用户许可协议（EULA）","Choosing No uses the premade checkerboard instead, and Tileables will open on Premade from now on.":"选择「否」会改用自带的棋盘格贴图，此后「可平铺」会默认打开「成品」标签页。","I have read the EULA and I agree to its terms":"我已阅读该 EULA 并同意其条款","No":"否","Continue":"继续","No font uploaded":"未上传字体","A JSON from the font editor, a Minecraft ascii.png, a resource pack font JSON chosen together with its PNGs, or a .ttf, .otf, .woff or .woff2 font.":"来自字体编辑器的 JSON、Minecraft 的 ascii.png、连同其 PNG 一起选择的资源包字体 JSON，或 .ttf、.otf、.woff、.woff2 字体。","No texture uploaded":"未上传贴图","Choose an image":"选择图片","No file selected":"未选择文件","No image chosen":"未选择图片","An image the shape of this font's flat texture is painted onto the letters. Anything else is tiled, or you can use it as a strip or stretch it over the line.":"与字体扁平贴图同形状的图片会直接画在字母上。其它图片会平铺；也可以把它当作条使用，或拉伸铺满整行。","Smooth gradient":"平滑渐变","Mix":"混合","Short hue":"短色相","Long hue":"长色相","Vivid":"鲜艳","Spread evenly":"均匀分布","Angle":"角度","Whole line":"整行","Current word":"当前单词","Layer words separately":"单词分层","Each word's outline sits on top of the words around it, instead of behind the whole line":"每个单词的描边压在相邻单词之上，而不是藏在整行后面","Show word":"显示单词","Hide word":"隐藏单词","Show this word":"显示该单词","Hide this word":"隐藏该单词","Remove this word":"移除该单词","Delete word":"删除单词","Join words":"合并单词","Add space":"添加空格","Each word":"每个单词","Add characters":"添加字符","Characters to add":"要添加的字符","Another character":"另一个字符","Other letters":"其它字母","Alternate name":"替换名","Add an alternate":"添加替换字符","Add all":"全部添加","Add the ┫ ┣ line terminators":"添加 ┫ ┣ 行端点符","this font always uses terminators":"该字体始终使用端点符","This font always uses terminators":"该字体始终使用端点符","Align to":"对齐到","All drawn":"全部绘制","Aspect height":"纵横比高度","Aspect width":"纵横比宽度","Aspect ratio":"纵横比","Bake match":"烘焙匹配","Bottom edge":"底边","Build from":"构建自","Height in pixels":"高度（像素）","Horizontal position":"水平位置","Vertical position":"垂直位置","Horizontal offset":"水平偏移","Vertical offset":"垂直偏移","Layer depth":"图层深度","Hinge depth":"铰链深度","Hinge height":"铰链高度","Dot size":"点大小","Band width":"带宽度","Band gap":"带间隙","Fade height":"渐隐高度","Wave height":"波浪高度","Wave length":"波浪长度","Wave offset":"波浪偏移","Meteor size":"流星大小","Size variance":"大小差异","Outline thickness":"描边厚度","Highlight thickness":"高光厚度","Extrusion Outline":"挤出描边","Soft Light":"柔光","Dye colour":"染色","Texture mode":"贴图模式","Texture size":"贴图尺寸","Use as":"用作","Use default":"使用默认","Widest part":"最宽处","The widest point in the row":"该行最宽处","The widest point in the bottom of the row":"该行底部的最宽处","Shown on each line":"在每一行上显示","Span with other lines using this image":"与使用该图片的其它行共用","Stretched to cover each line, keeping its shape. Move it to show the part you want.":"拉伸铺满每一行并保持形状。移动它即可选择要显示的部分。","Stretched to cover the line as the camera sees it, keeping its shape. Move it to show the part you want.":"按摄像机视角拉伸铺满整行并保持形状。移动它即可选择要显示的部分。","Starts the strip again from the left of every character, instead of running it along the whole line.":"让条从每个字符的左侧重新开始，而不是沿整行贯穿。","Restart on each character":"每个字符重新开始","Painted onto the letters using the same layout as this font":"按该字体的同一布局画在字母上","Pixel cubes, like the letters.":"像字母那样的像素方块。","Pixel cubes, like the other fonts.":"像其它字体那样的像素方块。","Read from top to bottom as the top edge, the front and the bottom edge, then repeated along the line.":"自上而下依次读取顶边、正面和底边，然后沿整行重复。","Read from top to bottom as the top edge, the front and the bottom edge of each layer in turn, starting with layer 1, then repeated along the line.":"自上而下依次读取每层的顶边、正面和底边，从第 1 层开始，然后沿整行重复。","Smooth edges that follow the font":"沿字体轮廓平滑的边缘","Smooth edges that follow the outline of the image.":"沿图片轮廓平滑的边缘。","Draw single pixels":"逐像素绘制","Mirror (M). Paints the other side of the character at the same time":"镜像（M）。同时绘制字符的另一侧","How far forward the pencil draws. Lower depths sit at the back of the letter. Hold Alt and click the character to pick a depth":"铅笔向前绘制的距离。较小的深度位于字母后侧。按住 Alt 点击字符可选择深度","Where each character hinges on the next. 0 is the back and 100 is the front.":"每个字符相对下一个字符的铰接位置。0 为后侧，100 为前侧。","Where each character hinges on the next. 0 is the bottom of the line and 100 is the top.":"每个字符相对下一个字符的铰接位置。0 为行的底部，100 为顶部。","Restart on each character, instead of running it along the whole line":"每个字符重新开始，而不是沿整行贯穿","Stop matching and move its scale and position into the sliders":"停止匹配，把它的缩放和位置交给滑块","Scale Y to match too":"Y 方向等比缩放","Match width to":"宽度匹配到","Link width and height":"链接宽度与高度","Link X and Y so the text keeps its shape":"链接 X 与 Y，保持文字形状","Unlink X and Y":"取消链接 X 与 Y","Reset the view":"重置视图","New preset":"新建预设","Open preset":"打开预设","Open title":"打开标题","Save as":"另存为","Save and share":"保存并分享","Share publicly":"公开分享","Include my current title":"包含当前标题","Link copied":"链接已复制","Copied to clipboard":"已复制到剪贴板","Start new":"新建","Start a new title? This replaces your current one.":"新建标题？这会替换当前标题。","Delete preset":"删除预设","Delete my preset only":"只删除我的预设","Delete from Community":"从社区删除","Not shared":"未分享","Fully delete":"彻底删除","Keep the fade":"保留渐隐","Change anyway":"仍然更改","Closed by reporter":"已被举报者关闭","Item selected":"已选中项目","Not planned":"不打算处理","Loading fonts...":"正在加载字体…","Loading presets":"正在加载预设…","No fonts match":"没有匹配的字体","No text":"没有文字","None yet":"还没有","No presets match this search.":"没有匹配该搜索的预设。","None of your presets match this search.":"你的预设里没有匹配该搜索的。","Nobody has shared a preset yet. Be the first from My presets!":"还没有人分享预设。你可以从「我的预设」成为第一个！","Your account is full, so this is only saved in this browser":"你的账号已满，因此只保存在此浏览器中","This browser only":"仅此浏览器","You have voted on everything that needs votes. Thank you!":"需要投票的你都投过了。谢谢！","Search Google Fonts":"搜索 Google 字体","Browse Google Fonts":"浏览 Google 字体","Minecraft textures":"Minecraft 贴图","Creeper face":"苦力怕的脸","Customise blockstate":"自定义方块状态","Customise components":"自定义组件","Download texture":"下载贴图","Download tileable":"下载可平铺贴图","Replace font":"替换字体","Replace font file":"替换字体文件","Replace texture":"替换贴图","Hide the font":"隐藏字体","There are no other presets to show yet.":"暂时没有其它预设可显示。","The Minecraft Title Generator can't be reached right now. Try again in a moment.":"暂时无法连接 Minecraft 标题生成器。请稍后再试。","The title link isn't valid.":"该标题链接无效。","This is a preview of the site, so nothing can be saved, shared or submitted here.":"这是站点预览，因此无法在这里保存、分享或提交。","You're offline. Connect to the internet and try again.":"你当前离线。请连接网络后重试。","Reports aren't available right now":"暂时无法提交举报","Shared titles":"已分享的标题","SVGs and layers can only be made when nothing but title texts and shapes is shown.":"只有在仅显示标题文字和形状时，才能生成 SVG 和分层图。","Choose a .json, .png, .ttf, .otf, .woff or .woff2 file.":"选择一个 .json、.png、.ttf、.otf、.woff 或 .woff2 文件。","choose a .png sheet, a .json font file, or both":"选择一个 .png 图集、一个 .json 字体文件，或两者都要","No rows marked, so they":"没有标记任何行，所以它们","Fan around one shared point":"绕同一个点展开","Closer by":"靠近量","Letters are added as capitals.":"新字符会以大写形式加入。","Letters are added as lowercase.":"新字符会以小写形式加入。","Letters are added as both a capital and a lowercase version.":"新字符会同时加入大写和小写版本。","Titles use one case, drawn with lowercase letters.":"标题只使用一种大小写，且以小写字母绘制。","Other versions of characters that each line can turn on.":"每个行都可以启用的字符其它版本。","That character has nothing to draw.":"该字符没有可绘制的内容。","Add that character to the font first.":"请先把该字符加入字体。","Another alternate already has that name.":"另一个替换字符已经用了这个名字。","Give it a name.":"给它起个名字。","Type the one character this is another version of.":"输入它是哪个字符的另一版本。","These characters already touch, so they can":"这些字符已经相接，因此它们可以","a font can only have 35 different depths":"一个字体最多只能有 35 种不同深度","Fit to view (0). Zoom with the mouse wheel or a pinch, and move around by dragging outside the character, with the middle mouse button, Space and drag, or two fingers":"适应视图（0）。用鼠标滚轮或双指缩放手势缩放，在字符外拖动、按住中键拖动、空格加拖动，或用两指移动","One character":"一个字符","Drawing a single character":"绘制单个字符","Search characters":"搜索字符","Search blocks":"搜索方块","Search items":"搜索物品","Top edge":"顶边","Left edge":"左边","Right edge":"右边","Layer words separate":"单词分层","Add overlay":"添加叠加层","Hide this overlay":"隐藏该叠加层","Duplicate overlay":"复制叠加层","Remove overlay":"移除叠加层","Fade":"渐隐","Blend mode":"混合模式","Wrap onto top and bottom faces":"包裹到顶面与底面","Carries the overlay from the letter's top and bottom edges back along its top and bottom faces.":"把叠加层从字母的上边缘和下边缘，沿其顶面与底面延伸。","Moves the outer characters more than the inner ones.":"外侧字符比内侧移动得更多。","Curve":"弯曲","Randomness":"随机度","Seed":"种子","Worst characters":"最差字符","Your font uses these strips.":"你的字体使用了这些条。","The dashed lines mark where the strip's own rows end. Past them, letters repeat its top or bottom row.":"虚线标出条自身的行到哪里结束。超出之后，字母会重复它的顶部行或底部行。","Marked rows are the ones that stretch when text is arced, so choose straight parts that won't look odd taller. Shift-click marks every row from the last one you clicked.":"勾选的行就是文字弯曲时会拉伸的行，所以要选那些拉高也不会显得别扭的平直部分。按住 Shift 点击，可以标记从上次点击到这里的每一行。","Replace":"替换","Cancel":"取消","Screen":"滤色","Add":"相加","Difference":"差值","Exclusion":"排除","Lighten":"变亮","Darken":"变暗","Hard Light":"强光","Colour Dodge":"颜色减淡","Colour Burn":"颜色加深","Luminosity":"明度","Soft light":"柔光","Darken only":"仅变暗","Lighten only":"仅变亮","No rows marked, so they're marked automatically when you submit the font.":"未标记任何行，提交字体时会自动标记。","Tiling":"平铺","X offset":"X 偏移","Y offset":"Y 偏移","Random rotations":"随机旋转","Random mirroring":"随机镜像","Tile the edges":"平铺边缘","Repeats the texture on the top, bottom, side and inner faces":"在顶面、底面、侧面和内侧面上重复该贴图","Starts the texture again from the left of every character":"让贴图从每个字符的左侧重新开始","Minecraft version":"Minecraft 版本","Releases":"正式版","Snapshots":"快照","Search versions":"搜索版本","Latest":"最新"};

  /* ------------------------------------------- 方块贴图名的组合词表 */
  var BLOCK_TOKENS = {"White":"白色","Light Gray":"淡灰色","Gray":"灰色","Black":"黑色","Brown":"棕色","Red":"红色","Orange":"橙色","Yellow":"黄色","Lime":"黄绿色","Green":"绿色","Cyan":"青色","Light Blue":"淡蓝色","Blue":"蓝色","Purple":"紫色","Magenta":"品红色","Pink":"粉红色","Concrete Powder":"混凝土粉末","Concrete":"混凝土","Glazed Terracotta":"带釉陶瓦","Terracotta":"陶瓦","Shulker Box":"潜影盒","Wool":"羊毛","Carpet":"地毯","Stained Glass Pane":"染色玻璃板","Stained Glass":"染色玻璃","Bed Foot Up":"床（床尾朝上）","Bed Head Up":"床（床头朝上）","Banner":"旗帜","Candle":"蜡烛","Dark Oak":"深色橡木","Pale Oak":"苍白橡木","Acacia":"金合欢","Birch":"白桦","Cherry":"樱花","Crimson":"绯红","Jungle":"丛林","Mangrove":"红树","Spruce":"云杉","Warped":"诡异","Bamboo":"竹子","Oak":"橡木","Log Top":"原木（顶面）","Stem Top":"菌柄（顶面）","Stem":"菌柄","Planks":"木板","Mosaic":"马赛克","Door Bottom":"门（下半）","Door Top":"门（上半）","Trapdoor":"活板门","Shelf":"架子","Fence Gate":"栅栏门","Fence":"栅栏","Stairs":"楼梯","Slab":"台阶","Button":"按钮","Pressure Plate":"压力板","Sign":"告示牌","Stalk":"竹竿","Bricks":"砖","Brick":"砖","Tiles":"瓦","Tile":"瓦","Side":"（侧面）","Top":"（顶面）","Bottom":"（底面）","Front":"（正面）","Back":"（背面）","Inner":"（内侧）","Inside":"（内侧）","Outside":"（外侧）","End":"（端面）","Sides":"（侧面）","Base":"（底座）","Top Sticky":"（粘性顶面）","East":"（东面）","West":"（西面）","North":"（北面）","South":"（南面）","Tentacles":"（触须）","Lit Powered":"（点亮·通电）","Lit":"（点亮）","Powered":"（通电）","Open":"（打开）","On":"（开启）","Awake":"（唤醒）","Dormant":"（休眠）","Up":"（朝上）","Down":"（朝下）","Vertical":"（竖直）","Crafting":"（合成中）","Triggered":"（已触发）","Conditional":"（条件）","Inverted":"（反向）","Moist":"（湿润）","Honey":"蜂","Flowers":"（开花）","Snow":"雪","Old":"（旧）","Empty":"（空）","Occupied":"（有书）","Dead":"（死亡）","Flowering":"（开花）","Cobblestone":"圆石","Mossy Cobblestone":"苔石","Cobbled Deepslate":"深板岩圆石","Bedrock":"基岩","Dirt":"泥土","Coarse Dirt":"砂土","Rooted Dirt":"缠根泥土","Dirt Path":"土径","Farmland":"耕地","Grass Block":"草方块","Grass":"草","Gravel":"沙砾","Sand":"沙子","Red Sand":"红沙","Clay":"黏土","Mud":"泥","Packed Mud":"压实泥","Ice":"冰","Blue Ice":"蓝冰","Packed Ice":"浮冰","Obsidian":"黑曜石","Crying Obsidian":"哭泣的黑曜石","Netherrack":"下界岩","Deepslate":"深板岩","Blackstone":"黑石","Basalt":"玄武岩","Calcite":"方解石","Tuff":"凝灰岩","Granite":"花岗岩","Diorite":"闪长岩","Andesite":"安山岩","Stone":"石头","Sandstone":"砂岩","Red Sandstone":"红砂岩","Nether Bricks":"下界砖","Mud Bricks":"泥砖","Deepslate Bricks":"深板岩砖","Deepslate Tiles":"深板岩瓦","Chiseled":"雕纹","Cut":"切制","Smooth":"平滑","Cracked":"裂纹","Mossy":"苔","Gilded":"镶金","Polished":"磨制","Ancient Debris":"远古残骸","Netherite Block":"下界合金块","Nether Gold Ore":"下界金矿石","Nether Quartz Ore":"下界石英矿石","Quartz Block":"石英块","Quartz":"石英","Bookshelf":"书架","Barrel":"木桶","Beehive":"蜂巢","Bee Nest":"蜂箱","Furnace":"熔炉","Blast Furnace":"高炉","Smoker":"烟熏炉","Crafting Table":"工作台","Cartography Table":"制图台","Fletching Table":"制箭台","Smithing Table":"锻造台","Loom":"织布机","Anvil":"铁砧","Beacon":"信标","Bed":"床","Bone Block":"骨块","Coal Block":"煤炭块","Iron Block":"铁块","Gold Block":"金块","Diamond Block":"钻石块","Emerald Block":"绿宝石块","Lapis Block":"青金石块","Copper Block":"铜块","Exposed Copper":"斑驳的铜块","Weathered Copper":"锈蚀的铜块","Oxidized Copper":"氧化的铜块","Cut Copper":"切制铜块","Exposed Cut Copper":"斑驳的切制铜块","Weathered Cut Copper":"锈蚀的切制铜块","Oxidized Cut Copper":"氧化的切制铜块","Copper Bulb":"铜灯","Copper Door":"铜门","Copper Grate":"铜格栅","Copper Trapdoor":"铜活板门","Chiseled Copper":"雕纹铜块","Copper":"铜","Amethyst":"紫水晶","Amethyst Block":"紫水晶块","Budding Amethyst":"紫水晶母岩","Glowstone":"荧石","Sea Lantern":"海晶灯","Sponge":"海绵","Glass":"玻璃","Glass Pane":"玻璃板","Honeycomb Block":"蜜脾块","Coal Ore":"煤矿石","Iron Ore":"铁矿石","Gold Ore":"金矿石","Diamond Ore":"钻石矿石","Emerald Ore":"绿宝石矿石","Lapis Ore":"青金石矿石","Redstone Ore":"红石矿石","Copper Ore":"铜矿石","Deepslate Coal Ore":"深层煤矿石","Deepslate Iron Ore":"深层铁矿石","Deepslate Gold Ore":"深层金矿石","Deepslate Diamond Ore":"深层钻石矿石","Deepslate Emerald Ore":"深层绿宝石矿石","Deepslate Lapis Ore":"深层青金石矿石","Deepslate Redstone Ore":"深层红石矿石","Deepslate Copper Ore":"深层铜矿石","Dragon Egg":"龙蛋","Dripstone Block":"滴水石块","Magma":"岩浆块","Note Block":"音符盒","Moss Block":"苔藓块","Mycelium":"菌丝体","Podzol":"灰化土","Mushroom Block":"蘑菇方块","Mushroom Stem":"蘑菇柄","Chorus Flower":"紫颂花","Chorus Plant":"紫颂植株","Cinnabar":"朱砂","Sulfur":"硫磺","Soulshale":"魂页岩","Resin Bricks":"树脂砖","Pumpkin":"南瓜","Carved Pumpkin":"雕刻过的南瓜","Jack O Lantern":"南瓜灯","Melon":"西瓜","Hay Bale":"干草捆","Hay Block":"干草块","Kelp":"海带","Dried Kelp":"干海带","Nether Wart Block":"下界疣块","Nether Wart":"下界疣","Crimson Nylium":"绯红菌岩","Warped Nylium":"诡异菌岩","Brain Coral Block":"脑纹珊瑚块","Bubble Coral Block":"气泡珊瑚块","Fire Coral Block":"火珊瑚块","Horn Coral Block":"鹿角珊瑚块","Tube Coral Block":"管珊瑚块","Coral":"珊瑚","Jigsaw":"拼图方块","Jukebox":"唱片机","Lectern":"讲台","Comparator":"比较器","Composter":"堆肥桶","Crafter":"合成器","Dispenser":"发射器","Dropper":"投掷器","Observer":"侦测器","Piston":"活塞","Command Block":"命令方块","Chain Command Block":"连锁命令方块","Daylight Detector":"阳光探测器","Enchanting Table":"附魔台","End Portal Frame":"末地传送门框架","End Stone":"末地石","Item Frame":"物品展示框","Glow Item Frame":"荧光物品展示框","Lightning Rod":"避雷针","Lodestone":"磁石","Brewing Stand":"酿造台","Cauldron":"炼药锅","Campfire":"营火","Hopper":"漏斗","Creaking Heart":"嘎枝之心","Froglight":"蛙明灯","Ochre Froglight":"赭黄蛙明灯","Pearlescent Froglight":"珠光蛙明灯","Verdant Froglight":"青翠蛙明灯","Prismarine":"海晶石","Dark Prismarine":"暗海晶石","Prismarine Bricks":"海晶石砖","Azalea":"杜鹃花丛","Flowering Azalea":"开花的杜鹃花丛","Icicle":"冰锥","Sculk":"幽匿","Sculk Sensor":"幽匿感测体","Calibrated Sculk Sensor":"校准幽匿感测体","Waxed":"涂蜡的","Exposed":"斑驳的","Weathered":"锈蚀的","Oxidized":"氧化的","Crying":"哭泣的","Particle":"粒子","Stripped":"去皮","Poplar":"白杨","Powder Snow":"细雪","Soul Sand":"灵魂沙","Soul Soil":"灵魂土","Shroomlight":"菌光体","Purpur Block":"紫珀块","Purpur Pillar":"紫珀柱","Pillar":"柱","Raw Copper Block":"粗铜块","Raw Gold Block":"粗金块","Raw Iron Block":"粗铁块","Redstone Block":"红石块","Redstone Lamp":"红石灯","Repeater":"中继器","Structure Block":"结构方块","Vault":"宝库","Trial Spawner":"试炼刷怪笼","Target":"标靶","Respawn Anchor":"重生锚","Reinforced Deepslate":"强化深板岩","Muddy Mangrove Roots":"沾泥的红树根","Potent Sulfur":"浓硫磺","Shelf Mushroom":"架子蘑菇","Sculk Catalyst":"幽匿催发体","Sculk Shrieker":"幽匿尖啸体","Stonecutter":"切石机","Soul Campfire":"灵魂营火","Wet Sponge":"湿海绵","Suspicious Sand":"可疑的沙","Suspicious Gravel":"可疑的沙砾","Tnt":"TNT","Dried Ghast":"干燥恶魂","Hydration":"（保湿）","Bloom":"（绽放）","Ominous":"（不祥）","Active":"（激活）","Inactive":"（未激活）","Ejecting Reward":"（弹出奖励）","Lock":"（锁定）","Corner":"（角落）","Data":"（数据）","Load":"（加载）","Save":"（保存）","Accept":"（接受）","Fail":"（失败）","Start":"（开始）","Off":"（关闭）","Ejecting":"（弹出）","Stage":"阶段","Test Block":"测试方块","Test Instance Block":"测试实例方块","Minecraft":"Minecraft","Smooth Bevelled":"平滑斜角","Bevelled Gold":"斜角金","Bulb":"灯","Repeating Command Block":"循环命令方块","Pale":"苍白","Resin":"树脂","Wart":"疣","Lava":"岩浆","Iron":"铁","Gold":"金","Diamond":"钻石","Emerald":"绿宝石","Redstone":"红石","Coal":"煤炭","Lapis":"青金石","Clay Ball":"黏土球","Slime":"黏液","Bone":"骨","Netherite":"下界合金","Log":"原木","Block":"块","Moss":"苔藓","Straw":"稻草","Lava Flow":"岩浆（流动）","Lava Still":"岩浆（静止）","Brown Mushroom":"棕色蘑菇","Red Mushroom":"红色蘑菇","Mushroom":"蘑菇","Exposed Copper Bulb":"斑驳的铜灯","Weathered Copper Bulb":"锈蚀的铜灯","Oxidized Copper Bulb":"氧化的铜灯","Exposed Copper Door":"斑驳的铜门","Weathered Copper Door":"锈蚀的铜门","Oxidized Copper Door":"氧化的铜门","Exposed Copper Grate":"斑驳的铜格栅","Weathered Copper Grate":"锈蚀的铜格栅","Oxidized Copper Grate":"氧化的铜格栅","Stone Bricks":"石砖"};
  var BLOCK_SINGLE = {"Concrete":"混凝土","Terracotta":"陶瓦","Banner":"旗帜","Candle":"蜡烛","Acacia":"金合欢","Birch":"白桦","Cherry":"樱花","Crimson":"绯红","Jungle":"丛林","Mangrove":"红树","Spruce":"云杉","Warped":"诡异","Bamboo":"竹子","Oak":"橡木","Stem":"菌柄","Trapdoor":"活板门","Honey":"蜂","Snow":"雪","Cobblestone":"圆石","Bedrock":"基岩","Dirt":"泥土","Farmland":"耕地","Grass":"草","Gravel":"沙砾","Sand":"沙子","Clay":"黏土","Mud":"泥","Ice":"冰","Obsidian":"黑曜石","Netherrack":"下界岩","Deepslate":"深板岩","Blackstone":"黑石","Basalt":"玄武岩","Calcite":"方解石","Tuff":"凝灰岩","Granite":"花岗岩","Diorite":"闪长岩","Andesite":"安山岩","Stone":"石头","Sandstone":"砂岩","Chiseled":"雕纹","Cut":"切制","Smooth":"平滑","Cracked":"裂纹","Mossy":"苔","Gilded":"镶金","Polished":"磨制","Quartz":"石英","Bookshelf":"书架","Barrel":"木桶","Beehive":"蜂巢","Furnace":"熔炉","Smoker":"烟熏炉","Loom":"织布机","Anvil":"铁砧","Beacon":"信标","Bed":"床","Copper":"铜","Amethyst":"紫水晶","Glowstone":"荧石","Sponge":"海绵","Glass":"玻璃","Magma":"岩浆块","Mycelium":"菌丝体","Podzol":"灰化土","Cinnabar":"朱砂","Sulfur":"硫磺","Soulshale":"魂页岩","Pumpkin":"南瓜","Melon":"西瓜","Kelp":"海带","Jigsaw":"拼图方块","Jukebox":"唱片机","Lectern":"讲台","Comparator":"比较器","Composter":"堆肥桶","Crafter":"合成器","Dispenser":"发射器","Dropper":"投掷器","Observer":"侦测器","Piston":"活塞","Lodestone":"磁石","Cauldron":"炼药锅","Campfire":"营火","Hopper":"漏斗","Froglight":"蛙明灯","Prismarine":"海晶石","Azalea":"杜鹃花丛","Icicle":"冰锥","Sculk":"幽匿","Waxed":"涂蜡的","Exposed":"斑驳的","Weathered":"锈蚀的","Oxidized":"氧化的","Crying":"哭泣的","Stripped":"去皮","Poplar":"白杨","Shroomlight":"菌光体","Pillar":"柱","Repeater":"中继器","Vault":"宝库","Target":"标靶","Stonecutter":"切石机","Tnt":"TNT","Stage":"阶段","Minecraft":"Minecraft","Bulb":"灯","Resin":"树脂","Wart":"疣","Lava":"岩浆","Iron":"铁","Gold":"金","Diamond":"钻石","Emerald":"绿宝石","Redstone":"红石","Coal":"煤炭","Lapis":"青金石","Slime":"黏液","Bone":"骨","Netherite":"下界合金","Mushroom":"蘑菇"};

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
