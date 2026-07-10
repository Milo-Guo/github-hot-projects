# GitHub 热门项目落地手册

本网页由 GUO RUNQI 编排创建，仅用于学习交流用途。

网站包含两类内容：

- `app.js` 中的手工精选项目：由维护者精修，自动任务不会删除或覆盖。
- `data/auto-projects.js` 中的每日发现项目：每天自动查找并追加，不设置数量上限，不清理旧项目。
- `data/project-updates.js` 中的月度更新：记录原仓库的重要变化，并覆盖已经过时的介绍和部署步骤。

首页“需求助手”会先匹配站内项目。站内没有合适项目时，它会继续检索公开 GitHub 仓库，并给出面向 Windows 用户的落地路线。

## 本地预览

在本文件夹打开 PowerShell，运行：

```powershell
python -m http.server 4173
```

浏览器打开 `http://127.0.0.1:4173`。看到项目卡片说明静态页面正常。本地预览时，需求助手只做站内初步匹配；完整 AI 检索需要部署后的 `/api/recommend` 接口。

## 一次性部署

推荐结构是：

```text
GitHub 仓库 -> 每日 GitHub Actions 更新 -> Vercel 自动重新部署
```

1. 在 GitHub 新建仓库，并上传本文件夹里的全部文件，包括 `.github`、`api`、`data` 和 `scripts`。
2. 打开 `https://vercel.com/new`，使用 GitHub 登录，点击这个仓库右侧的 `Import`。
3. `Framework Preset` 选择 `Other`，`Build Command` 留空，`Output Directory` 留空，然后点击 `Deploy`。
4. Vercel 显示 `Ready` 后，打开它给出的 `https://项目名.vercel.app` 地址。
5. 以后 GitHub 默认分支有新提交时，Vercel 会自动发布新版本，不需要重新上传文件夹。

## 配置首页需求助手

默认使用价格更低的 DeepSeek `deepseek-v4-flash`。密钥只能放在 Vercel 后台，不能写进 `app.js` 或 `.env` 后提交到 GitHub。

1. 打开 DeepSeek 充值页面：`https://platform.deepseek.com/top_up`，按实际需要充值。
2. 打开 API Key 页面：`https://platform.deepseek.com/api_keys`，创建并保存一个 Key。
3. 打开 Vercel 项目，点击顶部 `Settings`。
4. 左侧点击 `Environment Variables`。
5. 添加 `AI_PROVIDER`，值填 `deepseek`。
6. 添加 `DEEPSEEK_API_KEY`，值填刚才创建的 DeepSeek Key。
7. 添加 `DEEPSEEK_MODEL`，值填 `deepseek-v4-flash`。
8. 三个变量的环境都勾选 `Production`、`Preview`、`Development`，点击 `Save`。
9. 回到顶部 `Deployments`，打开最新一次部署右侧的三点菜单，点击 `Redeploy`。
10. 打开网站，在需求框输入一段具体需求。看到“需求路线已经整理好”以及站内或 GitHub 项目卡片，说明接口配置成功。

接口内置了基础限频：同一 IP 十分钟最多请求 6 次；无服务器实例重启后计数会重置，因此它只能挡住普通连续点击，不能代替专业防刷服务。

如果以后需要切回 OpenAI，把 `AI_PROVIDER` 改为 `openai`，再配置 `OPENAI_API_KEY` 和可选的 `OPENAI_MODEL`。OpenAI 调用代码仍然保留。

## 开启每天午夜自动更新

定时任务在 `.github/workflows/daily-update.yml`，时间是 `Asia/Tokyo` 每天 00:00。GitHub Actions 在繁忙时可能延迟几分钟，这属于平台正常调度。

1. 打开 GitHub 仓库首页，点击上方 `Settings`。
2. 左侧点击 `Secrets and variables`，再点 `Actions`。
3. 点击 `New repository secret`。
4. `Name` 填 `DEEPSEEK_API_KEY`，`Secret` 填 DeepSeek API Key，点击 `Add secret`。
5. 回到仓库，点击顶部 `Actions`。
6. 左侧选择 `每日更新热门项目`，点击右侧 `Run workflow`，再点绿色 `Run workflow` 做第一次手动测试。
7. 等待任务出现绿色对勾。回到仓库查看 `data/auto-projects.js`，看到新项目和更新时间，说明自动更新成功。

GitHub Actions 自带的 `${{ github.token }}` 会读取公开仓库并提交更新，不需要额外创建 GitHub Personal Access Token。

## 自动更新规则

- 每次最多新增 1 个尚未收录的项目。
- 候选来自“最近 14 天新项目”“最近 90 天快速增长项目”“最近 7 天仍活跃的高 Star 项目”。
- 私有、归档、禁用、Fork、没有项目说明的仓库不会自动收录。
- 已收录仓库不会重复添加，自动项目的 Star 数会刷新。
- 自动项目不设置数量上限，已有项目不会因为时间或数量被删除。
- 已收录项目即使后来归档、停止维护或不再公开，也只标记状态，不删除历史内容。
- 自动项目不下载截图，避免仓库每天增加大图片；部署页会引导用户对照官方 README。
- 手工精选的 6 个项目和 18 张截图不会被自动任务清理。

随着项目逐渐增加，`data/auto-projects.js` 会变大，这是知识库长期积累的正常结果。自动任务不会重写 Git 历史，也不会删除旧项目。

## 每月同步原仓库的重要更新

定时任务在 `.github/workflows/monthly-project-refresh.yml`，日本时间每月 1 日 00:30 运行。它会检查全部手工精选项目和每日发现项目。

检查信号包括：

- 默认分支最新提交是否变化。
- README 是否变化。
- 是否发布了新 Release。
- 安装依赖、运行配置、安装文档是否变化。
- 默认分支是否累计了大量新提交。

第一次检查只建立基线，不会把所有文章重写一遍。后续发现新 Release、安装配置变化、明显的文档变化或大量新提交时，才会调用 `deepseek-v4-flash` 更新介绍、实际使用案例和部署步骤。普通拼写修正、小提交不会触发正文重写。

原仓库如果归档或停止公开，网站不会删除历史文章，而是在详情页显示维护状态。检查状态保存在 `data/project-update-state.json`，正文覆盖保存在 `data/project-updates.js`。

## 手动测试自动脚本

只检查候选、不调用 AI、不写文件：

```powershell
python scripts/update_hot_projects.py --dry-run
python scripts/update_monthly_projects.py --dry-run
```

成功时会输出一行 `候选项目：owner/repo | ... stars`。GitHub 公共 API 有较低频率限制，因此正式运行仍建议交给 GitHub Actions。

## 文件职责

- `app.js`：手工精选项目、路由和页面交互。
- `data/auto-projects.js`：每日自动项目，脚本维护。
- `data/project-updates.js`：每月同步后的正文和仓库状态覆盖。
- `data/project-update-state.json`：每个原仓库的月度检查基线。
- `api/recommend.js`：Vercel 上的 AI 需求助手接口。
- `scripts/update_hot_projects.py`：热门项目发现和内容生成。
- `scripts/update_monthly_projects.py`：检查已收录仓库并同步重要变化。
- `.github/workflows/daily-update.yml`：每天午夜运行并提交。
- `.github/workflows/monthly-project-refresh.yml`：每月 1 日检查原仓库。
- `styles.css`：网站样式。
- `assets/screenshots/`：手工精选项目截图。
