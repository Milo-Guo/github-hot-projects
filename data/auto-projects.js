// 此文件中的项目由 Codex 核对官方仓库和文档后整理。手工精选项目不放在这里。
window.AUTO_PROJECTS_UPDATED_AT = "2026-07-11 00:42 JST";
window.AUTO_PROJECTS = [
  {
    "id": "auto-openclaw-openclaw",
    "name": "OpenClaw",
    "repo": "openclaw/openclaw",
    "repoUrl": "https://github.com/openclaw/openclaw",
    "stars": 382483,
    "language": "TypeScript",
    "difficulty": "中等",
    "time": "约 30 到 60 分钟",
    "audience": "想把 AI 助手放在自己电脑上，并通过网页或聊天软件随时使用的人",
    "needs": "Windows 10/11、Node.js 22.19 以上版本、DeepSeek 等模型服务的 API Key",
    "tagline": "在自己的电脑上运行一个长期在线的 AI 助手，还能接入 Telegram、Discord 等聊天软件。",
    "summary": "OpenClaw 是一个运行在你自己设备上的个人 AI 助手。装好后，你可以先在浏览器控制台里和它聊天，再按需要接入 Telegram、Discord、Slack、飞书等渠道。它能调用本机工具、技能和定时任务，但权限也比普通聊天机器人更大，所以应该先从低风险任务开始。",
    "whatItDoes": [
      "它在电脑上启动一个 [[Gateway|网关：常驻后台的控制中心，负责连接模型、聊天渠道、工具和会话]]。浏览器、手机聊天软件和自动任务都通过这个入口找到你的助手。",
      "它可以连接 Telegram、Discord、Slack、飞书、WhatsApp、QQ、微信和 WebChat 等渠道。你不必每次坐到电脑前，手机发一条消息也能继续同一个助手任务。",
      "它有浏览器、文件、命令行、定时任务和 [[skill|技能：一份专门的任务说明，规定助手处理某类工作时能做什么、按什么顺序做]] 等工具。真正能做多少，取决于你给它接了哪些工具和权限。",
      "它支持多个隔离的助手配置。比如工作群里的助手只读项目资料，私人 Telegram 里的助手可以处理个人笔记，两边不用共用同一套工作目录。",
      "它带有浏览器控制台。第一次安装不需要先折腾聊天软件，运行 `openclaw dashboard` 就能打开网页，先确认模型能正常回复。"
    ],
    "ceiling": [
      "最简单的用法是把它当成本机版聊天助手。再往上可以接聊天渠道、定时任务、浏览器和自定义技能，让它长期处理固定工作。",
      "它不是完全离线的 AI。程序运行在你的电脑上，但如果使用 DeepSeek、OpenAI 等云端模型，消息内容仍会发送给对应模型服务。是否本地运行和数据是否离开电脑是两件事。",
      "主会话里的工具默认可能拥有较高的本机权限。官方文档建议给非主会话配置 [[sandbox|沙箱：把程序限制在隔离环境里，避免它随意访问整台电脑]]，接入群聊或公开入口前尤其要做。",
      "它不会因为装好就自动懂你的公司制度、课程资料或文件分类。你仍要准备资料、写清规则，并检查第一次执行结果。复杂自动化应该先用测试文件跑通。"
    ],
    "useCases": [
      "个人资料问答：给助手一个专门的工作目录，放入课程笔记、会议纪要或项目说明。以后从浏览器问“上次会议决定了什么”，让它先查这些资料再回答。",
      "手机遥控固定任务：接入 Telegram 后，在外面发“整理今天下载目录里的 PDF 名单”。电脑上的 Gateway 收到消息后调用已配置的技能，完成后把结果回到 Telegram。",
      "定时提醒和汇总：用 [[cron job|定时任务：按固定时间自动触发的任务]] 在每天晚上生成学习记录，或者每周一读取指定目录，列出上周新增文件。",
      "多身份分工：为工作、学习和个人生活分别创建 agent。每个 agent 使用自己的目录、会话和权限，减少私人资料混进工作回复的情况。",
      "远程检查开发环境：开发者离开电脑后，可以从手机询问测试是否通过、服务是否还在运行。涉及修改或重启时，先让助手报告状态，再由你确认执行。"
    ],
    "dailyExamples": [
      "老板周五下午突然要一份“这周客户反馈都在说什么”。你平时把客服导出的文本放进固定文件夹，给 OpenClaw 配一个只读该目录的总结技能。然后在 Telegram 发“按产品问题、退款原因、反复出现的建议整理本周反馈，并标出原文件名”。它先给你草稿，你核对后再交，不需要临时翻几十份记录。",
      "老师要求每天记录毕业设计进度，但你总是到周末才想起来。可以设一个晚上 10 点的定时任务，让助手在 Telegram 问“今天改了什么、卡在哪里、明天先做哪一步”。你回复三句话，它把内容追加到项目日志。周报时再让它按日期汇总。",
      "你在外面收到同事消息，说公司演示网页打不开。不要直接让助手乱修。先从手机发“只检查服务状态和最近 50 行日志，不要改文件，也不要重启”。它把状态发回来后，你确认是服务停止，再单独批准启动命令。这个过程比直接开放全权限稳妥。",
      "家里电脑里有一堆合同、发票和说明书，文件名乱得找不到。先复制十个测试文件到新文件夹，让助手按“年份_类型_主题”给出重命名预览。你看过列表后再允许执行。确认规则没问题，再扩大到正式目录。",
      "你同时参加两个课程小组，每个群里讨论的内容完全不同。可以给两个 Discord 频道绑定不同 agent：一个只看数据分析课程资料，另一个只看网页项目目录。这样问同一句“下一步做什么”，它们会按各自资料回答，不会串项目。"
    ],
    "setupOverview": [
      "下面按 Windows 10/11 和现有 DeepSeek API Key 来写。安装命令来自 OpenClaw 官方 Getting Started 和 DeepSeek Provider 文档。",
      "Node.js 需要 22.19、23.11 或 24 以上版本，官方推荐 Node.js 24。先在 PowerShell 运行 `node --version`，看到 `v24` 或不低于 `v22.19.0` 才继续。",
      "OpenClaw 本身免费开源，但模型调用会产生 API 费用。先用少量余额测试，不要把 API Key 发到聊天群、截图或提交到 GitHub。",
      "第一次只使用浏览器控制台。等确认回复正常后，再接 Telegram 等外部渠道，可以少排查一层问题。"
    ],
    "steps": [
      "打开 https://nodejs.org/en/download 。在页面里选择 Windows 的安装包，下载并运行 `.msi`。安装窗口一路保留默认选项，点 `Next`，最后点 `Install` 和 `Finish`。如果电脑已经装好合格版本，可以跳过。",
      "点击 Windows 开始菜单，在搜索框输入 `PowerShell`，打开 `Windows PowerShell`。不需要先用管理员身份。输入 `node --version` 后按回车。成功标志是看到 `v24.x.x`，或者至少 `v22.19.0`。如果提示找不到命令，关闭 PowerShell 重新打开；仍不行就重新安装 Node.js。",
      "在同一个 PowerShell 窗口运行 `iwr -useb https://openclaw.ai/install.ps1 | iex`。这是官方 Windows 安装脚本。等待命令结束，再运行 `openclaw --version`。看到版本号说明主程序已经进入系统路径。",
      "运行 `openclaw plugins install @openclaw/deepseek-provider` 安装官方 DeepSeek Provider 插件。这里的 [[provider|模型提供方插件：负责让 OpenClaw 按某家 API 的格式发送请求]] 只是让 OpenClaw 能调用 DeepSeek，不会替网站更新文章。",
      "运行 `openclaw onboard --install-daemon`。向导询问模型提供方时选择 DeepSeek，认证方式选择 API Key。把你在 https://platform.deepseek.com/api_keys 创建的 Key 粘贴进去。终端输入密钥时可能不显示字符，这是正常的。其他可选渠道先选择跳过。",
      "向导完成后运行 `openclaw gateway status`。成功时应看到 Gateway 正在运行，并监听 18789 端口。这里的 [[daemon|后台服务：关闭当前 PowerShell 后仍继续运行的程序]] 会让助手保持可用。",
      "运行 `openclaw dashboard`。默认浏览器会打开控制台。在聊天框输入“只回复：OpenClaw 已连接”，然后发送。页面收到对应回复，说明 Gateway、DeepSeek Key 和模型调用都正常。",
      "最后运行 `openclaw doctor` 做一次检查。先处理红色错误，再考虑接 Telegram。Telegram 的官方教程在 https://docs.openclaw.ai/channels/telegram ，不要一开始同时配置多个渠道。"
    ],
    "success": "PowerShell 中 `openclaw gateway status` 显示 Gateway 正在运行；执行 `openclaw dashboard` 后浏览器能打开控制台；发送测试消息后能收到 DeepSeek 返回的回复。这三个现象同时出现，才算基础安装完成。",
    "next": "先建一个只放测试资料的新文件夹，让助手读取并总结其中一份无隐私的文档。确认它只访问你指定的位置，再学习 Telegram 配对、技能和定时任务。接入外部聊天前，阅读 https://docs.openclaw.ai/gateway/security ，并保留默认的私信配对策略。",
    "troubleshooting": [
      "`node` 或 `openclaw` 提示不是命令：先关闭全部 PowerShell 窗口再重开。运行 `npm config get prefix` 检查 npm 全局目录；仍无效时重新执行官方安装脚本。",
      "向导里看不到 DeepSeek：确认已经成功运行 `openclaw plugins install @openclaw/deepseek-provider`，然后运行 `openclaw gateway restart`，再重新执行 onboarding。",
      "提示 401、Unauthorized 或 invalid API key：到 https://platform.deepseek.com/api_keys 新建 Key，复制时不要带前后空格；同时确认 DeepSeek 账户有可用余额。旧 Key 如果已经泄露，应立即删除。",
      "`gateway status` 不是 running：运行 `openclaw gateway stop`，再运行 `openclaw gateway --port 18789 --verbose`。前台日志会直接显示端口占用、配置错误或插件错误。修好后按 `Ctrl+C` 停止，再重启后台服务。",
      "Dashboard 能打开但没有回复：先运行 `openclaw models list --provider deepseek`。如果列表为空，说明 Provider 或 Key 没配好；如果能看到模型，再运行 `openclaw doctor` 查看具体错误。",
      "准备接入 Telegram、Discord 或群聊时，不要把私信策略直接改成完全开放。默认 [[pairing|配对：陌生用户先获得验证码，只有你批准后才能和助手对话]] 能挡住未经允许的访问。"
    ],
    "screenshots": [],
    "source": "codex",
    "discoveredAt": "2026-07-11T00:20:44+09:00"
  }
];
