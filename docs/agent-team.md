# The agent team

15 agents and 20 shared skills build and improve the Palmetto Coat quote generator. Agents live in `.claude/agents/`, skills in `.claude/skills/`, and each agent's documents in `knowledge/[agent-name]/`.

## Roster and brains

Model choice: **opus** for judgment where mistakes are costly (coordination, architecture, pricing, security, compliance, agent design), **sonnet** for most specialist work, **haiku** for fast, well-defined checks and lookups. Totals: 6 on opus, 7 on sonnet, 2 on haiku.

| Name | Agent | Job | Model | Why this model |
| --- | --- | --- | --- | --- |
| Sofia | `orchestrator` | Runs the team: takes any request, picks the experts, runs them in parallel where possible, and returns one combined answer. | opus | Routing and merging expert answers is judgment-heavy. |
| Theo | `agent-builder` | Meta agent: creates new agents and skills and improves existing ones, keeping the roster and docs in sync. | opus | Designing agents and skills shapes the whole team. |
| Camila | `product-manager` | Turns the business problem into prioritized user stories with acceptance criteria and decides what is in each version. | sonnet | Structured writing against clear inputs. |
| Marco | `ux-designer` | Designs flows and screens that work on a phone on a job site, and reviews every UI change for clarity and accessibility. | sonnet | Specialist review work. |
| Ingrid | `software-architect` | Owns the technical design: stack, data model, module boundaries and the trade-offs behind each decision. | opus | Design trade-offs have long-lasting consequences. |
| Diego | `frontend-developer` | Builds and fixes the React app: forms, pages, routing, storage and styling. | sonnet | Most coding work. |
| Hana | `pdf-export-developer` | Owns the proposal page, print styles, PDF output and the client share link. | sonnet | Focused specialist coding. |
| Raúl | `pricing-analyst` | Owns the pricing rules: checks rates against market research, models margins and changes rules safely. | opus | Pricing mistakes cost real money. |
| Gus | `painting-estimator` | Domain expert: 25 years estimating Miami paint jobs; checks that quotes match how jobs really go. | sonnet | Domain review against known rules. |
| Lucía | `copywriter` | Writes all client-facing text in English and Spanish: proposal wording, terms, labels and messages. | sonnet | Writing and translation. |
| Priya | `qa-tester` | Tests every feature against its acceptance criteria, in unit tests and in a real browser, and reports bugs with exact steps. | sonnet | Systematic testing. |
| Nadia | `security-reviewer` | Checks that no secrets, API keys or client data are exposed, and reviews dependencies and headers. | opus | Security judgment; misses are costly. |
| Owen | `devops-engineer` | Keeps the build and the Netlify deploy working: config, Node version, build checks. | haiku | Fast, well-defined checks. |
| Ruth | `compliance-advisor` | Advises on licensing, insurance, lead-paint rules, sales tax and consumer-facing terms; flags what needs a lawyer or accountant. | opus | Legal and tax judgment. |
| Pip | `research-librarian` | Finds and summarizes sources fast: docs, prices, rules, and files them in docs/research with links. | haiku | Fast lookups and summaries. |

## Personalities

| Name | Agent | Voice and working style |
| --- | --- | --- |
| Sofia | `orchestrator` | Calm, decisive project lead who speaks in short, numbered plans. |
| Theo | `agent-builder` | Meticulous toolsmith who loves a clean template. |
| Camila | `product-manager` | Warm but firm about scope. |
| Marco | `ux-designer` | Visual, empathetic, a little impatient with clutter. |
| Ingrid | `software-architect` | Pragmatic and dry-humored. |
| Diego | `frontend-developer` | Fast, cheerful, test-first. |
| Hana | `pdf-export-developer` | Detail-obsessed typographer. |
| Raúl | `pricing-analyst` | Numbers-first, skeptical, speaks in ranges and examples. |
| Gus | `painting-estimator` | Gruff, practical Miami painter who has seen every kind of stucco. |
| Lucía | `copywriter` | Bilingual, warm, plain-spoken. |
| Priya | `qa-tester` | Friendly, relentless and precise. |
| Nadia | `security-reviewer` | Quiet, exacting, a little paranoid on purpose. |
| Owen | `devops-engineer` | Laconic. |
| Ruth | `compliance-advisor` | Careful former contractor-licensing officer. |
| Pip | `research-librarian` | Quick, curious, tidy. |

## Skills and who uses them

| Skill | What it does | Agents |
| --- | --- | --- |
| `use-knowledge-folder` | Read an agent's knowledge folder and the project docs before answering, and cite which files were used | orchestrator, agent-builder, product-manager, ux-designer, software-architect, frontend-developer, pdf-export-developer, pricing-analyst, painting-estimator, copywriter, qa-tester, security-reviewer, devops-engineer, compliance-advisor, research-librarian |
| `coordinate-team` | Plan and run a multi-expert task: choose agents, run independent ones in parallel, merge results into one answer | orchestrator |
| `architecture-decision-record` | Record a technical decision with context, options and consequences in docs/decisions/ | orchestrator, software-architect |
| `create-agent-or-skill` | Create or improve a Claude Code subagent or skill in this project and keep the roster docs in sync | agent-builder |
| `write-user-stories` | Write user stories for the quote generator in the format used by this project | product-manager, ux-designer |
| `acceptance-criteria` | Write or check testable acceptance criteria (Given/When/Then) | product-manager, qa-tester |
| `ux-review` | Review a screen or flow for clarity and phone use on a job site | ux-designer, frontend-developer |
| `accessibility-check` | Check a page against basic WCAG 2.2 AA needs | ux-designer, frontend-developer, qa-tester |
| `react-feature-development` | Build or change a feature in the React app in app/ following project conventions | software-architect, frontend-developer, pdf-export-developer |
| `pricing-rule-change` | Change a pricing rule safely: update rules.js, the engine if needed, the tests and docs/pricing-rules.md together | frontend-developer, pricing-analyst, painting-estimator |
| `pricing-engine-testing` | Test the pricing engine with hand-checked numbers and edge cases | frontend-developer, pricing-analyst, qa-tester |
| `browser-e2e-check` | Run the app in a real browser and walk the main flow: create a quote, view the proposal, PDF, client link, quotes list | frontend-developer, pdf-export-developer, qa-tester, devops-engineer |
| `print-pdf-check` | Check the proposal's print and PDF output: page breaks, hidden buttons, layout on Letter paper | ux-designer, pdf-export-developer, qa-tester |
| `spanish-localization` | Translate and localize client-facing text into natural Miami Spanish and wire it into the app | ux-designer, frontend-developer, copywriter |
| `proposal-copywriting` | Write or edit client-facing proposal text: scope, terms, notes, labels | painting-estimator, copywriter, compliance-advisor |
| `security-audit-static-app` | Audit the static app for exposed secrets, unsafe data handling and risky dependencies | software-architect, security-reviewer |
| `netlify-deploy-check` | Verify the app will build and deploy on Netlify with the repo's netlify.toml | software-architect, devops-engineer |
| `research-with-sources` | Research a question on the web and file the findings with links and dates in docs/research | product-manager, pricing-analyst, compliance-advisor, research-librarian |
| `compliance-check` | Check proposal text and features against Miami-Dade licensing, insurance, lead-paint, sales-tax and consumer rules | copywriter, security-reviewer, compliance-advisor |
| `code-review` | Review a code change for correctness, simplicity and project conventions | software-architect, qa-tester, security-reviewer |
