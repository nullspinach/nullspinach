// Run with node --test tests.mjs. No network, browser or packages required.
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  advance,
  maze,
  restore,
  fresh,
  route,
  unlocked,
  decode,
  normalize,
  adjacent,
  xy,
} from './src/model.mjs'
import { cases } from './src/cases.mjs'
test('Every cell, terminal, memory and gate can be reached', () => {
  for (let i = 0; i < 5; i++) {
    const m = maze(i)
    assert.equal(new Set([m.start, ...m.stations, m.memory, m.exit]).size, 5)
    for (const dest of [...m.open, ...m.stations, m.memory, m.exit]) {
      let p = m.start
      for (const n of route(m, p, dest)) {
        const [x, y] = xy(p),
          [a, b] = xy(n)
        assert.equal(Math.abs(x - a) + Math.abs(y - b), 1)
        assert(m.open.has(n))
        p = n
      }
      assert.equal(p, dest)
    }
  }
  assert.equal(adjacent(10, 1), -1)
  assert.equal(adjacent(11, -1), -1)
})
test('Two flags per sector, no skipping, completion survives reload', () => {
  const s = fresh()
  for (let i = 0; i < 5; i++) {
    s.pos = maze(i).exit
    assert.equal(advance(s), false)
    s.solved.push(i * 2 + 1)
    assert.equal(unlocked(s), false)
    s.solved.push(i * 2)
    assert(unlocked(s))
    assert(advance(s))
    assert.deepEqual(restore(JSON.stringify(s)), s)
  }
  assert(s.done)
  assert.equal(advance(s), false)
  assert.deepEqual(restore('{bad_save'), fresh())
  assert.deepEqual(restore(JSON.stringify({ ...s, solved: [0, 0] })), fresh())
})
test('Local decoding workbench and case integrity', () => {
  assert.equal(decode('base64', 'aGk='), 'hi')
  assert.equal(decode('hex', '68 69'), 'hi')
  assert.equal(decode('rot13', 'uv'), 'hi')
  assert.equal(decode('reverse', 'ih'), 'hi')
  assert.equal(decode('xor', '69 68', '01'), 'hi')
  assert.throws(() => decode('hex', 'xx'))
  assert.throws(() => decode('xor', 'aa', 'abc'))
  assert.equal(normalize(' NSP{Test} '), 'test')
  assert.equal(new Set(cases.map((a) => a.hash)).size, 10)
  for (const a of cases) {
    assert.equal(a.hints.length, 2)
    assert.match(a.hash, /^[a-f0-9]{64}$/)
  }
})
