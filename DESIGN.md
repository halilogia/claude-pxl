---
name: claude-pxl
version: 1.0.0
theme:
  mode: dark
  palette:
    canvas: "#0e0d13"
    background: "#15131c"
    surface: "#1d1a27"
    surfaceRaised: "#24202f"
    borderSubtle: "#322d40"
    primaryAccent: "#ffb454"
    secondaryAccent: "#6fd3c1"
    textMain: "#e8e4f0"
    textMuted: "#9a93ab"
    success: "#7bd88f"
    danger: "#ff6b7a"
    selection: "#3a3150"
  usage:
    canvas: "image stage, thumbnails behind pixels"
    background: "app shell, inputs"
    surface: "panels, header, timeline"
    surfaceRaised: "buttons, pills, hover rows"
    borderSubtle: "1px dividers and control borders"
    primaryAccent: "logo, active state, playhead, focus"
    secondaryAccent: "secondary status, info"
    danger: "error toast, failed asset dot"
    success: "build ok, changed asset"
typography:
  family:
    mono: "ui-monospace, Cascadia Code, SF Mono, Consolas, monospace"
    sans: "system-ui, -apple-system, Segoe UI, sans-serif"
  sizes:
    micro: 10px
    small: 11px
    body: 13px
    title: 15px
  numbers: tabular-nums
  rules:
    - "Monospace for every identifier: asset names, sizes, step labels, palette keys."
    - "Sans only for prose and control labels."
    - "Base line-height 1.4; never below 1.3 in dense panels."
spacing:
  unit: 4px
  scale: [4, 8, 12, 16, 24, 32]
radii:
  sm: 4px
  md: 8px
  lg: 12px
  pill: 999px
elevation:
  flat: "none — panels are separated by 1px borderSubtle, not shadow"
  overlay: "0 8px 24px rgba(0,0,0,0.45) for the error toast only"
---

# Design Specification — claude-pxl

## 1. Visual Atmosphere & Philosophy

The interface is a **dark workbench**, not a gallery. It should feel like a terminal that
happens to show pictures: dense, quiet, and legible at 13px. The artwork is the only
saturated thing on screen; the chrome recedes into near-black violet.

- **Canvas is sacred.** Pixels sit on `#0e0d13` with no gradients, no glow, no decorative
  frames. The checkerboard means transparency and nothing else.
- **Accent is a signal, not a theme.** Amber marks "active / playing / changed". Teal marks
  informational state. Neither is used for decoration.
- **Flat panels, hairline seams.** Structure comes from `1px #322d40` borders and a two-step
  surface ladder (`#15131c → #1d1a27 → #24202f`), never from drop shadows.
- **Mono means data.** Any string a user could type into a file is monospace.
- **Motion is mechanical.** Step transitions are discrete; the replay should look like a
  plotter drawing, not a fade-in. Only the "new asset" dot animates, and only once.

The mood reference is a pixel-art editor at 2 a.m.: low light, high contrast, no chrome
competing with the sprite.

## 2. Component Guidelines

### App shell
Three columns: asset list (230px), stage (fluid), inspector (290px), with a 44px header.
Panels never scroll as a whole; each column owns its scroll area. Collapse the inspector
before the stage on narrow viewports — the artwork is never the thing that shrinks first.

### Header
`pxl` wordmark in 15px bold mono, amber, 1px tracking. File path in muted mono. Status pills
are `surfaceRaised`, radius `pill`, 11px mono: `ok` in `#7bd88f`, `bad` in `#ff6b7a`, busy in
amber. Toggles are plain checkboxes with muted labels — no custom switches.

### Asset list
Rows are 6px padded, radius `sm`, 32px thumbnail on `canvas` with `image-rendering: pixelated`.
Hover raises to `surfaceRaised`; selection uses `#3a3150` and nothing else. Name in 12px mono,
dimensions in 10px muted. Status is a 7px dot at the right edge — amber for new, red for error,
absent otherwise.

### Stage
The canvas fills the area, crosshair cursor, no border. HUD text (zoom, coordinates) sits
top-left in 11px muted mono with `pointer-events: none`. Panels and toasts float above it only
when they carry an error.

### Timeline
One row, `surface`, 8px vertical padding. Icon buttons are 6px-radius `surfaceRaised` squares
with a `borderSubtle` border; hover turns the border amber. The scrubber is the only native
range input and uses `accent-color` — do not restyle its thumb.

### Error toast
Pinned 16px from the bottom of the stage, radius `md`, background `#2b1720` at 93% opacity,
1px `danger` border, 12px mono text, `pre-wrap`. It is the only element allowed a shadow.
Errors never block interaction with the stage.

### Inspector
Section headings: 10px uppercase mono, 1px tracking, muted, 12px margin. Palette swatches are
22px, radius `sm`, key letter centered in 10px mono with a black text-shadow for contrast
against any swatch color. The step list highlights the current op in amber on `#3a3150`.

## 3. Do's & Don'ts

**Do**
- Keep the stage background at exactly `#0e0d13`; previews must be judged against it.
- Use `tabular-nums` for sizes, step indices, and timings so columns do not jitter.
- Signal state with color **and** a second cue (dot, label, border) — never color alone.
- Use 4px multiples for gaps and padding; 6px is allowed inside dense rows.
- Let long asset names truncate with an ellipsis; never wrap a row.
- Keep focus rings visible and amber; keyboard stepping is a first-class path.

**Don't**
- Don't add gradients, glass, blur, or neon glows to the chrome. One shadow exists: the toast.
- Don't tint the artwork area or place a vignette behind sprites.
- Don't use accent colors for large fills; they are 1px borders, text, and small marks.
- Don't introduce a third typeface, a display font, or letter-spacing on body text.
- Don't animate layout. Only the transient "new asset" dot may animate.
- Don't use pure black or pure white; the palette tops out at `#e8e4f0`.
- Don't round the stage or the columns; radius belongs to controls and swatches only.
