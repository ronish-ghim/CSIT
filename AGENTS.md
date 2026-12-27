# AGENTS.md — CSIT 8th Semester (ronish-ghim/CSIT)

Personal study-notes repository for B.Sc. CSIT 8th semester (Tribhuvan University): Advanced Database, Cloud Computing, Decision Support System. It is **not** a software project overall — it is course PDFs/PPTs plus one deployable VitePress site.

## The only buildable/deployable project: `docs/`

- VitePress site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main` (and manual dispatch). Base path is `/CSIT/` (repo name) — don't change it without updating `base` in `docs/docs/.vitepress/config.ts`.
- Layout is doubly nested: project root is `docs/`, VitePress source is `docs/docs/`, config is `docs/docs/.vitepress/config.ts`, build output is `docs/docs/.vitepress/dist` (gitignored — never commit it).
- Commands (Node 20, **npm** — there is a stray `pnpm.peerDependencyRules` block in `package.json`; CI uses `npm ci`):
  - `cd docs && npm ci`
  - `npm run dev` / `npm run build` / `npm run serve`
- No tests, lint, or typecheck exist anywhere in the repo. Verify changes with `npm run build` only.
- VitePress is pinned to `1.0.0-alpha.28` with `vitepress-plugin-mermaid`. The `vite.optimizeDeps.include: ['fastdom', 'fastdom/extensions/fastdom-promised.js']` block in the config is load-bearing (mermaid UMD interop) — do not remove it or casually upgrade vitepress.
- `ignoreDeadLinks: true` is set in the config, so dead links do NOT fail the build. Broken links must be caught by eye or by inspecting the built site.
- `docs/resources/` (PDFs, slides, lab files) sits **outside** the VitePress srcDir and is **not** copied into `dist`; only `docs/docs/public/` is. Links to `../resources/...` or `../Unit_*.pdf` in markdown (e.g. `decision-support/resources/pdfs.md`) render but 404 on the deployed site unless the file is in `public/`. Don't "fix" these by guessing paths.

## Canonical vs. legacy copies — do not edit the legacy ones

- **Canonical site:** `docs/docs/**`. Edit content there.
- `Decision_Support_System/docs/` is a stale standalone copy of the same site, kept for reference and **planned for removal**. Its nested `.github/workflows/deploy.yml` never runs (workflows only execute from repo-root `.github/workflows/`). Do not edit, sync, or "fix" anything under `Decision_Support_System/`.
- `Cloud_Computing/` has its own `AGENTS.md` (subdirectory scope) and a standalone `index.html` viewer — neither is part of the VitePress site.
- `Cloud_Computing/AWS-Cloud/` is a cloned upstream AWS course; treat as vendored content, don't restructure.

## Known config drift (do not silently "fix" without checking)

- Decision Support System pages were flattened from `decision-support/units/unit-N` to `decision-support/unit-N` so `config.ts` nav/sidebar (`/decision-support/unit-N`) and `index.md` agree. Any new page under `decision-support/` should use the flat layout. `ignoreDeadLinks` is still set, so verify links by eye or against the build.
- `package.json` declares pnpm config but the repo uses npm.
- `docs/package-lock.json` is the lockfile CI caches against; keep it in sync when adding deps.

## Secrets

- `Cloud_Computing/lab_data/CloudLab.pem` and `docs/resources/labs/lab_data/CloudLab.pem` are the **same committed RSA private key**. Do not open, copy, print, or commit any additional keys/credentials. The key should be considered compromised and rotated; do not reuse it elsewhere.

## Git / deploy

- Remote `origin` = `git@github.com:ronish-ghim/CSIT.git`, branch `main`. Pushing to `main` deploys the site.
- Committing large binaries (PDFs/PPTX) is the norm in this repo; `node_modules/` and `docs/docs/.vitepress/dist/` are gitignored.
- Subdirectory `AGENTS.md` (`Cloud_Computing/AGENTS.md`) still says "not a software project" — true for that folder only; the repo root does deploy a site.
