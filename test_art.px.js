// Pixel art test file for pxl DSL
pal({
  k: "#0d0f1b", // dark outline
  w: "#ffffff", // white highlight
  b: "#3b5dc9", // knight blue armor
  B: "#1d2e68", // knight dark blue shadow
  y: "#ffd147", // gold visor/trim
  Y: "#b2801e", // gold dark shadow
  r: "#e53b44", // cape red
  R: "#8e1927", // cape dark shadow
  s: "#ffe6c5", // skin tone
  g: "#38b764", // slime green
  G: "#1b6b38"  // slime dark green
})

ramps("kbw", "kRr", "kYy", "kGg")

// 1. Symmetrical Knight Sprite with automatic outline
sprite("knight", { mx: true, outline: "k" }, `
  ....yyyy
  ..yyYYYY
  ..YYYYYY
  ..ssssss
  .ssswsss
  .sssssss
  .YYYYYYY
  .bbBBBBb
  bbbbbbbb
  bbwbbbbb
  .bbBBBbb
  .bb...bb
  .RR...RR
`)

// Red variant with 1 line swap
sprite("knight_red", { base: "knight", swap: { b: "r", B: "R" } })

// 2. Animated bouncy slime
anim("slime", { mx: true, outline: "k", fps: 4 },
  // Frame 1: idle
  `
  ....ggg
  ..ggGGg
  .ggGwGg
  gggkwgg
  gggkkgg
  Ggggggg
  `,
  // Frame 2: squish
  frame(`
  .......
  ..ggGGg
  .ggGwGg
  gggkwgg
  ggggggg
  GGGGGGG
  `),
  // Frame 3: jump
  frame(`
  ...gggg
  ..ggGwG
  .gggkwg
  .gggkkG
  ..GGGGG
  .......
  `)
)

sheet("characters", ["knight*", "slime"])
