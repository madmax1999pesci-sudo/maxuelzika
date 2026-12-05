---
name: create-agent-or-skill
description: "Create or improve a Claude Code subagent or skill in this project and keep the roster docs in sync. Use when the team needs a new role or a reusable method."
---

# Create agent or skill

Used by: agent-builder.

1. Check `docs/agent-team.md`: does an existing agent or skill already cover this? Prefer extending one.
2. **Agent:** create `.claude/agents/[name].md` with frontmatter `name` (lowercase, hyphens), `description` (when to use it, key use case first), `tools`, `model` (opus for judgment-heavy work, sonnet for most specialist work, haiku for fast simple checks), `color`, and `skills` (YAML list of skill names). Body: persona (first name, voice, working style), responsibilities, how to work, and the line "Before answering, follow the use-knowledge-folder skill."
3. **Skill:** create `.claude/skills/[name]/SKILL.md` with `name` and `description` frontmatter, numbered steps, and exact commands. Put long reference material in a separate file in the same folder and link it.
4. Create `knowledge/[agent-name]/README.md` for a new agent.
5. Update `docs/agent-team.md` (roster, skills matrix, brains table) and `CLAUDE.md` if the team summary changed.
6. Validate: every agent file starts with `---` on line 1, the YAML parses (put descriptions in double quotes: a ": " inside an unquoted value breaks YAML and the agent is silently skipped), every listed skill exists. Run `python3 .claude/skills/create-agent-or-skill/validate.py`.
