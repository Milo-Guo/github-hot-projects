# GitHub 热门项目落地手册

本网页由 GUO RUNQI 编排创建，仅用于学习交流用途。

这是一个纯静态网站，用来汇总 GitHub 热门项目，并把每个项目拆成：

- 核心功能
- 用起来会有什么变化
- 拿来怎么用
- 现实里会遇到的事
- 部署落地步骤
- 截图指引和失败排查

## 本地预览

最简单方式：

1. 双击打开 `index.html`。
2. 浏览器会直接显示网站首页。

更稳的方式：

```powershell
python -m http.server 4173
```

然后打开：

```text
http://127.0.0.1:4173
```

## 推荐部署方式

长期维护建议使用：

```text
GitHub 仓库 + Vercel 自动部署
```

流程是：

1. 把本文件夹上传到 GitHub 仓库。
2. 在 Vercel 里导入这个 GitHub 仓库。
3. Vercel 第一次部署成功后，会生成一个长期可访问的网址。
4. 以后只要更新 GitHub 仓库，Vercel 会自动重新部署。

## Vercel 设置

这是纯静态网站，不需要构建命令。

在 Vercel 导入项目时：

- Framework Preset：选择 `Other`
- Build Command：留空
- Output Directory：留空或填 `.`
- Root Directory：保持默认

## 更新网站内容

主要编辑：

- `app.js`：项目数据、正文内容、部署步骤
- `styles.css`：页面样式
- `index.html`：页面入口和顶部信息
- `assets/screenshots/`：项目截图

更新后提交到 GitHub，Vercel 会自动部署新版本。

