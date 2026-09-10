// 此文件中的项目由 Codex 核对官方仓库和文档后整理。手工精选项目不放在这里。
window.AUTO_PROJECTS_UPDATED_AT = "2026-09-10 11:50 CST";
window.AUTO_PROJECTS = [
  {
    "id": "auto-oblien-openship",
    "name": "Openship",
    "repo": "oblien/openship",
    "repoUrl": "https://github.com/oblien/openship",
    "stars": 6971,
    "language": "TypeScript",
    "difficulty": "中等",
    "time": "约 20 到 45 分钟",
    "audience": "想把自己写的项目连到一个可视化部署平台，并在 Windows 上先跑起来的人",
    "needs": "Windows 10/11、PowerShell、Node.js、一个 GitHub 仓库；真正上线时还需要你自己的 Linux 服务器或 Openship Cloud",
    "tagline": "把仓库连到一个能自托管的部署平台，先预览，再发布。",
    "summary": "Openship 把代码仓库、[[CI/CD|持续集成/持续部署：代码一推送就自动构建、测试并发布]]、预览环境、域名、日志和回滚放在同一个控制台里。Windows 上先把本机平台跑起来，再把 GitHub 仓库连进去，就能少折腾流水线和 YAML。",
    "whatItDoes": [
      "把一个代码仓库连成可部署项目，自动识别技术栈并生成构建与发布流程。",
      "提供桌面应用、Web 控制台和 CLI 三种入口，适合本机操作、远程协作和脚本化执行。",
      "支持预览环境、staging/生产流程和回滚，适合先给客户看预览，再正式发布。",
      "把数据库、域名、SSL、CDN、邮件和备份放在一处管理，减少到处切配置的工作。",
      "可以对接你自己拥有的 Linux 服务器，也能用 Openship Cloud。"
    ],
    "ceiling": [
      "它能减少部署流程里的重复劳动，但前提是你已经有可用的仓库和目标服务器；它不会替你凭空创建业务功能。",
      "Windows 上 `openship up` 的后台常驻只是尽力而为，官方更建议用 `--foreground` 或桌面应用来获得稳定体验。",
      "真正上线时仍然要处理你自己的域名、环境变量、权限和服务器安全；它负责流程，不负责替你判断这些配置是否安全。",
      "如果你没有自己的 Linux 服务器，也没有 Openship Cloud 账号，就只能先在本机看控制台，不能完成真正的远程发布。",
      "它更适合标准的 Web 或服务类项目；纯离线脚本、一次性小工具或不需要发布的本地程序，用它会显得过重。"
    ],
    "useCases": [
      "老板临时要看一个新功能的演示。你把 GitHub 仓库连进 Openship，先生成 preview URL，让产品和设计在浏览器里看效果，不用来回发压缩包。",
      "同事把 staging 和 production 混在一起了。你用 Openship 分开部署环境，先在 staging 验证日志和回滚，再把同一份代码发布到 production。",
      "老师要求课程项目能在网页上打开。你把前端和后端仓库连起来，让 Openship 自动构建并给出一个可访问地址，交作业时只发链接。",
      "你自己做作品集或小店页面。改完 `README` 或环境变量后，用控制台看构建日志和发布结果，确认新版本上线，而不是猜测有没有成功。",
      "同事凌晨报修，问刚才那次发布是不是把服务打挂了。你先打开部署记录和回滚按钮，看上一次发布时间、日志和状态，再决定是否回退。"
    ],
    "dailyExamples": [
      "老板周三下午说，明天要给客户看一个新着陆页。你手上的原材料是 GitHub 仓库、`.env.example` 和一台已经准备好的 Linux 服务器。你先在 Windows 的 PowerShell 里装好 Openship，跑起本机控制台，再用 `openship init` 把仓库链接到项目，最后执行 `openship deploy`。如果 dashboard 里出现新的部署记录和可访问 URL，说明这次发布链路通了。",
      "老师让你们小组把课程项目交成一个能在线打开的网页。原材料是前端仓库、后端仓库和课程要求文档。你先用 `openship up --foreground` 把本机控制台跑起来，在浏览器里创建项目，然后把两个仓库分别链接进去。部署结束后，浏览器能打开课堂演示地址，组员也能从 dashboard 里看到构建日志，这就能交作业。",
      "同事在群里说 production 刚发完就报错。你打开原始材料里的部署日志、最近一次提交和回滚按钮，不先猜原因。流程是先在 dashboard 看失败步骤，再把同一版本回退到上一个可用发布。回滚后页面重新返回正常状态，日志里不再重复报同一个错误，这时你再把排查结果发回群里。",
      "你自己做作品集网站，原材料只有一个 GitHub 仓库和一张准备替换的首页图。你在 Windows 上先装好 Node.js 和 Openship，再把仓库链接进项目，修改完环境变量后重新部署。成功时，浏览器能打开新域名，首页图片变成新的版本，dashboard 里也能看到最新部署时间。"
    ],
    "setupOverview": [
      "下面先按 Windows 10/11 的 CLI 路径写，原因是官方文档给了完整命令和排错页，最适合先跑通一遍。你如果不想装 Node，也可以后面改用官方桌面应用。",
      "Windows 只要准备好 PowerShell 和 Node.js，就能先把本机平台跑起来；真正把仓库发布到线上时，再补一台你自己的 Linux 服务器或 Openship Cloud 账号。",
      "第一次建议用 `--foreground`，这样窗口不关时一直看得到日志，出问题也更容易判断是端口、权限还是网络配置。"
    ],
    "steps": [
      "打开 https://nodejs.org/en/download ，下载 Windows 的 LTS 版安装包。双击 `.msi` 一路点 `Next`、`Install`、`Finish`。安装后打开 PowerShell，运行 `node -v` 和 `npm -v`，看到版本号才继续。",
      "在同一个 PowerShell 窗口运行 `npm i -g openship`。成功标志是命令结束时没有红色错误。随后运行 `openship --version`，能看到版本号说明 CLI 已经装好。",
      "运行 `openship up --foreground`。成功标志是终端显示 API 在 `:4000`、dashboard 在 `:3001`，窗口保持运行状态。如果提示端口被占用，先关掉另一个 Openship 窗口，再重试。",
      "打开浏览器访问 `http://localhost:3001`，或者直接运行 `openship open`。成功标志是你能看到 Openship 的控制台页面，而不是空白页或 404。",
      "如果你要发布到自己的服务器，先在 dashboard 的 Settings 里创建 Personal Access Token，再回到 PowerShell 运行 `openship login`，把 token 粘贴进去。成功标志是 `openship login` 完成后没有再要求输入 token。",
      "进入你自己的项目文件夹，比如 `cd C:\\Users\\你的名字\\Desktop\\demo`，然后运行 `openship init`。成功标志是当前目录下出现 `.openship/project.json`，说明这个文件夹已经和项目绑定。",
      "接着运行 `openship deploy`。成功标志是终端出现构建和发布进度，dashboard 里也能看到一条新的部署记录；如果你已经接了服务器，页面上会出现可打开的地址。",
      "第一次跑通后，再试一次 `openship status`。成功标志是状态显示 healthy 或正常，没有报认证错误或连接错误。"
    ],
    "success": "PowerShell 中 `openship up --foreground` 能把 API 和 dashboard 跑起来；浏览器能打开 `http://localhost:3001`；`openship init` 会生成 `.openship/project.json`；`openship deploy` 能在 dashboard 里留下新的部署记录。",
    "next": "先拿一个不重要的测试仓库跑完整流程，不要一开始就用正式项目。确认本机控制台、token 登录和部署记录都正常后，再接你真正要上线的仓库和域名。",
    "troubleshooting": [
      "`node` 或 `npm` 不是命令：先关掉所有 PowerShell，再重新打开。如果还是不行，回到 nodejs.org 重新安装 LTS 版。",
      "`openship up --foreground` 一启动就退出：先运行 `openship doctor` 看配置，再检查 4000 或 3001 端口是不是被别的软件占了。",
      "浏览器打不开 `http://localhost:3001`：确认上一步的终端还在运行，不要把 PowerShell 窗口关掉；如果你用的是后台模式，先改成 `--foreground` 重新试。",
      "`openship deploy` 提示需要登录：打开 dashboard 的 Settings → Personal Access Tokens，新建一个 token，再运行 `openship login` 粘贴进去。",
      "发布后没有看到新 URL：先看 dashboard 里的 deployment 记录是不是失败，再点开日志。若是环境变量缺失，先补 `.env` 或项目设置，不要直接反复重试。",
      "你想用 Windows 本机直接当生产环境时，不要把默认端口暴露到公网。官方文档更推荐本机控制台配合你自己的 Linux 服务器或 Openship Cloud。"
    ],
    "screenshots": [],
    "source": "codex",
    "discoveredAt": "2026-07-22T23:06:40+09:00"
  },
  {
    "id": "auto-affaan-m-ecc",
    "name": "ECC",
    "repo": "affaan-m/ECC",
    "repoUrl": "https://github.com/affaan-m/ECC",
    "stars": 229120,
    "language": "JavaScript",
    "difficulty": "中等",
    "time": "约 20 到 40 分钟",
    "audience": "已经使用 Claude Code、Codex、Cursor 等 AI 编程工具，想把常用流程固定下来的人",
    "needs": "Node.js 18 以上版本，以及一个已经能正常工作的 AI 编程工具",
    "tagline": "给 AI 编程工具补上一套技能、规则、检查流程和跨会话工作方式。",
    "summary": "ECC 不是另一个聊天机器人，而是一套给 Claude Code、Codex、Cursor、OpenCode 等工具使用的工作规则和技能集合。它把代码审查、测试、安全检查、上下文记录和多代理协作整理成可复用的流程。仓库内容很多，正确用法是先选一小部分需要的能力，而不是把全部组件一次装进电脑。",
    "whatItDoes": [
      "提供大量可复用的 [[skill|技能：一份针对某类任务的操作说明，告诉 AI 要读取什么、按什么顺序做、怎样验收]]，覆盖代码审查、测试、安全、文档、前后端和多种语言。",
      "为不同 AI 编程工具准备对应的配置和适配文件，让同一套团队规则能在 Claude Code、Codex、Cursor 和 OpenCode 等环境里复用。",
      "可以用 `/harness-audit`、`/quality-gate` 等流程检查当前 AI 工具的配置、代码质量和验证结果，而不是只看 AI 说“已经完成”。",
      "包含 AgentShield 安全扫描工具，用来检查提示词注入、密钥暴露、危险权限、Hook 和 MCP 配置等问题。",
      "提供会话记录、上下文整理和多代理编排方案，适合文件多、任务跨度长、需要多人审查的项目。"
    ],
    "ceiling": [
      "ECC 的上限不是让模型突然变聪明，而是让团队把反复使用的开发步骤固定下来。规则清楚时，AI 的输出会更一致，也更容易复查。",
      "仓库组件很多，全部安装会增加上下文和维护负担。官方文档明确建议只选需要的规则和语言包，并警告不要把插件安装和完整手动安装叠加。",
      "Codex 对 Claude 风格 [[hook|生命周期钩子：在会话开始、调用工具或结束时自动运行的小程序]] 的支持并不完全相同。ECC 在 Codex 里有些能力只能靠 AGENTS.md 和配置文件约束。",
      "ECC 的 Codex Marketplace 插件路径目前仍受上游加载问题影响。官方 README 把手动同步流程列为更稳妥的 Codex 方案，所以部署页先用 Claude Code 插件演示最短可验证路线。",
      "安全扫描只能帮助发现风险，不能代替人工审查。涉及生产数据库、密钥、付款或删除操作时，仍要限制权限并检查实际改动。"
    ],
    "useCases": [
      "给团队统一代码审查清单：每次 PR 都让 AI 检查测试、公共接口、README、安全边界和回滚方式，减少不同成员各审各的。",
      "为某种技术栈选择专项技能，例如只装 TypeScript、React 和测试规则，不把 Java、Go、视频生成等无关内容塞进当前项目。",
      "运行 AgentShield 检查 AI 工具配置，找出误放在配置文件里的 Token、权限过大的 MCP 服务和可能执行危险命令的 Hook。",
      "接手旧项目时使用代码库导览、验证循环和工作记录，让 AI 先说明入口、依赖和测试命令，再开始修改。"
    ],
    "dailyExamples": [
      "老板让你接手一个离职同事留下的后台，并要求今天先判断能不能改。你可以让 ECC 的代码库导览流程先列出启动命令、入口文件、数据库连接和现有测试，再让 AI 写一份“只读检查报告”。你交给老板的是风险和工期判断，不是一次未经验证的大改。",
      "学校小组四个人都在用 AI 写同一个课程项目，代码风格越来越乱。把共同的 React、测试和提交规则放进项目后，每个人提交前都跑同一套质量检查。最后验收时，老师问某个接口为什么这样设计，你们能从统一记录里找到理由。",
      "公司准备接入一个新的 MCP 服务，但你不确定它会读取哪些文件。先在测试仓库运行 AgentShield 扫描，查看密钥、权限和命令执行报告。确认问题后再决定是否加入正式配置，而不是把生产 Token 直接交给未知服务。",
      "你同时维护 Python 接口和 TypeScript 前端。切换到后端项目时加载 Python 测试规则，切到前端时加载 React 审查规则。这样 AI 不会在 Python 项目里反复建议前端工具，也不会把两个项目的工作记录混在一起。"
    ],
    "setupOverview": [
      "下面使用 ECC 官方推荐的 Claude Code 插件路径做第一次试用，因为步骤短、容易撤销。Codex 用户可以先理解功能，再按官方 README 的 Codex App + CLI 章节选择手动同步方案。",
      "电脑需要 Node.js 18 以上版本和已经登录可用的 Claude Code。运行 `node --version`，看到 `v18` 或更高版本再继续。",
      "ECC 官方警告只能从 `github.com/affaan-m/ECC`、`ecc.tools`、官方 npm 包和插件标识 `ecc@ecc` 安装，不要使用第三方重传包。",
      "第一次不要同时运行插件安装和 `install.ps1 --profile full`，否则可能出现重复技能和重复 Hook。"
    ],
    "steps": [
      "打开 Windows 开始菜单，搜索 `PowerShell` 并打开。运行 `node --version`。如果提示找不到命令，打开 https://nodejs.org 下载 LTS 版，安装后重新打开 PowerShell。",
      "启动 Claude Code，进入一个专门用于测试的项目。不要第一次就在公司正式项目里安装。",
      "在 Claude Code 输入框单独发送 `/plugin marketplace add affaan-m/ECC`，等待 Marketplace 添加完成。",
      "再单独发送 `/plugin install ecc@ecc`。两条命令不要写在同一条消息里。",
      "关闭并重新打开 Claude Code，然后新建一个会话。运行 `/harness-audit`，让 ECC 检查当前配置。",
      "阅读报告里列出的组件和问题。第一次只试代码审查或测试相关技能，不要立刻复制全部语言规则。",
      "如果决定长期使用，打开 https://github.com/affaan-m/ECC#quick-start ，按你的工具选择唯一一种安装路径。Codex 用户重点阅读 `Codex macOS App + CLI Support`，不要把实验性插件路径当成唯一方案。"
    ],
    "success": "重新打开 Claude Code 后，ECC 插件处于已安装状态；运行 `/harness-audit` 能得到当前配置和能力报告；让它检查一个测试改动时能给出具体文件、验证命令和风险，而不是只回复空泛结论。",
    "next": "先挑一个真实但低风险的任务，例如检查一份 README 或补一个测试。确认流程适合自己后，再逐步加入语言规则和安全扫描。每加一组规则都观察上下文长度和回复质量。",
    "troubleshooting": [
      "Marketplace 找不到 ECC：确认输入的是官方仓库 `affaan-m/ECC`，插件标识是 `ecc@ecc`，不要使用旧文章里的其他名称。",
      "安装后出现重复命令或重复执行：通常是叠加了插件和完整手动安装。按照官方 README 的 `Reset / Uninstall ECC` 章节清理，再只选一种方式安装。",
      "Node.js 相关 Hook 没运行：在 PowerShell 执行 `where.exe node`，确认 Node 在 PATH 中；使用 nvm 的人还要确保非交互终端能找到 Node。",
      "Codex 插件能注册但技能加载不完整：这是官方 README 已说明的上游限制。改用仓库里的手动同步流程，并先运行其 `--dry-run` 预览，不要强行重复安装。",
      "安全扫描报告很多问题时，不要直接使用自动修复处理全部项目。先从密钥暴露、危险命令和过大权限三类高风险项开始人工确认。"
    ],
    "screenshots": [],
    "source": "codex",
    "discoveredAt": "2026-07-13T00:45:27+09:00"
  },
  {
    "id": "auto-pewdiepie-archdaemon-odysseus",
    "name": "Odysseus",
    "repo": "pewdiepie-archdaemon/odysseus",
    "repoUrl": "https://github.com/pewdiepie-archdaemon/odysseus",
    "stars": 82571,
    "language": "Python",
    "difficulty": "较高",
    "time": "约 40 到 90 分钟",
    "audience": "想在自己电脑上搭建 AI 工作台，并把聊天、研究、文档、邮件和日程放在一起的人",
    "needs": "Windows 10/11、Docker Desktop、WSL2、Git，以及至少一个模型 API 或本地模型服务",
    "tagline": "一个可以自己部署的 AI 工作台，集成聊天、Agent、研究、文档、邮件、笔记和日历。",
    "summary": "Odysseus 把多个 AI 工作入口放进同一个网页：聊天、工具型 Agent、深度研究、文档编辑、邮件、笔记、任务和日历。它可以连接云端 API，也能连接本地模型。项目默认分支是更新更快的 `dev`，但官方说明它可能不稳定，所以部署页明确使用更稳妥的 `main` 分支。",
    "whatItDoes": [
      "在同一个网页里使用不同模型聊天，并让 Agent 调用文件、命令行、记忆、技能和 [[MCP|模型上下文协议：让 AI 连接外部工具和数据源的一套标准]]。",
      "提供多步骤研究功能：搜索网页、读取来源并整理报告。最终引用仍要由使用者打开原文核对。",
      "内置文档编辑器，可处理 Markdown、HTML、CSV 和代码文本，并让 AI 对选中内容提出修改建议。",
      "通过 IMAP 和 SMTP 接入邮箱，支持邮件分类、线程总结、提醒和回复草稿。",
      "把笔记、待办、日历和定时 Agent 任务放在一个界面里，并支持 CalDAV 同步。"
    ],
    "ceiling": [
      "它可以成为个人或小团队的统一 AI 工作台，但不是安装后就拥有全部模型。你仍要在 Settings 中配置 API，或自己运行 Ollama 等本地模型服务。",
      "完全本地运行需要合适的 CPU、内存和显卡。电脑带不动大模型时，可以让 Odysseus 本地保存工作区，同时调用云端模型。",
      "邮件、文件和 Shell 工具权限很高。官方提醒不要关闭认证、不要把原始模型端口暴露到公网，也不要把私密配置提交到 Git。",
      "默认 `dev` 分支包含最新变化，也更容易不稳定。日常使用应该固定到 `main` 或明确版本，并在更新前备份数据。",
      "它把工具集中到一起，但不会自动替你建立可靠流程。邮件自动回复、文件修改和命令执行应该先用草稿或只读模式测试。"
    ],
    "useCases": [
      "把不同模型放在一个界面里对比回答，适合判断哪一个更适合写作、代码解释或长资料总结。",
      "导入资料后做多来源研究，让系统生成带来源的初稿，再由你打开引用页面核对。",
      "连接工作邮箱后先做收件箱分类和回复草稿，不让 AI 自动发送，降低误发风险。",
      "把项目笔记、任务和日历放在同一工作区，用定时 Agent 每天生成待办提醒。",
      "连接 Windows 上已经运行的 Ollama，通过 `http://host.docker.internal:11434/v1` 使用本地模型。"
    ],
    "dailyExamples": [
      "老板让你明早汇报一个陌生行业。你在 Deep Research 中输入问题和时间范围，让 Odysseus 先读多篇公开资料并生成带来源的提纲。你逐个打开引用，删掉不可靠结论，再把核对后的内容放进汇报，而不是直接提交 AI 的第一稿。",
      "你每天收到几十封客户邮件，真正需要回复的只有一部分。先让 Odysseus 按“需要今天处理、等待对方、仅供阅读”生成分类和草稿。你在发送前逐封检查姓名、金额和附件，AI 只负责减少整理时间。",
      "老师要求小组比较三个模型对同一问题的回答。你把问题放进 Compare 功能，隐藏模型名称让组员先按准确性评分，再揭晓模型。最终报告里既有对比结果，也能说明评价标准。",
      "你在 Windows 上用 Ollama 跑一个小模型，不想把私人日记发送到云端。把 Odysseus 连接到本机 Ollama，只在测试文件夹中导入几篇日记，确认请求确实走本地端点后再扩大使用范围。",
      "项目经理每天早上都要问团队今天做什么。把待办和日历同步进工作区，设置定时任务生成“今天到期、已经延误、等待他人”的清单。清单只做提醒，不自动改任务状态。"
    ],
    "setupOverview": [
      "下面使用官方推荐的 Docker 路径，并明确克隆较稳定的 `main` 分支。第一次只允许本机通过 `127.0.0.1` 访问。",
      "Windows 需要 Docker Desktop 和 WSL2。Docker Desktop 至少应分配 4GB 内存；准备运行本地模型时通常需要更多内存和显存。",
      "还需要 Git for Windows。模型 API、邮箱和搜索服务可以在登录后的 Settings 中再配置，基础启动不必先把密钥写入 `.env`。",
      "默认认证要保持开启。不要把 `APP_BIND` 改成 `0.0.0.0` 后直接暴露到公网。"
    ],
    "steps": [
      "打开 https://www.docker.com/products/docker-desktop/ ，点击 Windows 下载按钮。运行安装程序，保留 WSL2 相关默认选项。安装后按提示重启电脑。",
      "重启后打开 Docker Desktop。第一次出现协议页面时阅读并接受，等待左下角或主界面显示 Docker Engine 正在运行。",
      "打开 https://git-scm.com/download/win ，下载安装 Git for Windows。安装选项保持默认即可。完成后重新打开 PowerShell。",
      "在 PowerShell 运行 `git --version` 和 `docker version`。两条命令都能显示版本信息后再继续。",
      "选择一个容易找到的位置，例如文档目录，然后运行 `git clone --branch main https://github.com/pewdiepie-archdaemon/odysseus.git`。这里指定 `main`，避免默认克隆更不稳定的 `dev`。",
      "运行 `cd odysseus`，再运行 `Copy-Item .env.example .env`。第一次不要向 `.env` 填入真实邮箱密码或生产密钥。",
      "运行 `docker compose up -d --build`。第一次会下载和构建多个镜像，可能需要十几分钟。不要在进度还在滚动时关闭 Docker Desktop。",
      "运行 `docker compose ps`。主要服务应显示 `Up` 或 `healthy`。再运行 `docker compose logs odysseus`，找到第一次登录使用的临时管理员密码。不要截图公开这段日志。",
      "浏览器打开 http://localhost:7000 ，用户名输入 `admin`，密码填日志里的临时密码。登录后立刻进入 `Settings` 修改密码。",
      "仍在 Settings 中配置你要使用的模型服务。先发送一条普通测试消息，确认模型能回复，再考虑邮箱、本地模型和远程访问。"
    ],
    "success": "`docker compose ps` 显示服务正在运行，浏览器能打开 `http://localhost:7000`，你能用日志里的临时密码登录并在 Settings 修改密码；配置模型后发送测试消息能收到回复。",
    "next": "先新建一份无隐私的测试文档，试用聊天和编辑功能。确认数据保存、模型连接和重启后恢复都正常，再逐个配置邮件、CalDAV 或本地模型。",
    "troubleshooting": [
      "`docker` 不是命令：确认 Docker Desktop 已启动，并重新打开 PowerShell。Docker Desktop 仍报错时先检查 Windows 功能里的 WSL2 和虚拟化是否可用。",
      "构建失败或服务不断重启：运行 `docker compose logs --tail=120 odysseus` 查看最近日志，不要反复重装。常见原因是下载中断、端口占用或 `.env` 写错。",
      "7000 端口被占用：在 `.env` 把 `APP_PORT=7000` 改成 `APP_PORT=7001`，重新运行 `docker compose up -d --build`，然后打开 `http://localhost:7001`。",
      "找不到管理员密码：运行 `docker compose logs odysseus`，搜索 `admin` 或 `password`。这段密码只用于首次登录，登录后应立即修改。",
      "连接 Windows 本机 Ollama 时，Docker 容器里不要填 `localhost:11434`，应按官方文档使用 `http://host.docker.internal:11434/v1`。",
      "准备让手机或其他电脑访问时，先阅读官方 `docs/setup.md` 的安全部分，保持认证开启，并使用可信局域网、Tailscale 或反向代理，不要直接开放公网端口。"
    ],
    "screenshots": [],
    "source": "codex",
    "discoveredAt": "2026-07-12T00:41:47+09:00"
  },
  {
    "id": "auto-dietrichgebert-ponytail",
    "name": "Ponytail",
    "repo": "DietrichGebert/ponytail",
    "repoUrl": "https://github.com/DietrichGebert/ponytail",
    "stars": 81830,
    "language": "JavaScript",
    "difficulty": "容易",
    "time": "约 10 到 15 分钟",
    "audience": "经常使用 AI 写代码，但不想让它为小功能引入大框架和大量重复代码的人",
    "needs": "Node.js，以及 Claude Code、Codex、Cursor 等受支持的 AI 编程工具",
    "tagline": "让 AI 写代码前先检查现成功能、标准库和浏览器原生能力，尽量少写不必要的代码。",
    "summary": "Ponytail 给 AI 编程工具加上一套决策阶梯：先问功能是否真的需要，再查项目里有没有现成实现，然后看标准库、浏览器原生能力和已安装依赖能不能完成，最后才写最少的必要代码。项目报告的基准测试显示它在特定任务上减少了代码量、Token 和耗时，但这些数字来自项目自己的测试，不能保证在所有模型和仓库里重复出现。",
    "whatItDoes": [
      "让 AI 在写代码前按固定顺序检查需求、现有代码、标准库、平台原生功能和已安装依赖，减少重复造轮子。",
      "提供 `/ponytail-review` 检查当前改动里有没有过度设计，输出可以删除或改用现成功能的地方。",
      "提供 `/ponytail-audit` 扫描整个仓库，寻找重复封装、无必要抽象和可以被平台能力替代的代码。",
      "支持 Claude Code、Codex、Copilot CLI、Cursor、Windsurf、Cline、Aider、OpenClaw 等多种工具。",
      "无论压缩多少代码，都要求保留输入校验、错误处理、安全检查和可访问性，不把“少写代码”理解成代码高尔夫。"
    ],
    "ceiling": [
      "它最适合纠正 AI 的过度实现，例如为了日期选择器安装大型组件库。对本来就必须复杂的业务逻辑，能减少的代码可能很少。",
      "项目声称平均减少约 54% 代码、22% Token、20% 成本和 27% 时间，这些结果来自指定仓库、模型和任务的项目基准测试，应当视为参考，不是普遍保证。",
      "它不会替代需求分析。决策阶梯应该在 AI 读懂相关代码和真实数据流之后运行，否则“少写”也可能变成漏写。",
      "某些推理模型可能花更多思考 Token 执行阶梯，成本不一定下降。项目 README 也明确记录了这种例外。",
      "插件包含生命周期 Hook。Codex 安装后需要在 `/hooks` 中检查并信任，不能在没看内容的情况下直接放行。"
    ],
    "useCases": [
      "添加日期、颜色或文件选择控件时，先检查 HTML 原生输入是否已经够用，避免多装一个前端库。",
      "给旧接口做小修复时，阻止 AI 顺手引入工厂、抽象层和无关文件重构。",
      "提交 PR 前运行 `/ponytail-review`，把新增代码中的重复帮助函数和项目里已有实现找出来。",
      "维护小型课程项目时，要求 AI 优先用浏览器和语言基础能力，让代码保持在学生能解释的范围内。"
    ],
    "dailyExamples": [
      "老板让你今天给报名页面加一个生日选择框。AI 原本准备安装日期组件、写包装层和样式文件。Ponytail 会先检查浏览器原生能力，发现 `<input type='date'>` 已经满足当前需求。你测试浏览器兼容性后，用更小的改动按时上线。",
      "同事报了一个登录接口的空值错误，只需要补一处校验。AI 开始建议重构整个认证模块时，Ponytail 会把任务拉回实际范围：找到空值来源、补校验、补测试，不改无关目录。PR 更容易审，也更容易回滚。",
      "老师让你做一个网页计数器，你只学过 HTML 和 JavaScript。AI 准备新建 React 项目时，决策阶梯会先判断普通按钮和事件监听已经够用。最后的代码更短，你也能在答辩时逐行解释。",
      "你维护两个页面，它们都需要同样的搜索过滤。AI 想再写一份新函数，Ponytail 先搜索代码库，找到 `utils.js` 里的现成实现。你复用并补一个测试，避免以后修两份相同逻辑。",
      "PR 已经能工作，但新增了五个只有一次调用的包装函数。运行 `/ponytail-review` 后，它列出每个包装函数的调用位置和可合并方案。你逐项确认，而不是一键删除，最后保留真正提高可读性的两个。"
    ],
    "setupOverview": [
      "下面按 Codex 插件安装写。需要 Codex CLI 或 Codex 桌面应用，并确保 Node.js 在 PATH 中。",
      "插件会注册两个生命周期 Hook。安装后必须打开 `/hooks` 查看内容并明确是否信任。",
      "默认模式是 `full`，还可以切换 `lite`、`ultra` 或 `off`。第一次保持默认，不要因为示例数字直接使用最激进模式。",
      "只从 `DietrichGebert/ponytail` 官方 Marketplace 安装。"
    ],
    "steps": [
      "打开 Windows 开始菜单，搜索并打开 PowerShell。运行 `node --version`，确认能看到版本号。",
      "在 PowerShell 运行 `codex plugin marketplace add DietrichGebert/ponytail`，等待 Marketplace 添加完成。",
      "运行 `codex plugin add ponytail@ponytail`。命令完成后关闭并重新打开 Codex 桌面应用；使用 CLI 的人重新运行 `codex`。",
      "在新会话中输入 `/hooks`。找到 Ponytail 的两个 Hook，先阅读它们会在什么时机运行，再选择信任。",
      "新建一个专门用于测试的小项目或分支，不要直接拿未提交的正式代码试。",
      "让 Codex 完成一个小任务，例如“给这个 HTML 页面加日期选择，不安装新依赖”。观察它是否优先使用原生输入。",
      "运行 `/ponytail-review` 检查当前改动。如果能列出具体文件和可简化位置，说明命令已加载。",
      "需要暂时停用时输入 `/ponytail off`；要恢复默认模式输入 `/ponytail full`。卸载命令是 `codex plugin remove ponytail`。"
    ],
    "success": "重启 Codex 后能在 `/hooks` 看到 Ponytail Hook；`/ponytail-review` 可以分析当前改动；处理简单功能时，Codex 会先复用现有代码或平台原生能力，并继续保留校验和错误处理。",
    "next": "找一个已经提交过的真实小功能，在新分支上分别让 AI 开启和关闭 Ponytail 完成。比较 `git diff`、测试结果和可读性，不要只比较代码行数。",
    "troubleshooting": [
      "`codex plugin` 不是命令：先确认 Codex 已更新到支持插件的版本，并在 PowerShell 运行 `codex --version`。",
      "安装后没有自动生效：重启 Codex，再打开 `/hooks`。如果 Node 不在非交互环境的 PATH 中，技能可能存在但自动激活 Hook 不会运行。",
      "命令存在但 AI 仍然写很多代码：先确认当前模式不是 `off`，再用 `/ponytail full`。不要立刻切 `ultra`，先检查任务是否本来就需要复杂实现。",
      "AI 为了少写代码删掉校验或安全处理：这违反项目规则。回退该改动，并在提示里明确保留信任边界校验、错误处理和可访问性。",
      "只复制了 Cursor 等工具的规则文件时，可能没有斜杠命令。这类适配方式只提供常驻规则，具体功能取决于对应宿主。"
    ],
    "screenshots": [],
    "source": "codex",
    "discoveredAt": "2026-07-11T01:49:43+09:00"
  },
  {
    "id": "auto-openclaw-openclaw",
    "name": "OpenClaw",
    "repo": "openclaw/openclaw",
    "repoUrl": "https://github.com/openclaw/openclaw",
    "stars": 382790,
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
  },
  {
    "id": "auto-n8n-io-n8n",
    "name": "n8n",
    "repo": "n8n-io/n8n",
    "repoUrl": "https://github.com/n8n-io/n8n",
    "stars": 197438,
    "language": "TypeScript",
    "difficulty": "中等",
    "time": "约 20 到 40 分钟",
    "audience": "想把表单、邮件、表格和 API 流程自动化的人",
    "needs": "Windows 10/11、Docker Desktop、浏览器",
    "tagline": "把重复的邮件、表单、表格和 API 流程串成可视化自动化。",
    "summary": "n8n 是一个可自托管的工作流自动化平台。它能把触发器、条件、请求、表格、邮件和 AI 步骤连成可视化流程，也能插入代码来处理复杂逻辑。适合做重复通知、数据同步、报表汇总和半自动审批。",
    "whatItDoes": [
      "把邮件、表单、HTTP 请求、数据库和聊天工具连成一条可视化的 [[workflow|工作流：把一串重复动作按顺序连起来的自动化流程]]。每一步就是一个节点，流程图一眼能看出数据怎么走。",
      "有 [[trigger|触发器：在定时、Webhook 或新事件到来时自动启动流程的节点]]，也有条件分支、等待、重试和人工确认，适合多步处理，不只是单次执行。",
      "可以把自定义 JavaScript、Python 和 npm packages 插进流程，复杂逻辑不用硬塞进一个超长节点。",
      "既能 self-host，也能云端使用。官方 README 说它有 1500+ integrations 和大量 templates，方便接上现成工具，而不是从零造接口。"
    ],
    "ceiling": [
      "它能把重复流程自动化，但前提是你先把输入格式、失败分支和权限边界定清楚；流程模糊只会把错误复制得更快。",
      "很适合把“收到事件后该做什么”标准化，比如收集表单、同步表格、发通知、走审批；但跨系统权限、限流和重试还是要自己维护。",
      "接入外部服务时，[[credential|凭据：连接 Gmail、Slack、数据库这类服务时要填的登录信息或 API Key]] 需要单独配置和保管，不能直接写进公开页面。",
      "它可以生成草稿、摘要和分类建议，但涉及删数据、转账、正式发信这类动作，最好保留人工确认。"
    ],
    "useCases": [
      "老板让你把 Gmail 里的客户咨询整理成表，再通知 Slack。n8n 可以读取邮件、筛关键词、写入表格、最后发一条摘要消息。",
      "老师布置报名统计。你把表单提交接进 n8n，让它自动去重、写名单、再给班长发完成通知。",
      "同事每天发日报邮件。你可以让 n8n 把正文汇总成一页记录，避免手工复制粘贴。",
      "团队有重复的工单流转。n8n 可以先把问题放进 GitHub Issues 或其他工单系统，再把状态变化同步给相关人。",
      "你想让 AI 先生成草稿再人工确认。n8n 可以把模型输出接到后续审批步骤里，先看结果再决定要不要发送。"
    ],
    "dailyExamples": [
      "老板临时说今天下班前要看一份“本周客户咨询汇总”。原材料是 Gmail 收件箱里的邮件。你让 n8n 定时读取新邮件，按主题词筛出售前问题，写进 Google Sheets，再把结果发到 Slack。最后你打开表格核对新增行数和摘要内容，确认没有漏单。",
      "老师让你统计社团报名，原材料是一堆表单提交。你把提交入口接到 n8n，流程先检查学号是否重复，再把姓名、班级和联系方式写进名单表。交作业时，你能直接展示表格和重复项处理结果，而不是手抄一长串报名信息。",
      "同事报障时发来两封邮件和一张截图链接。你让 n8n 先把邮件正文整理成工单草稿，再创建一个 GitHub Issue 并抄送给负责人。你检查 Issue 里的标题、描述和附件链接都对了，再让同事继续跟进。",
      "你自己在整理家庭资料，下载目录里老是堆满发票和合同。你把文件先丢到一个固定文件夹，再让 n8n 按文件名和日期生成清单，最后把整理结果同步到表格。你只要核对清单里有没有漏掉今年的文件，就知道流程有没有跑对。"
    ],
    "notFor": "只想一键解决所有业务流程，完全不想检查步骤、权限和失败分支的人。",
    "terms": [
      ["workflow", "工作流：把一串重复动作按顺序连起来的自动化流程。"],
      ["trigger", "触发器：在定时、Webhook 或新事件到来时自动启动流程的节点。"],
      ["node", "节点：工作流里的一个步骤模块，用来读数据、判断、改写或发送。"],
      ["credential", "凭据：连接外部服务时要填的登录信息或 API Key。"]
    ],
    "setupOverview": [
      "Windows 先安装 Docker Desktop，并确保 Docker Engine 正在运行。",
      "准备一个浏览器，用来打开 n8n 的本地编辑器页面。",
      "第一次先用本机端口 `5678`，不要先配公网域名或反向代理。"
    ],
    "steps": [
      "打开 https://www.docker.com/products/docker-desktop/ ，下载 Windows 版 Docker Desktop 并安装。安装时保持默认选项即可；成功标志是开始菜单里能打开 Docker Desktop。",
      "启动 Docker Desktop，等待界面显示正在运行。成功标志是 Docker 图标正常，没有报错提示。如果一直起不来，先重启电脑再看一次。",
      "打开 PowerShell，运行 `docker --version`，确认命令能返回版本号。然后运行 `docker volume create n8n_data`。成功标志是终端输出卷名 `n8n_data`。",
      "在同一个 PowerShell 窗口运行 `docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n`。成功标志是终端开始持续输出日志，没有立刻报错退出。",
      "打开浏览器访问 `http://localhost:5678`。按页面提示完成第一次 owner account 设置；官方文档说明首次设置时要创建 owner account，密码至少 8 位。成功标志是你能进入 n8n 编辑器首页。",
      "在编辑器里新建一个最简单的 workflow，先只放一个手动触发节点。成功标志是点 `Execute workflow` 后能看到一次成功执行记录。"
    ],
    "success": "浏览器能打开 `http://localhost:5678`，并完成第一次 owner account 设置；新建一个简单 workflow 后能成功执行一次，说明 n8n 已经跑起来。",
    "next": "先做一个最小流程：手动触发后输出一行文本。确认能保存、能执行、重启 Docker 后还能打开，再去接 Gmail、Slack 或表格。",
    "troubleshooting": [
      "`docker` 不是命令：通常是 Docker Desktop 没启动或没装好。先从开始菜单打开 Docker Desktop，再重新开 PowerShell 检查。",
      "`http://localhost:5678` 打不开：先确认上一步的容器还在运行；如果 5678 被占用，先停止旧容器，再换一个空闲端口重试。",
      "首次设置卡住：换一个浏览器或开无痕窗口再试，先不要同时装浏览器插件。",
      "连接 Gmail、Slack、数据库失败：通常是 `credential` 没配好，或者账号没授权。先回到 Credentials 页面重新授权，再检查目标服务本身有没有权限限制。"
    ],
    "screenshots": [],
    "source": "codex",
    "lastCheckedAt": "2026-07-22T20:59:08+09:00",
    "maintenanceNote": "",
    "discoveredAt": "2026-07-22T20:59:08+09:00"
  },
  {
    "id": "auto-alibaba-open-code-review",
    "name": "Open Code Review",
    "repo": "alibaba/open-code-review",
    "repoUrl": "https://github.com/alibaba/open-code-review",
    "stars": 11194,
    "language": "Go",
    "difficulty": "中等",
    "time": "约 20 到 40 分钟",
    "audience": "经常要看 PR、补测试或接手陌生仓库的开发者",
    "needs": "Windows 10/11、PowerShell 5.1+ 或 7+、Git for Windows（Git >= 2.41）、一个支持 tool calling 的 LLM 账号或 API Key",
    "tagline": "把 Git 变更交给一个会看上下文、会记会话的代码审查 CLI。",
    "summary": "Open Code Review 把 Git 的 [[diff|改动对比：只看新增、删除和修改的部分]]、文件上下文和可配置的 [[LLM|大语言模型：根据上下文生成审查建议的模型]] 合在一起。先用 `ocr config provider` 和 `ocr config model` 配好模型，再对分支、单个提交或工作区做审查，就能得到带文件名和行号的意见；Windows 上也可以直接跑官方 `install.ps1`。",
    "whatItDoes": [
      "它会读取 `git` 变更，把工作区、分支区间、单个提交或指定目录交给审查流程，不只看表面的 `diff`。",
      "它能在审查时带上相关上下文，所以更容易发现漏测、接口变化、配置错误和回归风险，而不是只给一句“这里要改”。",
      "它支持 `ocr config provider` 和 `ocr config model`，可以先选内置 provider，再配一个你已经能用的模型。",
      "它的输出会尽量落到具体文件和行号，方便你直接回源码核对，而不是靠一段笼统总结猜问题在哪。"
    ],
    "ceiling": [
      "它更像一个审查助手，不会替你决定是否合并；最后还是要人看代码、跑测试、确认业务背景。",
      "审查质量很依赖 provider、model 和 [[tool calling|工具调用：模型在需要时可以要求程序读文件、查上下文]]。如果模型本身不支持这些能力，结果会明显变弱。",
      "没有完整 Git 历史时可以用全文件扫描，但它只能看你指定的目录，不会自动补上团队约定和隐藏需求。",
      "它适合找明显问题和回归风险，不保证把所有缺陷都抓全。"
    ],
    "useCases": [
      "同事下午把一个 PR 丢给你，要求今晚合并。你手上有 `main` 分支、功能分支和测试日志，先跑 `ocr review --from main --to feature-branch`，让它把文件和行号排出来，再按清单回看源码。",
      "老板只给了一个提交号，说要确认这次修复有没有把旧接口改坏。你在仓库里执行 `ocr review --commit abc123`，再打开它指出的 `src/api.ts` 和 `tests/api.test.ts`，看是否需要补测试。",
      "老师让课程小组在提交前做互审，但你们改动混在一起。你直接在项目根目录跑 `ocr review`，让它一起看暂存区、未暂存区和新文件，先把说明不清、测试缺失和 README 漏改的地方列出来。",
      "你接手一个两年没动过的旧仓库，`src/auth` 里全是登录相关代码，但提交历史很乱。你先用 `ocr scan --path src/auth` 做整目录审查，再决定要不要重构认证逻辑。"
    ],
    "dailyExamples": [
      "产品经理周一早上催你合并一个登录修复。你手上只有 `main` 分支、一个 `feature/login-fix` 分支和刚跑完的测试结果。你在 PowerShell 里切到仓库根目录后执行 `ocr review --from main --to feature/login-fix`。如果终端里出现带文件名和行号的意见，比如空值判断缺失、错误文案没改、测试没覆盖，你就知道先改哪几个文件，再重新跑一遍审查确认问题消失。",
      "同事把一个单独提交 `abc123` 发到群里，让你判断这次改动会不会破坏旧接口。你把提交号贴进 `ocr review --commit abc123`，再打开输出里提到的 `src/api.ts` 和 `tests/api.test.ts`。如果审查结果明确指出返回值结构变了但测试没同步，你就先补测试再让同事继续合并。",
      "老师要求小组在交作业前先做代码互审。你们把三个人当天的 `git add` 变更留在同一个工作区里，运行 `ocr review`。它会把暂存区、未暂存区和新文件一起看完，列出哪一段说明不清楚、哪一段需要补注释、哪一段 README 没更新。你把这些意见逐条改掉后再截图提交，老师一眼就能看出你们真的审过。",
      "你接手一个两年没更新的旧仓库，里面没有完整提交历史，但 `src/auth` 目录全是登录相关代码。你直接跑 `ocr scan --path src/auth`，让它逐个文件看。输出里如果把过时的配置写法、硬编码路径和潜在 bug 列出来，你就先处理最危险的部分，再决定要不要重构整个认证模块。"
    ],
    "setupOverview": [
      "先准备 Git for Windows，因为官方 README 明确要求 Git >= 2.41；没有 Git，后面的 diff 和仓库操作都跑不起来。",
      "Windows 上用 PowerShell 5.1 或 7 都可以，第一次建议先用 PowerShell 自带窗口，不要先加复杂代理或脚本包装。",
      "如果你已经有一个可用的 LLM 账号或 API Key，先准备好；后面 `ocr config provider` 和 `ocr config model` 会用到。"
    ],
    "steps": [
      "打开 https://git-scm.com/download/win。页面会跳到 Git for Windows 下载页，点击 `Download for Windows`，然后运行下载好的安装程序。一路保持默认选项，装完后打开 PowerShell，输入 `git --version`。看到 `git version 2.41` 以上再继续。",
      "打开 https://github.com/alibaba/open-code-review。页面里找到 README，确认仓库名就是 `alibaba/open-code-review`，然后看 `Installation` 和 `Quick Start` 小节，别从转载文章里抄安装命令。",
      "打开 PowerShell，在项目之外也可以先检查脚本。输入 `irm https://raw.githubusercontent.com/alibaba/open-code-review/main/install.ps1 -OutFile install.ps1`，再输入 `notepad install.ps1`。成功标志是你能看到脚本开头写着 Windows 安装说明、默认安装目录和 `PowerShell 5.1+` 要求。",
      "关闭记事本后，在同一个 PowerShell 窗口运行 `.\install.ps1`。成功标志是终端打印 `installed ocr v1.7.15 -> ...\\ocr.exe`。脚本默认会把程序装到 `%LOCALAPPDATA%\\Programs\\ocr`，如果提示不在 PATH 里，先开一个新的 PowerShell 再试 `ocr --version`。",
      "运行 `ocr config provider`，在交互界面里选一个你已经有 Key 的 provider。接着运行 `ocr config model`，选一个支持 tool calling 的模型。成功标志是两个命令都能保存配置，没有再报认证错误。",
      "进入你要审查的仓库目录，例如 `cd C:\\Users\\你的名字\\Desktop\\demo`。如果要看分支差异，就运行 `ocr review --from main --to your-branch`；如果只是审当前工作区，就直接运行 `ocr review`。",
      "第一次审查结束后，再运行 `ocr session list` 看会话是否被记录。成功标志是你能看到刚才那次审查的 session，后面如果中断了，还可以按官方 README 的 `--resume` 方式接着看。"
    ],
    "success": "PowerShell 先打印 `installed ocr v1.7.15 -> ...\\ocr.exe`，然后 `ocr --version` 能显示版本号；`ocr config provider` 和 `ocr config model` 都能完成；在仓库目录里运行 `ocr review` 后，终端能输出带文件名和行号的审查意见，`ocr session list` 里也能看到对应会话。",
    "next": "先拿一个不重要的分支试 `ocr review --from main --to your-branch`，确认它给出的文件和行号能对应到真实代码，再接正式 PR 流程。审查结果不对时，优先换 provider 或模型，不要先怀疑整个仓库都不能用。",
    "troubleshooting": [
      "`git` 不是命令：先确认 Git for Windows 已安装，然后关掉所有 PowerShell 窗口重新打开，再跑一次 `git --version`。",
      "`ocr` 不是命令：先看脚本有没有打印安装成功信息；如果有，通常是 PATH 没刷新，打开一个新的 PowerShell，或者直接运行 `%LOCALAPPDATA%\\Programs\\ocr\\ocr.exe --version`。",
      "安装脚本提示下载失败或 checksum failed：先检查网络和代理，再重新运行 `.\install.ps1`。不要手动改脚本里的下载地址。",
      "配置完 provider 和 model 还是不能审查：大概率是你选的模型不支持 tool calling，或者 provider 的 Key 不可用。按官方 README 重新选一个能正常调用的模型，再试一次。",
      "审查结果太少或什么都没说：先跑 `git status` 看当前到底有没有改动；如果你要审的是整个目录，不要只盯着单个提交，改用 `ocr scan --path ...` 或明确的 `--from`、`--to` 范围。"
    ],
    "screenshots": [],
    "source": "codex",
    "lastCheckedAt": "2026-07-23T00:05:45+09:00",
    "maintenanceNote": "",
    "discoveredAt": "2026-07-23T00:05:45+09:00"
  },
  {
    "id": "auto-crmne-fastpotify",
    "name": "Fastpotify",
    "repo": "crmne/fastpotify",
    "repoUrl": "https://github.com/crmne/fastpotify",
    "stars": 3728,
    "language": "Rust",
    "difficulty": "简单",
    "time": "约 10 到 20 分钟",
    "audience": "想在 Windows 上用更轻、更快的 Spotify 桌面客户端管理音乐库和设备的人",
    "needs": "Windows 10/11、Spotify 账号、浏览器和网络；如果要在本机播放音乐，必须是 Spotify Premium",
    "tagline": "一个启动快、占用低，还能控制 Spotify Connect 设备的原生客户端。",
    "summary": "Fastpotify 是用 Rust 编写的 Spotify 桌面客户端，不带浏览器引擎，官方给出的典型内存占用是 100–250 MB。它能浏览音乐库、搜索和编辑播放列表，也能把电脑变成 [[Spotify Connect|让同一账号在手机、电脑和音箱之间切换播放设备的功能]] 设备；本机播放支持无缝衔接和最高 320 kbps。",
    "whatItDoes": [
      "浏览播放列表、Liked Songs、专辑、艺术家、播客和已保存单集，并在不同类型之间统一搜索。",
      "在电脑上直接播放，支持无缝衔接、最高 320 kbps、音量标准化和磁盘音频缓存。",
      "从设备选择器把播放切到手机、音箱或另一台电脑，并继续控制暂停、跳转、音量、随机和循环。",
      "创建、重命名、描述和整理自己的播放列表，也能通过右键菜单或拖放把歌曲加入列表。",
      "提供系统托盘、媒体键、键盘快捷键、Winamp 迷你播放器和 MilkDrop 可视化效果。"
    ],
    "ceiling": [
      "Spotify 免费账户可以登录、浏览和搜索，但不能通过 Fastpotify 在这台电脑或其他设备上播放；本机播放明确要求 Premium。",
      "它是独立开源项目，不是 Spotify 官方客户端；能使用哪些目录、接口和播放权限仍受 Spotify 账号与服务限制。",
      "关闭主窗口后默认仍在系统托盘继续播放，真正退出要用托盘菜单或 `Ctrl+Q`，也可以在 Settings 里改成关闭窗口即退出。",
      "生产界面目前仍以英文为主；仓库虽然已有中文翻译试点，但官方说明这些翻译尚未用于正式界面。"
    ],
    "useCases": [
      "你在旧笔记本上一边开浏览器查资料、一边听歌，官方 Spotify 桌面客户端占用偏高。安装 Fastpotify 后登录同一账号，打开任务管理器对比内存，并确认搜索、播放和切歌都正常；如果占用稳定在官方给出的典型范围附近，就能把更多内存留给浏览器。",
      "同事在办公室音箱上播放团队歌单，你想在电脑上找歌但不想抢走播放设备。打开设备选择器，选中那台 Spotify Connect 音箱，再从搜索结果把歌曲加入队列；音箱继续出声，电脑窗口里能看到当前设备和队列顺序。",
      "老师让你为活动整理一份按出场顺序播放的歌单。你把歌曲从搜索结果拖进自己的播放列表，在列表里调整顺序，再从头播放检查；最终可检查的结果是列表顺序与节目单一致，而不是只收藏了一堆歌曲。",
      "你在手机上收到朋友发来的 Spotify 专辑链接，想回到电脑继续听。Windows 默认应用设为 Fastpotify 后打开链接，程序会启动或切到已有窗口，并直接打开对应专辑；地址栏内容与客户端页面一致就说明协议关联正常。"
    ],
    "dailyExamples": [
      "老板让你在前台旧电脑上准备一份一整天循环的背景音乐。原材料是 Spotify Premium 账号、一个共享播放列表和配置不高的 Windows 电脑。你安装 Fastpotify，登录后打开列表并启用循环，再用任务管理器看内存占用。窗口关闭到托盘后音乐仍持续、列表能正常循环，就是可检查的完成标志。",
      "同事把会议室音箱接成 Spotify Connect 设备，又把待播歌曲链接发到群里。你在 Fastpotify 的设备选择器里选中音箱，逐个打开链接并加入队列。最终音箱名称显示为当前设备，队列里的顺序与群消息一致，而且声音没有切回电脑。",
      "老师发来节目单，要求你按 12 个节目整理暖场歌。你手上的材料是节目标题、歌曲链接和规定时长。你在 Fastpotify 新建播放列表，把搜索到的歌曲拖进去并按节目顺序重排，再逐首确认标题和时长；列表数量、顺序和节目单完全对应才算完成。",
      "你晚上在手机上收藏了几张专辑，第二天想在电脑上继续整理。登录同一账号后进入 Library，打开 saved albums，再把常听内容固定和排序。重启 Fastpotify 后这些内容还能在侧栏找到，说明本地排列和账号音乐库都正常加载。"
    ],
    "setupOverview": [
      "Windows 小白优先使用官方 Releases 提供的 `setup.exe`，不需要安装 Rust、Visual Studio 或管理员权限。",
      "绝大多数 Intel 或 AMD 电脑选择 `x86_64`；只有 Windows on ARM 设备才选择 `aarch64`。",
      "首次登录在 Spotify 官方网页完成，Fastpotify 不接触你的密码；授权信息会保存到 Windows Credential Manager。"
    ],
    "steps": [
      "打开 `设置 → 系统 → 系统信息`，查看 `系统类型`。显示 x64 处理器就选 `x86_64`；显示 ARM64 就选 `aarch64`。成功标志是你已经确认架构，不再靠猜下载哪个文件。",
      "打开 https://fastpotify.rocks/download/ ，找到 `Windows`。普通 Intel/AMD 电脑点击 `fastpotify-v0.7.1-x86_64-pc-windows-msvc-setup.exe`；ARM 电脑点击对应的 `aarch64` 安装包。成功标志是浏览器下载到约 10 MB 的 `.exe` 文件。",
      "双击安装包。若 Windows SmartScreen 提示未知发布者，先确认文件来自官方 GitHub Release，再点 `More info`，然后点 `Run anyway`。安装不需要管理员权限；成功标志是开始菜单出现 `Fastpotify`。",
      "从开始菜单打开 Fastpotify，点击 `Sign in with Spotify`。浏览器会进入 Spotify 的授权页面，核对账号后允许访问。成功标志是回到 Fastpotify 后能看到自己的 Library，而不是再次出现登录按钮。",
      "如果你是 Premium 用户，第一次在本机播放时打开设备菜单，选择 `Set up playback here`，再按浏览器提示完成一次独立播放授权。成功标志是设备列表出现这台电脑，点一首歌后进度条开始移动并有声音。",
      "按 `Ctrl+/` 或 `?` 打开快捷键表，再按 `Ctrl+M` 测试 Winamp 迷你播放器。最后关闭主窗口，检查系统托盘仍有 Fastpotify 图标；要完全退出，右键托盘图标选择退出或按 `Ctrl+Q`。"
    ],
    "success": "开始菜单能启动 Fastpotify；登录后能看到自己的 Spotify 音乐库和搜索结果。Premium 用户完成 `Set up playback here` 后，设备列表能看到本机，歌曲进度条移动且有声音；免费账户能浏览和搜索，但本机不能播放属于正常边界。",
    "next": "先用一个不重要的播放列表测试搜索、加入队列、设备切换和重启恢复。确认这些都正常后，再把它设为 Windows 的 `spotify:` 链接默认应用；如果仍保留官方客户端，可到 `Settings → Apps → Default apps` 随时切回。",
    "troubleshooting": [
      "安装包打不开：先确认下载页是 `fastpotify.rocks/download/`，文件名包含正确的 `x86_64` 或 `aarch64`；SmartScreen 出现时按官方说明选择 `More info → Run anyway`。",
      "登录后看不到音乐库：关闭重复打开的授权页，回到 Fastpotify 重试 `Sign in with Spotify`；确认浏览器登录的是你实际使用的 Spotify 账号。",
      "能浏览但不能在电脑上播放：先确认账号是 Spotify Premium，再从设备菜单运行 `Set up playback here` 完成第二次授权。免费账户不能本机播放不是安装故障。",
      "关掉窗口后音乐还在响：程序默认缩到系统托盘。右键托盘图标退出，或按 `Ctrl+Q`；以后可以在 Settings 里把关闭按钮改成直接退出。",
      "找不到音箱或其他设备：确认电脑和接收设备在同一网络，接收端支持 Spotify Connect 且已在线；设备列表第一次刷新可能为空，稍等后再打开一次。"
    ],
    "screenshots": [],
    "source": "codex",
    "lastCheckedAt": "2026-09-10T11:50:16+08:00",
    "maintenanceNote": "",
    "discoveredAt": "2026-09-10T11:50:16+08:00"
  }
];
