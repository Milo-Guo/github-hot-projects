const DATA_UPDATED = "2026-07-04 17:35 JST";

const curatedProjects = [
  {
    id: "superpowers",
    name: "Superpowers",
    repo: "obra/superpowers",
    repoUrl: "https://github.com/obra/superpowers",
    stars: 245772,
    language: "Shell",
    difficulty: "中等",
    time: "30 到 60 分钟",
    audience: "已经在用 AI 编程工具的人",
    needs: "终端、AI 编程工具、GitHub",
    tagline: "让 AI 编程助手先想清楚，再动手改代码。",
    summary: "Superpowers 更像一套工作规矩。它把需求澄清、任务拆分、规格说明和执行步骤放到 AI 工作流里，减少一上来就乱改文件的情况。",
    whatItDoes: [
      "把“先想清楚再改代码”变成固定流程。它会推动 AI 先写 [[working notes|工作记录：AI 在动手前写下目标、相关文件、风险和验证方式]]，而不是直接开改。",
      "把常见开发动作拆成 [[agent skill|Agent 技能：给 AI 的专项工作说明，规定它处理某类任务时该按什么步骤走]]，比如读项目、写规格、补测试、整理 PR 说明。",
      "适合给 Codex、Claude Code、Cursor 这类工具加约束。你可以要求它先交计划、等你确认，再进入修改。",
      "它更像“开发流程模板库”，不是一个点开就有界面的普通软件。真正价值在于把 AI 的工作过程固定下来。"
    ],
    ceiling: [
      "它不会让模型突然懂你的业务。它能提高的是过程可控性：先列范围、再动文件、最后验证。",
      "项目越复杂越有用。文件多、需求绕、多人 review 时，Superpowers 能减少“AI 改了但说不清为什么”的情况。",
      "如果只是改一个 typo 或写几十行临时脚本，这套流程会显得慢。它适合你想把 AI 放进长期开发习惯里。"
    ],
    useCases: [
      "接手一个陌生项目：先让 AI 用 Superpowers 的方式生成 [[repo map|仓库地图：项目入口、关键目录、主要模块和运行命令的简表]]。你不用马上信它写代码，先看它读懂了多少。",
      "修登录 bug：提示它“先列相关文件、可能原因、需要跑的测试，不要改文件”。确认方向后，再让它动手修。",
      "写课程或小项目：要求它先给“实现思路”和“每个文件要写什么”，再给代码。这样你能看懂作业结构，而不是只拿到一坨答案。",
      "团队 PR 前：让 AI 按固定清单检查“有没有测试、有没有破坏公共接口、README 是否要更新、有没有明显安全风险”。",
      "重构旧代码：先让 AI 产出 [[change contract|改动约定：这次允许改什么、不允许改什么、验收标准是什么]]，避免它顺手重写不相关模块。"
    ],
    dailyExamples: [
      "老板周五下午说：“这个老后台没人懂了，你先看看下周能不能加一个导出按钮。”你可以先让 AI 按 Superpowers 流程做仓库地图和改动计划，别急着写代码。第二天开会时，你拿出来的是“入口在哪、导出逻辑可能在哪、要动哪些文件、风险是什么”，而不是一句“我还在看”。",
      "老师布置小组项目，让你们在别人写了一半的代码上继续做。你可以让 AI 先输出“目前已有功能、缺的功能、每个人可以负责哪块”。这时候 Superpowers 的价值不是替你写作业，而是让你先把混乱项目拆成能分工的清单。",
      "同事让你帮忙 review 一个很大的 PR，你没时间一行行看。你可以让 AI 按固定检查流程先扫：公共接口有没有变、测试有没有覆盖、README 是否该更新、有没有明显敏感信息。你再重点看它标出来的地方。",
      "你自己做作品集网站，越改越乱。可以要求 AI 先写一份“这次只改导航和项目卡片，不碰部署、不碰数据结构”的改动约定，避免它顺手把整个样式系统重写。"
    ],
    notFor: "只想复制粘贴一段代码、完全不想看过程的人。",
    terms: [
      ["Agent", "能自己读文件、调用工具、执行多步任务的 AI 助手，不只是聊天窗口。"],
      ["Skill", "给 Agent 的专项能力包，类似“让它按某种方法做事”的说明书。"],
      ["Specification", "规格说明，写清楚要做什么、不要做什么、成功标准是什么。"],
      ["Workflow", "工作流，一组固定步骤，用来减少临场瞎改。"]
    ],
    setupOverview: [
      "电脑已安装一个能运行终端命令的环境，Windows 用 PowerShell。",
      "你已经有 Claude Code、Codex 或 Cursor 这类 AI 编程工具。",
      "准备一个低风险项目练习，例如 README 文档或小 demo。"
    ],
    steps: [
      "打开 https://github.com/obra/superpowers。",
      "页面中部找到 README，先看 Installation 或 Quick start 小节。",
      "点击绿色 Code 按钮，再点 Download ZIP，把项目下载到本地。",
      "解压 ZIP。Windows 右键压缩包，点 Extract All，意思是全部解压。",
      "打开 PowerShell，进入解压后的文件夹。可以在文件夹空白处按住 Shift 右键，点 Open PowerShell window here。",
      "按 README 给出的命令安装或复制 skill 文件。遇到要改配置的步骤，先备份原配置文件。",
      "第一次测试不要让 AI 改业务代码。让它处理 README：请按 Superpowers 的方式先写计划，再补一个新手安装步骤。"
    ],
    success: "AI 回复里先出现计划、范围和测试方式，然后才开始改文档，说明这个工作流已经起作用。",
    next: "拿一个旧项目，让 AI 只做“读项目并写结构说明”，不要让它改文件。",
    troubleshooting: [
      "找不到安装命令：先在 GitHub 页面按 Ctrl+F 搜 Installation、Quick start、Setup。",
      "终端提示 command not found：说明依赖没有装好，回到 README 检查前置条件。",
      "AI 还是直接改文件：在提示词里明确写“先给计划，未经确认不要改文件”。"
    ],
    screenshots: [
      ["assets/screenshots/superpowers/step-01.png", "GitHub 仓库页", "先确认仓库名和 README，别从陌生镜像站下载。"],
      ["assets/screenshots/superpowers/step-02.png", "Code 下载入口", "点绿色 Code，再选择 Download ZIP。"],
      ["assets/screenshots/superpowers/step-03.png", "README 安装区", "用 Ctrl+F 搜 Installation 或 Quick start。"]
    ]
  },
  {
    id: "claude-code",
    name: "Claude Code",
    repo: "anthropics/claude-code",
    repoUrl: "https://github.com/anthropics/claude-code",
    stars: 135973,
    language: "Python",
    difficulty: "中等",
    time: "20 到 45 分钟",
    audience: "想让 AI 直接读项目和改代码的人",
    needs: "Node.js、终端、Claude 账号",
    tagline: "把 AI 编程助手放进终端，让它直接理解你的项目。",
    summary: "Claude Code 能在项目目录里读文件、解释代码、执行常规开发任务。它适合用来修小 bug、补文档、跑测试和整理 git 变更。",
    whatItDoes: [
      "它在终端里工作。你进入项目文件夹后，它能读代码、查文件、运行命令，再把结果整理给你。",
      "它适合做 [[codebase orientation|代码库定向：快速弄清项目入口、目录作用、启动命令和主要数据流]]。下载一个陌生项目后，可以先让它带你走一遍。",
      "它能把报错和源码连起来看。比如测试失败，它可以先读失败日志，再去找相关测试和实现文件。",
      "它能做一些 git 辅助工作，例如解释这次 diff、写提交说明、提醒哪些文件像是漏改了。"
    ],
    ceiling: [
      "它很适合中小粒度任务：解释项目、修明确 bug、补测试、补文档、整理变更。",
      "越是跨很多模块的改动，越要让它分阶段做。先读、再计划、再改一小块、最后跑测试。",
      "它能运行命令，所以权限要给得克制。第一次用建议让它只解释项目，不要马上允许大范围改文件。"
    ],
    useCases: [
      "下载一个 GitHub 项目后，在项目目录启动 Claude Code，问：“这个项目怎么启动？入口文件在哪？我第一次运行应该先看哪三个文件？”",
      "报错排查：把终端错误交给它，让它输出 [[triage path|排查路径：先检查什么、为什么查、下一步命令是什么]]，不要让它直接全项目乱搜乱改。",
      "文档补全：让它对照源码和 package 配置，补一份 Windows 安装说明，包括软件下载安装到哪一步、成功输出长什么样。",
      "提交前检查：让它看 git diff，输出“改了什么、风险在哪、建议跑哪些测试”。这比让它写一段漂亮总结更有用。",
      "学习代码：选一个函数，让它按“输入是什么、输出是什么、失败会怎样、谁调用它”解释，比泛泛讲语法更快。"
    ],
    dailyExamples: [
      "老板丢给你一个报错截图，说“客户那边登录不了，你先看一下”。你把项目打开，让 Claude Code 先找登录相关文件、读取错误日志，再让它给出最可能的三处原因。这样你不是盲目翻文件，而是先把排查范围缩小。",
      "学校小组作业里，队友发来一个压缩包，说“我这边能跑，你试试”。你解压后让 Claude Code 说明启动命令、依赖版本和入口文件，再按它给的步骤跑。跑不起来时，把终端错误继续交给它看。",
      "你要交实习日报，但今天主要在读代码。可以让 Claude Code 根据你看过的模块，整理成“今天理解了哪些文件、卡在哪、明天准备验证什么”。这种总结比硬编工作量真实很多。",
      "同事让你改一个表单字段名，从 username 改成 displayName。你可以让 Claude Code 先全局找引用，再让它列出前端、后端、测试、文档分别要改哪里，确认后再动手。"
    ],
    notFor: "完全不愿意看代码 diff、也不愿意检查 AI 改动的人。",
    terms: [
      ["CLI", "Command Line Interface，命令行工具。就是在终端里输入命令来操作软件。"],
      ["Repository", "代码仓库，一个项目的代码、文档和历史记录通常都放在里面。"],
      ["Diff", "改动对比，能看到新增、删除和修改了哪些代码。"],
      ["Prompt", "你给 AI 的任务说明。写得越具体，结果越稳定。"]
    ],
    setupOverview: [
      "安装 Node.js LTS 版本。",
      "准备 Claude 账号和可用套餐。",
      "安装 VS Code，方便打开项目和终端。"
    ],
    steps: [
      "打开 https://nodejs.org，下载 LTS 版本并安装。安装时一路点 Next，保留默认选项。",
      "打开 VS Code，点击顶部 Terminal，再点 New Terminal。",
      "在终端输入 node -v。如果出现 v 开头的版本号，说明 Node 安装好了。",
      "打开 https://github.com/anthropics/claude-code，按 README 或官方文档里的安装命令安装。",
      "进入你的项目文件夹。命令格式是 cd 路径，例如 cd C:\\Users\\你的名字\\Desktop\\demo。",
      "启动 Claude Code。第一次会要求登录，按终端提示打开浏览器授权。",
      "先输入一个低风险任务：请解释这个项目怎么启动，不要修改文件。"
    ],
    success: "终端里能看到 Claude Code 回复项目结构、运行命令或文件说明，并且没有报 command not found。",
    next: "让它检查 README：这个项目对 Windows 用户缺少哪些安装步骤？只给建议，不改文件。",
    troubleshooting: [
      "node -v 没有结果：Node 没装成功，重新安装 LTS，并重开终端。",
      "登录失败：确认浏览器登录的是同一个 Claude 账号。",
      "AI 读不到项目：先用 cd 进入项目文件夹，再启动 Claude Code。"
    ],
    screenshots: [
      ["assets/screenshots/claude-code/step-01.png", "Claude Code 仓库", "确认仓库来自 anthropics，不要从不明页面复制安装命令。"],
      ["assets/screenshots/claude-code/step-02.png", "README 安装提示", "优先跟 README 或官方 docs 走。"],
      ["assets/screenshots/claude-code/step-03.png", "Node.js LTS 页面", "小白选 LTS，不要选 Current。"]
    ]
  },
  {
    id: "supabase",
    name: "Supabase",
    repo: "supabase/supabase",
    repoUrl: "https://github.com/supabase/supabase",
    stars: 105615,
    language: "TypeScript",
    difficulty: "较低",
    time: "20 到 40 分钟",
    audience: "想快速做网站后台的人",
    needs: "浏览器、GitHub 账号、Supabase 账号",
    tagline: "不会写后端，也能做数据库、登录和文件上传。",
    summary: "Supabase 给你一个可视化后台，里面有 Postgres 数据库、用户登录、文件存储和 API。做原型、小工具、课程项目很省事。",
    whatItDoes: [
      "给网站一个现成后台：数据库、登录、文件存储、接口文档都在一个控制台里。",
      "创建表以后，它会生成 [[table API|表接口：前端可以通过固定地址读取、添加、修改这张表里的数据]]，小项目不用自己从零写后端。",
      "内置 Auth，可以做邮箱登录、第三方登录和用户会话管理。你不用先研究完整账号系统。",
      "Storage 可以放头像、作品图、课程资料这类文件，再把文件地址保存到表里。"
    ],
    ceiling: [
      "它最适合原型、课程项目、个人工具和中小型产品。真正做商业项目时，权限、备份、账单和数据结构要认真设计。",
      "Supabase 不是“点一下就自动安全”。比如 [[RLS|Row Level Security，行级安全策略：规定每个用户能读写哪些行数据]] 开不开、怎么写，会直接影响数据安全。",
      "[[service role key|管理员密钥：拥有绕过普通权限的能力]] 只能放服务端或本地安全环境，不能放进前端网页，也不要截图发出去。"
    ],
    useCases: [
      "做 Todo 网站：表里有 title、is_done、user_id。用户登录后，只能看到自己创建的任务。",
      "做报名表：前端页面提交姓名、邮箱、课程选择，后台老师直接在 Table Editor 看数据，也可以导出 CSV。",
      "做 AI 小工具：把用户每次提问、模型回答、生成时间存进 messages 表，之后能做历史记录和用量统计。",
      "做作品集网站：Storage 放图片，profiles 表保存头像地址、简介和链接，前端读取后展示。",
      "做内部管理页：比如库存、客户名单、课程排期。先用 Supabase 快速搭出数据表，再慢慢补权限和界面。"
    ],
    dailyExamples: [
      "老师让你做一个“社团报名网页”，要求能收姓名、学号、手机号和想参加的部门。你不用先写后端，直接在 Supabase 建 registrations 表，前端提交后，老师在 Table Editor 里就能看报名名单。",
      "你想做一个 AI 简历修改器，用户每次上传简历、输入岗位、生成修改建议。Supabase 可以存用户账号、历史记录和生成结果。以后用户回来，还能看到上次改到哪。",
      "小店老板让你做一个简单库存表，能记录商品名、进货价、库存数量。你可以用 Supabase 先做后台数据表，再做一个很简单的网页给他增删改查。",
      "你做作品集，需要后台上传项目图片和介绍。Supabase Storage 放图片，projects 表存标题、描述、图片地址。以后你换作品，不用每次改 HTML。"
    ],
    notFor: "需要极复杂后端流程、强定制微服务架构的大型系统。",
    terms: [
      ["Postgres", "一种成熟的数据库，用来安全地保存表格型数据。"],
      ["API", "程序之间交流的接口。前端通过 API 把数据发给后端或读回来。"],
      ["anon public key", "前端可以使用的公开 key，但仍要配合权限规则。"],
      ["service role key", "管理员级密钥，不能放进网页前端，也不能截图发出去。"]
    ],
    setupOverview: [
      "准备 GitHub 账号。",
      "打开 Supabase 官网并注册。",
      "准备一个简单数据表，例如 todos。"
    ],
    steps: [
      "打开 https://supabase.com，点击 Start your project。",
      "用 GitHub 登录。第一次会要求授权，按页面提示允许。",
      "进入 Dashboard 后点击 New project。",
      "Project name 填 my-first-app。Database password 设置一个强密码，并保存到本地密码管理器。",
      "Region 选择离你用户近的地区。自己学习可以选默认。",
      "点击 Create new project，等几分钟。",
      "左侧点击 Table Editor，再点 Create a new table。表名填 todos。",
      "添加字段 title，类型选 text；添加字段 is_done，类型选 bool，默认值 false。",
      "左侧点击 Project Settings，再点 API，复制 Project URL 和 anon public key。不要复制 service role key 到前端。"
    ],
    success: "Table Editor 里能看到 todos 表，手动新增一行数据后页面能保存成功。",
    next: "做一个只有输入框和列表的 Todo 页面，把新增任务保存进 todos 表。",
    troubleshooting: [
      "创建项目一直转圈：换浏览器或关闭广告拦截插件后重试。",
      "找不到 API 页面：左侧底部 Project Settings，再找 API。",
      "前端读不到数据：检查表权限和 Row Level Security，不要先关闭安全设置用于正式项目。"
    ],
    screenshots: [
      ["assets/screenshots/supabase/step-01.png", "Supabase 入口", "从官网进入，点击 Start your project。"],
      ["assets/screenshots/supabase/step-02.png", "Table Editor 文档", "先理解表就是数据存放的位置。"],
      ["assets/screenshots/supabase/step-03.png", "API 文档位置", "URL 和 public key 用在前端，secret key 不要公开。"]
    ]
  },
  {
    id: "pytorch",
    name: "PyTorch",
    repo: "pytorch/pytorch",
    repoUrl: "https://github.com/pytorch/pytorch",
    stars: 101471,
    language: "Python",
    difficulty: "中等",
    time: "30 到 60 分钟",
    audience: "想真正学习 AI 模型训练的人",
    needs: "Python、终端、可选 NVIDIA 显卡",
    tagline: "AI 模型训练绕不开的 Python 框架。",
    summary: "PyTorch 是深度学习框架。它不是给你一个现成聊天机器人，而是让你能写模型、训练模型、处理张量和 GPU 计算。",
    whatItDoes: [
      "它把图片、文字、声音这些数据变成 [[tensor|张量：可以被模型计算的多维数组，不只是普通表格]]，再交给模型训练。",
      "你可以用它搭 [[training loop|训练循环：反复喂数据、算误差、更新参数的代码结构]]，这是理解深度学习最核心的一步。",
      "它支持 GPU 计算。装对 CUDA 版本后，图像模型、语音模型、推荐模型的训练速度会明显提升。",
      "它不是低代码平台。你会写 Python，才更容易看懂数据加载、模型结构、损失函数和优化器。"
    ],
    ceiling: [
      "PyTorch 的上限很高，从课程实验到工业训练都能用。代价是你需要理解数据、模型和训练过程。",
      "CPU 版足够入门。你可以先跑 tensor、MNIST、简单分类模型，确认流程，再考虑显卡和 CUDA。",
      "如果目标是做一个聊天网页，直接调用现成模型 API 更快。PyTorch 更适合研究模型怎么训练、怎么微调、怎么部署。"
    ],
    useCases: [
      "安装后先跑一个 tensor 测试：`torch.tensor([1, 2, 3])` 能打印出来，说明 Python 能正常 import PyTorch。",
      "训练 MNIST 手写数字识别：图片进模型，模型输出 0 到 9 的概率，你能看到 loss 下降，这比只看概念清楚很多。",
      "用 [[pretrained model|预训练模型：别人已经用大数据训练好的模型，你拿来继续用或微调]] 做图片分类，比如判断图片是猫、狗还是汽车。",
      "做文本分类：把评论分成好评/差评，重点看数据如何变成向量、模型如何输出类别。",
      "进阶后研究 [[fine-tuning|微调：在已有模型基础上，用自己的数据再训练一小段]]，比如让模型更适合某个行业数据。"
    ],
    dailyExamples: [
      "老师布置机器学习实验：“训练一个模型识别手写数字，并画出 loss 曲线。”PyTorch 就是你写训练代码、保存模型、打印准确率的地方。你交作业时能说明数据怎么进模型、模型怎么变好。",
      "你参加比赛，拿到一堆商品评论，要判断正面还是负面。可以用 PyTorch 做一个文本分类模型，先用小数据跑通流程，再换成完整数据训练。",
      "老板问“能不能自动识别照片里是不是我们的产品包装”。你可以先用预训练图像模型做一个 demo，上传照片后输出类别和置信度。先证明方向可行，再谈正式系统。",
      "你在研究 AI，不想只会调 API。PyTorch 能让你看到模型训练时每一步发生了什么：数据怎么变成 tensor，loss 怎么算，参数怎么更新。"
    ],
    notFor: "只想三分钟做出一个 AI 产品、不打算学习模型训练的人。",
    terms: [
      ["Tensor", "张量，可以理解成多维数组。图片、声音、文本特征都可以转成 tensor。"],
      ["GPU", "显卡。适合做大量并行计算，训练深度学习模型通常比 CPU 快。"],
      ["CPU", "电脑主处理器。也能跑 PyTorch，但训练大模型会慢。"],
      ["Neural network", "神经网络，一种通过大量参数学习规律的模型。"]
    ],
    setupOverview: [
      "安装 Python 3.10 或更新版本。",
      "没有 NVIDIA 显卡就选 CPU 版本。",
      "准备 VS Code 或任意代码编辑器。"
    ],
    steps: [
      "打开 https://www.python.org/downloads，下载 Python。安装时勾选 Add python.exe to PATH。",
      "打开 https://pytorch.org，点击 Get Started。",
      "在安装选择器里选 Stable、你的系统、Pip、Python、CPU。如果你确认有 NVIDIA 显卡，再选对应 CUDA。",
      "复制官网生成的安装命令。",
      "打开 PowerShell，粘贴命令并回车。等待安装完成。",
      "新建 test.py，输入 import torch、print(torch.tensor([1, 2, 3]))、print(torch.__version__)。",
      "在终端运行 python test.py。"
    ],
    success: "终端能打印 tensor([1, 2, 3]) 和 PyTorch 版本号。",
    next: "去 PyTorch 官方 tutorials 跑一个 60 分钟入门教程，不要一开始就碰大模型。",
    troubleshooting: [
      "python 不是命令：安装 Python 时没勾选 PATH，重新安装并勾选。",
      "pip 下载很慢：换网络，或使用国内镜像源。",
      "CUDA 报错：先装 CPU 版确认能跑，再处理显卡驱动和 CUDA。"
    ],
    screenshots: [
      ["assets/screenshots/pytorch/step-01.png", "PyTorch 首页", "点击 Get Started 进入安装选择器。"],
      ["assets/screenshots/pytorch/step-02.png", "安装选择器", "小白先选 Stable、Pip、Python、CPU。"],
      ["assets/screenshots/pytorch/step-03.png", "GitHub 仓库", "源码在 GitHub，但入门安装优先看官网。"]
    ]
  },
  {
    id: "caveman",
    name: "Caveman",
    repo: "JuliusBrussee/caveman",
    repoUrl: "https://github.com/JuliusBrussee/caveman",
    stars: 83266,
    language: "JavaScript",
    difficulty: "中等",
    time: "15 到 30 分钟",
    audience: "Claude Code 重度用户",
    needs: "Claude Code、终端、skill 配置",
    tagline: "让 AI 少说废话，少烧 token。",
    summary: "Caveman 是 Claude Code skill，目标是压缩 AI 的输出风格。它适合已经熟悉 AI 编程的人，用来减少冗长解释和上下文消耗。",
    whatItDoes: [
      "给 Claude Code 加一个更硬的 [[response contract|输出约定：提前规定 AI 每次回复必须包含哪些内容、不能写哪些废话]]，例如只给“计划、改动、验证结果、下一步”。",
      "把默认的长解释压成 [[compact transcript|压缩记录：把过程写短，但保留关键动作和结果，方便后面继续追踪]]，适合一下午连续修好几个小问题。",
      "让 AI 更愿意用短句、清单和命令回答。你要的是“下一步运行什么”，它就少写为什么世界会变成这样。",
      "在多轮修改里控制 [[verbosity budget|输出长度预算：给 AI 的回复长度限制，不是钱的预算，而是文字篇幅的预算]]，避免前几轮把上下文塞满。"
    ],
    ceiling: [
      "它改变的是沟通密度，不改变模型能力。模型原本不会判断的技术问题，不会因为 Caveman 突然变会。",
      "解释变短以后，排查速度会快，但学习味道会淡。如果你想研究原理，可以临时关掉它，让 Claude Code 正常展开讲。",
      "它适合“我已经知道大方向，只想让 AI 快速执行”的阶段。拿它当阅读老师，会觉得太冷。"
    ],
    useCases: [
      "修一个前端按钮没反应的问题：普通模式可能会先复述组件结构，Caveman 模式更适合让它直接回“怀疑事件绑定、先查这个文件、运行这个命令、失败再看控制台”。",
      "跑测试失败时：让 AI 只给 [[failure digest|失败摘要：把报错压成原因、影响范围、下一条动作]]，比如“失败在登录表单校验，先改 LoginForm.test，再跑 npm test -- LoginForm”。",
      "整理一次代码改动：让它输出 [[diff summary|改动摘要：用人能 review 的方式说明改了哪些文件、为什么改、风险在哪]]，适合发给同学、同事或放进 PR 描述。",
      "处理大项目上下文：先让普通模式解释项目结构，真正开始修改后切到 Caveman，让它少重复介绍目录，把篇幅留给命令、文件名和结果。",
      "写文档时控制口吻：要求它只补“安装步骤”和“成功标志”，不要自动写一堆项目愿景、趋势分析和营销句。"
    ],
    dailyExamples: [
      "老板催你：“这个 bug 今天能不能先给个结论？”你不需要 AI 写一大篇背景，让 Caveman 模式只吐出“原因、影响文件、下一步命令、预计风险”。你拿这四行就能回消息。",
      "你连续修了三轮测试，AI 每次都重复解释项目结构，很烦。Caveman 适合这时打开：让它少复述，只告诉你这轮失败在哪、改哪个文件、跑哪条命令。",
      "同学让你帮看一个报错，你只有十分钟。你可以让 AI 用 Caveman 风格给“最短排查路径”，比如先看依赖版本，再跑单个测试，再查配置文件。",
      "你要写 PR 描述，不想要漂亮废话。让它只输出“改动列表、验证方式、风险”。这类短输出更适合直接贴到团队工具里。"
    ],
    notFor: "刚开始学习编程，需要 AI 详细解释每一步的人。",
    terms: [
      ["Token", "AI 处理文本的计量单位。输入和输出越长，消耗越多。"],
      ["Context", "上下文。AI 当前能看到的对话、代码和说明。"],
      ["Skill", "给 Claude Code 的能力包，用来改变它处理任务的方式。"],
      ["Prompt compression", "提示词压缩，用更短文字表达同样任务。"]
    ],
    setupOverview: [
      "先安装并能正常使用 Claude Code。",
      "知道 Claude Code 的 skill 配置目录。",
      "准备一个不重要的项目做试验。"
    ],
    steps: [
      "打开 https://github.com/JuliusBrussee/caveman。",
      "阅读 README，找到 Installation 或 Usage。",
      "点击 Code，再点 Download ZIP，下载并解压。",
      "按 README 把 skill 文件复制到 Claude Code 的 skills 目录。",
      "重启 Claude Code，让它重新加载 skills。",
      "测试提示：用 Caveman 风格解释这个项目入口，只给最短可执行步骤。",
      "如果输出太短看不懂，先停用 Caveman，等熟悉项目后再用。"
    ],
    success: "Claude Code 回复明显变短，能直接列出动作、命令和结果，不再写长篇背景。",
    next: "让它在一个 README 修改任务里只输出“计划、改动、测试”三段。",
    troubleshooting: [
      "skill 没生效：确认复制到了 Claude Code 读取的 skills 目录，并重启工具。",
      "回复短到看不懂：这不是故障，说明风格太压缩，改回普通模式。",
      "安装路径不确定：回到 Claude Code 官方文档查 skills 目录。"
    ],
    screenshots: [
      ["assets/screenshots/caveman/step-01.png", "Caveman 仓库", "确认项目名和作者，避免下载同名仿冒项目。"],
      ["assets/screenshots/caveman/step-02.png", "README 使用区", "安装前先看 Usage，确认它适合你的工作流。"],
      ["assets/screenshots/caveman/step-03.png", "ZIP 下载入口", "不会用 git 就直接 Download ZIP。"]
    ]
  },
  {
    id: "chrome-devtools-mcp",
    name: "Chrome DevTools MCP",
    repo: "ChromeDevTools/chrome-devtools-mcp",
    repoUrl: "https://github.com/ChromeDevTools/chrome-devtools-mcp",
    stars: 45577,
    language: "TypeScript",
    difficulty: "较高",
    time: "40 到 80 分钟",
    audience: "前端开发者和 AI 编程工具用户",
    needs: "Node.js、Chrome、支持 MCP 的 AI 工具",
    tagline: "让 AI 能看浏览器，帮你查前端问题。",
    summary: "Chrome DevTools MCP 把 Chrome DevTools 能力接给 AI 工具。AI 可以查看页面、检查性能、读控制台错误，更适合前端调试。",
    whatItDoes: [
      "它把浏览器开发者工具接给 AI。AI 不只看源码，还能看当前页面、控制台错误、网络请求和性能信息。",
      "通过 [[MCP server|MCP 服务：把外部工具能力暴露给 AI 客户端的本地服务]]，AI 可以向 Chrome DevTools 发请求，拿到页面状态。",
      "适合检查前端问题：按钮点了没反应、接口 404、图片太大、布局被遮挡、页面加载慢。",
      "它更像前端调试助手，不是网页自动化脚本集合。重点是“看见问题并解释问题”。"
    ],
    ceiling: [
      "它能提高前端排查效率，但不能替代人工验收。涉及支付、删除、提交表单这类动作，要用测试账号和测试环境。",
      "它看到的是浏览器侧信息。数据库写入失败、后端权限错误、服务器崩溃，仍然要看服务端日志。",
      "配置比普通网页工具复杂一点。关键不是会不会点 DevTools，而是你的 AI 客户端是否支持 MCP 配置。"
    ],
    useCases: [
      "调本地页面：打开 `http://localhost:3000`，让 AI 读取页面标题、主要按钮、当前控制台错误，先确认它看见的是同一个页面。",
      "查接口问题：让 AI 看 [[network waterfall|网络瀑布图：浏览器里每个请求的耗时、状态码和资源大小]]，判断是接口慢、图片大，还是某个请求失败。",
      "查 JS 报错：AI 读取 Console 后，把错误堆栈和源码文件对应起来，给你一条最可能的修复路径。",
      "查样式遮挡：让 AI 观察按钮坐标和元素层级，判断是不是 fixed header、z-index 或 overflow 导致点不到。",
      "上线前冒烟测试：让 AI 依次打开首页、登录页、设置页，只报告页面是否加载、有没有控制台红色错误、关键按钮是否出现。"
    ],
    dailyExamples: [
      "产品经理说：“我电脑上点提交没反应，你看一下。”你可以让 AI 通过 Chrome DevTools MCP 看 Console，是 JS 报错、按钮被遮住，还是接口请求失败。",
      "老板说官网打开很慢，但你本地感觉还行。你让 AI 看 Network 面板，找出是哪张图 4MB、哪个接口等了 3 秒，而不是凭感觉说“可能网不好”。",
      "老师要求网页作业在浏览器里不能有红色报错。你可以让 AI 打开页面后读 Console，把每条错误翻译成“哪个文件、什么原因、怎么改”。",
      "同事说手机宽度下按钮跑到屏幕外。虽然你现在不重点做移动端，也可以让 AI 抓一下布局信息，确认是容器宽度、图片宽度还是文字不换行导致。"
    ],
    notFor: "只想写普通文章、完全不做网页调试的人。",
    terms: [
      ["MCP", "Model Context Protocol，让 AI 工具安全连接外部工具的一种协议。"],
      ["DevTools", "浏览器开发者工具，用来看页面结构、网络请求、控制台错误。"],
      ["Console", "控制台，网页报错和调试信息经常出现在这里。"],
      ["Network", "网络面板，用来看网页请求了哪些接口和资源。"]
    ],
    setupOverview: [
      "安装 Node.js LTS。",
      "安装 Chrome 或 Edge。",
      "准备一个支持 MCP 配置的 AI 工具。"
    ],
    steps: [
      "打开 https://github.com/ChromeDevTools/chrome-devtools-mcp。",
      "阅读 README 的 Installation 或 Usage 部分。",
      "安装 Node.js LTS。安装后打开 PowerShell，输入 node -v 确认版本号。",
      "把 README 给出的 MCP server 配置复制到你的 AI 工具配置文件。",
      "重启 AI 工具，让它加载 MCP server。",
      "打开一个本地网页，例如 http://localhost:3000，要求 AI 检查页面标题和控制台错误。",
      "第一次只测试读取页面，不要让 AI 自动点击支付、删除、提交等高风险按钮。"
    ],
    success: "AI 能描述当前浏览器页面，并能读到 console 或 network 信息。",
    next: "让 AI 对一个本地静态页面做移动端布局检查，要求它只报告问题和截图位置。",
    troubleshooting: [
      "MCP server 启动失败：检查 Node 是否安装，配置里的命令路径是否正确。",
      "AI 看不到浏览器：确认 Chrome 已打开，并允许 DevTools 连接。",
      "页面涉及登录：先用测试账号，不要暴露真实 token 或私人数据。"
    ],
    screenshots: [
      ["assets/screenshots/chrome-devtools-mcp/step-01.png", "官方仓库", "优先看 ChromeDevTools 组织下的仓库。"],
      ["assets/screenshots/chrome-devtools-mcp/step-02.png", "README 配置区", "MCP 的关键是把配置填到 AI 工具里。"],
      ["assets/screenshots/chrome-devtools-mcp/step-03.png", "Chrome DevTools", "能看到 Console 和 Network，说明方向对了。"]
    ]
  }
];

const autoProjects = Array.isArray(window.AUTO_PROJECTS) ? window.AUTO_PROJECTS : [];
const projectUpdates = window.PROJECT_UPDATES && typeof window.PROJECT_UPDATES === "object"
  ? window.PROJECT_UPDATES
  : {};
const projects = [...curatedProjects, ...autoProjects]
  .filter((project, index, all) => all.findIndex((item) => item.repo === project.repo) === index)
  .map((project) => ({ ...project, ...(projectUpdates[project.repo.toLowerCase()] || {}) }))
  .sort((a, b) => Number(b.stars || 0) - Number(a.stars || 0));

function formatStars(stars) {
  if (stars >= 1000) {
    return `${(stars / 1000).toFixed(stars >= 100000 ? 0 : 1)}k`;
  }
  return String(stars);
}

function formatProjectDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatInlineNotes(value) {
  const text = String(value);
  const pattern = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  let output = "";
  let lastIndex = 0;
  for (const match of text.matchAll(pattern)) {
    output += escapeHtml(text.slice(lastIndex, match.index));
    output += `<span class="inline-term" tabindex="0" aria-label="${escapeHtml(match[2])}">${escapeHtml(match[1])}<span class="inline-tip">${escapeHtml(match[2])}</span></span>`;
    lastIndex = match.index + match[0].length;
  }
  output += escapeHtml(text.slice(lastIndex));
  return output;
}

function list(items, className = "plain-list") {
  return `<ul class="${className}">${items.map((item) => `<li>${formatInlineNotes(item)}</li>`).join("")}</ul>`;
}

function renderInstrument(project) {
  const items = [
    ["入门难度", project.difficulty],
    ["上手时间", project.time],
    ["适合人群", project.audience],
    ["需要环境", project.needs]
  ];
  return `<div class="instrument">${items.map(([label, value]) => `
    <div class="instrument-item">
      <small>${label}</small>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `).join("")}</div>`;
}

function renderHome() {
  const codexCount = autoProjects.length;
  const lastCodexUpdate = window.AUTO_PROJECTS_UPDATED_AT || "尚未整理";
  return `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">给想真正用起来的人看的 GitHub 热门项目</p>
        <h1>别只收藏项目，先知道它能帮你做什么。</h1>
        <p class="lead">这里已经整理了 ${projects.length} 个热门仓库。你可以直接浏览，也可以把自己的工作、学习或生活需求说出来，让需求助手替你找项目并整理落地路线。</p>
        <div class="quick-actions">
          <a class="button primary" href="#need-assistant">说说你的需求</a>
          <a class="button ghost" href="#project-list">浏览全部项目</a>
        </div>
      </div>
      <aside class="hero-panel" aria-label="站点数据概览">
        <div class="terminal">
          <p><span>$</span> describe your problem</p>
          <p>1. 先判断真正需求</p>
          <p>2. 匹配站内已收录项目</p>
          <p>3. 不够时继续查 GitHub</p>
          <p>4. 给出可以照做的落地路线</p>
        </div>
        <div class="signal-grid">
          <div class="signal"><strong>${projects.length}</strong><small>当前收录</small></div>
          <div class="signal"><strong>${codexCount}</strong><small>Codex 整理</small></div>
          <div class="signal"><strong>18</strong><small>关键截图</small></div>
          <div class="signal"><strong>每日</strong><small>${escapeHtml(lastCodexUpdate)}</small></div>
        </div>
      </aside>
    </section>

    <section class="need-assistant" id="need-assistant" aria-labelledby="assistantTitle">
      <div class="assistant-intro">
        <p class="eyebrow">需求助手</p>
        <h2 id="assistantTitle">先说你卡在哪，不用先知道项目名。</h2>
        <p>把场景、电脑系统、会不会写代码、最后想看到什么结果写清楚。助手会先从本站项目里找；确实没有合适的，才去 GitHub 补充查找。</p>
      </div>
      <form class="need-form" id="needForm">
        <label for="needInput">你的需求</label>
        <textarea id="needInput" name="need" rows="5" maxlength="1200" required placeholder="例如：老板给了我一份 Excel 客户名单，我想做一个只有公司同事能登录的查询网页。我用 Windows，不太会写后端，希望一周内上线。"></textarea>
        <div class="need-form-footer">
          <span>写清楚“谁要用、用什么电脑、最后要得到什么”会更准。</span>
          <button class="button primary" type="submit" id="needSubmit">帮我找方案</button>
        </div>
      </form>
      <div class="prompt-examples" aria-label="需求示例">
        <button type="button" data-prompt="老师让我做一个能注册登录、保存作业进度的课程网站。我用 Windows，只会一点 HTML，希望三天内做出能演示的版本。">课程网站带登录</button>
        <button type="button" data-prompt="公司旧后台打开很慢，老板让我找出是哪段前端代码拖慢页面。我不会用浏览器调试工具，希望 AI 能直接帮我检查。">排查网页卡顿</button>
        <button type="button" data-prompt="我想在自己的电脑上学习训练一个图片分类模型，没有独立显卡，也从没装过 Python AI 环境。">学习图片分类</button>
      </div>
      <div class="assistant-result" id="assistantResult" aria-live="polite"></div>
    </section>

    <section id="project-list" aria-label="项目列表">
      <div class="toolbar">
        <div>
          <p class="eyebrow">项目目录</p>
          <h2>当前已经整理好的项目</h2>
        </div>
        <span class="count-pill" id="resultCount">${projects.length} projects</span>
      </div>
      <div class="project-grid" id="projectGrid"></div>
    </section>
  `;
}

function renderProjectCards(projectList) {
  const grid = document.querySelector("#projectGrid");
  const count = document.querySelector("#resultCount");
  count.textContent = `${projectList.length} projects`;
  if (!projectList.length) {
    grid.innerHTML = `<div class="empty-state">没找到匹配项目。试试搜索“AI 编程”“数据库”“前端调试”这类用途词。</div>`;
    return;
  }
  grid.innerHTML = projectList.map((project) => `
    <article class="project-card">
      <div class="card-top">
        <span class="repo-badge">${escapeHtml(project.repo)}${project.source === "codex" ? " · Codex 审阅" : ""}</span>
        <span class="star">${formatStars(project.stars)} stars</span>
      </div>
      <h2>${escapeHtml(project.name)}</h2>
      <p>${escapeHtml(project.tagline)}</p>
      ${renderInstrument(project)}
      <div class="card-actions">
        <a class="button dark" href="#/project/${project.id}">了解这个项目</a>
        <a class="button primary" href="#/project/${project.id}/deploy">看部署步骤</a>
      </div>
    </article>
  `).join("");
}

function projectSearchText(project) {
  return [
    project.name,
    project.repo,
    project.tagline,
    project.summary,
    project.audience,
    project.needs,
    ...(project.whatItDoes || []),
    ...(project.useCases || []),
    ...(project.dailyExamples || [])
  ].join(" ").toLowerCase();
}

function localNeedMatches(query) {
  const words = query.toLowerCase().match(/[a-z0-9+#.-]{2,}|[\u4e00-\u9fff]{2,}/g) || [];
  const aliases = {
    "登录": ["supabase", "auth", "数据库"],
    "数据库": ["supabase", "postgres"],
    "后端": ["supabase", "database"],
    "训练": ["pytorch", "模型", "tensor"],
    "图片分类": ["pytorch", "模型训练"],
    "浏览器": ["chrome devtools", "mcp", "前端调试"],
    "网页卡顿": ["chrome devtools", "performance", "前端调试"],
    "ai编程": ["claude code", "superpowers", "caveman"],
    "代码": ["claude code", "superpowers"],
    "省token": ["caveman", "token"],
    "废话": ["caveman", "压缩"]
  };
  const expanded = [...words];
  Object.entries(aliases).forEach(([needle, values]) => {
    if (query.toLowerCase().includes(needle)) expanded.push(...values);
  });
  return projects
    .map((project) => {
      const text = projectSearchText(project);
      const score = expanded.reduce((total, word) => total + (text.includes(word) ? 1 : 0), 0);
      return { project, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.project.stars - a.project.stars)
    .slice(0, 3);
}

function renderNeedResult(result, localOnly = false) {
  const matched = Array.isArray(result.matchedProjects) ? result.matchedProjects : [];
  const external = Array.isArray(result.externalProjects) ? result.externalProjects : [];
  const cautions = Array.isArray(result.cautions) ? result.cautions : [];
  const matchedHtml = matched.map((item) => {
    const project = findProject(item.id);
    if (!project) return "";
    return `
      <article class="recommendation-card">
        <div><span class="result-label">站内已收录</span><h3>${escapeHtml(project.name)}</h3></div>
        <p>${escapeHtml(item.reason || project.tagline)}</p>
        <div class="card-actions">
          <a class="button dark" href="#/project/${project.id}">先了解它</a>
          <a class="button primary" href="#/project/${project.id}/deploy">照步骤部署</a>
        </div>
      </article>`;
  }).join("");
  const externalHtml = external.map((item) => `
    <article class="recommendation-card external-recommendation">
      <div>
        <span class="result-label external">GitHub 补充找到</span>
        <h3>${escapeHtml(item.name || item.repo)}</h3>
        <a class="repo-link" href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noreferrer">${escapeHtml(item.repo || item.repoUrl)}</a>
      </div>
      <p>${escapeHtml(item.reason || "这个仓库与当前需求较接近。")}</p>
      ${item.fit ? `<p class="fit-note"><strong>它能解决到哪：</strong>${escapeHtml(item.fit)}</p>` : ""}
      ${(item.steps || []).length ? `<ol class="result-steps">${item.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>` : ""}
      <a class="button ghost" href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noreferrer">打开仓库核对 README</a>
    </article>
  `).join("");
  const noMatch = !matchedHtml && !externalHtml
    ? `<div class="empty-state">目前没有找到足够可靠的项目。把操作系统、是否会写代码和最终想得到的结果补充得更具体，再试一次。</div>`
    : "";
  return `
    <div class="result-summary">
      <span class="assistant-status-dot"></span>
      <div>
        <strong>${localOnly ? "先按本站内容做了初步匹配" : "需求路线已经整理好"}</strong>
        <p>${escapeHtml(result.answer || "下面是与你的需求最接近的方案。")}</p>
      </div>
    </div>
    ${result.firstAction ? `<div class="first-action"><strong>现在先做这一步</strong><p>${escapeHtml(result.firstAction)}</p></div>` : ""}
    <div class="recommendation-grid">${matchedHtml}${externalHtml}${noMatch}</div>
    ${cautions.length ? `<div class="result-cautions"><strong>开始前留意</strong><ul>${cautions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>` : ""}
    ${localOnly ? `<p class="local-mode-note">当前是本地预览，无法调用线上 AI 和 GitHub 检索。部署到 Vercel 并配置 AI 服务密钥后，这里会继续查找本站尚未收录的仓库。</p>` : ""}
  `;
}

async function handleNeedSubmit(event) {
  event.preventDefault();
  const input = document.querySelector("#needInput");
  const button = document.querySelector("#needSubmit");
  const resultBox = document.querySelector("#assistantResult");
  const query = input.value.trim();
  if (!query) return;

  button.disabled = true;
  button.textContent = "正在分析...";
  resultBox.innerHTML = `<div class="assistant-loading"><span></span><p>正在拆解需求，并检查站内项目和 GitHub 仓库...</p></div>`;

  if (location.protocol === "file:") {
    const matches = localNeedMatches(query);
    resultBox.innerHTML = renderNeedResult({
      answer: matches.length ? "从当前已收录项目里，先找到这些接近的选择。" : "本站项目暂时没有明显匹配。",
      matchedProjects: matches.map(({ project }) => ({ id: project.id, reason: project.tagline })),
      externalProjects: [],
      firstAction: matches.length ? `先打开 ${matches[0].project.name} 的介绍页，确认它的能力边界是否符合你的情况。` : "部署线上 AI 接口后，再让助手到 GitHub 补充检索。",
      cautions: []
    }, true);
    button.disabled = false;
    button.textContent = "帮我找方案";
    return;
  }

  try {
    const response = await fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        catalog: projects.map((project) => ({
          id: project.id,
          name: project.name,
          repo: project.repo,
          tagline: project.tagline,
          summary: project.summary,
          needs: project.needs,
          whatItDoes: project.whatItDoes,
          useCases: project.useCases
        }))
      })
    });
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error("当前预览服务器没有运行 AI 接口，已改用站内初步匹配。");
    }
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "需求助手暂时不可用");
    resultBox.innerHTML = renderNeedResult(data);
  } catch (error) {
    const matches = localNeedMatches(query);
    resultBox.innerHTML = `
      <div class="assistant-error"><strong>线上需求助手没有连通</strong><p>${escapeHtml(error.message)}</p></div>
      ${renderNeedResult({
        answer: "先用本站内容给你一个临时结果。",
        matchedProjects: matches.map(({ project }) => ({ id: project.id, reason: project.tagline })),
        externalProjects: [],
        firstAction: matches.length ? `先查看 ${matches[0].project.name}。` : "稍后重试，或直接浏览下面的项目目录。",
        cautions: []
      }, true)}`;
  } finally {
    button.disabled = false;
    button.textContent = "帮我找方案";
  }
}

function mountHome() {
  app.innerHTML = renderHome();
  renderProjectCards(projects);

  const form = document.querySelector("#needForm");
  const input = document.querySelector("#needInput");
  document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.prompt;
      input.focus();
    });
  });
  form.addEventListener("submit", handleNeedSubmit);
}

function findProject(id) {
  return projects.find((project) => project.id === id);
}

function breadcrumbs(project, deploy = false) {
  return `
    <nav class="breadcrumbs" aria-label="面包屑">
      <a href="#/">项目总览</a>
      <span>/</span>
      <a href="#/project/${project.id}">${escapeHtml(project.name)}</a>
      ${deploy ? "<span>/</span><span>部署落地</span>" : ""}
    </nav>
  `;
}

function renderProject(project) {
  app.innerHTML = `
    <header class="page-head">
      ${breadcrumbs(project)}
    </header>
    <section class="detail-hero">
      <div class="headline-panel">
        <p class="eyebrow">${escapeHtml(project.repo)} · ${formatStars(project.stars)} stars</p>
        <h1>${escapeHtml(project.name)}</h1>
        <p class="lead">${escapeHtml(project.summary)}</p>
        <div class="quick-actions">
          <a class="button primary" href="#/project/${project.id}/deploy">直接看部署步骤</a>
          <a class="button ghost" href="${project.repoUrl}" target="_blank" rel="noreferrer">打开 GitHub 仓库</a>
        </div>
      </div>
      <aside class="side-panel">
        ${renderInstrument(project)}
        <div>
          <strong>仓库地址</strong>
          <a class="repo-link" href="${project.repoUrl}" target="_blank" rel="noreferrer">${project.repoUrl}</a>
        </div>
        ${project.lastCheckedAt ? `
          <div class="source-health ${project.maintenanceNote ? "warning" : ""}">
            <strong>原仓库追踪</strong>
            <p>${escapeHtml(project.maintenanceNote || `最近检查：${formatProjectDate(project.lastCheckedAt)}`)}</p>
            ${project.updateReason ? `<small>最近同步：${escapeHtml(project.updateReason)}</small>` : ""}
          </div>` : ""}
      </aside>
    </section>

    <section class="section-grid">
      <article class="content-section">
        <h2>核心功能</h2>
        ${list(project.whatItDoes)}
      </article>
      <article class="content-section">
        <h2>用起来会有什么变化</h2>
        ${list(project.ceiling)}
      </article>
      <article class="content-section full">
        <h2>拿来怎么用</h2>
        ${list(project.useCases)}
      </article>
      <article class="content-section full life-section">
        <h2>现实里会遇到的事</h2>
        ${list(project.dailyExamples)}
      </article>
    </section>
  `;
}

function renderScreenshots(project) {
  if (!Array.isArray(project.screenshots) || !project.screenshots.length) {
    return `
      <div class="source-note">
        <span class="result-label external">Codex 每日整理</span>
        <h3>安装界面可能继续变化</h3>
        <p>这个项目由 Codex 核对官方仓库和文档后整理。每日新增项目暂不保存容易过期的大截图，请把左侧步骤和官方 README 对照着看。</p>
        <a class="button ghost" href="${escapeHtml(project.repoUrl)}#readme" target="_blank" rel="noreferrer">打开官方 README</a>
      </div>`;
  }
  return `
    <div class="screenshot-list">
      ${project.screenshots.map(([src, title, caption], index) => `
        <figure class="screenshot-block">
          <img src="${src}" alt="${escapeHtml(project.name)} 截图 ${index + 1}：${escapeHtml(title)}">
          <figcaption class="screenshot-caption">
            <strong>${index + 1}. ${escapeHtml(title)}</strong>
            ${escapeHtml(caption)}
          </figcaption>
        </figure>
      `).join("")}
    </div>
  `;
}

function renderDeploy(project) {
  app.innerHTML = `
    <header class="page-head">
      ${breadcrumbs(project, true)}
    </header>
    <section class="detail-hero">
      <div class="headline-panel">
        <p class="eyebrow">${escapeHtml(project.name)} 部署落地</p>
        <h1>照着做，不跳步。</h1>
        <p class="lead">${escapeHtml(project.tagline)} 这一页按电脑小白的节奏写：先准备环境，再点击页面，再验证成功。</p>
      </div>
      <aside class="side-panel">
        ${renderInstrument(project)}
        <div class="success-box">
          <strong>成功标志</strong>
          <p>${escapeHtml(project.success)}</p>
        </div>
      </aside>
    </section>

    <section class="deploy-layout">
      <div class="content-section">
        <h2>开始前准备</h2>
        ${list(project.setupOverview)}
        <h2>一步一步做</h2>
        <ol class="step-list">
          ${project.steps.map((step) => `<li class="deploy-step">${formatInlineNotes(step)}</li>`).join("")}
        </ol>
        <h2>下一步能做什么</h2>
        <p>${escapeHtml(project.next)}</p>
        <h2>失败了先看这里</h2>
        ${list(project.troubleshooting, "plain-list warning-list")}
      </div>
      <aside>
        ${renderScreenshots(project)}
      </aside>
    </section>

  `;
}

function renderNotFound() {
  app.innerHTML = `
    <section class="headline-panel">
      <p class="eyebrow">页面不存在</p>
      <h1>这个项目页还没收录。</h1>
      <p class="lead">回到首页查看当前已收录的 ${projects.length} 个项目，或者把需求交给需求助手分析。</p>
      <a class="button primary" href="#/">回到项目总览</a>
    </section>
  `;
}

function route() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  document.body.classList.toggle("subpage", parts.length > 0);
  if (parts.length === 0) {
    mountHome();
  } else if (parts[0] === "project") {
    const project = findProject(parts[1]);
    if (!project) {
      renderNotFound();
    } else if (parts[2] === "deploy") {
      renderDeploy(project);
    } else {
      renderProject(project);
    }
  } else {
    renderNotFound();
  }
  window.scrollTo({ top: 0 });
}

const app = document.querySelector("#app");
const dataUpdatedText = document.querySelector("#dataUpdatedText");
if (dataUpdatedText) {
  const codexUpdate = window.AUTO_PROJECTS_UPDATED_AT;
  const monthlyUpdate = window.PROJECT_UPDATES_UPDATED_AT;
  const baseText = codexUpdate && autoProjects.length
    ? `Codex 最近整理时间：${codexUpdate}。当前共收录 ${projects.length} 个项目，Star 数会随 GitHub 数据变化。`
    : `精选项目数据更新时间：${DATA_UPDATED}。Codex 每日整理尚未首次运行。`;
  dataUpdatedText.textContent = monthlyUpdate && monthlyUpdate !== "尚未运行每月检查"
    ? `${baseText} 原仓库最近检查：${monthlyUpdate}。`
    : baseText;
}
window.addEventListener("hashchange", route);
route();
