# 上架脚本猫（ScriptCat）

> **已上架**：脚本 ID **9622** · https://scriptcat.org/zh-CN/script-show-page/9622
> 一键安装：`https://scriptcat.org/scripts/code/9622/mctitle-zh.user.js`
> 自动同步已打通：仓库 push → Webhook(200) → 商店条目版本跟随（实测 1.1.1 → 1.1.2 生效）。
> 下面保留完整操作记录，便于以后换号 / 重建时照做。

> 结论先说：仓库里配的 **Webhook 只负责「自动更新」，不负责首次建条目**。要让它生效，得先在脚本猫有一个脚本条目，并把它的「更新 URL」指向本仓库的 dist 文件。

## 机制

`https://scriptcat.org/api/v2/webhook/177553` 里的 `177553` 是**用户 ID**，不是脚本 ID（见 scriptlist-frontend `WebhookSettings.tsx`：`webhookUrl = .../api/v2/webhook/${user_id}`）。推送事件到达后，脚本猫按**每个脚本自己的「更新 URL」**去拉代码；没有条目或没配 URL，就什么也不会发生（实测推送返回 200，但脚本库搜索不到本项目）。

## 已就绪的东西

| 项 | 值 |
|---|---|
| 脚本代码 | `dist/mctitle-zh.user.js`（`@version 1.1.1`） |
| 更新 URL | `https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/dist/mctitle-zh.user.js` |
| 说明页 URL | `https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/README.md` |
| 元数据 | `@updateURL` / `@downloadURL` / `@license MIT` / `@supportURL` 已写入脚本头 |
| GitHub Webhook | 已配置（push 事件，secret 已设，最近投递 200） |

## 路线 A：网页上传（1 分钟）

1. 登录 https://scriptcat.org → 右上角「发布脚本 / 上传脚本」；
2. 代码：把 `dist/mctitle-zh.user.js` 全文贴进去（或上传文件）；
3. 填表：

| 字段 | 建议值 |
|---|---|
| 名称 | Minecraft Title Generator 汉化 |
| 描述 | mctitlegenerator.com 界面中文化（DOM 覆盖层，Alt+Z 随时切回英文） |
| 分类 | 效率 / 工具（或「游戏」） |
| 标签 | minecraft、汉化、i18n、标题生成器 |
| 更新 URL | 见上表 raw dist 链接 |
| 公开 | 公开 |

4. 提交后进入脚本详情 →「设置 / 同步」，确认「更新 URL」已填、同步方式选**自动同步**；
5. 之后本仓库任何 push 都会自动同步（版本号递增即可）。

## 路线 B：API Key 直接建条目

脚本猫支持 PAT 形式的 API Key（`sc_pat_...`，在「用户设置 → API Key」生成，可随时吊销），调用方式两种都行：

```bash
# Bearer
curl -H "Authorization: Bearer sc_pat_xxx" https://scriptcat.org/api/v2/users
# 或者 X-API-Key
curl -H "X-API-Key: sc_pat_xxx" "https://scriptcat.org/api/v2/scripts?page=1"
```

### B1. 建脚本

```bash
curl -X POST https://scriptcat.org/api/v2/scripts \
  -H "Authorization: Bearer sc_pat_xxx" \
  -H "Content-Type: application/json" \
  -d @- <<'JSON'
{
  "name": "Minecraft Title Generator 汉化",
  "description": "mctitlegenerator.com 界面中文化（DOM 覆盖层，Alt+Z 随时切回英文）",
  "content": "见 README",
  "code": "<dist/mctitle-zh.user.js 全文>",
  "version": "1.1.1",
  "tags": ["minecraft", "汉化", "i18n"],
  "type": 1,
  "public": 1,
  "unwell": 2
}
JSON
```

`type`：1 用户脚本 / 2 订阅脚本 / 3 引用库；`public`：1 公开 2 半公开 3 私有；`unwell`：1 不适 2 适用。返回里的 `id` 就是脚本 ID。

### B2. 绑定自动同步（Webhook 生效的关键）

```bash
curl -X PUT https://scriptcat.org/api/v2/scripts/<ID>/sync \
  -H "Authorization: Bearer sc_pat_xxx" \
  -H "Content-Type: application/json" \
  -d '{
    "sync_url": "https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/dist/mctitle-zh.user.js",
    "content_url": "https://raw.githubusercontent.com/LinLei0102/mctitle-generator-zh/main/README.md",
    "sync_mode": 1
  }'
```

`sync_mode`：1 自动 / 2 手动。

## 收尾验证

```bash
# 脚本库能搜到
curl -s "https://scriptcat.org/api/v2/scripts?keyword=Title%20Generator%20%E6%B1%89%E5%8C%96&page=1&size=5"
# 详情（含版本、更新 URL）
curl -s https://scriptcat.org/api/v2/scripts/<ID>
```

再往仓库推一个版本号递增的提交，检查 GitHub 那次 webhook 投递是否 200，以及脚本页版本是否跟着变了。
