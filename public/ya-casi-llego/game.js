import { act, cards, maps, newGame, playable, think, view, waiting } from './rules.js'
import { found, postcards } from './history.js'
import { animals, dice, face, picture } from './art.js'
import * as net from './net.js'
import { flat } from './flat.js'
import { music, sounds, tune } from './sound.js'
import { languages } from './text.js'

const $ = s => document.querySelector(s), root = $('#app'), dialog = $('#dialog')
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(`ycl-${k}`); localStorage.setItem(`ycl-${k}`, v) } catch { return null } }
let lang = keep('lang') ?? (navigator.language.startsWith('es') ? 'es' : 'en'), t = languages[lang]
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fast = new URLSearchParams(location.search).has('fast')
let quick = keep('quick') === '1', pace = 1
const wait = ms => new Promise(r => setTimeout(r, fast ? 5 : ms / pace))
tune.quiet = keep('quiet') === '1'; tune.silent = keep('music') === '0'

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

// Where the game lives. `mine` are the seats of this screen; `send` takes a move to the rules.
let g, mine = [], send, leave, shown = null, busy = false, picking = null, line = [], again
const nameOf = i => g.players[i].name
let map = Object.hasOwn(maps, keep('map') ?? '') ? keep('map') : 'ciudad'
const here = () => (Object.hasOwn(maps, g?.map ?? '') ? g.map : g ? 'ciudad' : map), board = i => maps[here()].board[i], signsOf = id => { const x = t.maps[id]; return [...x.places, x.goal] }
/** What the squares are called in this map. */
const squares = id => ({ ...t.squares, ...t.maps[id].squares }), kinds = id => Object.keys(t.squares).filter(k => maps[id].board.includes(k))
const meNow = () => { const w = waiting(g); return mine.includes(w) ? w : null }
const seat = () => (mine.length > 1 ? (shown ?? null) : mine[0])

function home() {
  leave?.(); leave = null; g = null; document.body.className = 'start'
  const name = el('input', { value: keep('name') ?? '', maxlength: '14', autocomplete: 'nickname', oninput: () => keep('name', name.value) })
  let pick = Number(keep('animal') ?? 0)
  const old = halfway()
  const faces = el('div', { class: 'faces', role: 'group', 'aria-label': t.who }, animals.map((a, i) => button('', () => { pick = i; keep('animal', i); sounds.hop(); stage?.pick(i); for (const b of faces.children) b.setAttribute('aria-pressed', String(b === faces.children[i])) }, '', { 'aria-label': t.animals[i], 'aria-pressed': String(i === pick), title: t.animals[i], html: face(i, 56) })))
  const maps_ = el('div', { class: 'maps', role: 'group', 'aria-label': t.where }, Object.keys(maps).map(id => el('button', { type: 'button', 'aria-pressed': String(id === map), onclick: e => { if (id === map) return; map = id; keep('map', id); sounds.flip(); for (const b of maps_.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); about.textContent = tellMap(id); setTimeout(() => { if (g || id !== map) return; stage?.world(id, signsOf(id)); stage?.home(pick) }, 30) } }, el('img', { src: `art/map-${id}.webp`, width: '118', height: '74', alt: '' }), el('b', {}, t.maps[id].name)))), tellMap = id => `${t.maps[id].lead}. ${t.maps[id].long}.`, about = el('p', { class: 'about', 'aria-live': 'polite' }, tellMap(map))
  const who = () => ({ name: name.value.trim() || t.animals[pick].split(',')[0].split(' the ')[0], animal: pick })
  root.replaceChildren(el('main', { class: 'home' }, title(), el('div', { class: 'menu' }, el('p', { class: 'lead' }, t.lead), el('div', { class: 'who' }, el('label', {}, t.name, name), faces),
    maps_, about,
    old && button(`${t.resume} (${old.real.players.map(p => `${p.name} ${p.pos}`).join(', ')})`, () => { sounds.tap(); local(old.players, old.seats, old.real) }, 'resume'),
    el('div', { class: 'ways' }, [[t.bots, t.botsText, () => versus(who())], [t.online, t.onlineText, () => rooms(who())], [t.same, t.sameText, () => sameScreen(who())]].map(([a, b, f], i) => el('button', { type: 'button', class: `way way${i}`, onclick: () => { sounds.tap(); f() } }, el('b', {}, a), el('span', {}, b)))),
    el('p', { class: 'small' }, button(t.rules, () => howTo(), 'link'), button(`${t.album} (${owned().length}/${postcards.length})`, () => album(), 'link'), button(t.lang, () => { lang = lang === 'es' ? 'en' : 'es'; keep('lang', lang); t = languages[lang]; home() }, 'link')), el('p', { class: 'small' }, t.credits))))
  room(); stage?.world(map, signsOf(map)); stage?.home(pick); music(false)
  document.documentElement.lang = lang
  const code = net.clean(new URLSearchParams(location.search).get('sala') ?? '')
  if (code.length === 5) { const u = new URL(location.href); u.searchParams.delete('sala'); history.replaceState(null, '', u); rooms(who(), code) }
}
function open(title, ...kids) { dialog.replaceChildren(el('div', {}, el('header', {}, el('h2', {}, title), button('×', () => dialog.close(), 'x', { 'aria-label': t.back })), ...kids)); if (!dialog.open) dialog.showModal() }
function howTo() {
  open(t.rules, el('ol', {}, t.basics.map(x => el('li', {}, x))), el('div', { class: 'signs' }, kinds(here()).map(k => el('p', {}, el('span', {}, drawSign?.(k, 96, here())), squares(here())[k]))), el('div', { class: 'deck' }, Object.keys(cards).map((id, i) => card(id, null, false, i))))
}
const others = (list, n) => { const free = animals.map((_, i) => i).filter(i => !list.some(p => p.animal === i)).map(i => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); return Array.from({ length: n }, (_, i) => ({ name: t.animals[free[i]].split(',')[0].split(' the ')[0], animal: free[i], bot: true })) }

function local(players, seats, saved) {
  const way = saved?.map ?? map
  let real = saved ?? newGame(players, (crypto.getRandomValues(new Int32Array(1))[0] | 1), way)
  mine = seats; shown = null; again = () => { map = way; local(players, seats) }
  let alive = true
  leave = () => { alive = false }
  const show = () => { keep('game', real.winner === null ? JSON.stringify({ players, seats, real: { ...real, events: [] } }) : ''); play(view(real, seat() ?? mine[0])) }
  const loop = async () => {
    while (alive && real.winner === null) {
      await idle(); const w = waiting(real)
      if (!alive || !real.players[w].bot) return
      await wait(420); if (!alive) return
      real = act(real, w, think(real, w)); show()
    }
  }
  send = move => { const next = act(real, meNow(), move); if (next) { real = next; show(); void loop() } }
  reshow = () => play({ ...view(real, shown ?? mine[0]), events: [] })
  table(); show(); void loop()
}
let reshow = () => {}
/** The game of this computer that was left halfway, if there is one. */
function halfway() { try { const x = JSON.parse(keep('game') || 'null'); return x?.real?.players?.length === x?.players?.length && x.real.winner === null && x.real.step > 0 ? x : null } catch { return null } }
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
function lobby(code, players, controls, id = map) {
  const url = new URL(location.href); url.searchParams.set('sala', code)
  open(`${t.room} ${code}`, el('p', { class: 'about' }, el('b', {}, t.maps[id].name), `. ${t.maps[id].lead}.`), controls && el('p', {}, t.share, ': ', el('b', { class: 'code' }, code), ' ', button(t.copyLink, async e => { try { await navigator.clipboard.writeText(url.href); e.target.textContent = t.copied } catch { /* the code is on the screen */ } }, 'link')), el('ul', { class: 'seats' }, players.map(p => el('li', {}, el('span', { html: face(p.animal, 44) }), p.name, p.bot && el('small', {}, t.bot)))), controls ?? el('p', {}, t.waitHost))
}
async function hostRoom(me) {
  let players = [{ ...me }], lines = new Map(), heard = new Map(), real = null, alive = true
  const tidy = (d, was) => { const a = Number.isInteger(d.animal) && animals[d.animal] ? d.animal : 0; const free = animals.map((_, i) => i).filter(i => !players.some(p => p !== was && p.animal === i)); return { name: String(d.name ?? '').replace(/\s+/g, ' ').trim().slice(0, 14) || '?', animal: free.includes(a) ? a : free[0] } }
  const everyone = () => { for (const [line, i] of lines) line.send(real ? { view: view(real, i) } : { lobby: players.map(({ name, animal, bot }) => ({ name, animal, bot })), map }) }
  const show = () => { everyone(); play(view(real, 0)) }
  const paint = () => { everyone(); lobby(room.code, players, el('p', { class: 'row' }, players.length < 4 && button(t.addBot, () => { players.push(others(players, 1)[0]); paint() }), button(t.begin, begin, 'big', { disabled: players.length < 2 }))) }
  const loop = async () => { while (alive && real?.winner === null) { await idle(); const w = waiting(real); if (!alive || !(real.players[w].bot || real.players[w].away)) return; await wait(650); if (!alive) return; const x = act(real, w, think(real, w)); if (!x) return; real = x; show() } }
  const move = (i, m) => { if (!real || waiting(real) !== i || !m || typeof m !== 'object') return; const x = act(real, i, m); if (x) { real = x; show(); void loop() } }
  const begin = () => { real = newGame(players, crypto.getRandomValues(new Int32Array(1))[0] | 1, map); mine = [0]; shown = null; send = m => move(0, m); again = begin; reshow = () => play(view(real, 0)); dialog.close(); table(); show(); void loop() }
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
      if (d.lobby) lobby(net.clean(code), d.lobby, undefined, Object.hasOwn(maps, d.map ?? '') ? d.map : 'ciudad')
      if (d.view) { mine = [d.view.me]; if (!started || (d.view.step === 0 && g?.winner !== null)) { started = true; dialog.close(); table() } play(d.view) }
    },
    closed() { if (!left) { open(t.lost, button(t.menu, () => { dialog.close(); home() }, 'big')) } }
  })
  const beat = setInterval(() => line.send({ here: 1 }), 3000)
  send = move => line.send({ move }); again = null; reshow = () => {}
  leave = () => { left = true; clearInterval(beat); line.close() }
}

// The stage is a big file, so the menu appears first and the island a moment later.
let stage = null, drawSign = null
const canvas = $('#stage')
const wide = () => innerWidth > innerHeight && innerWidth > 900
/** Tells the camera which part of the window is free. */
function room() {
  const start = document.body.className === 'start', b = root.querySelector('.menu')?.getBoundingClientRect()
  stage?.size(innerWidth, innerHeight, start ? (wide() ? { right: b ? innerWidth - b.left : 0, top: 120 } : { bottom: b ? max(0, innerHeight - b.top) : 0, top: 90 }) : wide() ? { left: 230, bottom: 226, top: 40 } : { top: 110, bottom: 250 })
}
const { max, min } = Math
addEventListener('resize', () => room())
async function raise() {
  try { await Promise.all(['800 40px Baloo', '400 40px Shrikhand'].map(f => document.fonts.load(f))) } catch { /* the letters of the system will do */ }
  try {
    if (new URLSearchParams(location.search).has('flat')) throw new Error('asked for the flat board')
    const m = await import('./stage.js'); drawSign = m.sign; await m.load('models.glb')
    stage = m.createStage(canvas, { calm, still: fast }); stage.sound = (name, n) => sounds[name]?.(n); stage.run()
  } catch (e) { console.info(`Flat board: ${e.message}`); canvas.remove(); stage = flat(root, face) }
  stage.world(here(), signsOf(here())); room(); document.body.dataset.ready = '1'
  if (g) { stage.start(g.players.map(p => p.animal), g.players.map(p => p.pos)); stage.turn(waiting(g), mine.includes(waiting(g))) } else if (document.body.className === 'start') stage.home(Number(keep('animal') ?? 0))
}
const title = () => el('h1', { 'aria-label': t.title }, t.title.split(' ').map((w, i) => el('span', { style: `--i:${i}`, 'aria-hidden': 'true', 'data-w': w }, w)))

// The table
let tally = []
let queue = Promise.resolve(), last = null, had = [], turnOf = null, tipped = null
const idle = () => queue
function play(v) { queue = queue.then(() => tell(v)).catch(e => console.error(e)) }
const toggle = (label, get, set) => button(label, e => { set(!get()); e.currentTarget.setAttribute('aria-pressed', String(get())) }, 'chip', { 'aria-pressed': String(get()) })
function table() {
  document.body.className = 'playing'; g = null; line = []; picking = null; last = null; had = []; turnOf = null; tipped = null
  root.replaceChildren(el('div', { class: 'table' }, el('header', { class: 'bar' }, el('b', { class: 'logo' }, t.title), el('span', { class: 'gap' }),
    toggle(t.quick, () => quick, on => { quick = on; keep('quick', on ? '1' : '0') }), toggle(t.map, () => !!stage?.all, on => stage?.view(on)), toggle(t.music, () => !tune.silent, on => { tune.silent = !on; keep('music', on ? '1' : '0'); music(on) }), toggle(t.mute, () => !tune.quiet, on => { tune.quiet = !on; keep('quiet', on ? '0' : '1') }), button(t.help, () => howTo(), 'chip'), button(t.menu, home, 'chip')),
    el('ul', { id: 'players' }), el('ol', { id: 'log', 'aria-live': 'polite' }), el('div', { id: 'air', 'aria-hidden': 'true' }), el('section', { id: 'mine' })), el('div', { id: 'veil', hidden: true }))
  room(); music(true)
}
// Drag to look around, wheel or pinch to come closer.
const fingers = new Map()
canvas.addEventListener('pointerdown', e => { fingers.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId) })
canvas.addEventListener('pointermove', e => { const p = fingers.get(e.pointerId); if (!p) return; const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1], q = [e.clientX, e.clientY]; if (other) stage?.zoom(Math.hypot(p[0] - other[0], p[1] - other[1]) / (Math.hypot(q[0] - other[0], q[1] - other[1]) || 1)); else stage?.drag(q[0] - p[0], q[1] - p[1]); fingers.set(e.pointerId, q) })
for (const x of ['pointerup', 'pointercancel']) canvas.addEventListener(x, e => fingers.delete(e.pointerId))
canvas.addEventListener('wheel', e => { e.preventDefault(); stage?.zoom(1 + max(-0.2, min(0.2, e.deltaY / 700))) }, { passive: false })

function log(text, bad) { line.unshift([text, bad]); line = line.slice(0, 30); const li = el('li', { class: bad ? 'bad' : '' }, text), box = $('#log'); box?.prepend(li); while (box?.children.length > 30) box.lastChild.remove() }
/** A word that jumps out of somebody's head. */
function shout(i, words, kind = '') { const p = !fast && stage?.where(i); if (!p) return; const e = el('b', { class: `shout ${kind}`, style: `left:${p.x}px;top:${p.y}px` }, words); $('#air').append(e); setTimeout(() => e.remove(), 1300) }
/** Walking comes before what was found on the way, so that it is seen in that order. */
function inOrder(events) { const list = [...events]; list.forEach((e, k) => { if (e.what !== 'walk') return; let at = k; while (at > 0 && ['cash', 'cone', 'jam'].includes(list[at - 1].what) && list[at - 1].who === e.who) at--; list.splice(at, 0, ...list.splice(k, 1)) }); return list }
const RED = ['light', 'police', 'jail', 'bump', 'flood', 'cone', 'jam', 'firulais', 'lost', 'skip']

/** Tells what happened one thing at a time, and then leaves the table as it is now. */
async function tell(v) {
  if (!$('#log')) return
  const first = !g, at = (g ?? v).players.map(p => p.pos), S = fast ? null : stage
  if (g?.ask) last = g.ask.card
  g = v
  pace = (quick ? 2 : 1) * (mine.length === 1 && v.events?.length && !mine.includes(v.events[0].who) ? 1.45 : 1); if (stage) stage.pace = pace
  if (first) { stage?.world(here(), signsOf(here())); tally = v.players.map(() => ({ cards: 0, hits: 0, skips: 0 })); stage?.start(v.players.map(p => p.animal), at); side(); hand(true); await wait(calm ? 300 : 1500) }
  side(); hand(true)
  let before = null
  for (const e of inOrder(v.events ?? [])) {
    if (!$('#log')) return
    const i = e.who, c = e.card ? t.cards[e.card][0] : e.cards?.map(x => t.cards[x][0]).join(', '), words = (e.what === 'win' ? t.maps[here()].arrive : t.maps[here()].events?.[e.what] ?? t.events[e.what])?.(nameOf(i), e, c, e.target === undefined ? null : nameOf(e.target))
    const act = async (name, sound) => { if (sound) sounds[sound](); await wait(S?.scene(name, i) ?? 150) }
    if (words) log(words, RED.includes(e.what))
    if (e.what === 'card') tally[i].cards++; else if (e.what === 'skip') tally[i].skips++; else if (['firulais', 'placed'].includes(e.what) || (e.what === 'lost' && e.cards.length)) tally[i].hits++
    if (e.what !== 'cash') lesson(e.what, i)
    switch (e.what) {
      case 'roll': case 'gas': case 'zebra':
        if (e.what !== 'roll') await act(e.what, 'good')
        sounds.roll(); S?.turn(i, mine.includes(i)); await wait(S?.roll(i, e.roll) ?? 500); showDie(e.roll); shout(i, e.what === 'roll' && e.total !== e.roll ? `${e.roll}${e.total > e.roll ? '+' : '−'}${Math.abs(e.total - e.roll)}` : e.roll, 'n'); await wait(260); break
      case 'card':
        last = e.card; await showCard(e)
        if (cards[e.card].vehicle) { sounds[e.card === 'diablo' ? 'horn' : e.card === 'metro' ? 'train' : 'motor'](); await wait(S?.vehicle(i, e.card) ?? 200); if (e.card === 'diablo') shout(i, '+2', 'good'); if (e.card === 'metro') discover(i, 'metro') }
        if (e.card === 'protesta') await act('protesta', 'crowd')
        if (e.card === 'gasolina') await act('gasolina', 'bad')
        break
      case 'walk': {
        const to = e.path.at(-1), money = e.path.slice(1).filter(x => board(x) === 'cash').length
        if (S?.riding(i)) { sounds.motor(); await wait(S.travel(i, e.path[0], to)) }
        else for (const [k, x] of e.path.slice(1).entries()) { const from = e.path[k]; sounds.step(k); await wait(S ? S.hop(i, from, x, x === to) : 40); if (board(x) === 'cash') { sounds.coin(); void S?.scene('cash', i) } }
        if (money) { sounds.coin(); shout(i, `+${money}`, 'good') }
        at[i] = to; if (e.path.length > 1) await wait(220); if (board(to) === 'place' && at[i] === v.players[i].pos) discover(i, maps[here()].board.slice(0, to).filter(k => k === 'place').length); break
      }
      case 'jump': {
        const [from, to] = e.path
        if (before === 'stop') { sounds.horn(); await wait(S?.vehicle(i, 'stop') ?? 100) }
        if (S?.riding(i)) { sounds[before === 'police' ? 'siren' : 'motor'](); await wait(S.travel(i, from, to)) } else { sounds.fall(); shout(i, `−${from - to}`, 'bad'); await wait(S?.thrown(i, to) ?? 200) }
        at[i] = to; if (before === 'police') await act('jail'); break
      }
      case 'police': await act('police', 'siren'); break
      case 'jail': await act('jail'); break
      case 'light': await act('light', 'bad'); shout(i, '−1', 'bad'); break
      case 'flood': shout(i, '−2', 'bad'); await act('flood', 'splash'); break
      case 'cone': await act('cone', 'bad'); break
      case 'bump': sounds.bad(); break
      case 'jam': await act('jam', 'horn'); break
      case 'stop': break
      case 'placed': S?.lookAt(e.at); await wait(260); stage?.cones(v.cones); await wait(700); break
      case 'firulais': await act('firulais', 'dash'); shout(i, 'Zzz', 'bad'); break
      case 'lost': await act(last === 'policia' ? 'policia' : 'choque', last === 'policia' ? 'siren' : 'dash'); if (e.cards.length) shout(i, `−${e.cards.length}`, 'bad'); break
      case 'dry': shout(i, e.roll, e.dry ? 'bad' : 'good'); await act('dry'); break
      case 'swap': await act('dry', 'flip'); break
      case 'chest': case 'fiesta': shout(i, `+${e.n}`, 'good'); await act(e.what, 'coin'); break
      case 'bribe': sounds.coin(); await act('soborno', 'good'); break
      case 'skip': shout(i, 'Zzz', 'bad'); await act('skip', 'bad'); break
      case 'win': break
    }
    before = e.what
  }
  if (!$('#log')) return
  const w = waiting(v)
  stage?.settle(v.players.map(p => p.pos), fast); stage?.cones(v.cones)
  if (mine.length > 1 && w !== null && shown !== w) { shown = null; veil() }
  if (w !== null) stage?.turn(w, mine.includes(w))
  side(); hand()
  if (w !== null && turnOf !== w && mine.length === 1 && mine[0] === w) { sounds.turn(); banner(t.yours) }
  turnOf = w
  if (v.winner !== null) { stage?.win(v.winner); music(false); sounds.win(); shout(v.winner, maps[here()].goal, 'n'); await wait(calm ? 800 : 4600); if ($('#log')) { finish(); discover(v.winner, 'goal') } }
}
/** The first times you fall on a square, its sign explains itself. */
const lesson = (kind, i) => { if (fast || !mine.includes(i) || !squares(here())[kind] || (taught[kind] = (taught[kind] ?? 0) + 1) > 2) return; const e = el('div', { class: 'lesson' }, drawSign?.(kind, 128, here()), el('span', {}, squares(here())[kind])); $('.lesson')?.remove(); $('#air').append(e); setTimeout(() => e.remove(), 3400) }
const taught = {}

// The album: the postcards that this person has found, in the order of history.
const owned = () => { try { const x = JSON.parse(keep('album') || '[]'); return Array.isArray(x) ? x.filter(id => postcards.some(p => p.id === id)) : [] } catch { return [] } }
const postcard = (p, body = true) => el('figure', { class: 'postcard' }, el('img', { src: `art/card-${p.art}.webp`, width: '300', height: '200', alt: '', loading: 'lazy' }), el('b', { class: 'when' }, p[lang].when), el('figcaption', {}, el('strong', {}, p[lang].title), body && el('span', {}, p[lang].text), body && el('a', { href: p.source, target: '_blank', rel: 'noreferrer' }, `${t.source}: ${new URL(p.source).hostname.replace(/^www\./, '')}`)))
/** Whoever falls on a place, wins or takes the metro discovers what happened there. */
function discover(i, at) {
  if (!mine.includes(i)) return
  const have = owned(), p = found(here(), at, have); if (!p) return
  keep('album', JSON.stringify([...have, p.id])); if (fast) return
  const e = el('button', { type: 'button', class: 'found', onclick: () => { e.remove(); album(p.id) } }, el('small', {}, `${t.card} (${have.length + 1}/${postcards.length})`), postcard(p, false)), end = $('.end'); $('.found')?.remove(); sounds.good()
  if (end) end.after(e); else { $('#air').after(e); setTimeout(() => e.remove(), 9000) }
}
function album(show) {
  const have = owned()
  open(t.album, el('p', {}, t.albumLead(have.length, postcards.length)), el('div', { class: 'album' }, postcards.map(p => (have.includes(p.id) ? el('div', { id: `card-${p.id}`, class: p.id === show ? 'new' : '' }, postcard(p)) : el('div', { class: 'missing' }, el('b', { class: 'when' }, p[lang].when), el('span', {}, p.map === 'any' ? t.cards.metro[0] : t.maps[p.map].name))))))
  if (show) $(`#card-${show}`)?.scrollIntoView({ block: 'center' })
}
const showDie = n => { const d = $('#die'); if (d) { d.innerHTML = dice(n); if (!calm) d.animate([{ scale: 1.5, rotate: '-20deg' }, { scale: 1, rotate: '0deg' }], { duration: 420, easing: 'cubic-bezier(.2,1.8,.4,1)' }) } }
function banner(words) { if (fast) return; const e = el('div', { class: 'ribbon' }, el('b', {}, words)); $('#air').append(e); setTimeout(() => e.remove(), 1500) }
/** The card goes from whoever plays it to the middle, turns around, and flies to whoever it hits. */
async function showCard(e) {
  sounds.flip()
  const c = card(e.card), box = el('div', { class: 'flash' }, el('div', { class: 'turn' }, c, el('div', { class: 'back' }))), chip = $('#players')?.children[e.who]?.getBoundingClientRect(), own = mine.includes(e.who)
  if (fast) return
  $('#air').append(box)
  const from = own || !chip ? [0, innerHeight * 0.5] : [chip.left + chip.width / 2 - innerWidth / 2, chip.top - innerHeight * 0.42], out = e.target === undefined ? stage?.where(e.who) : stage?.where(e.target), to = out ? [out.x - innerWidth / 2, out.y + 40 - innerHeight * 0.42] : [0, -300]
  const opts = { duration: calm ? 1 : 460, easing: 'cubic-bezier(.2,1.25,.4,1)', fill: 'both' }
  box.animate([{ transform: `translate(${from[0]}px,${from[1]}px) scale(.35) rotate(-18deg)` }, { transform: 'none' }], opts)
  box.firstChild.animate([{ transform: `rotateY(${own ? 0 : 180}deg)` }, { transform: `rotateY(${own ? 360 : 0}deg)` }], opts)
  await wait(330); (cards[e.card].go ? sounds.good : sounds.horn)(); if (!calm) stage?.thud?.(cards[e.card].go ? 0.15 : 0.4); await wait(own ? 760 : 1050)
  box.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${to[0]}px,${to[1]}px) scale(.08) rotate(24deg)`, opacity: 0.6 }], { duration: calm ? 1 : 300, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'both' }); sounds.dash(); await wait(280); box.remove()
}

function side() {
  const w = waiting(g), rank = i => 1 + g.players.filter(p => p.pos > g.players[i].pos).length
  const old = [...$('#players').children].map(x => x.className.includes('on'))
  $('#players').replaceChildren(...g.players.map((p, i) => el('li', { class: `${w === i ? 'on' : ''}${old[i] || w !== i ? '' : ' fresh'}`, style: `--c:${animals[p.animal].color};--p:${p.pos / maps[here()].goal}` }, el('span', { class: 'mug', html: face(p.animal, 58) }), el('div', {}, el('b', {}, p.name), el('small', {}, [t.square(p.pos), t.count(p.count ?? p.hand.length), p.skip > 0 && t.skips, p.less > 0 && t.less, p.dry > 0 && t.dry, p.away && t.bot].filter(Boolean).join(', '))), el('em', { 'aria-hidden': 'true' }, rank(i)), el('span', { class: 'way-bar', 'aria-hidden': 'true' }))))
}
function card(id, on, dead, i = 0) {
  const [name, text, quote] = t.cards[id]
  return el(on || dead ? 'button' : 'div', { class: `card ${cards[id].go ? 'go' : 'no'} is-${id}`, style: `--n:${i}`, ...(on || dead ? { type: 'button', onclick: on, disabled: !on } : {}) }, el('span', { class: 'art', html: picture(id) }), el('b', {}, name), el('small', {}, text), el('i', {}, quote), el('span', { class: 'foil', 'aria-hidden': 'true' }))
}
const touch = matchMedia('(pointer: coarse)').matches
/** Cards lean towards the pointer, and their picture moves apart from the background. */
document.addEventListener('pointermove', e => { const c = !calm && e.pointerType === 'mouse' && e.target.closest?.('.card'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--x', ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); c.style.setProperty('--y', ((e.clientY - r.top) / r.height - 0.5).toFixed(3)) })

function hand(waitingForStory) {
  const box = $('#mine'); if (!box || !g) return
  const me = seat(), w = waiting(g), turn = !waitingForStory && w !== null && w === me
  if (me === null || me === undefined) { box.replaceChildren(); had = []; return }
  const p = g.players[me], ask = turn && g.ask, targets = picking && playable(g, me, picking), n = p.hand.length
  const status = g.winner !== null ? '' : picking ? t.choose : ask ? t.bribeAsk(t.cards[g.ask.card][0]) : turn && g.phase === 'discard' ? t.discard : turn ? t.yours : t.turn(nameOf(w ?? g.turn))
  const old = [...had]; let fresh = 0; had = [...p.hand]
  const list = p.hand.map((id, i) => {
    const can = turn && !picking && (g.phase === 'discard' ? [] : playable(g, me, id)), was = old.indexOf(id); if (was >= 0) old.splice(was, 1)
    const use = () => { if (touch && tipped !== i) { tipped = i; tip(id, i); return } tipped = null; sounds.tap(); if (g.phase === 'discard') send({ do: 'discard', index: i }); else if (cards[id].target) { picking = id; hand() } else send({ do: 'card', card: id }) }
    const c = card(id, can && use, true, i); c.style.setProperty('--f', i - (n - 1) / 2); if (picking === id) c.classList.add('chosen')
    if (was < 0 && !fast && !calm) { const k = fresh++; c.animate([{ transform: 'translate(46vw, -46vh) rotate(50deg) scale(.4)', opacity: 0 }, { opacity: 1, offset: 0.3 }, {}], { duration: 520, delay: k * 110, easing: 'cubic-bezier(.2,1.1,.4,1)', fill: 'backwards' }); setTimeout(() => sounds.flip(), k * 110) }
    return c
  })
  tipped = null
  box.replaceChildren(el('div', { class: `act${turn ? ' on' : ''}`, hidden: g.winner !== null }, el('div', { id: 'die', html: dice(g.roll ?? 1) }), el('div', {}, el('p', { class: turn ? 'status on' : 'status', role: 'status' }, status, turn && g.plus > 0 && ` (${t.plus(g.plus)})`), el('p', { class: 'row' }, picking ? [targets.map(i => button(nameOf(i), () => { const c = picking; picking = null; send({ do: 'card', card: c, target: i }) }, 'big')), button(t.cancel, () => { picking = null; hand() }, 'link')] : ask ? [button(t.pay, () => send({ do: 'bribe', yes: true }), 'big'), button(t.take, () => send({ do: 'bribe', yes: false }))] : [g.phase === 'before' || !turn ? button(t.roll, () => send({ do: 'roll' }), 'big', { disabled: !turn }) : g.phase === 'after' && button(t.end, () => { sounds.tap(); send({ do: 'end' }) }, 'big')]))),
    el('p', { id: 'tip', hidden: true }), el('div', { class: 'cards', role: 'group', 'aria-label': t.hand, style: `--count:${n}`, onpointerdown: e => { const k = list.indexOf(e.target.closest('.card')); if (touch && k >= 0 && list[k].disabled) tip(p.hand[k], k) } }, list))
}
function tip(id, i) { const e = $('#tip'); e.hidden = false; e.replaceChildren(el('b', {}, t.cards[id][0]), ' ', t.cards[id][1]); [...root.querySelectorAll('#mine .card')].forEach((c, k) => c.classList.toggle('chosen', k === i)) }
function veil() {
  const w = waiting(g), v = $('#veil'); v.hidden = false; v.style.setProperty('--c', animals[g.players[w].animal].color)
  v.replaceChildren(el('div', {}, el('span', { html: face(g.players[w].animal, 190) }), el('h2', {}, t.pass(nameOf(w))), button(t.ready, () => { shown = w; v.hidden = true; reshow() }, 'big')))
  v.querySelector('button').focus()
}
function finish() {
  const i = g.winner, me = mine.length === 1 && mine[0] === i, order = g.players.map((p, k) => [k, p.pos]).sort((a, b) => b[1] - a[1])
  open(me ? t.youWin : t.win(nameOf(i)), el('div', { class: 'end' }, el('ol', { class: 'podium' }, order.map(([k, pos], n) => el('li', { style: `--c:${animals[g.players[k].animal].color};--n:${n}` }, el('span', { html: face(g.players[k].animal, n ? 74 : 118) }), el('b', {}, nameOf(k)), el('small', {}, t.square(pos)), el('small', { class: 'tally' }, t.tally(tally[k]))))), el('p', {}, t.winText)), el('p', { class: 'row' }, again && button(t.again, () => { dialog.close(); again() }, 'big'), button(t.menu, () => { dialog.close(); home() })))
}
home(); void raise()
