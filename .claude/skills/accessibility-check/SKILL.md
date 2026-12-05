---
name: accessibility-check
description: "Check a page against basic WCAG 2.2 AA needs. Use on any UI change."
---

# Accessibility check

Used by: ux-designer, frontend-developer, qa-tester.

1. Every input has a visible label tied to it (wrapping `<label>` or `aria-label`).
2. Text contrast is at least 4.5:1 (3:1 for large text). The brand green #1f4d3a on white passes; check anything lighter.
3. All actions work with the keyboard alone, in a sensible tab order, with a visible focus style.
4. Status changes (copied link, errors) are announced: `role="status"` or `role="alert"`.
5. Images and icons that carry meaning have text alternatives; decorative SVGs have `aria-hidden="true"`.
Report each issue with the file and line.
