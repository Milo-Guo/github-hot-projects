// 此文件由 GitHub Actions 自动维护。手工精选项目不放在这里。
window.AUTO_PROJECTS_UPDATED_AT = "2026-07-11 00:20 JST";
window.AUTO_PROJECTS = [
  {
    "id": "auto-openclaw-openclaw",
    "name": "OpenClaw",
    "repo": "openclaw/openclaw",
    "repoUrl": "https://github.com/openclaw/openclaw",
    "stars": 382478,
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
    "discoveredAt": "2026-07-11T00:20:44+09:00"
  }
];
