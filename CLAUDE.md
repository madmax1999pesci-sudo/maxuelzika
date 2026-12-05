# Palmetto Coat quote generator

A proposal and quote generator for a fictional Miami painting company, built and maintained by a team of 15 Claude Code agents.

## Layout

| Path | What it is |
| --- | --- |
| `app/` | The web app (React + Vite, static). Pricing logic in `app/src/pricing/`, every price in `rules.js`. |
| `docs/` | Problem, pricing rules, research (`docs/research/`), requirements and decisions. Start at `docs/README.md`. |
| `.claude/agents/` | One file per agent. |
| `.claude/skills/` | Shared skills (methods) the agents use. |
| `knowledge/[agent-name]/` | Documents for each agent. Each agent reads its folder before answering. |
| `netlify.toml` | Netlify builds `app/` and publishes `app/dist`. |

## The team

The roster, models, personalities and skills matrix are in `docs/agent-team.md`. In short:

- **Sofia** (`orchestrator`) runs the team. Send her anything that needs more than one expert.
- **Theo** (`agent-builder`) creates and improves agents and skills.
- Product and design: **Camila** (`product-manager`), **Marco** (`ux-designer`), **Lucía** (`copywriter`).
- Engineering: **Ingrid** (`software-architect`), **Diego** (`frontend-developer`), **Hana** (`pdf-export-developer`), **Owen** (`devops-engineer`).
- Quality: **Priya** (`qa-tester`), **Nadia** (`security-reviewer`).
- Business: **Raúl** (`pricing-analyst`), **Gus** (`painting-estimator`), **Ruth** (`compliance-advisor`), **Pip** (`research-librarian`).

How to ask them: `docs/how-to-talk-to-your-experts.md`.

## Rules for every agent and session

1. Read the relevant docs and your knowledge folder before answering (skill: `use-knowledge-folder`).
2. Pricing numbers change only in `app/src/pricing/rules.js`, together with tests and `docs/pricing-rules.md` (skill: `pricing-rule-change`).
3. Before pushing code: `cd app && npm test && npm run build` must pass, and UI changes get the `browser-e2e-check` smoke test.
4. No API keys, passwords or real client data in the repo. The app is static and needs no secrets.
5. Push finished work straight to `main`. Netlify redeploys on every push.

## Commands

```bash
cd app && npm install      # once
npm run dev                # local server at http://localhost:5173
npm test                   # pricing engine tests
npm run build              # production build into app/dist
python3 .claude/skills/create-agent-or-skill/validate.py   # check agent and skill files
```
