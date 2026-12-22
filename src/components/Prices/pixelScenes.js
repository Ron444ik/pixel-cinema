export function games({ box, grad, stars, glow, r, W, line }, t) {
  grad(0, 76, '#281952', '#a5327a', '#ff6256', '#ffc23f')
  stars(88, 34)
  glow(120, 46, 64, '#ffd231cd')
  for (let y = -30; y <= 30; y++) {
    let a = Math.round(Math.sqrt(900 - y * y))
    if (y < -3 || y % 4 !== 0) box(120 - a, 44 + y, 2 * a, 1, y < 0 ? '#fff792' : '#ffde52')
  }
  for (let i = 0; i < 39; i++) box(r(W), 23 + r(36), 3 + r(28), 1, '#ffb35177')
  for (let layer = 0; layer < 3; layer++) {
    let x = 0
    while (x < 240) {
      let w = 4 + r(11),
        y = Math.round(59 + layer * 7 - Math.abs(120 - x) * 0.32 - r(17))
      if (Math.abs(x - 120) < 29) y += 15
      let color = ['#b74258', '#582853', '#1e163c'][layer]
      box(x, y, w, 80, color)
      box(x + 2, y - 2, w - 4, 3, color)
      if (r(2)) {
        box(x + 3, y - 8, 1, 9, color)
        box(x + 3, y - 9, 1, 1, '#ffce95')
      }
      if (layer > 0) box(x < 120 ? x + w - 1 : x, y, 1, 75 - y, '#ff6759')
      for (let yy = y + 2; yy < 74; yy += 3)
        for (let xx = x + 1; xx < x + w - 1; xx += 3)
          if (r(3)) {
            const width = 1 + r(2),
              color = ['#ff9f36', '#ff6841', '#ffe078', '#8752b7'][r(4)]
            const blink = (xx * 7 + yy * 13) % 29 === 0 && Math.sin(t * 1.9 + xx + yy) < 0
            if (!blink) box(xx, yy, width, 1, color)
          }
      x += w
    }
  }
  grad(70, 50, '#dc5b47', '#492352', '#1c1534', '#141225')
  for (let j = 0; j < 50; j++) {
    let dx = 6 + j * 2.93
    for (let s of [-1, 1]) {
      box(120 + s * dx, 70 + j, 6, 1, (j + 7 - ((t * 12) % 7)) % 7 < 4 ? '#ffac3d' : '#ff5048')
      box(120 + s * (dx + 8), 70 + j, 22, 1, '#241431')
      if ((j + 19 - ((t * 23) % 19)) % 19 < 10) box(120 + s * j * 0.92, 70 + j, 1 + j * 0.07, 1, '#ffbc89')
    }
  }
  for (let s of [-1, 1]) {
    line(120 + s * 10, 70, 120 + s * 119, 83, '#070f25', 3)
    line(120 + s * 10, 70, 120 + s * 119, 82, '#ffdb75')
    for (let j = 0; j < 4; j++) {
      let x = 120 + s * [25, 45, 76, 106][j],
        y = [56, 45, 30, 8][j]
      line(x, 73 + j * 4, x, y, '#120e28', 2)
      line(x, y, x - s * (5 + 3 * j), y - 4, '#120e28', 2)
      box(x - s * (5 + 3 * j) - 3, y - 4, 7, 2, '#fff8c3')
      glow(x - s * (5 + 3 * j), y, 10, '#ffac3666')
    }
  }
  function car(x, y, size, paint, lite) {
    let rect = (a, b, w, h, k) => box(x + a * size, y + b * size, w * size, h * size, k)
    glow(x, y + 5, 23 * size, paint + '88')
    rect(-21, 6, 43, 2, '#100d21')
    rect(-18, -3, 37, 9, '#0e0b1a')
    rect(-16, -6, 33, 12, paint)
    rect(-13, -8, 27, 4, paint)
    rect(-11, -10, 23, 3, lite)
    rect(-10, -9, 21, 5, '#341a38')
    rect(-8, -8, 17, 2, '#7c3753')
    rect(-17, -7, 4, 2, paint)
    rect(14, -7, 4, 2, paint)
    rect(-18, -4, 37, 2, lite)
    rect(-17, -2, 35, 5, '#201025')
    rect(-16, 3, 33, 2, paint)
    rect(-13, 5, 27, 2, '#100b20')
    for (let a of [-15, 7]) {
      rect(a, -1, 9, 2, '#ff3534')
      rect(a + 1, -1, 7, 1, '#fff3c5')
      glow(x + (a + 4) * size, y, (6 + 1.5 * Math.sin(t * 4 + x)) * size, '#ff2200aa')
    }
    rect(-3, 1, 7, 2, '#ffdf85')
    rect(-12, 5, 4, 1, '#9d87af')
    rect(9, 5, 4, 1, '#9d87af')
  }
  car(146 + 4 * Math.sin(t * 0.85), 81 + 2 * Math.sin(t * 1.4), 0.8, '#339bdb', '#89ecff')
  car(89 + 3 * Math.sin(t * 1.15), 96 + Math.sin(t * 2), 1.65, '#f57012', '#ffdb39')
}

export function night({ box, grad, stars, glow, r, dot, star, mountain, audience }, t) {
  grad(0, 73, '#0d1039', '#26286a', '#4b65b1', '#f88598')
  stars(180, 53)
  glow(140, 30, 48, '#89f3ff99')
  dot(140, 30, 16, '#d8fcff')
  dot(140, 30, 14, '#fffae6')
  for (let i = 0; i < 20; i++) box(130 + r(16), 20 + r(20), r(5), 1, '#c5d9e2aa')
  for (let i = 0; i < 2; i++) {
    const phase = (t + i * 3.4 + 0.6) % 7
    if (phase < 1.45) {
      const x = 65 + i * 49 - phase * 46,
        y = 6 + phase * 22
      for (let j = 0; j < 22; j++) box(x + j, y - j * 0.48, 1, 1, j < 9 ? '#d3f9ff' : '#b6ebff66')
      star(x, y, '#e3ffff')
    }
  }
  mountain(57, 20, '#4f4a92')
  mountain(63, 13, '#262960')
  mountain(70, 10, '#13183e')
  grad(70, 50, '#c989b3', '#415198', '#171438', '#0a1026')
  for (let i = 0; i < 380; i++) {
    let y = r(36)
    box(
      137 + 2 * Math.sin(y * 1.2 + t * 2) + r(16 + y) - 8 - y / 2,
      70 + y,
      1 + r(7),
      1,
      ['#fff3c8aa', '#fffce696', '#89eaff88'][r(3)],
    )
  }
  for (let i = 0; i < 150; i++) box(r(240), 70 + r(34), r(13), 1, '#21144255')
  function pine(x, y, h, col) {
    box(x - 1, y - h, 2, h, col)
    for (let j = 3; j < h; j++) {
      let f = Math.floor((j % 10) * 0.43 + j * 0.12)
      box(x - f, y - h + j, 2 * f + 1, 1, col)
    }
  }
  for (let s of [-1, 1])
    for (let j = 0; j < 75; j++) {
      let x = s === 1 ? 239 - j : j,
        y = 90 - Math.floor(j * 0.25)
      box(x, y, 1, 28, '#080e27')
      if (j % 4 === 0) pine(x, y, Math.round((75 - j) * 0.5) + r(16), '#0d1132')
    }
  for (let x of [12, 222, 230, 24]) pine(x, 95, 74 - r(20), '#080920')
  box(58, 60, 26, 14, '#23152c')
  box(59, 65, 26, 8, '#5e3039')
  for (let j = 0; j < 12; j++) {
    box(53 + j, 63 - j, 36 - 2 * j, 1, '#160e28')
    box(53 + j, 63 - j, 2, 1, '#ffcd95')
  }
  for (let x of [61, 69, 78]) {
    box(x, 65, 4, 5, '#ffd675')
    glow(x, 67, 13 + 2 * Math.sin(t * 2 + x), '#ffad3d80')
    for (let i = 0; i < 6; i++) box(x + r(3) + Math.sin(i + t * 2), 76 + r(10), 3, 1, '#ffb96599')
  }
  for (let i = 0; i < 15; i++)
    for (let s of [0, 1]) {
      let x = i * 2
      box(s ? 239 - x : x, 0, 2, 112 - i * 3, i % 4 < 2 ? '#481630' : '#631c35')
      box(s ? 239 - x : x, 0, 1, 100 - i * 4, '#9b3150')
    }
  box(0, 105, 240, 15, '#160c1c')
  audience(97, 5, '#1c1224')
  audience(109, 8, '#0b0916')
}

export function karaoke({ box, grad, glow, r, dot, star, line, audience }, t) {
  grad(0, 120, '#200e3a', '#722796', '#ed4584', '#ffaf4c', '#230b35')
  for (let x = 8; x < 240; x += 14) {
    box(x, 0, 1, 85, '#ffc8f11a')
    box(x + 2, 0, 2, 76, '#16072826')
  }
  for (let [x, dx, col] of [
    [17, 105, '#ffc44c64'],
    [53, 20, '#5ae9ff77'],
    [92, -55, '#ffc05780'],
    [148, 55, '#ffd96380'],
    [187, -20, '#55f6ff77'],
    [223, -105, '#ffca5f77'],
  ]) {
    for (let j = 0; j < 88; j++)
      box(x + ((dx + 24 * Math.sin(t * 1.2 + x)) * j) / 90 - j * 0.18, 6 + j, 4 + j * 0.38, 1, col)
    box(x - 2, 0, 9, 6, '#190b2b')
    box(x, 6, 6, 2, '#fff3be')
    glow(x + 2, 6, 18, '#ffca6eb5')
  }
  box(119, 0, 2, 25, '#140f29')
  dot(120, 28, 16, '#241441')
  for (let x = -15; x <= 15; x += 3)
    for (let y = -15; y <= 15; y += 3)
      if (x * x + y * y < 242)
        box(
          120 + x,
          28 + y,
          2,
          2,
          ['#ffffe7', '#ffcca7', '#8389f5', '#fb84ca', '#88e4ff'][
            (Math.floor((x + 15) / 3 + t * 4) + r(3)) % 5
          ],
        )
  for (let i = 0; i < 95; i++)
    box(
      r(240) + 4 * Math.sin(i + t * 1.7),
      (r(80) + t * (6 + (i % 6))) % 85,
      1 + r(2),
      2,
      ['#ffdf60', '#afffea', '#ff4e94'][r(3)],
    )
  star(113 + 5 * Math.sin(t * 2), 18, 'white')
  star(128 + 4 * Math.sin(t * 2), 35, 'white')
  box(0, 88, 240, 32, '#291233')
  for (let s of [-1, 1]) {
    let x = 120 + s * 25,
      d = '#190d27'
    dot(x, 56, 7, '#ffba71')
    dot(x, 57, 7, d)
    box(x - 3, 60, 7, 8, d)
    box(x - 7, 65, 15, 26, d)
    if (s < 0) box(x - 8, 56, 6, 17, d)
    line(x + s * 4, 66, x + s * 17, 52, d, 5)
    line(x + s * 17, 52, x + s * 20, 36, d, 4)
    dot(x + s * 20 + 1, 36, 3, d)
    line(x - s * 4, 66, x - s * 11, 73, d, 5)
    line(x - s * 11, 73, x - s * 14, 62, d, 4)
    line(x - s * 14, 62, x - s * 10, 57, d, 2)
    dot(x - s * 10 + 1, 57, 2, d)
  }
  audience(93, 5, '#240e29')
  audience(107, 8, '#10091c')
  for (let x of [16, 49, 62, 143, 179, 202, 231]) {
    line(x, 101, x - 6, 82, '#160d25', 4)
    dot(x - 5, 81, 3, '#160d25')
  }
}

export function cinema({ resetSeed, box, grad, dot, line, stars, glow, r, audience }, t) {
  grad(0, 120, '#1b0b22', '#690e2b', '#11091e')

  box(40, 9, 160, 85, '#140d20')
  box(43, 12, 154, 78, '#ffcf93')
  const frame = Math.floor(t / 4) % 2
  const slide = t % 4
  if (frame === 0) {
    // A balloon crossing the sunlit valley
    grad(13, 76, '#402457', '#ff7051', '#ffdc79')
    dot(147, 43, 17, '#fff594')
    glow(147, 43, 34, '#ffed7755')
    for (let i = 0; i < 32; i++) box(44 + ((r(125) + t * 2) % 125), 22 + r(37), 4 + r(22), 1, '#ffd38868')
    for (let j = 0; j < 3; j++)
      for (let x = 44; x < 196; x++) {
        const y = 57 + j * 11 + 7 * Math.sin(x * 0.07 + j) + 3 * Math.cos(x * 0.17 - j)
        box(x, y, 1, 90 - Math.round(y), ['#bb5154', '#743053', '#382245'][j])
      }
    const bx = 86 + slide * 6,
      by = 37 + Math.sin(t * 1.7) * 3
    dot(bx, by, 12, '#90233c')
    for (let i = -11; i < 12; i++) {
      const width = Math.round(Math.sqrt(144 - i * i))
      box(bx - width, by + i, width * 2, 1, '#fd4c23')
      box(bx - width * 0.48, by + i, width * 0.96, 1, '#ffe37d')
    }
    line(bx - 6, by + 10, bx - 3, by + 18, '#452438')
    line(bx + 6, by + 10, bx + 3, by + 18, '#452438')
    box(bx - 3, by + 17, 7, 5, '#43203b')
  } else {
    grad(13, 76, '#170b38', '#2f2370', '#d06582')
    stars(160, 80)
    dot(142, 45, 18, '#ff8d65')
    dot(137, 42, 15, '#ffc578')
    for (let j = 0; j < 3; j++) line(113, 55 + j, 173, 32 + j, '#ffded2')
    const x = 60 + slide * 27,
      y = 73 - slide * 12
    line(x - 12, y + 8, x, y, '#ffab44', 3)
    line(x - 5, y + 3, x + 6, y - 5, '#fc4572', 5)
    line(x - 2, y + 1, x + 11, y - 8, '#fffaea', 4)
    box(x + 4, y - 3, 3, 3, '#4d9ccf')
  }
  resetSeed()
  // Mask the projection to the frame and light the side curtains.
  for (let x = 0; x < 240; x++) {
    const edge = x < 44 || x >= 196
    if (edge) {
      box(x, 0, 1, 94, x % 8 < 4 ? '#54112a' : '#2d0d26')
      if (x % 8 === 2) box(x, 0, 1, 91, '#881c32')
    }
    if (x >= 44 && x < 196) box(x, 0, 1, 13, '#1d1026')
  }
  for (const x of [19, 219]) {
    glow(x, 45, 27, '#fc512b91')
    box(x - 2, 33, 4, 23, '#ff9022')
    box(x - 1, 34, 2, 21, '#fff295')
  }
  for (let y = 0; y < 85; y++) box(120 - y * 0.85, y, y * 1.7, 1, '#ffedac26')
  glow(120, 0, 23, '#fff6b8cc')
  for (let i = 0; i < 70; i++) {
    const y = (r(85) + t * (1 + (i % 3))) % 85
    box(120 + ((r(140) - 70) * y) / 85 + Math.sin(t + i), y, 1, 1, '#fffddaab')
  }
  box(0, 91, 240, 29, '#1b0e22')
  audience(90, 5, '#310f25')
  audience(103, 7, '#160c21')
  for (let x = -7; x < 251; x += 26) {
    box(x + 3, 108, 20, 12, '#b13443')
    box(x + 1, 111, 24, 9, '#86233c')
    box(x + 3, 113, 20, 7, '#531432')
  }
}

export function party({ box, grad, dot, line, glow, r, stars, star }, t) {
  grad(0, 120, '#21144a', '#7e2869', '#ec635f', '#372036')
  stars(95, 65)
  for (const [x, y, color, delay] of [
    [72, 33, '#ffce46', 0],
    [169, 28, '#ff8ec2', 1.7],
    [124, 18, '#82ecff', 2.8],
  ]) {
    const age = (t + delay + 0.8) % 4
    if (age < 1.7) {
      const d = 25 * (1 - Math.exp(-age * 2.3))
      for (let i = 0; i < 21; i++) {
        const a = i * 2.4,
          dx = Math.cos(a) * d,
          dy = Math.sin(a) * d
        const k = 7 * age * age
        line(x + dx * 0.82, y + dy * 0.82 + k, x + dx, y + dy + k, color)
        if (i % 4 === 0) box(x + dx, y + dy + k, 2, 2, '#fff5c0')
      }
      glow(x, y, 16, color + '55')
    } else if (age > 3.25) {
      const h = y + (4 - age) * 92
      line(x, h, x, h + 15, color)
      star(x, h, '#fffac9')
    }
  }
  for (let i = 0; i < 105; i++)
    box(
      r(240) + Math.sin(i + t) * 4,
      (r(100) + t * (5 + (i % 5))) % 105,
      2,
      1 + (i % 3),
      ['#ffdd34', '#fd7199', '#95eaff'][i % 3],
    )
  for (const side of [-1, 1])
    for (let j = 0; j < 4; j++) {
      const x = 120 + side * (70 + j * 13) + Math.sin(t + j) * 3,
        y = [59, 31, 69, 42][j] + Math.cos(t * 1.4 + j) * 4
      const col = ['#ff406b', '#ffba19', '#7534ac', '#44c7dd'][j]
      line(x, y + 10, x + side * 7, 108, '#ffddb08c')
      for (let k = -16; k <= 16; k++) {
        const w = Math.sqrt(256 - k * k) * 0.8
        box(x - w, y + k, w * 2, 1, col)
        box(x + w * 0.55, y + k, w * 0.45, 1, '#5e102b4a')
      }
      box(x - 7, y - 8, 3, 7, '#fff4c5b0')
      box(x - 5, y - 10, 4, 3, '#ffffffba')
      box(x - 2, y + 16, 4, 3, col)
    }
  grad(97, 23, '#692039', '#211128')
  glow(120, 78, 64, '#ffb42b88')
  box(72, 100, 97, 5, '#e78149')
  box(77, 105, 87, 3, '#7a3047')
  for (const [x, y, w] of [
    [80, 78, 80],
    [93, 57, 54],
  ]) {
    box(x, y, w, 22, '#b64544')
    box(x, y + 5, w, 9, '#ff9c67')
    box(x, y + 17, w, 3, '#ff654b')
    box(x - 1, y, w + 2, 5, '#fff0ac')
    for (let i = x + 3; i < x + w; i += 8) dot(i, y + 4, 3, '#ffe9ab')
    for (let i = x + 5; i < x + w; i += 9) box(i, y + 12, 3, 2, '#fee07c')
  }
  for (let i = 0; i < 5; i++) {
    const x = 100 + 10 * i,
      y = 42 + (i % 2) * 3
    box(x - 1, y, 4, 15 - (i % 2) * 3, i % 2 ? '#ff5288' : '#46bedd')
    for (let j = 2; j < 12; j += 5) box(x - 1, y + j, 4, 2, '#fff3df')
    glow(x, y - 4, 14 + Math.sin(i + t * 6) * 2, '#ffcc26cd')
    dot(x, y - 4, 3, '#ff980f')
    box(x + Math.sin(t * 6 + i), y - 9, 2, 7, '#fff6b1')
  }
}

export function team({ box, grad, dot, glow, line, r, stars }, t) {
  grad(0, 120, '#151638', '#4d3373', '#dc596c', '#ffa84c', '#4c1b38')
  stars(120, 64)
  for (let layer = 0; layer < 2; layer++) {
    let x = 0
    while (x < 240) {
      const w = 7 + r(16),
        y = 45 + r(30) + layer * 17
      box(x, y, w, 120 - y, layer ? '#1c1834' : '#543056')
      box(x + 2, y - 3, w - 4, 3, '#412848')
      if (w > 13) box(x + 4, y - 15, 1, 12, '#40243c')
      for (let j = y + 3; j < 106; j += 4)
        for (let i = x + 2; i < x + w - 1; i += 4) {
          if (r(3)) box(i, j, 2, 2, ['#ffad49', '#ffdb8c', '#e4726e'][r(3)])
        }
      x += w
    }
  }
  for (let x = 0; x < 240; x += 18) box(x, 79, 2, 40, '#130d27')
  box(0, 79, 240, 3, '#1a0d2c')
  box(0, 79, 240, 1, '#ffa05e')
  for (let k = 0; k < 2; k++) {
    const height = (x) => 5 + 24 * Math.abs(Math.sin(((x + 45 * k) * Math.PI) / 150)) + k * 6
    for (let x = 0; x < 240; x++) box(x, height(x), 1, 2, '#1b1325')
    for (let x = 5 + k * 7; x < 240; x += 16) {
      const y = height(x) + 4
      box(x, y - 3, 1, 4, '#1b1325')
      glow(x, y, 13 + 4 * Math.sin(x + t * 2), '#ffb825aa')
      dot(x, y, 2, '#ffac21')
      box(x - 1, y - 1, 3, 3, Math.sin(t * 2 + x) > 0.1 ? '#fffdeb' : '#ffe17e')
    }
  }
  // Friends on a rooftop, hands raised around the shared table.
  for (const [x, y, longHair, shirt] of [
    [34, 71, true, '#392040'],
    [76, 60, false, '#251533'],
    [119, 72, true, '#1d1730'],
    [163, 59, true, '#351731'],
    [203, 69, false, '#1c142d'],
  ]) {
    const s = x < 120 ? 1 : -1
    const hand = x + s * 22,
      hy = y - 5 + Math.sin(t * 2 + x) * 2
    dot(x, y, 10, '#ff9654')
    dot(x, y + 1, 10, '#120d23')
    box(x - 5, y + 5, 11, 13, '#2d152c')
    dot(x, y + 30, 17, shirt)
    box(x - 17, y + 28, 35, 31, shirt)
    line(x + s * 10, y + 20, hand, hy + 14, shirt, 7)
    line(hand, hy + 14, hand - 1, hy + 1, shirt, 5)
    box(hand, hy - 5, 4, 9, '#ff9a58')
    box(hand - 1, hy - 8, 6, 6, '#ffc245')
    box(hand - 1, hy - 9, 6, 2, '#fff7b4')
    if (longHair) {
      box(x - 10, y, 18, 20, '#130f24')
      dot(x - 1, y + 18, 9, '#130f24')
    }
    line(x - s * 7, y + 14, x - s * 16, y + 23, '#ed805566', 2)
  }
  box(0, 108, 240, 12, '#130e25')
  box(0, 106, 240, 2, '#c26247')
  for (const x of [11, 57, 144, 184, 226]) {
    glow(x, 102, 17, '#ffad2877')
    box(x - 3, 98, 6, 9, '#fb913a')
    box(x - 2, 96, 4, 4, '#fff8bf')
  }
}
