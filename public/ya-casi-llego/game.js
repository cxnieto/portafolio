import { act, board, cards, GOAL, newGame, playable, think, view, waiting } from './rules.js'
import { animals, dice, face, hero, marker, picture } from './art.js'
import * as net from './net.js'
import { languages } from './text.js'

const $ = s => document.querySelector(s), root = $('#app'), dialog = $('#dialog')
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(`ycl-${k}`); localStorage.setItem(`ycl-${k}`, v) } catch { return null } }
let lang = keep('lang') ?? (navigator.language.startsWith('es') ? 'es' : 'en'), t = languages[lang], quiet = keep('quiet') === '1'
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fast = new URLSearchParams(location.search).has('fast')
const wait = ms => new Promise(r => setTimeout(r, fast ? 5 : ms))

function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v)
    else if (k === 'html') e.innerHTML = v
    else if (k === 'class') e.className = v
    else if (k in e && typeof v !== 'string') e[k] = v
    else e.setAttribute(k, v === true ? '' : v)
  }
  e.append(...kids.flat(9).filter(k => k !== null && k !== undefined && k !== false && k !== ''))
  return e
}
const button = (text, onclick, cls = '', more = {}) => el('button', { type: 'button', class: cls, onclick, ...more }, text)

// Sounds made on the spot, without files.
let audio
function beep(...notes) {
  if (quiet) return
  try {
    audio ??= new AudioContext()
    let at = audio.currentTime
    for (const [f, long, kind = 'triangle'] of notes) { const o = audio.createOscillator(), g = audio.createGain(); o.type = kind; o.frequency.value = f; g.gain.setValueAtTime(0.12, at); g.gain.exponentialRampToValueAtTime(0.001, at + long); o.connect(g).connect(audio.destination); o.start(at); o.stop(at + long); at += long * 0.7 }
  } catch { /* no sound here */ }
}
const sounds = { roll: () => beep([180, 0.06, 'square'], [240, 0.06, 'square'], [320, 0.09, 'square']), step: () => beep([520, 0.05]), good: () => beep([520, 0.1], [780, 0.16]), bad: () => beep([240, 0.14, 'sawtooth'], [160, 0.22, 'sawtooth']), horn: () => beep([330, 0.16, 'square'], [330, 0.26, 'square']), win: () => beep([523, 0.14], [659, 0.14], [784, 0.14], [1046, 0.4]) }

// The road: ten rows that go back and forth, from the bottom to the top.
const W = 1000, H = 800, cell = i => { const row = Math.floor(i / 10), col = i % 10; return [70 + (row % 2 ? 9 - col : col) * 95.5, H - 44 - row * 79] }
const road = () => { let d = ''; for (let i = 0; i < 100; i++) { const [x, y] = cell(i); if (!i) d = `M${x} ${y}`; else if (i % 10 === 0) { const out = x > 500 ? 66 : -66; d += `C${x + out} ${y + 79} ${x + out} ${y} ${x} ${y}` } else d += `L${x} ${y}` } return d }
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q4-16 2-28" stroke="#7a4b23" stroke-width="5" fill="none"/><path d="M2-28q-18-10-24 4 14-6 24-4zM2-28q18-12 26 0-14-4-26 0zM2-28q-6-20-20-18 14 4 20 18zM2-28q8-20 20-16-14 2-20 16z" fill="#1f8a4c"/></g>`
const house = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#23150f" stroke-width="2.500" stroke-linejoin="round"><path d="M-14 0v-16h28V0z" fill="${c}"/><path d="M-19-15L0-30l19 15z" fill="#c4402b"/><path d="M-4 0v-9h8v9z" fill="#5b3420"/></g>`
function mapSvg() {
  let places = 0
  const between = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(r => { const y = H - 44 - r * 79 + 51; return r === 7 ? [] : [tree(118 + ((r * 137) % 200), y, 0.62), tree(430 + ((r * 91) % 160), y, 0.56), house(330 + ((r * 53) % 70), y, ['#ffd23c', '#f7a1c0', '#9adcf5'][r % 3], 0.7), house(700 + ((r * 71) % 130), y, ['#9adcf5', '#ffe9a8', '#f7a1c0'][r % 3], 0.7)] }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" class="map" role="img" aria-label="${t.title}"><rect width="${W}" height="${H}" rx="26" fill="#8fd16a"/>
  <path d="M0 222q250-22 500 0t500 0v32q-250 22-500 0T0 254z" fill="#3aa7e8"/><path d="M40 238q20-8 40 0t40 0M300 240q20-8 40 0t40 0M640 236q20-8 40 0t40 0M880 240q20-8 40 0t40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
  <path d="${road()}" fill="none" stroke="#23150f" stroke-width="55" stroke-linejoin="round" stroke-linecap="round"/><path d="${road()}" fill="none" stroke="#4b4a57" stroke-width="47" stroke-linejoin="round" stroke-linecap="round"/><path d="${road()}" fill="none" stroke="#ffd23c" stroke-width="3" stroke-dasharray="14 16" opacity=".75"/>${between}
  ${board.map((k, i) => {
    const [x, y] = cell(i)
    if (k === 'home') return `<g transform="translate(${x} ${y + 18})">${house(0, 0, '#ffd23c', 1.35)}</g>`
    if (k === 'goal') return `<g transform="translate(${x} ${y})" stroke="#23150f" stroke-width="3"><rect x="-40" y="-30" width="80" height="58" rx="8" fill="#3aa7e8"/><path d="M-40-30h15v58h-15zM25-30h15v58H25z" fill="#d9d2c3"/><path d="M-25-14L0-6l25-8M-25 10L0 18l25-8" fill="none" stroke-width="5"/></g>`
    if (k === 'place') { const name = t.places[places++]; const w = name.length * 7.4 + 16; return `<g transform="translate(${x} ${y})"><circle r="24" fill="#fff3d0" stroke="#23150f" stroke-width="3"/><path d="M0-15l15 6q0 18-15 25-15-7-15-25z" fill="#1c9a52" stroke="#23150f" stroke-width="2.500"/><path d="M-6 0l4 5 8-10" fill="none" stroke="#fff" stroke-width="3.500"/><g transform="translate(0 33)"><rect x="${-w / 2}" y="-9" width="${w}" height="18" rx="5" fill="#fff3d0" stroke="#23150f" stroke-width="2"/><text y="5" text-anchor="middle" font-size="13.500" font-weight="700">${name}</text></g></g>` }
    if (k === 'road') return `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" fill="#fff" opacity=".6" font-weight="600">${i}</text>`
    return `<g transform="translate(${x} ${y})"><title>${i}. ${t.squares[k]}</title>${marker(k)}</g>`
  }).join('')}<g id="cones"></g><g id="tokens"></g></svg>`
}

// Where the game lives. `mine` are the seats of this screen; `send` takes a move to the rules.
let g, mine = [], send, leave, shown = null, busy = false, picking = null, line = [], again
const nameOf = i => g.players[i].name
const meNow = () => { const w = waiting(g); return mine.includes(w) ? w : null }
const seat = () => (mine.length > 1 ? (shown ?? null) : mine[0])

function home() {
  leave?.(); leave = null; g = null; document.body.className = 'start'
  const name = el('input', { value: keep('name') ?? '', maxlength: '14', autocomplete: 'nickname', oninput: () => keep('name', name.value) })
  let pick = Number(keep('animal') ?? 0)
  const faces = el('div', { class: 'faces', role: 'group', 'aria-label': t.who }, animals.map((a, i) => button('', () => { pick = i; keep('animal', i); for (const b of faces.children) b.setAttribute('aria-pressed', String(b === faces.children[i])) }, '', { 'aria-label': t.animals[i], 'aria-pressed': String(i === pick), title: t.animals[i], html: face(i, 58) })))
  const who = () => ({ name: name.value.trim() || t.animals[pick].split(',')[0].split(' the ')[0], animal: pick })
  root.replaceChildren(el('main', { class: 'home' }, el('div', { class: 'poster' }, el('h1', {}, t.title), el('div', { html: hero })), el('div', { class: 'menu' }, el('p', { class: 'lead' }, t.lead), el('div', { class: 'who' }, el('label', {}, t.name, name), faces),
    el('div', { class: 'ways' }, [[t.bots, t.botsText, () => versus(who())], [t.online, t.onlineText, () => rooms(who())], [t.same, t.sameText, () => sameScreen(who())]].map(([a, b, f], i) => el('button', { type: 'button', class: i ? 'way' : 'way first', onclick: f }, el('b', {}, a), el('span', {}, b)))),
    el('p', { class: 'small' }, button(t.rules, howTo, 'link'), button(t.lang, () => { lang = lang === 'es' ? 'en' : 'es'; keep('lang', lang); t = languages[lang]; home() }, 'link')), el('p', { class: 'small' }, t.credits))))
  document.documentElement.lang = lang
  const code = net.clean(new URLSearchParams(location.search).get('sala') ?? '')
  if (code.length === 5) { const u = new URL(location.href); u.searchParams.delete('sala'); history.replaceState(null, '', u); rooms(who(), code) }
}
function open(title, ...kids) { dialog.replaceChildren(el('div', {}, el('header', {}, el('h2', {}, title), button('×', () => dialog.close(), 'x', { 'aria-label': t.back })), ...kids)); if (!dialog.open) dialog.showModal() }
function howTo() {
  open(t.rules, el('ol', {}, t.basics.map(x => el('li', {}, x))), el('div', { class: 'signs' }, Object.entries(t.squares).map(([k, x]) => el('p', {}, el('span', { html: k === 'place' ? `<svg viewBox="-28 -28 56 56"><circle r="24" fill="#fff3d0" stroke="#23150f" stroke-width="3"/><path d="M0-15l15 6q0 18-15 25-15-7-15-25z" fill="#1c9a52" stroke="#23150f" stroke-width="2.500"/></svg>` : `<svg viewBox="-28 -28 56 56">${marker(k)}</svg>` }), x))), el('div', { class: 'deck' }, Object.keys(cards).map(id => card(id))))
}
const others = (list, n) => { const free = animals.map((_, i) => i).filter(i => !list.some(p => p.animal === i)); return Array.from({ length: n }, (_, i) => ({ name: t.animals[free[i]].split(',')[0].split(' the ')[0], animal: free[i], bot: true })) }

function local(players, seats) {
  let real = newGame(players, (crypto.getRandomValues(new Int32Array(1))[0] | 1))
  mine = seats; shown = null; again = () => local(players, seats)
  let alive = true
  leave = () => { alive = false }
  const show = () => play(view(real, seat() ?? mine[0]))
  const loop = async () => {
    while (alive && real.winner === null) {
      await idle(); const w = waiting(real)
      if (!alive || !real.players[w].bot) return
      await wait(650); if (!alive) return
      real = act(real, w, think(real, w)); show()
    }
  }
  send = move => { const next = act(real, meNow(), move); if (next) { real = next; show(); void loop() } }
  reshow = () => play({ ...view(real, shown ?? mine[0]), events: [] })
  table(); show(); void loop()
}
let reshow = () => {}
const versus = me => local([me, ...others([me], 3)], [0])
function sameScreen(me) {
  const names = [me]
  const add = () => { if (names.length < 4) names.push({ ...others(names, 1)[0], bot: false }); paint() }
  const paint = () => open(t.same, el('ul', { class: 'seats' }, names.map((p, i) => el('li', {}, el('span', { html: face(p.animal, 44) }), el('input', { value: p.name, maxlength: '14', 'aria-label': `${t.name} ${i + 1}`, oninput: e => { p.name = e.target.value.trim() || p.name } }), i > 1 && button('×', () => { names.splice(i, 1); paint() }, 'x', { 'aria-label': t.cancel })))), el('p', { class: 'row' }, names.length < 4 && button(`+ ${t.players}`, add), button(t.begin, () => { dialog.close(); local(names, names.map((_, i) => i)) }, 'big')))
  add()
}

function rooms(me, code = '') {
  const input = el('input', { value: code, maxlength: '5', autocapitalize: 'characters', autocomplete: 'off', class: 'code', oninput: () => { input.value = net.clean(input.value) } }), oops = el('p', { class: 'oops', role: 'alert' })
  const enter = async e => { e.preventDefault(); oops.textContent = t.connecting; try { await guest(me, input.value) } catch { oops.textContent = t.noRoom } }
  open(t.online, button(t.create, async () => { oops.textContent = t.connecting; try { await hostRoom(me) } catch { oops.textContent = t.noRoom } }, 'big'), el('form', { onsubmit: enter }, el('label', {}, t.code, input), el('button', { class: '' }, t.join)), oops)
  if (code) input.focus()
}
function lobby(code, players, controls) {
  const url = new URL(location.href); url.searchParams.set('sala', code)
  open(`${t.room} ${code}`, controls && el('p', {}, t.share, ': ', el('b', { class: 'code' }, code), ' ', button(t.copyLink, async e => { try { await navigator.clipboard.writeText(url.href); e.target.textContent = t.copied } catch { /* the code is on the screen */ } }, 'link')), el('ul', { class: 'seats' }, players.map(p => el('li', {}, el('span', { html: face(p.animal, 44) }), p.name, p.bot && el('small', {}, t.bot)))), controls ?? el('p', {}, t.waitHost))
}
async function hostRoom(me) {
  let players = [{ ...me }], lines = new Map(), heard = new Map(), real = null, alive = true
  const tidy = (d, was) => { const a = Number.isInteger(d.animal) && animals[d.animal] ? d.animal : 0; const free = animals.map((_, i) => i).filter(i => !players.some(p => p !== was && p.animal === i)); return { name: String(d.name ?? '').replace(/\s+/g, ' ').trim().slice(0, 14) || '?', animal: free.includes(a) ? a : free[0] } }
  const everyone = () => { for (const [line, i] of lines) line.send(real ? { view: view(real, i) } : { lobby: players.map(({ name, animal, bot }) => ({ name, animal, bot })) }) }
  const show = () => { everyone(); play(view(real, 0)) }
  const paint = () => { everyone(); lobby(room.code, players, el('p', { class: 'row' }, players.length < 4 && button(t.addBot, () => { players.push(others(players, 1)[0]); paint() }), button(t.begin, begin, 'big', { disabled: players.length < 2 }))) }
  const loop = async () => { while (alive && real?.winner === null) { await idle(); const w = waiting(real); if (!alive || !(real.players[w].bot || real.players[w].away)) return; await wait(650); if (!alive) return; const x = act(real, w, think(real, w)); if (!x) return; real = x; show() } }
  const move = (i, m) => { if (!real || waiting(real) !== i || !m || typeof m !== 'object') return; const x = act(real, i, m); if (x) { real = x; show(); void loop() } }
  const begin = () => { real = newGame(players, crypto.getRandomValues(new Int32Array(1))[0] | 1); mine = [0]; shown = null; send = m => move(0, m); again = begin; reshow = () => play(view(real, 0)); dialog.close(); table(); show(); void loop() }
  const room = await net.host({
    hello(line, d) {
      const back = players.findIndex(p => p.token && p.token === d.token)
      if (back > 0) { lines.set(line, back); if (real) real.players[back].away = false; players[back].away = false; real ? show() : paint(); return true }
      if (real || players.length >= 4 || typeof d.token !== 'string') return false
      players.push({ ...tidy(d), token: d.token.slice(0, 40) }); lines.set(line, players.length - 1); paint(); return true
    },
    message(line, d) { const i = lines.get(line); heard.set(line, Date.now()); if (real?.players[i]?.away) { real.players[i].away = false; show() } if (d.move) move(i, d.move) },
    gone(line) { const i = lines.get(line); lines.delete(line); if (i === undefined || !alive) return; if (real) { real.players[i].away = true; show(); void loop() } else { players.splice(i, 1); for (const [l, k] of lines) if (k > i) lines.set(l, k - 1); paint() } }
  })
  // Somebody who closes the page does not always say goodbye. After 12 seconds of silence a machine plays for them until they are back.
  const ear = setInterval(() => { if (!real || real.winner !== null) return; for (const [line, i] of lines) if (Date.now() - (heard.get(line) ?? 0) > 12000 && !real.players[i].away) { real.players[i].away = true; show(); void loop() } }, 2000)
  leave = () => { alive = false; clearInterval(ear); room.close() }
  paint()
}
async function guest(me, code) {
  let token = null
  try { token = sessionStorage.getItem('ycl-token'); if (!token) { token = crypto.randomUUID(); sessionStorage.setItem('ycl-token', token) } } catch { token ??= crypto.randomUUID() }
  let started = false, left = false
  const line = await net.join(code, { ...me, token }, {
    message(d) {
      if (d.no) { open(t.online, el('p', {}, t.full)); return }
      if (d.lobby) lobby(net.clean(code), d.lobby)
      if (d.view) { mine = [d.view.me]; if (!started || (d.view.step === 0 && g?.winner !== null)) { started = true; dialog.close(); table() } play(d.view) }
    },
    closed() { if (!left) { open(t.lost, button(t.menu, () => { dialog.close(); home() }, 'big')) } }
  })
  const beat = setInterval(() => line.send({ here: 1 }), 3000)
  send = move => line.send({ move }); again = null; reshow = () => {}
  leave = () => { left = true; clearInterval(beat); line.close() }
}

// The table
let queue = Promise.resolve()
const idle = () => queue
function play(v) { queue = queue.then(() => tell(v)).catch(e => console.error(e)) }
function table() {
  document.body.className = 'playing'; g = null; line = []; picking = null
  root.replaceChildren(el('div', { class: 'table' }, el('header', { class: 'bar' }, el('b', { class: 'logo' }, t.title), el('span', { class: 'gap' }), button(t.rules, howTo, 'link'), button(t.mute, e => { quiet = !quiet; keep('quiet', quiet ? '1' : '0'); e.target.setAttribute('aria-pressed', String(!quiet)) }, 'link', { 'aria-pressed': String(!quiet) }), button(t.menu, home, 'link')), el('div', { class: 'board', html: mapSvg() }), el('aside', { id: 'side' }, el('ul', { id: 'players' }), el('ol', { id: 'log', 'aria-live': 'polite' })), el('section', { id: 'mine' })), el('div', { id: 'veil', hidden: true }))
}
const token = i => root.querySelector(`#t${i}`)
function spot(i, pos, players) { const [x, y] = cell(pos), here = players.flatMap((p, k) => (p.pos === pos ? [k] : [])), n = here.indexOf(i), spread = here.length > 1 && n >= 0 ? (n - (here.length - 1) / 2) * 30 : 0; return [x + spread, y - 6] }
function put(i, pos, players, hop) { const [x, y] = spot(i, pos, players), e = token(i); e.style.transform = `translate(${x}px, ${y}px)`; if (hop && !calm && !fast) e.firstElementChild.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-20px)' }, { transform: 'translateY(0)' }], { duration: 170 }) }
function log(text, bad) { line.unshift([text, bad]); line = line.slice(0, 30); $('#log')?.replaceChildren(...line.map(([x, b]) => el('li', { class: b ? 'bad' : '' }, x))) }

/** Tells what happened one thing at a time, and then leaves the table as it is now. */
async function tell(v) {
  if (!$('#log')) return
  const first = !g, before = g?.players.map(p => p.pos) ?? v.players.map(p => p.pos)
  g = v
  if (first || !token(0)) { $('#tokens').innerHTML = v.players.map((p, i) => `<g id="t${i}" class="token"><g><ellipse cy="26" rx="21" ry="6" opacity=".35"/><circle r="26" fill="${animals[p.animal].color}" stroke="#fff" stroke-width="4"/><svg x="-23" y="-25" width="46" height="46" viewBox="0 0 80 80">${animals[p.animal].draw}</svg></g></g>`).join('') ; v.players.forEach((_, i) => put(i, before[i], v.players)) }
  side(); hand(true)
  const at = v.players.map((p, i) => ({ pos: before[i] }))
  for (const e of v.events ?? []) {
    const c = e.card ? t.cards[e.card][0] : e.cards?.map(x => t.cards[x][0]).join(', ')
    const words = t.events[e.what]?.(nameOf(e.who), e, c, e.target === undefined ? null : nameOf(e.target))
    if (words) log(words, ['light', 'police', 'jail', 'bump', 'flood', 'cone', 'jam', 'firulais', 'lost', 'skip'].includes(e.what))
    if (e.what === 'roll' || e.what === 'gas' || e.what === 'zebra') { sounds.roll(); await throwDie(e.roll) }
    if (e.what === 'card') { (cards[e.card].go ? sounds.good : sounds.horn)(); await flash(e) }
    if (['light', 'police', 'jail', 'bump', 'flood', 'cone', 'firulais', 'lost'].includes(e.what)) { sounds.bad(); await wait(350) }
    if (e.what === 'walk') for (const pos of e.path.slice(1)) { at[e.who].pos = pos; put(e.who, pos, at, true); sounds.step(); await wait(170) }
    if (e.what === 'jump') { at[e.who].pos = e.path[1]; put(e.who, e.path[1], at, true); await wait(420) }
    if (e.what === 'win') sounds.win()
  }
  if (!token(0)) return
  v.players.forEach((p, i) => put(i, p.pos, v.players))
  $('#cones').innerHTML = v.cones.map(i => { const [x, y] = cell(i); return `<g transform="translate(${x} ${y})">${marker('cone')}</g>` }).join('')
  if (mine.length > 1 && waiting(v) !== null && shown !== waiting(v)) { shown = null; veil() }
  side(); hand()
  if (v.winner !== null) finish()
}
async function throwDie(n) { const d = $('#die'); if (!d) return; for (let i = 0; i < (calm || fast ? 1 : 7); i++) { d.innerHTML = dice(1 + ((n + i * 2) % 6)); await wait(55) } d.innerHTML = dice(n); await wait(380) }
async function flash(e) { const c = card(e.card); c.classList.add('flash'); root.append(c); await wait(1150); c.remove() }

function side() {
  const w = waiting(g)
  $('#players').replaceChildren(...g.players.map((p, i) => el('li', { class: w === i ? 'on' : '', style: `--c:${animals[p.animal].color}` }, el('span', { html: face(p.animal, 46) }), el('div', {}, el('b', {}, p.name), el('small', {}, [t.square(p.pos), t.count(p.count ?? p.hand.length), p.skip > 0 && t.skips, p.less > 0 && t.less, p.dry > 0 && t.dry, p.away && t.bot].filter(Boolean).join(', '))), el('progress', { max: String(GOAL), value: String(p.pos), 'aria-hidden': 'true' }))))
}
function card(id, on, dead) { const [name, text, quote] = t.cards[id]; return el(on || dead ? 'button' : 'div', { class: `card ${cards[id].go ? 'go' : 'no'}`, ...(on || dead ? { type: 'button', onclick: on, disabled: !on } : {}) }, el('b', {}, name), el('span', { html: picture(id) }), el('small', {}, text), el('i', {}, quote)) }

function hand(waitingForStory) {
  const box = $('#mine'); if (!box || !g) return
  const me = seat(), w = waiting(g), turn = !waitingForStory && w !== null && w === me
  if (me === null || me === undefined) { box.replaceChildren(); return }
  const p = g.players[me], ask = turn && g.ask
  const status = g.winner !== null ? '' : picking ? t.choose : ask ? t.bribeAsk(t.cards[g.ask.card][0]) : turn && g.phase === 'discard' ? t.discard : turn ? t.yours : t.turn(nameOf(w ?? g.turn))
  const targets = picking && playable(g, me, picking)
  box.replaceChildren(el('div', { class: 'act' }, el('div', { id: 'die', html: dice(g.roll ?? 1) }), el('div', {}, el('p', { class: turn ? 'status on' : 'status', role: 'status' }, status, turn && g.plus > 0 && ` (${t.plus(g.plus)})`), el('p', { class: 'row' }, picking ? [targets.map(i => button(nameOf(i), () => { const c = picking; picking = null; send({ do: 'card', card: c, target: i }) }, 'big')), button(t.cancel, () => { picking = null; hand() }, 'link')] : ask ? [button(t.pay, () => send({ do: 'bribe', yes: true }), 'big'), button(t.take, () => send({ do: 'bribe', yes: false }))] : [g.phase === 'before' || !turn ? button(t.roll, () => send({ do: 'roll' }), 'big', { disabled: !turn }) : g.phase === 'after' && button(t.end, () => send({ do: 'end' }), 'big')]))),
    el('div', { class: 'cards', role: 'group', 'aria-label': t.hand }, p.hand.map((id, i) => { const can = turn && !picking && (g.phase === 'discard' ? [] : playable(g, me, id)); return card(id, can && (() => { if (g.phase === 'discard') send({ do: 'discard', index: i }); else if (cards[id].target) { picking = id; hand() } else send({ do: 'card', card: id }) }), true) })))
}
function veil() {
  const w = waiting(g), v = $('#veil'); v.hidden = false
  v.replaceChildren(el('div', {}, el('span', { html: face(g.players[w].animal, 130) }), el('h2', {}, t.pass(nameOf(w))), button(t.ready, () => { shown = w; v.hidden = true; reshow() }, 'big')))
  v.querySelector('button').focus()
}
function finish() { const i = g.winner, me = mine.length === 1 && mine[0] === i; open(me ? t.youWin : t.win(nameOf(i)), el('div', { class: 'end' }, el('span', { html: face(g.players[i].animal, 150) }), el('p', {}, t.winText)), el('p', { class: 'row' }, again && button(t.again, () => { dialog.close(); again() }, 'big'), button(t.menu, () => { dialog.close(); home() }))) }
home()
