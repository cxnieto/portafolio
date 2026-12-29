// For computers without 3D: a photo of the island with the faces on top. It answers to the same calls as the stage.
export function flat(root, face) {
  const board = document.createElement('div'); board.id = 'flat'; board.innerHTML = '<img alt="">'
  let spots = [], actors = [], cones = []
  let way = null; const now = []
  const world = id => { if (id === way) return; way = id; spots = []; board.firstChild.src = `art/board-${id}.webp`; fetch(`art/board-${id}.json`).then(r => r.json()).then(x => { if (way === id) { spots = x; settle() } }).catch(() => {}) }
  const settle = (list = now) => { now.splice(0, 9, ...list); now.forEach((at, i) => { const p = spots[at], a = actors[i]; if (!p || !a) return; const here = now.flatMap((x, k) => (x === at ? [k] : [])), n = here.indexOf(i) - (here.length - 1) / 2; a.style.left = `${p[0] + n * 2.6}%`; a.style.top = `${p[1]}%` }) }
  const none = () => 0
  return {
    all: false, world, settle, size: none, pick: none, view: none, drag: none, zoom: none, vehicle: none, scene: none, travel: (i, _, to) => { now[i] = to; settle(); return 400 }, riding: () => null, lookAt: none, win: none,
    home() { document.body.prepend(board); board.className = 'front' }, start(animals, at) { document.body.prepend(board); board.className = ''; for (const a of actors) a.remove(); actors = animals.map(a => { const e = document.createElement('i'); e.innerHTML = face(a, 40); board.append(e); return e }); settle(at) },
    turn(i) { actors.forEach((a, k) => a.classList.toggle('on', k === i)) }, roll: () => 500, hop(i, _, to) { now[i] = to; settle(); return 190 }, thrown(i, to) { now[i] = to; settle(); return 400 },
    cones(list) { for (const c of cones) c.remove(); cones = list.map(at => { const e = document.createElement('i'); e.className = 'cone'; [e.style.left, e.style.top] = (spots[at] ?? [0, 0]).map(x => `${x}%`); board.append(e); return e }) },
    where(i) { const r = actors[i]?.getBoundingClientRect(); return r && { x: r.left + r.width / 2, y: r.top } }
  }
}
