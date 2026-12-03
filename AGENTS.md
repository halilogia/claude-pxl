# AGENTS.md — claude-pxl

Operating contract for any agent working in this repository. Read `SKILL.md` before
drawing, `reference.md` before adding DSL surface, and this file before changing code.

## Project shape

`pxl` is a pixel-art DSL. Art files record definitions; pixels are produced at build time.
`src/core/` is pure (no `node:`, no DOM). `src/node/` owns I/O, CLI, encoders, server.
`src/viewer/` is the browser replay UI. Never import upward from `core`.

## Before you write

1. Read the file you are changing. Do not rewrite whole modules for a small fix.
2. If adding an op: update `OPS` in `src/core/canvas.ts`, `SIGNATURES` in
   `src/core/project.ts`, `reference.md`, and `test/core.test.ts`. All four, or it is not done.
3. If adding a top-level file that ships, add it to the `files` allowlist in `package.json`.

## Rules

- **No runtime dependencies.** Encoders and the server stay hand-written.
- **No type stripping assumptions.** Relative imports keep explicit `.ts` extensions;
  published installs run `dist/` built by `scripts/build.js`.
- **Errors are locatable.** Throw `PxError` with a source location; never swallow an
  exception. A failing asset must not abort the others.
- **Determinism.** Randomness goes through `rng()` / `hash()`. Rebuilds must be byte-identical.
- **Small files, one responsibility.** Split at ~300–500 lines. Do not append a second
  concern to an existing module.
- **Comments explain why.** Skip narration of obvious code; keep invariants and ordering
  constraints (mirror → swap → flip → rot → outline → crop).
- **Docs stay lean.** Root docs under 200 lines each; `DESIGN.md` under 180.

## Verification

```sh
npm run check                 # tsc + node --test
node bin/pxl.js build examples/shop.px.js --only shark
node scripts/gallery.ts       # only if examples/ changed
```

Visual changes are verified by reading `out/_preview/<name>.png`; exact pixel fixes use
`node bin/pxl.js ascii <file> <name>`. Never claim a render looks right without looking.

## Git

Additive only. Never run `git reset --hard`, `git clean -fd`, `git push --force`, or
`git checkout .`. Commit messages: short imperative subject, no filler.
