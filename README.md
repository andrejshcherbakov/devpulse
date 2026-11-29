<p align="center">
  <img src="packages/web/src/256.png" width="88" alt="DevPulse logo" />
</p>

<h1 align="center">DevPulse</h1>

<p align="center">
  See how you spend your coding time and create a short daily report.
</p>

DevPulse is a self-hosted activity tracker for Visual Studio Code. Its extension records selected actions, such as saving a file or changing the active editor. The backend groups these events into work sessions, and the dashboard shows activity by project, branch, file, language, and day.

DevPulse is made for reviewing your own work. It does not rate code quality or treat more activity as better performance.

> [!NOTE]
> DevPulse is currently a self-hosted preview. The VS Code extension needs a running DevPulse backend and dashboard.

## Preview

### Dashboard

<p align="center">
  <img
    src="beautified-screenshot.png"
    alt="DevPulse dashboard showing activity time, focus score, sessions, languages, and period comparison"
    width="1400"
  />
</p>

<p align="center">
  Active time, focus score, sessions, languages, daily activity, and period comparison.
</p>

### AI worklog

<p align="center">
  <img
    src="ai-raport.png"
    alt="DevPulse AI worklog showing a generated daily report"
    width="1400"
  />
</p>

<p align="center">
  Choose a period and report type. DevPulse turns the recorded facts into a short summary that can be copied or generated again.
</p>

## What it does

- **Tracks active coding time.** Idle time, paused tracking, and system sleep are not counted.
- **Shows where the time went.** You can view projects, Git branches, languages, files, commits, commands, and work sessions.
- **Works without a connection.** The extension can keep up to 500 unsent events and try again later.
- **Updates the dashboard automatically** after new events are processed.
- **Creates short AI reports** from recorded facts for a selected period. Reports can be copied or generated again.
- **Lets you control optional data** such as file paths, terminal commands, commit messages, symbol names, and AI-assistance detection.

## How it works

1. The VS Code extension records selected activity events.
2. It sends several events together to the DevPulse backend.
3. The backend groups the events into sessions and calculates active time.
4. The dashboard shows the results and can generate a short daily report.

If the connection is lost, the extension keeps pending events on the device and sends them later. It does not copy source files into the buffer or upload them to the backend.

The AI report uses recorded facts about sessions, projects, branches, commits, files, and command results. Source code, `git diff`, and terminal output are not sent to the configured AI provider.

## Data and privacy

DevPulse collects information about activity, not source-code contents.

| Collected when enabled | Not collected |
| --- | --- |
| Event time and type | Complete source files |
| Project and Git branch | Git diff contents |
| Relative file path and language | Function bodies and signatures |
| Commit hash and optional message | Individual keystrokes |
| Sanitized terminal command, result, and duration | Terminal output |
| Uncommitted-file path and Git status | Clipboard or screen contents |
| Optional touched class and function names | Absolute editor and terminal paths |
| Estimated AI-use signal | Content from external AI chats |

Sharing symbol names is disabled by default. File paths, terminal commands, commit messages, and AI-assistance detection have separate VS Code settings. Tracking also follows Workspace Trust, the VS Code telemetry setting, and the Pause/Resume control.

For the complete event list and limitations, read the [extension privacy policy](packages/vscode-extension/PRIVACY.md).

## Try it locally

Requirements: Node.js 24, pnpm 9, Docker, Git, VS Code 1.93 or newer.

```bash
git clone https://github.com/andrejshcherbakov/devpulse.git
cd devpulse
pnpm install
cp .env.example .env
docker compose up -d
```

After configuring `.env`, run the database migrations, backend, dashboard, and VS Code extension as described in the [setup guide](docs/setup.md).

## Repository layout

```text
backend/                    NestJS API, event processing, and worklog generation
packages/web/               Next.js dashboard
packages/vscode-extension/ VS Code extension
packages/lib/               Shared types and contracts
docs/                       Setup, deployment, API, and architecture notes
```

## Documentation

- [Local setup](docs/setup.md)
- [Deployment](docs/deployment.md)
- [API map](docs/api-map.md)
- [Database architecture](docs/architecture-db.md)
- [Extension guide](packages/vscode-extension/README.md)
- [Privacy policy](packages/vscode-extension/PRIVACY.md)
- [Support](packages/vscode-extension/SUPPORT.md)

## License

See [LICENSE](LICENSE).
