# MIG — Mirror Interface Guidelines

Design guidelines for interactive half-mirror ambient displays.
Version 0.2.0, DRAFT (provisional, not ratified).

- The guide itself is `site-build/src/content/docs` (English) and
  `site-build/src/content/docs-zh` (Chinese). Both hold the same rules.
- `docs/` holds the first draft (0.1.0) and the changelog. It is not published.
- Every rule has the same fields: what, why, a wrong example, a right example,
  how to verify, known gaps, and the strongest check a product can put behind it.
  `site-build/check-rules.mjs` rejects incomplete rules and editions that differ.

```bash
cd site-build
bun install
bun run test && bun run build && bun run lint && bun run design:check
```

A push to `main` runs the same checks, then publishes the site to GitHub Pages.
