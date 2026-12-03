# Architecture — claude-pxl

`pxl` turns a `.px.js` / `.px.ts` art file into PNGs, sprite sheets, GIFs, and a live
painting viewer. The art file is **data, not drawing code**: it records definitions,
and pixels are produced at build time.

## 1. Layering

```
bin/pxl.js            entry shim -> src/node/cli.ts (or dist/ when installed)
src/core/             pure engine. No Node, no DOM, no I/O.
src/node/             sandbox loader, output writers, encoders, CLI, live server
src/viewer/           browser UI (index.html + app.ts, served type-stripped)
types/pxl.d.ts        globals for editor completion in .px.ts files
scripts/              dist builder + gallery regeneration
test/                 node:test suites, one per subsystem
```

Dependency direction is one-way: `viewer` and `node` may import `core`; `core` imports
nothing outside itself. This keeps the engine portable and testable without a filesystem.

## 2. Core modules

| Module | Responsibility |
| --- | --- |
| `model.ts` | Definition types: `Op`, `Layer`, `AssetDef`, `SheetDef`, `Timeline`, option bags |
| `palette.ts` | Key→color palette, built-in palettes, `ramps()` (dark→light) |
| `canvas.ts` | `Canvas` + the `OPS` table: every drawing primitive and brush |
| `build.ts` | `buildAsset()`: base → items → post (mirror, swap, flip, rot, outline, crop) |
| `image.ts` | `Img` buffer (Uint32 colors), blit/crop/scale, lamps |
| `project.ts` | `Project`: registry of assets/groups/sheets, DSL globals, build cache |
| `trace.ts` | Ordered painting steps for viewer replay |
| `render.ts` | Preview upscaling, ASCII dump, sheet packing + TexturePacker JSON |
| `light.ts`, `glow.ts`, `normals.ts` | Optional lighting pass, bloom, normal-based relief |
| `errors.ts` | `PxError` with `file:line:col`, op path, "did you mean" hints |
| `font.ts`, `util.ts` | Pixel font, grid parsing, seeded RNG, Bayer dither, regions |

## 3. Build flow

1. `loadProject()` runs the art file inside a `node:vm` context. Every DSL global
   (`pal`, `sprite`, `scene`, `anim`, `sheet`, …) records a definition with its source
   location. Nothing is rasterized yet, so references between assets are
   order-independent.
2. `Project.image(name)` resolves an asset: `base` → body items (grids, ops, functions,
   layers) → post-processing. Results are cached by name.
3. `buildAsset()` optionally attaches a `Trace` — one entry per paint op — and a
   `Timeline` for animated assets.
4. `writeOutputs()` emits `out/sprites`, `out/scenes`, `out/anims`, `out/sheets` plus
   `_preview/*.png`. A failing asset is reported and skipped; the rest still build.

## 4. Live viewer

`serve()` watches the art file, rebuilds on save, and pushes a JSON state snapshot over
Server-Sent Events. Each asset carries its trace, palette, size, and change flags
(`changed`, `edited`, and its own source diff). The browser re-runs the trace step by
step, so an edit replays as painting rather than appearing instantly. The viewer imports
the same core modules from `/core/*` — no bundle step.

## 5. Invariants

- **Core purity.** No `node:` or `document` imports in `src/core/`.
- **No runtime dependencies.** Encoders and the server are hand-written.
- **Determinism.** All randomness flows through seeded `rng()` / `hash()`.
- **Locatable errors.** Every failure carries a source location and an asset/layer path.
- **Fault isolation.** One broken asset never blocks the others.
- **One concern per module.** Grow a module only along its own axis (more ops, more
  formats); split before adding a second responsibility.

## 6. Testing

`npm run check` = `tsc` + `node --test` over `test/**/*.test.ts`. Tests exercise the core
in isolation (no server), plus node-level load/output paths via fixtures in `test/helpers.ts`.
