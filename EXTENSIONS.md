# Extensions on `claude-pxl`

This tool is based on **[crsolver/claude-pxl](https://github.com/crsolver/claude-pxl)**, licensed under the **MIT License** (`Copyright (c) 2026 crsolver`, see [`LICENSE`](LICENSE)).

To keep upstream core files easy to update without merge conflicts, custom additions live under `src/features/` and are wired through [`src/core/index.ts`](src/core/index.ts).

## Added Features

### `warp` ([`src/features/warp.ts`](src/features/warp.ts))
- **Purpose:** Adds `c.warp(map, fn)` to `Canvas` so every plotted pixel inside `fn()` is transformed by `map(x, y) -> [x, y]` (supports nesting; `clip` tests the moved pixel).
- **Use case:** Lean torsos from the hips, apply squash/bob in idle animations, and shift layered armor/kit parts without redrawing sprites from scratch.
- **Files touched:**
  - `src/features/warp.ts` (implementation via `Canvas.prototype.plot` wrapper + `WeakMap`)
  - `src/core/index.ts` (registers the feature on load)
  - `types/pxl.d.ts` (TypeScript declaration for `.px.ts` / `.px.js` files)
  - `test/core.test.ts` (unit test for `warp` and nested maps)
