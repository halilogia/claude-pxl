# Roadmap — claude-pxl

Direction, not promises. Shipped work is verifiable in `git log`; open items are ordered by
how much they unblock the agent workflow (write → build → look → patch).

## Shipped (v0.1)

- [x] Definition-only DSL: `pal`, `ramps`, `sprite`, `scene`, `anim`, `sheet`, `group`
- [x] Grid sprites with mirroring, auto-outline, palette swap, flips/rotations
- [x] Primitives, gradients, dithering, noise, pixel font, scatter, tilemaps
- [x] Layers with `shade` / `light` blend modes and per-layer PNG export
- [x] Animation frames, strips, JSON tags, GIF output
- [x] Optional lighting, glow, and normal-based relief (`lighting.md`)
- [x] Live viewer with trace replay over SSE
- [x] Source-located errors with suggestions; per-asset fault isolation
- [x] `.px.ts` typings and zero-dependency Node ≥ 22.18 runtime

## Next

- [ ] Richer trace granularity for brush strokes (currently op-level)
- [ ] Sheet atlas trimming and duplicate-frame detection
- [ ] More built-in palettes, documented alongside `reference.md`
- [ ] Viewer: asset diff view between builds (edited vs. re-rendered)
- [ ] CLI: `--verify` mode for CI (build all, fail on any asset error)

## Later

- [ ] Additional export targets (single-file HTML preview, atlas metadata variants)
- [ ] Incremental build cache across runs for large scene files
- [ ] Optional plugin surface for custom ops, without touching `canvas.ts`

## Explicitly out of scope

- A GUI editor. The source file is the editor; the viewer is a replay surface.
- Runtime dependencies in the published package.
- Rasterizing during definition. Build-time rasterization keeps references order-independent.
