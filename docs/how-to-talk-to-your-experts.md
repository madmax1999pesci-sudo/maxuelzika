# How to talk to your experts

You can ask one expert directly, or ask the whole team through Sofia, the orchestrator.

## Ask one expert

Type `@`, pick the agent, then the question:

```
@agent-pricing-analyst Is our exterior stucco rate too low for South Florida? Show a worked example.
```

```
@agent-copywriter Rewrite the proposal terms in Spanish for a Hialeah homeowner.
```

```
@agent-compliance-advisor What must a Miami-Dade painting proposal show about licensing and insurance?
```

## Ask the whole team

Start with the orchestrator. Sofia picks the experts, runs the independent ones in parallel and returns one combined answer.

```
@agent-orchestrator Should we add a Spanish version of the proposal? Bring in the experts and tell me the plan.
```

## Team prompts

These bring in several experts at once.

**1. Spanish proposals.**

```
@agent-orchestrator Add a Spanish/English switch to the proposal and the client link. Camila writes the stories, Lucía translates, Diego and Hana build it, Marco reviews it on a phone, Priya tests it. Push to main when everything passes.
```

**2. Pricing review against the market.**

```
@agent-orchestrator Have Raúl, Gus and Pip review every rate in docs/pricing-rules.md against docs/research/01-pricing-benchmarks.md. Recommend changes with worked examples, and have Ruth flag anything that affects sales tax or terms.
```

**3. Release readiness.**

```
@agent-orchestrator Is the app ready to send to real clients? Run Priya (full QA), Nadia (security), Ruth (compliance of the proposal text) and Owen (Netlify build) in parallel. Give me a go/no-go with the blocking issues.
```

**4. Plan version 2.**

```
@agent-orchestrator Plan version 2 from docs/research/06-risks.md and the competitor features in docs/research/03-competitors-and-tools.md. Camila prioritizes, Ingrid decides the architecture (do we need a database?), and the team estimates. Save the plan to docs/requirements/v2.md.
```

## Feed an expert your own documents

1. On GitHub, open `knowledge/[agent-name]/` and click **Add file → Upload files**.
2. Commit to `main`.
3. Pull the latest from main in Claude Code, then ask that agent about the document. It will list the files it used.

## Add a new expert

```
@agent-agent-builder We need a scheduling-coordinator agent that plans crew calendars around rain and hurricane season. Reuse existing skills where you can.
```
