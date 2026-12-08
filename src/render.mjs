import { sprite } from './buddy.mjs'
import { xy, at, floors, unlocked } from './model.mjs'

const W = 46,
  H = 23
const iso = (x, y) => [(x - y) * W, (x + y - 10) * H]
const point = (p) => iso(...xy(p))
const diamond = (x, y, w = W, h = H) => [
  [x, y - h],
  [x + w, y],
  [x, y + h],
  [x - w, y],
]
function poly(c, points, fill, stroke, width = 1) {
  c.beginPath()
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  if (fill) {
    c.closePath()
    c.fillStyle = fill
    c.fill()
  }
  if (stroke) {
    c.strokeStyle = stroke
    c.lineWidth = width
    c.stroke()
  }
}
function path(c, a, b, color, w = 1) {
  poly(c, [a, b], null, color, w)
}
function glow(c, x, y, r, color, alpha = 1) {
  c.save()
  c.globalAlpha *= alpha
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(1, color + '00')
  c.fillStyle = g
  c.fillRect(x - r, y - r, 2 * r, 2 * r)
  c.restore()
}
function block(c, x, y, w, h, z, colors, edge) {
  const [top, left, right] = colors
  poly(
    c,
    [
      [x - w, y - z],
      [x, y + h - z],
      [x, y + h],
      [x - w, y],
    ],
    left,
  )
  poly(
    c,
    [
      [x + w, y - z],
      [x, y + h - z],
      [x, y + h],
      [x + w, y],
    ],
    right,
  )
  poly(c, diamond(x, y - z, w, h), top, edge)
}
const palette = {
  x: '#031211',
  f: '#06151b',
  g: '#46cf59',
  G: '#168452',
  l: '#bdff65',
  c: '#39727a',
  d: '#19394a',
  e: '#feffe5',
  E: '#ffffff',
}
export function buddy(c, x, y, k, t, walking = false, win = false, left = false) {
  c.save()
  const bob = walking ? Math.abs(Math.sin(t * 12)) * 3 : Math.sin(t * 3) * 0.65
  c.translate(Math.round(x), Math.round(y))
  c.scale(left ? -k : k, k)
  c.fillStyle = '#050d14'
  for (let foot of [-1, 1]) {
    const offset = walking ? Math.sin(t * 12) * foot * 2 : 0
    c.fillRect(foot * 5 - 3 + offset, -4 - Math.max(0, -offset), 6, 4)
  }
  c.translate(-12, -26 - bob - (win ? Math.abs(Math.sin(6 * t)) * 6 : 0))
  for (let r = 0; r < 24; r++)
    for (let j = 0; j < 24; j++) {
      const key = sprite[r][j]
      if (key === '.') continue
      const eye = key === 'E' || key === 'e'
      c.fillStyle = eye && (t % 4.6 > 4.43 || win) && r !== 14 ? palette.f : palette[key]
      c.fillRect(j + (r < 8 ? Math.round((Math.sin(t * 3) * (8 - r)) / 12) : 0), r, 1.012, 1.012)
    }
  for (let side of [-1, 1]) {
    c.fillStyle = palette.x
    c.fillRect(10 + side * 10, win ? 12 : 19, 5, 5)
    c.fillStyle = palette.g
    c.fillRect(11 + side * 10, win ? 12 : 19, 3, 3)
  }
  c.restore()
}
function terrain(m) {
  const [, , acid, light] = floors[m.floor]
  const el = document.createElement('canvas')
  el.width = 2400
  el.height = 1560
  const c = el.getContext('2d')
  c.scale(2, 2)
  c.translate(600, 390)
  let seed = 1756 + m.floor
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const walls = [
    ['#244345', '#142c32', '#0a1f28'],
    ['#33495a', '#1d3245', '#0b192a'],
    ['#59443b', '#352c2b', '#211c21'],
    ['#463951', '#30263b', '#1f1b2b'],
    ['#3b503c', '#1a322b', '#102426'],
  ][m.floor]
  const floorColor = ['#102327', '#14232f', '#2b2220', '#221e31', '#162a22'][m.floor]
  for (let j = 0; j < 5; j++)
    block(
      c,
      0,
      67 - 9 * j,
      506 + j * 2,
      253 + j,
      10,
      ['#0c161b', '#0e2228', '#091419'],
      j === 2 ? light + '70' : '#223036',
    )
  for (let side of [-1, 1])
    for (let i = 0; i < 98; i++) {
      const x = side * (i * 5 + 8),
        y = 256 - Math.abs(x) / 2
      path(c, [x, y], [x, y + 12 + rand() * 33], rand() > 0.73 ? light + '82' : '#31464e', rand() + 0.5)
    }
  for (let i = 0; i < 11; i++)
    for (let j = 0; j < 11; j++) {
      const [x, y] = iso(i, j)
      block(c, x, y + 13, W, H, 13, [floorColor, '#142c2d', '#09181d'], light + '38')
      poly(c, diamond(x, y, 39, 19.5), null, '#66828223')
      for (const d of [1, 11]) {
        const p = at(i, j)
        if (!m.open.has(p) || !m.open.has(p + d)) continue
        const [u, v] = point(p + d)
        path(c, [x, y], [u, v], light + '28', 2)
        path(
          c,
          [(x + u) / 2 - 2, (v + y) / 2 + 1],
          [(x + u) / 2 + 2, (v + y) / 2 - 1],
          light + 'bb',
          1.4,
        )
      }
    }
  for (let layer = 0; layer <= 20; layer++)
    for (let i = 0; i <= 10; i++) {
      const j = layer - i
      if (j < 0 || j > 10 || m.open.has(at(i, j))) continue
      const [x, y] = iso(i, j),
        outer = i === 0 || j === 0,
        front = i === 10 || j === 10
      const z = outer ? 25 + Math.floor(rand() * 4) * 8 : front ? 12 : 19 + Math.floor(rand() * 3) * 5
      block(c, x, y + 2, 45, 22.5, z, walls, light + '47')
      const v = y - z + 2
      block(c, x, v, 41, 20.5, 3, [walls[0], '#0f2025', '#07191d'], light + '44')
      poly(c, diamond(x, v - 3, 36, 18), null, '#0616199c', 1)
      for (const side of [-1, 1]) {
        path(c, [x + side * 6, v + 20], [x + side * 40, v + 3], light + '5a', 1.6)
        path(c, [x + side * 38, v + 6], [x + side * 38, y + 4], '#09161b', 2)
        if (rand() > 0.68) {
          path(c, [x + side * 15, v + 18], [x + side * 29, v + 11], light, 2)
          glow(c, x + side * 20, v + 14, 15, light, 0.22)
        }
      }
      if (rand() > 0.53) {
        for (let u = -3; u <= 3; u++)
          path(c, [x - 12 + u * 4, v - 9 - u * 2], [x + 12 + u * 4, v + 3 - u * 2], '#091c22', 2)
      } else {
        for (const side of [-1, 1])
          path(c, [x + side * 17, v - 12], [x + side * 26, v - 7.5], light + '70', 1.2)
        if (rand() > 0.65) poly(c, diamond(x, v - 3, 6, 3), null, light + '8f')
      }
      if (outer && !front && (i + j === 3 || i + j === 8 || i + j === 0)) {
        const h = i + j === 0 ? 40 : 26
        block(c, x, v, 19, 9.5, h, [walls[0], '#15282d', '#071518'], light + '72')
        for (let b = 0; b < 3; b++) block(c, x, v - h + b * 6, 20, 10, 2, [walls[0], light, '#357073'])
        path(c, [x, v - h], [x, v - h - 17], gray, 2)
        glow(c, x, v - h - 17, 11, '#ff8563', 0.55)
        c.fillStyle = '#ff9269'
        c.fillRect(x - 1.5, v - h - 19, 3, 4)
      }
      if (m.floor === 1) poly(c, diamond(x, v - 4, 36, 18), '#afdff524')
      if (m.floor === 4 && rand() > 0.54)
        for (let u = 0; u < 8; u++) {
          const px = x - 12 + rand() * 24,
            py = v - 5 + rand() * 5
          path(c, [px, py], [px + rand() * 10 - 5, py - 4 - rand() * 10], acid + '94', 1.6)
        }
    }
  return el
}
const gray = '#8da3a0'
function marker(c, x, y, color, label, t, exit, done, occupied) {
  c.save()
  c.translate(x, y)
  glow(c, 0, -20, 69, color, 0.26)
  poly(c, diamond(0, 0, 41, 20), color + '30', color, 1.7)
  if (exit) {
    for (let a = 0; a < 3; a++) {
      const w = 28 - a * 6
      poly(
        c,
        [
          [-w, 2],
          [-w, -43],
          [0, -57],
          [w, -43],
          [w, 2],
        ],
        null,
        color + 'ad',
        2.5,
      )
    }
    for (let j = -3; j < 4; j++) path(c, [j * 6, -40], [j * 6, 0], color + '70', 2)
  } else {
    block(c, 0, 1, 25, 12.5, 10, ['#203a3c', '#132025', '#081e22'], color)
    block(c, 0, -10, 17, 8.5, 5, [color, '#294749', '#0c2629'])
    const v = -35 + 3 * sin(t * 2.8 + x)
    glow(c, 0, v, 30, color, 0.26)
    poly(c, diamond(0, v, 11, 15), color + '63', color, 2)
    path(c, [0, v - 15], [0, v + 15], color, 1.8)
  }
  const v = occupied ? -92 : -76
  c.fillStyle = '#060e13'
  c.fillRect(-25, v - 10, 50, 22)
  c.strokeStyle = color
  c.lineWidth = 1.4
  c.strokeRect(-25, v - 10, 50, 22)
  c.fillStyle = color
  c.font = 'bold 15px monospace'
  c.textAlign = 'center'
  c.fillText(done && !exit ? 'OK' : label, 0, v + 6)
  c.restore()
}
const sin = Math.sin
export class View {
  constructor(canvas, face) {
    this.el = canvas
    this.face = face.getContext('2d')
    this.c = canvas.getContext('2d')
    this.zoom = false
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    this.hover = -1
    this.motion = null
    this.lastFace = -1
    this.win = 0
    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(canvas)
    this.resize()
  }
  resize() {
    const el = this.el
    this.dpr = Math.min(devicePixelRatio, 2)
    this.w = el.clientWidth
    this.h = el.clientHeight
    el.width = Math.round(this.w * this.dpr)
    el.height = Math.round(this.h * this.dpr)
  }
  load(m) {
    this.m = m
    this.board = terrain(m)
    this.motion = null
    this.hover = -1
  }
  cell(e) {
    const r = this.el.getBoundingClientRect()
    const x = (e.clientX - r.left - this.ox) / this.scale / W,
      y = (e.clientY - r.top - this.oy) / this.scale / H + 10
    const a = Math.round((y + x) / 2),
      b = Math.round((y - x) / 2)
    return a < 0 || b < 0 || a > 10 || b > 10 ? -1 : at(a, b)
  }
  pick(e) {
    const r = this.el.getBoundingClientRect(),
      x = (e.clientX - r.left - this.ox) / this.scale,
      y = (e.clientY - r.top - this.oy) / this.scale
    for (const p of [...this.m.stations, this.m.exit, this.m.memory]) {
      const [a, b] = point(p)
      if (Math.abs(a - x) < 30 && y < b - 14 && y > b - (p === this.m.memory ? 46 : 94)) return p
    }
    return this.cell(e)
  }
  draw(s, queue, now) {
    const c = this.c,
      w = this.w,
      h = this.h,
      m = this.m
    const t = this.reduce ? 0 : now / 1000,
      [, , acid, light, weather] = floors[m.floor]
    const mobile = w < 580
    let [x, y] = point(s.pos)
    if (this.motion) {
      const [a, b] = point(this.motion.from),
        f = Math.min(1, (now - this.motion.start) / this.motion.ms)
      x = a + (x - a) * f
      y = b + (y - b) * f
      if (f >= 1) this.motion = null
    }
    this.scale =
      Math.min((w - 12) / 1055, (h - (mobile ? 44 : 12)) / 689) *
      (this.zoom ? (mobile ? 2.25 : 1.55) : 1)
    const k = this.scale
    this.ox = w / 2 - (this.zoom ? x * k : 0)
    this.oy = h / 2 + (mobile ? 21 : 12) - (this.zoom ? y * k : 0)
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    c.fillStyle = '#060f14'
    c.fillRect(0, 0, w, h)
    glow(c, w * 0.54, h * 0.38, w * 0.66, light, 0.112)
    c.save()
    c.translate(this.ox, this.oy)
    c.scale(k, k)
    for (let i = -26; i <= 26; i++)
      for (const d of [-1, 1]) {
        path(c, [-1650, i * 65 - 825 * d], [1650, i * 65 + 825 * d], light + '0c', 1)
      }
    for (let i = 0; i < 60; i++) {
      const a = sin(i * 912) * 1060,
        b = sin(i * 77) * 585
      path(c, [a, b - 3], [a, b + 3], light + '42')
      path(c, [a - 3, b], [a + 3, b], light + '42')
    }
    c.drawImage(this.board, -600, -390, 1200, 780)
    if (m.open.has(this.hover)) poly(c, diamond(...point(this.hover), 42, 21), acid + '39', acid, 1.6)
    if (queue.length) {
      c.setLineDash([7, 6])
      c.lineDashOffset = -t * 20
      poly(c, [[x, y], ...queue.map(point)], null, acid, 2.7)
      c.setLineDash([])
    }
    for (const [j, p] of [...m.stations, m.exit].entries()) {
      const done = j === 2 ? unlocked(s) : s.solved.includes(2 * m.floor + j)
      marker(
        c,
        ...point(p),
        j === 2 ? (done ? acid : '#ff976d') : done ? '#77a49d' : acid,
        j === 2 ? 'EXIT' : String(1 + 2 * m.floor + j).padStart(2, '0'),
        t,
        j === 2,
        done,
        p === s.pos,
      )
    }
    if (!s.memories.includes(s.floor)) {
      const [u, v] = point(m.memory),
        dy = v - 20 + sin(t * 2) * 4
      glow(c, u, dy, 38, '#85d9ff', 0.42)
      poly(c, diamond(u, v, 24, 12), null, '#85d9ff', 1.8)
      poly(
        c,
        [
          [u, dy - 17],
          [u + 4, dy - 4],
          [u + 14, dy],
          [u + 4, dy + 4],
          [u, dy + 17],
          [u - 4, dy + 4],
          [u - 14, dy],
          [u - 4, dy - 4],
        ],
        '#b5edff',
      )
    }
    glow(c, x, y - 19, 57, '#a3ff65', 0.2)
    c.fillStyle = '#02090dc9'
    c.beginPath()
    c.ellipse(x, y, 21, 8, 0, 0, Math.PI * 2)
    c.fill()
    const size = mobile ? 2.65 : 2.25
    buddy(c, x, y, size, t, !!this.motion, now < this.win || s.done, this.left)
    if (!m.stations.includes(s.pos) && m.exit !== s.pos) {
      const a = y - 32 * size + sin(t * 3) * 3
      poly(
        c,
        [
          [x - 7, a],
          [x + 7, a],
          [x, a + 7],
        ],
        '#fff',
      )
    }
    c.restore()
    if (!this.reduce)
      for (let i = 0; i < 72; i++) {
        const a = (i * 181.7 + sin(t * 0.64 + i) * 9) % w,
          b =
            (((i * 131.5 + t * (weather === 'rain' ? 146 : weather === 'snow' ? 26 : -9)) % h) + h) % h
        c.fillStyle = light + (i % 4 ? '49' : '99')
        c.fillRect(a, b, weather === 'snow' ? 2 : 1.35, weather === 'rain' ? 12 : 2)
      }
    if (now - this.lastFace > 90 || this.lastFace < 0) {
      this.face.clearRect(0, 0, 96, 96)
      buddy(this.face, 48, 92, 3.28, t, false, now < this.win || s.done)
      this.lastFace = now
    }
  }
}
