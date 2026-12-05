import { Canvas } from "../core/canvas.ts";
import { PxError } from "../core/errors.ts";
import type { Resolved } from "../core/color.ts";

export type WarpMap = (x: number, y: number) => [number, number];

declare module "../core/canvas.ts" {
  interface Canvas {
    /** Run `fn` with every plotted pixel moved by `map(x, y) -> [x, y]`. */
    warp(map: WarpMap, fn: () => void): void;
  }
}

const activeWarp = new WeakMap<Canvas, WarpMap>();
let registered = false;

/** Registers `Canvas.prototype.warp` without modifying `src/core/canvas.ts`. */
export function registerWarp(): void {
  if (registered) return;
  registered = true;

  const origPlot = Canvas.prototype.plot;
  Canvas.prototype.plot = function (this: Canvas, x: number, y: number, c: Resolved): boolean {
    const fn = activeWarp.get(this);
    if (fn) {
      const p = fn(Math.floor(x), Math.floor(y));
      x = p[0];
      y = p[1];
    }
    return origPlot.call(this, x, y, c);
  };

  Canvas.prototype.warp = function (this: Canvas, map: WarpMap, fn: () => void): void {
    if (typeof map !== "function" || typeof fn !== "function") {
      throw new PxError("warp((x, y) => [x, y], () => { ... })");
    }
    const prev = activeWarp.get(this);
    const next: WarpMap = prev
      ? (x, y) => {
          const p = map(x, y);
          return prev(Math.floor(p[0]), Math.floor(p[1]));
        }
      : map;
    activeWarp.set(this, next);
    try {
      fn();
    } finally {
      if (prev) activeWarp.set(this, prev);
      else activeWarp.delete(this);
    }
  };
}
