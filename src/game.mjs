import {
  fresh,
  restore,
  maze,
  route,
  advance,
  unlocked,
  floors,
  digest,
  decode,
  adjacent,
  xy,
} from './model.mjs'
import { cases } from './cases.mjs'
import { View, buddy } from './render.mjs'

const $ = (id) => document.getElementById(id)
const pad = (n) => String(n).padStart(2, '0')
const messages = [
  'I left these recordings where the patrol never goes. I hope you still remember my voice.',
  'The archive kept the incident logs. I kept a copy of the rain tapping on the roof.',
  'Someone wired my headset into the switchboard. For six seconds, every phone played the same bass line.',
  'If you find another me, ask him which song was playing. The copy never remembers.',
  'It was Neon Run. You can stop looking for me now. I was the one carrying the signal.',
]
const key = 'nullspinach.ghost-route.v1'
const view = new View($('world'), $('face'))
const modal = $('modal')
let storage = true,
  s = fresh(),
  m,
  queue = [],
  goal = null,
  context,
  sound = false,
  messageTimer
let last = 0,
  held = null,
  revision = 0,
  arrival = null
try {
  s = restore(localStorage.getItem(key))
} catch {
  storage = false
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s))
  } catch {
    storage = false
  }
  $('status').textContent =
    (storage ? 'Saved on this device' : 'Session only · storage unavailable') +
    '  /  ' +
    s.moves +
    ' steps'
}
function note(freq, length = 0.09, wait = 0) {
  if (!sound || !context) return
  const a = context.createOscillator(),
    g = context.createGain(),
    t = context.currentTime + wait
  a.type = 'sine'
  a.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(0.065, t + 0.009)
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  a.connect(g).connect(context.destination)
  a.start(t)
  a.stop(t + length + 0.01)
}
function play(chord) {
  chord.forEach((n, i) => note(n, 0.25, 0.09 * i))
}
$('sound').onclick = async () => {
  try {
    context ??= new AudioContext()
    await context.resume()
    sound = !sound
    $('sound').textContent = sound ? 'Sound on' : 'Sound off'
    $('sound').setAttribute('aria-pressed', String(sound))
    note(660)
  } catch {
    toast('Audio unavailable in this browser.')
  }
}
function toast(t) {
  $('toast').textContent = t
  $('toast').classList.add('show')
  clearTimeout(messageTimer)
  messageTimer = setTimeout(() => $('toast').classList.remove('show'), 2350)
}
function resetTravel() {
  queue = []
  goal = null
  held = null
  arrival = null
}
function load() {
  resetTravel()
  m = maze(s.floor)
  view.load(m)
  view.zoom = false
  setZoom()
  document.documentElement.style.setProperty('--acid', floors[s.floor][2])
  $('place').textContent = floors[s.floor][0]
  $('sector').textContent = 'SECTOR ' + pad(s.floor + 1) + ' / 05'
  update()
  save()
}
function next() {
  return m.stations.find((p, j) => !s.solved.includes(2 * s.floor + j)) ?? m.exit
}
function update() {
  const id = s.floor * 2,
    n = s.solved.length - id
  $('count').textContent = pad(s.solved.length) + ' / 10'
  $('ticks').innerHTML = cases
    .map((_, i) => `<i class="${s.solved.includes(i) ? 'lit' : ''}"></i>`)
    .join('')
  $('transmission').textContent = s.done
    ? 'I can hear my old signal again. You brought me home.'
    : unlocked(s)
      ? 'Both fragments are intact. The exit is open.'
      : floors[s.floor][1]
  $('floorCount').textContent = n + ' / 2'
  $('targets').replaceChildren()
  ;[...m.stations, m.exit].forEach((p, j) => {
    const exit = j === 2,
      done = exit ? unlocked(s) : s.solved.includes(id + j)
    const b = document.createElement('button')
    b.className =
      'target ' +
      (exit && !done ? 'locked' : done && !exit ? 'solved' : '') +
      (goal === p ? ' active' : '')
    const name = exit ? (s.floor === 4 ? 'Return home' : 'Sector gate') : cases[id + j].title
    const status = exit ? (done ? 'Open' : 'Locked') : done ? 'Solved' : cases[id + j].category
    b.innerHTML = `<i>${exit ? '↗' : done ? '✓' : pad(id + j + 1)}</i><span><strong>${name}</strong><small>${status}</small></span><span>›</span>`
    b.onclick = () => (s.done ? (exit ? finish() : review(id + j)) : travel(p))
    $('targets').append(b)
  })
  $('memory').textContent = s.memories.includes(s.floor)
    ? '✦  Replay memory · ' + s.memories.length + '/5'
    : s.done
      ? '✦  Memories found · ' + s.memories.length + '/5'
      : '✦  Trace optional memory'
  $('memory').disabled = s.done && !s.memories.includes(s.floor)
  $('go').textContent = s.done
    ? 'View completion'
    : goal !== null
      ? 'Stop walking'
      : unlocked(s)
        ? s.pos === m.exit
          ? 'Enter gate'
          : 'Walk to exit'
        : s.pos === next()
          ? 'Inspect terminal'
          : 'Walk to ' + cases[id + m.stations.indexOf(next())].title
}
function travel(p) {
  if (s.done) {
    finish()
    return
  }
  if (modal.open) return
  if (p === m.exit && !unlocked(s)) {
    toast('Solve both terminals to unlock this gate.')
    return
  }
  const q = route(m, s.pos, p)
  if (!q) {
    toast('Wall ahead. Choose a dark floor tile.')
    return
  }
  resetTravel()
  queue = q
  goal = p
  update()
  if (!q.length && !view.motion) arrive()
}
function arrive() {
  const dest = goal
  goal = null
  arrival = null
  update()
  if (dest === s.pos && (m.stations.includes(dest) || dest === m.exit || dest === m.memory)) interact()
}
function interact() {
  if (s.done) {
    finish()
    return
  }
  if (view.motion) return
  resetTravel()
  update()
  if (s.pos === m.memory) {
    memory()
    return
  }
  const i = m.stations.indexOf(s.pos)
  if (i !== -1) {
    const id = s.floor * 2 + i
    if (s.solved.includes(id)) review(id)
    else puzzle(id)
  } else if (s.pos === m.exit) {
    if (!unlocked(s)) {
      toast('Two flags are required.')
      return
    }
    if (advance(s)) {
      save()
      play([392, 493, 587, 784])
      if (s.done) {
        update()
        finish()
      } else {
        load()
        toast('Entered ' + floors[s.floor][0])
      }
    }
  } else toast('Stand on a terminal or choose an objective.')
}
function step(p, now) {
  if (!m.open.has(p)) {
    held = null
    return
  }
  const prev = s.pos,
    [x0, y0] = xy(prev),
    [x, y] = xy(p)
  view.left = x - y < x0 - y0
  view.motion = { from: prev, start: now, ms: view.reduce ? 50 : goal !== null ? 117 : 153 }
  s.pos = p
  s.moves++
  save()
  note(119 + 8 * (s.moves % 3), 0.052)
  if (goal === null) update()
}
function frame(now) {
  if (!modal.open && !s.done && !view.motion) {
    if (queue.length) step(queue.shift(), now)
    else if (goal !== null) {
      arrival ??= now
      if (now - arrival > 130) arrive()
    } else if (held !== null) step(adjacent(s.pos, held), now)
  }
  if (now - last >= (view.motion ? 14 : view.reduce ? 130 : 31)) {
    view.draw(s, queue, now)
    last = now
  }
  requestAnimationFrame(frame)
}
function show(label, title, html) {
  $('content').querySelector('audio')?.pause()
  resetTravel()
  revision++
  update()
  $('eyebrow').textContent = label
  $('content').innerHTML = '<h2 id="dialogTitle"></h2>' + html
  $('dialogTitle').textContent = title
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
  $('close').focus({ preventScroll: true })
}
function close() {
  revision++
  modal.close()
  $('world').focus({ preventScroll: true })
  update()
}
$('close').onclick = close
modal.addEventListener('cancel', (e) => {
  e.preventDefault()
  close()
})
function puzzle(id) {
  const a = cases[id]
  show(
    'TERMINAL ' + pad(id + 1) + '   /   ' + a.category,
    a.title,
    `
  <p>${a.question}</p><pre id="evidence"></pre>
  <form id="answerForm" autocomplete="off">
    <label class="micro" for="answer">FLAG  /  WORD OR NSP{WORD}</label>
    <div class="actions"><input id="answer" required maxlength="100" placeholder="Enter answer" spellcheck="false" autocapitalize="off"><button class="primary">Submit</button></div>
    <p id="feedback" role="status"></p>
  </form>
  <details id="bench"><summary>Decoding workbench</summary>
    <textarea id="bytes" rows="2" aria-label="Data to decode" placeholder="Paste bytes or text here" spellcheck="false"></textarea>
    <div class="actions"><select id="method" aria-label="Decoder"><option value="hex">Hex</option><option value="base64">Base64</option><option value="xor">XOR</option><option value="rot13">ROT13</option><option value="reverse">Reverse</option></select>
    <input class="key" id="mask" placeholder="Key" aria-label="XOR key in hex" maxlength="2" hidden>
    <button id="run">Decode</button><button id="reuse" disabled>Reuse</button></div><output id="result"></output>
  </details>
  <button id="hint"></button><p id="hintText" role="status"></p>`,
  )
  const rev = revision
  $('evidence').textContent = a.evidence
  const hints = () => {
    const h = s.hints[id] || 0
    $('hint').textContent = h === 2 ? 'Both hints shown' : 'Reveal hint ' + (h + 1) + ' / 2'
    $('hint').disabled = h === 2
    $('hintText').textContent = a.hints.slice(0, h).join(' ')
  }
  hints()
  $('hint').onclick = () => {
    s.hints[id] = (s.hints[id] || 0) + 1
    hints()
    save()
  }
  $('method').onchange = () => {
    $('mask').hidden = $('method').value !== 'xor'
  }
  $('run').onclick = () => {
    try {
      const v = decode($('method').value, $('bytes').value, $('mask').value)
      $('result').textContent = v
      $('reuse').disabled = !v
    } catch (e) {
      $('result').textContent = e.message
      $('reuse').disabled = true
    }
  }
  $('reuse').onclick = () => {
    $('bytes').value = $('result').textContent
  }
  $('answerForm').onsubmit = async (e) => {
    e.preventDefault()
    let test
    try {
      test = await digest($('answer').value)
    } catch {
      if (rev === revision) $('feedback').textContent = 'Use HTTPS or localhost to check flags.'
      return
    }
    if (rev !== revision || !modal.open) return
    if (test !== a.hash) {
      note(115, 0.25)
      $('feedback').textContent = 'No match. Inspect the evidence or try a hint.'
      $('answer').select()
      return
    }
    if (!s.solved.includes(id)) s.solved.push(id)
    save()
    view.win = performance.now() + 1800
    play([440, 554, 659])
    review(id, true)
  }
  if (matchMedia('(pointer:fine)').matches) $('answer').focus()
}
function review(id, just = false) {
  const a = cases[id]
  show(
    'FLAG ' + pad(id + 1) + '   /   ' + a.category,
    just ? 'Signal recovered' : a.title,
    `<p><strong>${a.title}</strong> · ${s.solved.length} of 10 flags</p><p>${a.debrief}</p>
    <button id="continue" class="primary">${just ? (unlocked(s) ? 'Walk to exit' : 'Next terminal') : 'Back to case log'}</button>`,
  )
  $('continue').onclick = () => {
    if (just) {
      close()
      travel(next())
    } else log()
  }
}
function memory(floor = s.floor) {
  if (!s.memories.includes(floor)) {
    s.memories.push(floor)
    play([660, 880, 990])
    save()
  }
  show(
    'BUDDY / MEMORY ' + pad(floor + 1) + '   ·   ' + s.memories.length + '/5',
    floors[floor][0],
    '<p>“' + messages[floor] + '”</p><button id="resume" class="primary">Back to maze</button>',
  )
  $('resume').onclick = close
}
$('memory').onclick = () => (s.memories.includes(s.floor) ? memory() : travel(m.memory))
function log() {
  show(
    'FIELD RECORD  /  ' + s.solved.length + ' OF 10',
    'Case log',
    '<p>Reopen a solved case or walk to a terminal on this floor.</p><div id="caseLog"></div><div class="actions"><button id="reset">Reset run</button></div>',
  )
  cases.forEach((a, i) => {
    const b = document.createElement('button'),
      solved = s.solved.includes(i)
    b.textContent = pad(i + 1) + '  /  ' + a.title + (solved ? '  ✓' : '')
    b.disabled = !solved && Math.floor(i / 2) !== s.floor
    b.onclick = () => {
      if (solved) review(i)
      else {
        close()
        travel(m.stations[i % 2])
      }
    }
    $('caseLog').append(b)
  })
  for (const f of s.memories) {
    const b = document.createElement('button')
    b.textContent = '✦  Memory / ' + floors[f][0]
    b.onclick = () => memory(f)
    $('caseLog').append(b)
  }
  $('reset').onclick = confirmReset
}
function confirmReset() {
  show(
    'LOCAL SAVE',
    'Erase this run?',
    '<p>This clears the flags, hints and step count on this browser.</p><div class="actions"><button id="keep">Keep progress</button><button id="erase">Erase and restart</button></div>',
  )
  $('keep').onclick = close
  $('erase').onclick = () => {
    close()
    s = fresh()
    load()
  }
}
function finish() {
  const total = Object.values(s.hints).reduce((a, b) => a + b, 0)
  show(
    'GHOST ROUTE   /   10 FLAGS',
    'Signal restored',
    `<p>Buddy traces the final transmission to the first relay. A recording starts playing in his own voice.</p><pre>“If you hear this, I made it back.”</pre><p>${s.memories.length === 5 ? 'All five recordings recovered. Buddy slips on his headphones. The first notes of Neon Run come through the static.' : 'Memory fragments recovered · ' + s.memories.length + ' / 5'}</p><p>Five sectors cleared · ${s.moves} steps · ${total} hints used</p><div class="actions"><button id="archive">Case log</button><button id="again">Play again</button></div>`,
  )
  const art = document.createElement('canvas')
  art.width = 440
  art.height = 112
  art.style.cssText = 'width:100%;max-width:440px;display:block;margin:auto'
  $('dialogTitle').after(art)
  const g = art.getContext('2d')
  const endRevision = revision
  function celebrate(t) {
    if (revision !== endRevision || !modal.open) return
    g.clearRect(0, 0, 440, 112)
    const time = view.reduce ? 0 : t / 1000
    buddy(g, 220, 105, 3.1, time, false, true)
    for (const side of [-1, 1])
      for (let i = 0; i < 21; i++) {
        const h = 4 + Math.pow(Math.sin(time * 3 + i * 0.26), 2) * (45 - i * 1.9)
        g.fillStyle = i % 5 === 0 ? '#e7ffde' : floors[4][2]
        g.fillRect(218 + side * (61 + i * 7), 54 - h / 2, 4, h)
      }
    if (!view.reduce) requestAnimationFrame(celebrate)
  }
  celebrate(0)
  if (s.memories.length === 5) {
    const player = document.createElement('audio')
    player.src = 'neon-run.mp3'
    player.controls = true
    player.volume = 0.28
    player.style.width = '100%'
    player.setAttribute('aria-label', 'Play Neon Run excerpt')
    $('archive').parentElement.before(player)
    modal.addEventListener('close', () => player.pause(), { once: true })
  }
  $('archive').onclick = log
  $('again').onclick = confirmReset
}
function help() {
  show(
    'FIELD MANUAL',
    'How to play',
    `<p>Recover two flags in each of five sectors. Each terminal holds a different piece of evidence. The gate opens when both are solved.</p>
  <p><strong>Navigate.</strong> Tap a floor tile or select a terminal in the objective list. Buddy walks there and opens the case. Use the zoom button for a closer view.</p>
  <p><strong>Keyboard.</strong> W or ↑ moves northeast, D or → southeast, S or ↓ southwest, A or ← northwest. Press E at a terminal or gate. Esc closes a panel or cancels a route.</p>
  <p><strong>Memories.</strong> The blue star on each floor holds one optional recording. Find it before you leave the sector. All five unlock a recording of Neon Run at the end.</p><p><strong>Investigate.</strong> Type a word or wrap it in NSP{...}. Case is ignored. Use the workbench to decode a fragment, then Reuse to chain another operation. You can retry without losing progress.</p>
  <p>Progress stays in this browser when storage is available. The case log includes notes and reset controls. All evidence is fictional. No external systems are involved.</p><button class="primary" id="return">Back to maze</button>`,
  )
  $('return').onclick = close
}
function setZoom() {
  $('zoom').textContent = view.zoom ? '−' : '＋'
  $('zoom').setAttribute('aria-pressed', String(view.zoom))
}
$('zoom').onclick = () => {
  view.zoom = !view.zoom
  setZoom()
}
$('go').onclick = () => {
  if (s.done) finish()
  else if (goal !== null) {
    resetTravel()
    update()
  } else travel(next())
}
$('log').onclick = log
$('help').onclick = help
$('world').onclick = (e) => {
  const p = view.pick(e)
  if (p !== -1) travel(p)
}
$('world').onpointermove = (e) => {
  if (e.pointerType === 'mouse') view.hover = view.pick(e)
}
$('world').onpointerleave = () => (view.hover = -1)
const dirs = { arrowup: -11, w: -11, arrowright: 1, d: 1, arrowdown: 11, s: 11, arrowleft: -1, a: -1 }
window.addEventListener('keydown', (e) => {
  if (modal.open || e.altKey || e.ctrlKey || e.metaKey) return
  const k = e.key.toLowerCase()
  if (Object.hasOwn(dirs, k)) {
    e.preventDefault()
    if (e.repeat || s.done) return
    resetTravel()
    held = dirs[k]
    if (!view.motion) step(adjacent(s.pos, held), performance.now())
  } else if (!e.repeat) {
    if (k === 'e') interact()
    if (k === 'h') help()
    if (k === 'escape') {
      resetTravel()
      update()
    }
  }
})
window.addEventListener('keyup', (e) => {
  if (dirs[e.key.toLowerCase()] === held) held = null
})
window.addEventListener('blur', () => (held = null))
load()
requestAnimationFrame(frame)
if (s.done) finish()
