# Tasks — claude-pxl

Working backlog. One line per task, no owners, no dates. Move items to **Done** with the
commit that closed them; keep this file under 100 lines.

## Now

- [ ] Document op coverage gaps: compare `OPS` in `src/core/canvas.ts` against
  `reference.md` and close every missing row.
- [ ] Add a `--verify` flag to `pxl build` for CI: build all assets, exit non-zero on any
  asset error, still write healthy output.
- [ ] Cover `src/node/server.ts` state diffing with a test (currently only load/output paths
  are exercised).

## Next

- [ ] Trace brush strokes at sub-op granularity so the viewer shows strokes, not jumps.
- [ ] Sheet packing: optional trimming and duplicate-frame detection.
- [ ] Viewer diff mode: highlight pixels that changed since the previous build.
- [ ] Expand built-in palettes and list them in `reference.md`.
- [ ] Add a worked `.px.ts` example that exercises the typings end to end.

## Later

- [ ] Incremental on-disk build cache for large scene files.
- [ ] Optional custom-op hook, isolated from `canvas.ts`.
- [ ] Single-file HTML export with the trace embedded for offline replay.

## Decisions to make

- [ ] Whether `dist/` should be committed for git-based installs, or always built by
  `prepare`. Current answer: built by `prepare`, never committed.
- [ ] Whether lighting belongs behind a flag in the DSL surface or stays opt-in per asset
  (current: opt-in per asset, no global switch).

## Done

- [x] Live viewer with SSE rebuilds and trace replay.
- [x] Source-located errors with "did you mean" hints and per-asset isolation.
- [x] GIF, sheet JSON, previews, and gallery regeneration script.
- [x] `.px.ts` typings and zero-runtime-dependency packaging.

## Housekeeping

- [ ] Keep every root doc under 200 lines; `DESIGN.md` under 180.
- [ ] Regenerate `docs/gallery` after touching any file in `examples/`.
- [ ] Run `npm run check` before every commit; never commit a red typecheck.
