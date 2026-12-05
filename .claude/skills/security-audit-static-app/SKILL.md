---
name: security-audit-static-app
description: "Audit the static app for exposed secrets, unsafe data handling and risky dependencies. Use before every release and on any change to storage, sharing or dependencies."
---

# Security audit static app

Used by: software-architect, security-reviewer.

1. Search for secrets: `grep -rIEn "(api[_-]?key|secret|token|password|sk-[a-zA-Z0-9])" --exclude-dir=node_modules --exclude-dir=dist .`
2. Check the built bundle for the same: `grep -rIEn "sk-|ANTHROPIC|API_KEY" app/dist || echo clean`.
3. Run `cd app && npm audit --omit=dev` and report high or critical issues.
4. Review data handling: what goes into localStorage, what goes into the client share link (it contains client name, phone, email and address), and whether any of it is sent anywhere.
5. Check for `dangerouslySetInnerHTML`, `eval` and unescaped user input.
6. Report findings with severity (critical, high, medium, low), file and line, and a concrete fix.
