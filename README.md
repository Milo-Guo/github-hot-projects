# GitHub 热门项目落地手册

本网页由 GUO RUNQI 编排创建，仅用于学习交流用途。

这是一个持续积累的中文 GitHub 项目知识库。网站不会为了控制数量删除旧项目，也没有 24 个项目的上限。

## 谁负责什么

- Codex 负责维护知识库：查找尚未收录的热门项目，阅读官方仓库和文档，核对安装方式，编写中文介绍和部署步骤，并把改动提交到 GitHub。
- DeepSeek 只负责网站里的“需求助手”：理解访客输入的实际问题，匹配站内项目，必要时搜索 GitHub 候选，并整理一条可执行的落地路线。
- Vercel 负责发布：GitHub 的 `main` 分支出现新提交后，Vercel 自动部署最新版网站。
- GitHub Actions 不调用任何大模型，也不生成网站文章。

DeepSeek API Key 不参与项目收录、文章写作或原仓库月度检查。

## 内容放在哪里

- `app.js`：第一批人工精修项目、路由和页面交互。
- `data/auto-projects.js`：Codex 每日核对官方资料后追加的项目。
- `data/project-updates.js`：Codex 每月检查原仓库后写入的内容更新和维护状态。
- `data/project-update-state.json`：每月检查时使用的仓库基线。
- `api/recommend.js`：部署在 Vercel 上的需求助手接口，这是 DeepSeek API 唯一参与的业务位置。
- `MAINTENANCE.md`：Codex 每日收录和每月复查必须遵守的内容标准。

## 本地预览

在本文件夹打开 PowerShell，运行：

```powershell
python -m http.server 4173
```

浏览器打开 `http://127.0.0.1:4173`。看到项目卡片说明静态页面正常。本地预览时，需求助手只能做站内初步匹配；完整 AI 检索需要部署后的 `/api/recommend` 接口。

## 网站发布方式

当前网站使用这条发布链路：

```text
Codex 修改知识库 -> 提交到 GitHub main -> Vercel 自动部署
```

Vercel 项目地址：`https://vercel.com/milo-guo-2026/github-hot-projects`

线上网站：`https://github-hot-projects-beta.vercel.app/`

在 Vercel 的 `Deployments` 页面看到最新提交状态为 `Ready`，再打开线上网站检查首页项目数量和更新时间。

## 配置网站需求助手

默认使用 DeepSeek `deepseek-v4-flash`。密钥只能放在 Vercel 后台，不能写进 `app.js`、数据文件或提交到 GitHub。

1. 打开 `https://platform.deepseek.com/top_up`，按实际需要充值。
2. 打开 `https://platform.deepseek.com/api_keys`，创建并保存一个 Key。
3. 打开 Vercel 项目，点击左侧 `Environment Variables`。
4. 添加 `AI_PROVIDER`，值填 `deepseek`。
5. 添加 `DEEPSEEK_API_KEY`，值填刚创建的 Key。
6. 添加 `DEEPSEEK_MODEL`，值填 `deepseek-v4-flash`。
7. 三个变量都应用到 `Production`、`Preview`、`Development`，然后点击 `Save`。
8. 点击左侧 `Deployments`，找到最新部署，点右侧三点菜单，再点 `Redeploy`。
9. 打开网站，在需求框输入一段具体需求。看到“需求路线已经整理好”和项目建议，说明接口正常。

接口对同一 IP 设置了基础限频：十分钟最多请求 6 次。无服务器实例重启后计数会重置，所以它只能减少普通连续点击，不能替代专业防刷服务。

如果以后需要切回 OpenAI，把 `AI_PROVIDER` 改成 `openai`，再配置 `OPENAI_API_KEY` 和可选的 `OPENAI_MODEL`。不用 OpenAI 时可以删除 Vercel 里的 `OPENAI_API_KEY`。

## Codex 定时维护

- 每天日本时间 00:00，Codex 查找一个值得收录且站内尚未出现的项目。它会先读官方 README、安装文档和近期发布记录，再决定是否写入 `data/auto-projects.js`。当天没有合适候选时可以不新增。
- 每月 1 日日本时间 00:30，Codex 检查全部已收录项目。只有安装方式、主要功能、兼容要求、安全说明或维护状态发生重要变化时，才更新正文。
- 每次更新都保留旧项目，不按数量清理知识库，不重写 Git 历史，不提交 API Key、Token、邮箱或私人截图。
- Codex 推送到 `main` 后，Vercel 自动发布，不需要再把文件夹上传一遍。

具体筛选标准、写作格式、测试命令和提交规则见 `MAINTENANCE.md`。

GitHub 仓库 `Settings > Secrets and variables > Actions` 里的 `DEEPSEEK_API_KEY` 已不再需要。确认仓库中没有其他工作流使用它后，可以删除；Vercel 里的同名变量要保留，因为网站需求助手仍在使用。

## 手动检查

检查 JavaScript 语法：

```powershell
node --check app.js
node --check api/recommend.js
node --check data/auto-projects.js
node --check data/project-updates.js
```

检查仓库里是否还存在把 DeepSeek 用于文章生成的代码：

```powershell
rg -n "DEEPSEEK_API_KEY|api.deepseek.com" .
```

正常情况下，匹配只应出现在 `.env.example`、`README.md` 和 `api/recommend.js`。网站内容数据和定时维护流程不应调用 DeepSeek。
