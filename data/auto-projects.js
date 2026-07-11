// 此文件由 GitHub Actions 自动维护。手工精选项目不放在这里。
window.AUTO_PROJECTS_UPDATED_AT = "2026-07-12 00:41 JST";
window.AUTO_PROJECTS = [
  {
    "id": "auto-pewdiepie-archdaemon-odysseus",
    "name": "Odysseus",
    "repo": "pewdiepie-archdaemon/odysseus",
    "repoUrl": "https://github.com/pewdiepie-archdaemon/odysseus",
    "stars": 82255,
    "language": "Python",
    "difficulty": "Medium",
    "time": "30-60 minutes",
    "audience": "Developers, tech enthusiasts, and small teams who want a private, all-in-one AI workspace.",
    "needs": "A computer with Docker and Docker Compose installed, at least 4GB RAM (8GB+ recommended for local models), and basic command-line familiarity.",
    "tagline": "Self-hosted AI workspace for chat, agents, research, documents, email, notes, calendar, and local model workflows.",
    "summary": "Odysseus is a self-hosted AI workspace that integrates chat, agents, research, document editing, email management, notes, tasks, and calendar into one platform. It supports local and API models, offers tools like deep research and model comparison, and can be deployed via Docker on your own server.",
    "whatItDoes": [
      "Provides a unified interface for chatting with AI models (local or API-based) and using AI agents with tools like file access, shell commands, and memory.",
      "Includes a cookbook for hardware-aware model recommendations, downloads, and serving.",
      "Supports deep research: multi-step web research with source reading and report generation.",
      "Offers a writing-first document editor with AI edits, suggestions, Markdown, HTML, CSV, and syntax highlighting.",
      "Manages email via IMAP/SMTP with triage, tags, summaries, reminders, and reply drafts.",
      "Integrates notes, tasks, and calendar with reminders, todos, scheduled agent tasks, and CalDAV sync."
    ],
    "ceiling": [
      "Can run entirely offline using local models, ensuring data privacy and no external API costs.",
      "Scales from a single-user setup to a small team workspace with multiple users and shared resources.",
      "Extensible via MCP (Model Context Protocol) and custom skills, allowing integration with external tools and services.",
      "Supports 2FA authentication and HTTPS for secure remote access."
    ],
    "useCases": [
      "Chat with AI models for brainstorming, coding help, or general Q&A.",
      "Use AI agents to automate tasks like file processing, web scraping, or running shell commands.",
      "Conduct deep research on a topic: the AI reads multiple sources and generates a comprehensive report.",
      "Edit documents with AI assistance: get suggestions, rewrite paragraphs, or generate content.",
      "Manage email: triage inbox, summarize threads, set reminders, and draft replies.",
      "Sync notes, tasks, and calendar with CalDAV, and set AI-scheduled tasks."
    ],
    "dailyExamples": [
      "A small business owner uses Odysseus to manage customer emails: the AI triages incoming messages, summarizes long threads, and drafts replies, saving hours each day.",
      "A teacher uses the deep research feature to quickly gather information for lesson plans: the AI reads multiple web sources and produces a structured report with citations.",
      "A freelance writer uses the document editor with AI suggestions to polish articles: the AI rewrites awkward sentences and suggests improvements in real time.",
      "A developer uses the chat and agents to debug code: they ask the AI to analyze error logs and run shell commands to test fixes, all within the workspace.",
      "A project manager syncs their tasks and calendar via CalDAV, and sets up an agent to send daily reminders and generate progress reports."
    ],
    "setupOverview": [
      "Odysseus runs in Docker containers, so you need Docker and Docker Compose installed on your machine.",
      "The setup involves cloning the repository, copying the environment file, and running a Docker command.",
      "After starting, you access the web interface at http://localhost:7000 and get the admin password from the logs.",
      "For Windows, you need to install Docker Desktop and ensure WSL2 is enabled. Detailed instructions are in the setup guide (docs/setup.md)."
    ],
    "steps": [
      "Install Docker Desktop for Windows from https://www.docker.com/products/docker-desktop/ and ensure WSL2 is enabled during installation.",
      "Open Command Prompt or PowerShell and run: git clone https://github.com/pewdiepie-archdaemon/odysseus.git",
      "Change into the cloned directory: cd odysseus",
      "Copy the example environment file: copy .env.example .env (or cp .env.example .env in PowerShell)",
      "Edit the .env file if needed (e.g., set your timezone or API keys). For a basic setup, the defaults work.",
      "Run: docker compose up -d --build (this may take several minutes to download images and build containers).",
      "Wait for containers to become healthy. Check status with: docker compose ps (all services should show 'Up' or 'healthy').",
      "Open your browser and go to http://localhost:7000",
      "Get the first admin password by running: docker compose logs odysseus (look for a line like 'Admin password: ...').",
      "Log in with username 'admin' and the password from the logs."
    ],
    "success": "You see the Odysseus login page at http://localhost:7000 and can log in with the admin password from the logs.",
    "next": "Explore the interface: start a chat, try the document editor, or set up email. For advanced configuration (GPU support, HTTPS, native installs), refer to the setup guide at docs/setup.md in the repository.",
    "troubleshooting": [
      "If docker compose is not recognized, ensure Docker Desktop is running and you have the latest version. Try using 'docker-compose' (with a hyphen) instead.",
      "If the containers fail to start, check the logs with: docker compose logs. Look for error messages and ensure ports 7000 and others are not in use.",
      "If you cannot access http://localhost:7000, make sure Docker Desktop is running and the containers are healthy (docker compose ps).",
      "For Windows-specific issues like WSL2 or file sharing, see the Docker Desktop documentation or the setup guide (docs/setup.md) for Windows instructions."
    ],
    "screenshots": [],
    "source": "automatic",
    "discoveredAt": "2026-07-12T00:41:47+09:00"
  },
  {
    "id": "auto-dietrichgebert-ponytail",
    "name": "Ponytail",
    "repo": "DietrichGebert/ponytail",
    "repoUrl": "https://github.com/DietrichGebert/ponytail",
    "stars": 80591,
    "language": "JavaScript",
    "difficulty": "Easy",
    "time": "5 minutes",
    "audience": "Developers who use AI coding assistants and want them to produce simpler, more efficient code without sacrificing safety.",
    "needs": "Node.js installed and on your PATH (for Claude Code and Codex plugins; for other agents, just copy a rules file). A supported AI coding agent (Claude Code, Codex, Copilot CLI, Cursor, Windsurf, Cline, Aider, etc.).",
    "tagline": "Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.",
    "summary": "Ponytail is a plugin that installs a decision ladder into AI coding agents (like Claude Code, Codex, Copilot CLI, and many others). Before writing any code, the agent checks: does this feature need to exist? Does the codebase already have it? Does the standard library or the browser provide it natively? Can it be done in one line? Only if all answers are no does it write the minimum code that works. The result is about 54% less code on average, 20% cheaper API costs, 27% faster execution, and 100% safety (no dropped validation, error handling, security, or accessibility).",
    "whatItDoes": [
      "Installs a decision ladder into your AI agent that makes it check five rungs before writing code: does it need to exist, is it already in the codebase, does the standard library do it, is it a native platform feature, can it be one line, and only then write the minimum.",
      "Reduces generated code by about 54% on average (up to 94% on over-engineered tasks) compared to the same agent without the skill.",
      "Lowers API token usage by about 22%, cost by about 20%, and execution time by about 27%.",
      "Maintains 100% safety: never cuts validation, error handling, security checks, or accessibility.",
      "Works with over 20 different AI coding agents via plugins, rules files, or AGENTS.md.",
      "Provides commands like /ponytail-review to audit a diff for over-engineering and /ponytail-audit to scan the whole repo."
    ],
    "ceiling": [
      "The code reduction is biggest on tasks where the agent would normally over-build (e.g., a date picker goes from 404 lines to 23 by using native <input type='date'>) and near zero on code that is already minimal.",
      "The ladder runs after the agent understands the problem, not instead of it: it still reads the codebase and traces real flows before deciding what to write.",
      "Lower cost and latency are side effects on models that follow the ladder; a terse reasoning model that spends thinking tokens deliberating the rungs can go the other way (on GPT-5.5 it does).",
      "The rule is 'write only what the task needs, and never cut validation, error handling, security, or accessibility' – the code ends up small because it is necessary, not golfed."
    ],
    "useCases": [
      "Install the plugin in Claude Code with two /plugin commands, then every session automatically applies the ladder.",
      "Install in Codex with two codex plugin commands, then review and trust its lifecycle hooks in the /hooks menu.",
      "Install in GitHub Copilot CLI with copilot plugin commands, then use slash commands like /ponytail:ponytail ultra to set intensity.",
      "For Cursor, Windsurf, or Cline, copy the matching rules file from this repo into your project's rules folder (e.g., .cursor/rules/ponytail.md).",
      "For Aider, Kiro, Zed, or CodeWhale, copy AGENTS.md from this repo into your project root.",
      "Use commands like /ponytail-review to review the current diff for over-engineering and get a delete-list of unnecessary code."
    ],
    "dailyExamples": [
      "A startup CTO asks Claude Code to add a date picker to the React frontend. Without Ponytail, the agent installs flatpickr, writes a wrapper component, adds a stylesheet, and starts a discussion about timezones. With Ponytail, the agent writes <input type='date'> and moves on. The CTO saves hours of review and bundle size.",
      "A senior engineer uses Codex to refactor a legacy API endpoint. The agent starts to extract a factory pattern. Ponytail's ladder kicks in: 'Does this need to exist? No, the current code works and the refactor adds no value.' The agent skips it. The engineer avoids a pointless 200-line change.",
      "A freelance developer uses Copilot CLI to generate a color picker component. Without Ponytail, the agent produces 287 lines of custom JavaScript. With Ponytail, it writes <input type='color'> (23 lines). The developer ships faster and the page loads quicker.",
      "A teacher asks Cursor to add a simple counter to a student's HTML page. The agent starts to import React. Ponytail's ladder checks: 'Stdlib does it? No. Native platform feature? Yes, the browser has a built-in way.' The agent writes a plain JavaScript onclick handler. The student learns fundamentals instead of framework overhead.",
      "A product manager uses Aider to add a search bar to a documentation site. The agent begins writing a full search engine. Ponytail's ladder: 'Already in this codebase? Yes, there's a search function in utils.js.' The agent reuses it. The PM gets the feature in one line instead of fifty."
    ],
    "setupOverview": [
      "Choose your AI agent from the list of supported hosts (Claude Code, Codex, Copilot CLI, Cursor, Windsurf, Cline, Aider, etc.).",
      "For plugin-based agents (Claude Code, Codex, Copilot CLI, Devin CLI, Pi, OpenCode, Gemini CLI, Qoder, Hermes, CodeWhale, Swival, OpenClaw), run the install command shown in the README under the Install section for your agent.",
      "For rule-file-based agents (Cursor, Windsurf, Cline, GitHub Copilot Chat, Aider, Kiro, Zed, CodeWhale, Swival, Qoder), copy the matching rules file from this repo into your project's rules folder or project root.",
      "After installation, the ladder is active every session. You can adjust intensity with commands like /ponytail lite, /ponytail full, /ponytail ultra, or /ponytail off.",
      "To set a default mode for every new session, set the PONYTAIL_DEFAULT_MODE environment variable to lite, full, ultra, or off, or create a config.json file at ~/.config/ponytail/config.json (or %APPDATA%\\ponytail\\config.json on Windows) with a defaultMode field."
    ],
    "steps": [
      "Open your terminal or command prompt.",
      "If you are using Claude Code, type: /plugin marketplace add DietrichGebert/ponytail and press Enter.",
      "Then type: /plugin install ponytail@ponytail and press Enter. (You must send these as two separate prompts.)",
      "If you are using Codex, type: codex plugin marketplace add DietrichGebert/ponytail and press Enter.",
      "Then type: codex plugin add ponytail@ponytail and press Enter.",
      "Run codex and open the /hooks menu, review the two lifecycle hooks, and trust them. Start a new thread.",
      "If you are using Cursor, navigate to the .cursor/rules/ folder in your project (create it if it doesn't exist).",
      "Copy the file ponytail.mdc from the Ponytail repo's .cursor/rules/ folder into your project's .cursor/rules/ folder.",
      "Restart Cursor. The ladder is now active in every session.",
      "To verify, ask your agent to write a simple feature (like a date picker) and see if it uses a native HTML input instead of a library."
    ],
    "success": "Your AI agent now writes less code automatically. For example, asking for a date picker should produce <input type='date'> instead of installing flatpickr and writing a wrapper. You can also run /ponytail to see the current mode, or /ponytail-review to audit a diff for over-engineering.",
    "next": "Try the /ponytail-review command on your current diff to see what code can be deleted. Explore the /ponytail-audit command to scan your whole repo for over-engineering. Read the benchmarks/results/2026-06-18-agentic.md file in the repo for detailed performance numbers.",
    "troubleshooting": [
      "If the plugin doesn't activate, make sure Node.js is on your PATH (including for non-interactive shells). Nix/nvm users may need to add it explicitly.",
      "If you get an error about missing lifecycle hooks, check that you trusted the hooks in the /hooks menu (for Codex) or that the plugin installed correctly (for Claude Code).",
      "If the agent still writes verbose code, try setting the mode to ultra with /ponytail ultra. If it's too aggressive, switch to lite with /ponytail lite.",
      "If commands like /ponytail-review don't work, your agent may not support slash commands. For instruction-only adapters (Cursor, Windsurf, Cline, Copilot Chat), the ladder is always on but commands are not available.",
      "If you see 'ponytail: command not found', you may have installed the rules file but not the plugin. Check the Install section in the README for your specific agent."
    ],
    "screenshots": [],
    "source": "automatic",
    "discoveredAt": "2026-07-11T01:49:43+09:00",
    "maintenanceNote": ""
  },
  {
    "id": "auto-openclaw-openclaw",
    "name": "OpenClaw",
    "repo": "openclaw/openclaw",
    "repoUrl": "https://github.com/openclaw/openclaw",
    "stars": 382579,
    "language": "TypeScript",
    "difficulty": "Medium",
    "time": "30 minutes to 1 hour",
    "audience": "Individuals who want a private, single-user AI assistant that runs locally and integrates with multiple messaging platforms.",
    "needs": "A computer running Windows, macOS, or Linux with Node.js 22.19+ or Node 24 installed. An internet connection for initial setup and model access. A messaging app account (e.g., Telegram, WhatsApp) if you want to use that channel.",
    "tagline": "Your own personal AI assistant. Any OS. Any Platform. The lobster way.",
    "summary": "OpenClaw is a personal AI assistant you run on your own devices. It answers you on the channels you already use, can speak and listen on macOS/iOS/Android, and renders a live Canvas you control. The Gateway acts as the control plane, and the product is the assistant itself.",
    "whatItDoes": [
      "Runs a personal AI assistant on your own devices, keeping your data local and under your control.",
      "Connects to over 20 messaging platforms including WhatsApp, Telegram, Slack, Discord, iMessage, and more, so you can chat with the assistant from your preferred app.",
      "Supports voice interaction on macOS, iOS, and Android with wake words and continuous talk mode.",
      "Provides a live Canvas workspace where the agent can render visual content and you can interact with it.",
      "Allows multi-agent routing so different channels or contacts can be handled by separate agent configurations.",
      "Includes a built-in onboarding wizard that guides you through setting up the gateway, channels, and skills step by step."
    ],
    "ceiling": [
      "You can deploy the assistant on your own hardware with full control over data and security, without relying on third-party cloud services.",
      "The assistant can be accessed from virtually any messaging app you use daily, creating a unified inbox for AI interactions.",
      "Advanced users can configure sandboxing, custom skills, cron jobs, webhooks, and multi-agent setups for complex automation workflows."
    ],
    "useCases": [
      "Send a message to the assistant from any connected channel and get a response.",
      "Use the CLI to send messages or start a conversation with the agent directly from the terminal.",
      "Configure the assistant to handle different channels with separate agent personalities or capabilities.",
      "Enable voice wake on macOS or iOS to start a conversation hands-free.",
      "Use the Canvas feature to have the agent generate diagrams, charts, or interactive content.",
      "Set up cron jobs or webhooks to automate tasks triggered by schedules or external events."
    ],
    "dailyExamples": [
      "A small business owner receives customer inquiries on WhatsApp and Telegram. They set up OpenClaw to answer common questions automatically, saving hours each day. The assistant replies with product info and hours, and escalates complex issues to the owner via Slack.",
      "A teacher uses OpenClaw to manage class schedules and reminders. They message the assistant on Telegram to ask 'What's my next class?' and get an instant reply. They also set up a cron job to send a daily summary to their email.",
      "A software developer integrates OpenClaw with their team's Discord server. The assistant monitors a channel for bug reports, logs them to a GitHub issue, and notifies the team. They also use the Canvas to visualize code architecture during discussions.",
      "A writer uses OpenClaw on macOS with voice wake. They say 'Hey Claw, start a new note' and dictate ideas. The assistant transcribes and saves the note to a local file. Later, they ask the assistant to summarize the week's notes via iMessage.",
      "A hobbyist runs OpenClaw on a home server and connects it to their personal website via WebChat. Visitors can ask the assistant about the hobbyist's projects, and it responds with curated information from a knowledge base."
    ],
    "setupOverview": [
      "OpenClaw runs on your own machine and is installed via npm, pnpm, or bun.",
      "The recommended setup uses the 'openclaw onboard' command which walks you through configuration interactively.",
      "You need Node.js version 22.19 or higher (Node 24 recommended).",
      "The Gateway daemon runs in the background so the assistant is always available.",
      "Optional companion apps are available for Windows, macOS, iOS, and Android to enhance the experience."
    ],
    "steps": [
      "Open a terminal (Command Prompt or PowerShell) on Windows.",
      "Install Node.js 22.19+ from https://nodejs.org if not already installed. Verify by running 'node --version' in the terminal.",
      "Install OpenClaw globally by running: npm install -g openclaw@latest",
      "Start the onboarding wizard by running: openclaw onboard --install-daemon",
      "Follow the interactive prompts to set up your gateway, workspace, and connect a messaging channel (e.g., Telegram).",
      "Once onboarding completes, check that the gateway is running by typing: openclaw gateway status",
      "Send a test message to the assistant using: openclaw message send --target +1234567890 --message 'Hello from OpenClaw' (replace with your own phone number or channel identifier).",
      "Alternatively, open your connected messaging app and send a message to the assistant directly."
    ],
    "success": "You will see the gateway status as 'running' and receive a reply from the assistant in your chosen messaging app or in the terminal after sending a test message.",
    "next": "Explore the documentation at https://docs.openclaw.ai to configure additional channels, set up skills, enable voice features, or customize the assistant's behavior. You can also run 'openclaw doctor' to check for any configuration issues.",
    "troubleshooting": [
      "If the 'openclaw' command is not found, ensure Node.js is installed correctly and that npm global packages are in your PATH. Restart your terminal.",
      "If the gateway fails to start, check the logs by running 'openclaw gateway --verbose' in the foreground to see error messages.",
      "If you cannot connect a messaging channel, refer to the channel-specific setup guide at https://docs.openclaw.ai/channels and ensure you have the correct API keys or tokens.",
      "If the assistant does not respond, verify that the gateway is running with 'openclaw gateway status' and that your channel is properly paired. Use 'openclaw pairing approve' if needed.",
      "For permission issues on Windows, run the terminal as Administrator when installing the daemon. For macOS, you may need to grant permissions in System Preferences."
    ],
    "screenshots": [],
    "source": "automatic",
    "discoveredAt": "2026-07-11T00:20:44+09:00",
    "maintenanceNote": ""
  }
];
