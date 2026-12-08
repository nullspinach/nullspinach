export const floors = [
  [
    'Relay yard',
    'A distress call came through a dead relay. Find the two fragments of its first transmission.',
    '#aeff6b',
    '#37d9c3',
    'yard',
  ],
  [
    'Cold storage',
    'The relay points to a frozen archive. Somebody put its records back in the wrong order.',
    '#83e1ff',
    '#648afa',
    'snow',
  ],
  [
    'Copper switch',
    'Two operators share a switchboard. Isolate the channel that carried the call.',
    '#ffc05d',
    '#ff7846',
    'embers',
  ],
  [
    'Mirror vault',
    'The archive has a second copy. Compare the two trails and find where the signature changed.',
    '#d4a4ff',
    '#a785fc',
    'rain',
  ],
  [
    'Root chamber',
    'The call was sent by an earlier version of Buddy. Rebuild the final key and bring the signal home.',
    '#daff65',
    '#6ae5d4',
    'stars',
  ],
]
export const xy = (p) => [p % 11, Math.floor(p / 11)]
export const at = (x, y) => x + 11 * y
export const adjacent = (p, d) => {
  const [x, y] = xy(p)
  return (d === 1 && x === 10) ||
    (d === -1 && x === 0) ||
    (d === 11 && y === 10) ||
    (d === -11 && y === 0)
    ? -1
    : p + d
}
export function route(m, from, to) {
  if (!m.open.has(from) || !m.open.has(to)) return null
  const queue = [from],
    via = new Map([[from, null]])
  for (const p of queue) {
    if (p === to) {
      const result = []
      for (let n = p; n !== from; n = via.get(n)) result.unshift(n)
      return result
    }
    for (const d of [-11, 1, 11, -1]) {
      const n = adjacent(p, d)
      if (m.open.has(n) && !via.has(n)) {
        via.set(n, p)
        queue.push(n)
      }
    }
  }
  return null
}
export function maze(floor) {
  let seed = [137, 840, 621, 993, 442][floor]
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const start = at(1, 9),
    open = new Set([start]),
    stack = [start]
  while (stack.length) {
    const p = stack.at(-1),
      [x, y] = xy(p)
    const targets = [
      [x + 2, y],
      [x - 2, y],
      [x, y + 2],
      [x, y - 2],
    ].filter(([a, b]) => a > 0 && a < 10 && b > 0 && b < 10 && !open.has(at(a, b)))
    if (!targets.length) {
      stack.pop()
      continue
    }
    const next = at(...targets[Math.floor(rand() * targets.length)])
    open.add((p + next) / 2)
    open.add(next)
    stack.push(next)
  }
  const links = []
  for (let x = 1; x < 10; x++)
    for (let y = 1; y < 10; y++) {
      const p = at(x, y)
      if ((x + y) % 2 && !open.has(p)) links.push(p)
    }
  for (let i = 0; i < 6 - floor; i++) open.add(links.splice(Math.floor(rand() * links.length), 1)[0])
  const locations = [
    [at(3, 3), at(7, 9), at(9, 1)],
    [at(1, 1), at(9, 7), at(7, 1)],
    [at(7, 3), at(9, 9), at(1, 1)],
    [at(3, 1), at(7, 7), at(9, 1)],
    [at(1, 1), at(9, 9), at(9, 1)],
  ][floor]
  return {
    open,
    start,
    memory: [12, 105, 78, 102, 78][floor],
    stations: locations.slice(0, 2),
    exit: locations[2],
    floor,
  }
}
export const fresh = () => ({
  floor: 0,
  pos: maze(0).start,
  solved: [],
  memories: [],
  hints: {},
  moves: 0,
  done: false,
})
export function restore(raw) {
  try {
    const s = JSON.parse(raw)
    if (!Number.isInteger(s.floor) || s.floor < 0 || s.floor >= 5 || !maze(s.floor).open.has(s.pos))
      return fresh()
    if (
      !Array.isArray(s.solved) ||
      new Set(s.solved).size !== s.solved.length ||
      s.solved.some((n) => !Number.isInteger(n) || n < 0 || n >= s.floor * 2 + 2) ||
      Array.from({ length: s.floor * 2 }, (_, i) => i).some((n) => !s.solved.includes(n))
    )
      return fresh()
    if (
      typeof s.done !== 'boolean' ||
      (s.done && s.solved.length !== 10) ||
      !Number.isSafeInteger(s.moves) ||
      s.moves < 0
    )
      return fresh()
    const hints = {}
    for (const [k, v] of Object.entries(s.hints || {}))
      if (/^[0-9]$/.test(k) && [1, 2].includes(v)) hints[k] = v
    const memories = Array.isArray(s.memories)
      ? [...new Set(s.memories.filter((i) => Number.isInteger(i) && i >= 0 && i <= s.floor))]
      : []
    return { ...s, hints, memories }
  } catch {
    return fresh()
  }
}
export const unlocked = (s) => s.solved.includes(s.floor * 2) && s.solved.includes(s.floor * 2 + 1)
export function advance(s) {
  if (s.done || !unlocked(s) || s.pos !== maze(s.floor).exit) return false
  if (s.floor === 4) s.done = true
  else {
    s.floor++
    s.pos = maze(s.floor).start
  }
  return true
}
export function normalize(input) {
  const s = input.trim().toLowerCase()
  return /^nsp\{[^{}]+\}$/.test(s) ? s.slice(4, -1).trim() : s
}
export async function digest(answer) {
  const bytes = new TextEncoder().encode(normalize(answer))
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('')
}
export function decode(op, text, key = '') {
  if (op === 'reverse') return [...text].reverse().join('')
  if (op === 'rot13')
    return text.replace(/[a-z]/gi, (c) =>
      String.fromCharCode((c <= 'Z' ? 65 : 97) + ((c.charCodeAt(0) - (c <= 'Z' ? 65 : 97) + 13) % 26)),
    )
  if (op === 'base64') return atob(text.trim())
  const hex = text.replace(/\s/g, '')
  if (!/^(?:[\da-f]{2})+$/i.test(hex)) throw Error('Use pairs of hexadecimal digits.')
  if (op === 'xor' && !/^[a-f0-9]{2}$/i.test(key)) throw Error('Enter a two-digit hex key.')
  return hex
    .match(/../g)
    .map((h) => String.fromCharCode(parseInt(h, 16) ^ (op === 'xor' ? parseInt(key, 16) : 0)))
    .join('')
}
