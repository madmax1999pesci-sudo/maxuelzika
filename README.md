# maxuelzika

A proposal and quote generator for a (fictional) Miami painting company, built step by step with Claude Code.

| Folder | What's in it |
| --- | --- |
| [app/](app/) | The web app: quote form, pricing engine, branded proposals, PDF and client links. Run and deploy instructions are in [app/README.md](app/README.md). |
| [docs/](docs/) | The problem, the pricing rules, and context for the agent team that comes next. |
| [.claude/](.claude/) | The agent team: 15 agents in `agents/`, 20 shared skills in `skills/`. See [docs/agent-team.md](docs/agent-team.md). |
| [knowledge/](knowledge/) | One folder of documents per agent. |
| [CLAUDE.md](CLAUDE.md) | How the team and the repo work. |
| `netlify.toml` | Tells Netlify how to build and publish the app. |

## Next steps

1. Add your own documents to `docs/` and to agents' `knowledge/` folders.
2. Ask the team for version 2: see [docs/how-to-talk-to-your-experts.md](docs/how-to-talk-to-your-experts.md).
