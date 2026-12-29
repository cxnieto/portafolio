// The rules of the board game, with no screen and no network. The same moves with the same luck always give the same game.
const lay = (goal, spots) => { const board = Array.from({ length: goal + 1 }, () => 'road'); for (const [kind, list] of Object.entries(spots)) for (const i of list) { if (board[i] !== 'road') throw new Error(`two things in square ${i}`); board[i] = kind } board[0] = 'home'; board[goal] = 'goal'; return { goal, board } }
/** The three maps. The city has the squares of the original board, in the order of the road, except that 65 and 72 changed places. */
export const maps = {
  ciudad: lay(99, {
    stop: [1, 9, 20, 27, 43, 60, 81, 90], cash: [4, 14, 24, 34, 46, 57, 63, 71, 72, 75, 82, 86, 91, 96], light: [5, 45, 61, 87], jail: [7, 36, 74],
    place: [12, 17, 31, 38, 52, 58, 65, 78], cone: [13, 23, 56, 85], gas: [16, 33, 64, 70], police: [21, 49, 67, 98], flood: [25, 69, 83, 95], bump: [28, 80, 93], zebra: [41, 47, 54, 89]
  }),
  /** A party gives a card to everybody, and two to whoever finds it. */
  pais: lay(80, {
    stop: [6, 20, 34, 50, 66], cash: [4, 12, 19, 27, 31, 36, 41, 48, 55, 62, 68, 73, 78], light: [14, 24, 54], jail: [21, 44, 67],
    place: [3, 8, 17, 23, 38, 43, 47, 53, 57, 60, 64, 70], cone: [16, 32, 59, 74], gas: [9, 25, 39, 56, 69], police: [26, 52, 72], flood: [15, 33, 51, 65, 77], bump: [22, 37, 58, 76], zebra: [11, 30, 49, 63], fiesta: [2, 28, 35, 61]
  }),
  /** Shorter and rougher. A chest gives two cards. */
  oro: lay(70, {
    stop: [2, 14, 27, 38, 48, 61], cash: [5, 12, 18, 24, 31, 40, 45, 51, 57, 65], light: [9, 43, 60], jail: [15, 37, 56],
    place: [3, 11, 29, 36, 58, 63, 67], cone: [7, 20, 41, 52], gas: [13, 26, 44], police: [22, 46, 64], flood: [17, 32, 50, 62], bump: [10, 28, 47], zebra: [4, 25, 35, 53], chest: [8, 21, 33, 54]
  })
}
const of = g => maps[g.map] ?? maps.ciudad

export const cards = {
  pirata: { go: true, n: 4, vehicle: true }, taxi: { go: true, n: 4, vehicle: true }, bus: { go: true, n: 4, vehicle: true }, diablo: { go: true, n: 4, vehicle: true }, metro: { go: true, n: 2, vehicle: true }, soborno: { go: true, n: 4 },
  cono: { n: 5, target: true }, firulais: { n: 3, target: true }, choque: { n: 4, target: true }, policia: { n: 2, target: true }, protesta: { n: 2 }, gasolina: { n: 2 }
}
const HAND = 5
const copy = x => JSON.parse(JSON.stringify(x))

/** Luck lives inside the game, so that everybody sees the same. */
function luck(g, n) { g.seed = (Math.imul(g.seed ^ (g.seed >>> 15), 0x2c1b3c6d) + 0x9e3779b9) | 0; let t = g.seed ^ (g.seed >>> 12); t = Math.imul(t, 0x297a2d39); t ^= t >>> 15; return (t >>> 0) % n }
const die = g => 1 + luck(g, 6)
function shuffle(g, list) { for (let i = list.length - 1; i > 0; i--) { const j = luck(g, i + 1); [list[i], list[j]] = [list[j], list[i]] } return list }

export function newGame(players, seed, map = 'ciudad') {
  const g = { map: Object.hasOwn(maps, map) ? map : 'ciudad', seed: seed | 0, players: players.map((p, i) => ({ name: p.name, animal: p.animal ?? i, bot: !!p.bot, pos: 0, hand: [], skip: 0, less: 0, dry: 0 })), deck: [], discard: [], cones: [], turn: 0, phase: 'before', plus: 0, roll: null, last: 0, ask: null, winner: null, round: 1, events: [], step: 0 }
  g.deck = shuffle(g, Object.entries(cards).flatMap(([id, c]) => Array(c.n).fill(id)))
  for (const p of g.players) draw(g, p, 3)
  g.turn = luck(g, g.players.length)
  return g
}
function draw(g, p, n) {
  let got = 0
  while (n-- > 0) {
    if (!g.deck.length) { g.deck = shuffle(g, g.discard); g.discard = [] }
    if (!g.deck.length) break
    p.hand.push(g.deck.pop()); got++
  }
  return got
}
const say = (g, what, who, more = {}) => g.events.push({ what, who, ...more })
const drop = (g, p, i) => g.discard.push(...p.hand.splice(i, 1))
export const safe = (g, p) => of(g).board[p.pos] === 'place'
/** Two in the same square block the road for the ones behind. */
export const jammed = (g, at, me) => at > 0 && at < of(g).goal && g.players.filter((p, i) => i !== me && p.pos === at).length >= 2

function walk(g, me, n, { free = false, train = false } = {}) {
  const p = g.players[me], path = [p.pos], { board, goal } = of(g)
  for (let i = 0; i < n && p.pos < goal; i++) {
    const next = p.pos + 1
    if (!train && jammed(g, next, me)) { say(g, 'jam', me); break }
    p.pos = next; path.push(next)
    if (board[next] === 'cash') { say(g, 'cash', me, { n: draw(g, p, 1) }) }
    const put = g.cones.indexOf(next)
    if (!free && !train && (put >= 0 || board[next] === 'cone')) { if (put >= 0) g.cones.splice(put, 1); say(g, 'cone', me); break }
  }
  say(g, 'walk', me, { path })
  if (p.pos >= goal) { g.winner = me; g.phase = 'over'; say(g, 'win', me) }
  return path.length > 1
}
function jump(g, me, to) { const p = g.players[me], from = p.pos; p.pos = Math.max(0, to); say(g, 'jump', me, { path: [from, p.pos] }) }
function cell(g, me) { const p = g.players[me]; g.discard.push(...p.hand.splice(0)); draw(g, p, 2) }

function land(g, me, chain = 0) {
  const p = g.players[me], { board, goal } = of(g)
  if (g.phase === 'over') return
  switch (board[p.pos]) {
    case 'light': p.skip++; say(g, 'light', me); break
    case 'police': { say(g, 'police', me); let at = p.pos; while (at > 0 && board[at] !== 'jail') at--; jump(g, me, at); cell(g, me); break }
    case 'jail': say(g, 'jail', me); cell(g, me); break
    case 'bump': say(g, 'bump', me); jump(g, me, p.pos - 2); break
    case 'flood': p.less = 2; say(g, 'flood', me); break
    case 'zebra': { const r = die(g); say(g, 'zebra', me, { roll: r }); if (r > 4) walk(g, me, 3, { free: true }); break }
    case 'gas': if (chain < 3) { const r = die(g); say(g, 'gas', me, { roll: r }); if (walk(g, me, r, { free: r > 3 })) land(g, me, chain + 1) } break
    case 'stop': { let at = p.pos + 1; while (at < goal && board[at] !== 'stop') at++; if (at < goal) { say(g, 'stop', me); jump(g, me, at) } break }
    case 'chest': say(g, 'chest', me, { n: draw(g, p, 2) }); break
    case 'fiesta': say(g, 'fiesta', me, { n: draw(g, p, 2) }); g.players.forEach((q, i) => { if (i !== me) draw(g, q, 1) }); break
  }
}

/** What the card would do now. Null means that it cannot be played. */
export function playable(g, me, id) {
  const p = g.players[me], c = cards[id], { board, goal } = of(g)
  if (g.winner !== null || g.ask || g.turn !== me || !['before', 'after'].includes(g.phase) || !p.hand.includes(id)) return null
  if (c.go && p.dry) return null
  if (id === 'soborno') return null
  if (id === 'diablo' && g.phase !== 'before') return null
  if (id === 'bus' && !g.last) return null
  if (id === 'pirata' && !g.players.some((q, i) => i !== me && q.pos - 1 > p.pos)) return null
  if (id === 'cono' && g.cones.length >= 10) return null
  if (!c.target) return []
  const others = g.players.flatMap((q, i) => (i !== me && !safe(g, q) && (id !== 'cono' || (q.pos + 1 < goal && !g.cones.includes(q.pos + 1) && board[q.pos + 1] !== 'cone')) && (!['choque', 'policia'].includes(id) || (q.count ?? q.hand.length) > 0) ? [i] : []))
  return others.length ? others : null
}

function hit(g, id, from, to) {
  const q = g.players[to]
  if (id === 'cono') { if (!g.cones.includes(q.pos + 1)) g.cones.push(q.pos + 1); say(g, 'placed', to, { at: q.pos + 1 }) }
  if (id === 'firulais') { q.skip++; say(g, 'firulais', to) }
  if (id === 'choque') { const own = q.hand.flatMap((h, i) => (cards[h].vehicle ? [i] : [])); if (own.length) { const i = own[luck(g, own.length)]; say(g, 'lost', to, { cards: [q.hand[i]] }); drop(g, q, i) } }
  if (id === 'policia') { const lost = []; for (let k = 0; k < 2; k++) { const own = q.hand.flatMap((h, i) => (cards[h].go ? [i] : [])); if (own.length) { const i = own[luck(g, own.length)]; lost.push(q.hand[i]); drop(g, q, i) } } say(g, 'lost', to, { cards: lost }) }
  if (id === 'protesta') { const n = q.hand.length; g.discard.push(...q.hand.splice(0)); draw(g, q, n); say(g, 'swap', to) }
  if (id === 'gasolina') { const r = die(g); if (r > 3) q.dry = to === from ? 1 : 2; say(g, 'dry', to, { roll: r, dry: r > 3 }) }
}
/** Whoever has the bribe in hand is asked before a red card hits. */
function settle(g) {
  const a = g.ask
  while (a.queue.length) {
    const to = a.queue[0]
    if (g.players[to].hand.includes('soborno') && to !== a.from) { a.who = to; return }
    a.queue.shift(); hit(g, a.card, a.from, to)
  }
  g.ask = null
}

function pass(g) {
  const p = g.players[g.turn]
  p.dry = Math.max(0, p.dry - 1)
  g.plus = 0; g.phase = 'before'; g.roll = null
  for (let i = 0; i < g.players.length * 4; i++) {
    g.turn = (g.turn + 1) % g.players.length
    if (g.turn === 0) g.round++
    const q = g.players[g.turn]
    if (!q.skip) break
    q.skip--; q.dry = Math.max(0, q.dry - 1); say(g, 'skip', g.turn)
  }
}

/** Gives the next game, or null if the move is not allowed. It never changes the one it receives. */
export function act(game, me, move) {
  const g = copy(game)
  g.events = []; g.step++
  const p = g.players[me]
  if (!p || g.winner !== null) return null
  if (g.ask) {
    if (move.do !== 'bribe' || g.ask.who !== me) return null
    g.ask.queue.shift()
    if (move.yes) { drop(g, p, p.hand.indexOf('soborno')); say(g, 'bribe', me, { card: g.ask.card }) } else hit(g, g.ask.card, g.ask.from, me)
    delete g.ask.who; settle(g)
    return g
  }
  if (g.turn !== me) return null
  if (move.do === 'roll' && g.phase === 'before') {
    const r = die(g), total = Math.max(1, r + g.plus - p.less)
    say(g, 'roll', me, { roll: r, total })
    p.less = 0; g.roll = r; g.last = r; g.phase = 'after'
    if (walk(g, me, total, { free: r > 3 })) land(g, me)
    return g
  }
  if (move.do === 'card') {
    const targets = playable(g, me, move.card)
    if (!targets || (cards[move.card].target && !targets.includes(move.target))) return null
    drop(g, p, p.hand.indexOf(move.card))
    say(g, 'card', me, { card: move.card, target: move.target })
    const go = { taxi: 3, metro: 8, bus: g.last }[move.card]
    if (go) { if (walk(g, me, go, { free: go > 3, train: move.card === 'metro' })) land(g, me) }
    else if (move.card === 'diablo') g.plus += 2
    else if (move.card === 'pirata') { jump(g, me, Math.min(...g.players.filter((q, i) => i !== me && q.pos - 1 > p.pos).map(q => q.pos)) - 1); land(g, me) }
    else { g.ask = { card: move.card, from: me, queue: cards[move.card].target ? [move.target] : g.players.flatMap((q, i) => (safe(g, q) && i !== me ? [] : [i])) }; settle(g) }
    return g
  }
  if (move.do === 'end' && g.phase === 'after') {
    draw(g, p, 1)
    if (p.hand.length > HAND) { g.phase = 'discard'; return g }
    pass(g); return g
  }
  if (move.do === 'discard' && g.phase === 'discard' && Number.isInteger(move.index) && p.hand[move.index]) {
    drop(g, p, move.index)
    if (p.hand.length <= HAND) pass(g)
    return g
  }
  return null
}

/** Whose answer the game is waiting for. */
export const waiting = g => (g.winner !== null ? null : g.ask ? g.ask.who : g.turn)

/** What each one may see: their own hand, and only how many cards the others have. */
export function view(g, me) {
  const v = copy(g)
  v.me = me; v.left = v.deck.length; delete v.deck; delete v.seed; v.discard = v.discard.slice(-1)
  v.players.forEach((p, i) => { p.count = p.hand.length; if (i !== me) p.hand = [] })
  return v
}

/** A decent player: it goes ahead when it can, and bothers whoever is winning. */
export function think(g, me) {
  const p = g.players[me], { board, goal } = of(g)
  if (g.ask) return { do: 'bribe', yes: ['firulais', 'policia', 'gasolina'].includes(g.ask.card) || p.hand.filter(h => h === 'soborno').length > 1 || luck({ seed: g.seed + g.step }, 2) === 0 }
  if (g.phase === 'discard') { const worth = { protesta: 0, gasolina: 1, cono: 2, choque: 3, diablo: 4, firulais: 5, policia: 5, bus: 6, taxi: 7, soborno: 8, pirata: 9, metro: 10 }; return { do: 'discard', index: p.hand.map((h, i) => [worth[h], i]).sort((a, b) => a[0] - b[0])[0][1] } }
  const good = { road: 0, cash: 1, place: 1, stop: 5, gas: 3, zebra: 1, goal: 99, home: 0, cone: -1, bump: -2, flood: -2, light: -4, jail: -3, police: -9, chest: 3, fiesta: 2 }
  const lead = i => g.players[i].pos
  let best = null
  for (const id of new Set(p.hand)) {
    const t = playable(g, me, id)
    if (!t) continue
    let score = 0, target
    const go = { taxi: 3, metro: 8, bus: g.last }[id]
    if (go) score = go + good[board[Math.min(goal, p.pos + go)]] - 1.5
    else if (id === 'pirata') { const to = Math.min(...g.players.filter((q, i) => i !== me && q.pos - 1 > p.pos).map(q => q.pos)) - 1; score = to - p.pos + good[board[to]] - 5 }
    else if (id === 'diablo') score = 1.5
    else if (t.length) { target = [...t].sort((a, b) => lead(b) - lead(a))[0]; score = lead(target) >= p.pos - 3 ? 3 : 0.5 }
    else if (id === 'protesta') score = p.hand.length <= 2 ? 1 : -1
    else if (id === 'gasolina') score = p.hand.some(h => cards[h].go) ? -1 : 2
    if (score > (best?.score ?? 0.8)) best = { score, move: { do: 'card', card: id, target } }
  }
  return best?.move ?? { do: g.phase === 'before' ? 'roll' : 'end' }
}
