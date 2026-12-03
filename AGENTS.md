<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Branch workflow

- Always push work to `main` first, so the owner can review it in deployment.
- Push the same commit to `master` only after the owner has confirmed the
  changes on `main` look right. Never push straight to `master` on your own.
- `main` and `master` track the same code; `master` is the branch that gets
  published. Keep them fast-forwarded to each other rather than diverging.
