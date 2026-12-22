// Integer coordinates keep the silhouettes crisp at the native 240 × 120 resolution.
// Reset the random stream every frame so static scenery never flickers.
export function createBrush(c) {
  const W = 240
  let seed = 736
  const r = (n) => {
    seed = (1664525 * seed + 1013904223) >>> 0
    return Math.floor((seed * n) / 4294967296)
  }
  function resetSeed() {
    seed = 736
  }
  function box(x, y, w, h, col) {
    c.fillStyle = col
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  function grad(y, h, ...colors) {
    let g = c.createLinearGradient(0, y, 0, y + h)
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v))
    box(0, y, W, h, g)
  }
  function dot(x, y, rad, col) {
    for (let j = -rad; j <= rad; j++) {
      let a = Math.round(Math.sqrt(rad * rad - j * j))
      box(x - a, y + j, a * 2 + 1, 1, col)
    }
  }
  function glow(x, y, rad, col) {
    let g = c.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, col)
    g.addColorStop(1, col.slice(0, 7) + '00')
    box(x - rad, y - rad, rad * 2, rad * 2, g)
  }
  function line(x, y, a, b, col, w = 1) {
    let n = Math.max(Math.abs(x - a), Math.abs(y - b), 1)
    for (let i = 0; i <= n; i++) box(x + ((a - x) * i) / n, y + ((b - y) * i) / n, w, w, col)
  }
  function star(x, y, col) {
    box(x - 1, y, 3, 1, col)
    box(x, y - 2, 1, 5, col)
  }
  function stars(n, h) {
    for (let i = 0; i < n; i++) {
      let x = r(W),
        y = r(h)
      if (i % 19 === 0) star(x, y, '#fffacf')
      else box(x, y, 1, 1, ['#fff8ba', '#ffffff6a', '#ffefce90'][r(3)])
    }
  }
  function mountain(base, amp, color) {
    let y = 0
    for (let x = 0; x < W; x++) {
      y += r(3) - 1
      let h = Math.round(
        base -
          amp * (0.45 * Math.cos(x * 0.06) + 0.29 * Math.sin(x * 0.16) + 0.26 * Math.sin(x * 0.03)) +
          y * 0.3,
      )
      box(x, h, 1, 80, color)
    }
  }
  function audience(y, rad, col) {
    for (let x = -3; x < W + 10; x += rad * 3 + r(5)) {
      let j = y + r(7)
      dot(x, j, rad, '#ed9ca8')
      dot(x, j + 1, rad, col)
      box(x - rad + 1, j, rad * 2 - 1, rad + 5, col)
      dot(x, j + rad * 3, rad * 2, col)
    }
  }

  return { resetSeed, box, grad, dot, glow, line, star, stars, mountain, audience, r, W }
}
