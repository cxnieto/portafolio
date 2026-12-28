import { atomsFor, runAtom, TOKENS } from "./atoms.js";

/** A program is a list of pieces joined together, or a list of cases: [{ when, pieces }]. */
export function run(program, row) {
  for (const { when, pieces } of program.cases) {
    if (when && !holds(when, row)) continue;
    const parts = pieces.map((p) => runAtom(p, row));
    return parts.some((p) => p == null) ? null : parts.join("");
  }
  return null;
}

const holds = (when, row) => {
  const cell = row[when.column] ?? "";
  const yes = when.test === "empty" ? cell.trim() === "" : when.test === "contains" ? cell.includes(when.value) : when.test === "count" ? (cell.match(TOKENS[when.token]) ?? []).length === when.value
    : when.test === "starts" ? new RegExp(`^${TOKENS[when.token].source}`, "u").test(cell) : cell === when.value;
  return yes !== Boolean(when.not);
};

const constantCost = (s) => 0.6 + s.length * (/^[\s,;:/\-_.()@#|"']+$/.test(s) ? 0.12 : 0.9);

class Heap {
  items = [];
  push(x) {
    const h = this.items;
    let i = h.push(x) - 1;
    for (let p; i && h[(p = (i - 1) >> 1)].cost > h[i].cost; i = p) [h[p], h[i]] = [h[i], h[p]];
  }
  pop() {
    const h = this.items, top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      for (let i = 0, c; (c = 2 * i + 1) < h.length; i = c) {
        if (h[c + 1]?.cost < h[c].cost) c++;
        if (h[i].cost <= h[c].cost) break;
        [h[i], h[c]] = [h[c], h[i]];
      }
    }
    return top;
  }
}

/** The cheapest ways to build every output at once. A state is one position in each output. */
export function search(outputs, atoms, { best = 12, limit = 40000 } = {}) {
  const goal = outputs.map((o) => o.length).join(), visits = new Map(), found = [], heap = new Heap();
  heap.push({ cost: 0, at: outputs.map(() => 0), piece: null, prev: null });
  for (let steps = 0; heap.items.length && found.length < best && steps < limit; steps++) {
    const node = heap.pop(), key = node.at.join(), times = visits.get(key) ?? 0;
    if (times >= best) continue;
    visits.set(key, times + 1);
    if (key === goal) {
      const pieces = [];
      for (let n = node; n.prev; n = n.prev) pieces.unshift(n.piece);
      found.push({ cost: node.cost, pieces });
      continue;
    }
    for (const { atom, cost, values } of atoms)
      if (values.every((v, i) => outputs[i].startsWith(v, node.at[i]))) heap.push({ cost: node.cost + cost - (atom.op === "date" && node.dated ? 1 : 0), dated: node.dated || atom.op === "date", at: node.at.map((p, i) => p + values[i].length), piece: atom, prev: node });
    if (node.piece?.op === "text") continue;
    const rest = outputs.map((o, i) => o.slice(node.at[i]));
    let common = 0;
    while (rest.every((r) => common < r.length && r[common] === rest[0][common])) common++;
    for (let n = 1; n <= common; n++) heap.push({ cost: node.cost + constantCost(rest[0].slice(0, n)), at: node.at.map((p) => p + n), piece: { op: "text", value: rest[0].slice(0, n) }, dated: node.dated, prev: node });
  }
  return found;
}

function conditions(rows, columns) {
  const out = [];
  for (let column = 0; column < columns; column++) {
    out.push({ test: "empty", column });
    const cells = rows.map((r) => r[column] ?? "");
    const marks = new Set(cells.flatMap((c) => c.match(/[^\p{L}\p{N}]/gu) ?? []));
    const words = new Set(cells.flatMap((c) => c.match(/[\p{L}\p{N}]+/gu) ?? []));
    for (const value of [...marks, ...words]) out.push({ test: "contains", column, value });
    for (const value of new Set(cells)) if (value) out.push({ test: "equals", column, value });
    for (const token of ["word", "digits", "letters", "chunk"]) for (const value of new Set(cells.map((c) => (c.match(TOKENS[token]) ?? []).length))) out.push({ test: "count", column, token, value });
    for (const token of ["digits", "letters", "capitals"]) out.push({ test: "starts", column, token });
  }
  return out.flatMap((c) => [c, { ...c, not: true }]);
}
const COST = { empty: 0.5, contains: 1.2, count: 1.2, starts: 1.2, equals: 2.5 };

/** Programs that agree with every example, best first. `examples` is [[row, output], ...]. */
export function learn(examples, rows = examples.map(([row]) => row), options = {}) {
  const columns = Math.max(...rows.map((r) => r.length)), inputs = examples.map(([r]) => r), outputs = examples.map(([, o]) => o);
  const coverage = (program) => rows.filter((r) => run(program, r) !== null).length / rows.length;
  const direct = (ins, outs) => search(outs, atomsFor(ins, columns), options);
  let programs = direct(inputs, outputs).map(({ cost, pieces }) => ({ cost, cases: [{ pieces }] }));
  const weak = !programs.length || programs[0].cost > 6 + 2 * examples.length;
  if (weak && examples.length > 1 && !options.flat) {
    const tried = new Map();
    for (const when of conditions(inputs, columns)) {
      const yes = inputs.map((r) => holds(when, r)), key = yes.join();
      if (!yes[0] || yes.every(Boolean)) continue;
      const cost = COST[when.test] + (when.not ? 0.3 : 0) + (when.value?.length > 1 ? 0.3 : 0);
      if (!tried.has(key)) {
        const pick = (side) => [inputs.filter((_, i) => yes[i] === side), outputs.filter((_, i) => yes[i] === side)];
        const first = direct(...pick(true))[0];
        const others = first && pick(false);
        const second = first && (direct(...others)[0] ? { cost: direct(...others)[0].cost, cases: [{ pieces: direct(...others)[0].pieces }] } : options.depth ? null : learn(others[0].map((r, i) => [r, others[1][i]]), others[0], { ...options, depth: 1 })[0]);
        tried.set(key, second ? { first, second } : null);
      }
      const split = tried.get(key);
      if (split) programs.push({ cost: 3 + cost + split.first.cost + split.second.cost, cases: [{ when, pieces: split.first.pieces }, ...split.second.cases] });
    }
  }
  return programs.map((p) => ({ ...p, cost: p.cost + 4 * (1 - coverage(p)) })).sort((a, b) => a.cost - b.cost).slice(0, 40);
}

/** Fills every row and says which ones are worth checking, because close programs disagree there. */
export function fill(examples, rows, { margin = 2.5 } = {}) {
  const programs = learn(examples, rows);
  if (!programs.length) return { program: null, values: rows.map(() => null), doubts: [] };
  const close = programs.filter((p) => p.cost <= programs[0].cost + margin);
  const values = rows.map((r) => run(programs[0], r));
  const doubts = rows.map((r, i) => {
    const options = [...new Set(close.map((p) => run(p, r)).filter((v) => v !== null))];
    return values[i] === null || options.length > 1 ? { row: i, options } : null;
  }).filter(Boolean);
  return { program: programs[0], values, doubts };
}
