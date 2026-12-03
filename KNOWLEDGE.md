# Knowledge — claude-pxl

Hard-won facts about the engine, its build model, and the agent workflow. Add here when a
bug teaches something the code does not say out loud.

## Build model

- **Definitions are lazy.** The art file only records ops. Calling `sprite()` twice with the
  same name replaces the definition; references resolve at build time, so declaration order
  never matters.
- **`base` composes, it does not copy pixels first.** A deriving asset re-renders the base,
  then applies its own items and post-processing. `swap` runs after the base is drawn.
- **Post-processing order** is mirror → swap → flip → rotation → outline → crop. An outline
  added before mirroring would land in the wrong place, which is why it is fixed here.
- **One asset, one cache entry.** `Project.image(name)` memoizes per asset. Editing an
  asset invalidates only its own fingerprint and its dependents in the viewer state.

## Errors and debugging

- `PxError` carries `loc` as `file:line:col`. The location is recovered from the V8 stack
  by scanning frames that point into the art file — not from the DSL call itself.
- When a key is unknown, `didYouMean()` suggests the nearest palette key. The suggestion
  list is the palette, not the whole alphabet.
- In `build`, errors are per-asset: `writeOutputs()` returns `{ lines, errors }` and the CLI
  exits `1` while still writing every healthy asset. Use this for CI truth.
- `pxl ascii <file> <name>` prints palette keys with x/y rulers. It is cheaper and more
  precise than reading a PNG when fixing a single pixel.

## Viewer

- The server type-strips `src/` on the fly (`module.stripTypeScriptTypes`) and serves the
  same core modules to the browser. No bundler, no watcher other than `fs.watchFile`.
- State is pushed over SSE as a full snapshot per build, with per-asset `changed` /
  `edited` flags. Trace steps are replayed in the browser; the server never rasterizes
  for the viewer beyond the normal build.
- The viewer's `--out` is on by default. Pass `--no-out` to watch without touching disk.

## Determinism

- `rng(seed)` and `hash(x, y, seed)` are the only randomness sources. `scatter`, `noise`,
  and random groups must use them so rebuilds are byte-identical.
- Dithering uses a 4×4 Bayer matrix in `util.ts`; blending layers use it for `density`.

## Packaging traps

- Node will not strip types for files inside `node_modules`, so published installs use
  `dist/` from `scripts/build.js`. Keep relative imports with explicit `.ts` extensions —
  the builder rewrites them.
- `package.json` `files` is an allowlist. New top-level assets must be added there or they
  will be missing from the tarball.
- `test/**/*.test.ts` runs under `node --test` with type stripping; do not add a test
  framework dependency.

## Conventions

- Core stays free of `node:` and DOM imports. If a feature needs I/O, put the pure part in
  `core/` and the adapter in `node/`.
- New ops go in `OPS` (`canvas.ts`) and get a signature entry, a `reference.md` line, and a
  test in `test/core.test.ts`. Missing any one of the three is an incomplete op.
