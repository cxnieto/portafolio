/** The small pieces every program is made of. Each one reads one row and gives a text, or null. */

const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "");
const title = (s) => s.toLowerCase().replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());

export const CASES = {
  same: (s) => s,
  lower: (s) => s.toLowerCase(),
  upper: (s) => s.toUpperCase(),
  title,
  sentence: (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
  first: (s) => s.charAt(0),
  firstUpper: (s) => s.charAt(0).toUpperCase(),
  firstLower: (s) => s.charAt(0).toLowerCase(),
  plain,
  slug: (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  noSpaces: (s) => s.replace(/\s+/g, ""),
  oneSpace: (s) => s.trim().replace(/\s+/g, " "),
  digits: (s) => s.replace(/\D+/g, ""),
  letters: (s) => s.replace(/[^\p{L}]+/gu, ""),
  alnum: (s) => s.replace(/[^\p{L}\p{N}]+/gu, ""),
  initials: (s) => (s.match(/\p{L}+/gu) ?? []).map((w) => w[0]).join("").toUpperCase(),
  capitals: (s) => (s.match(/\p{Lu}/gu) ?? []).join(""),
  noZeros: (s) => s.replace(/^0+(?=\d)/, ""),
};

export const TOKENS = {
  digits: /\d+/g,
  number: /-?\d[\d,]*(?:\.\d+)?/g,
  letters: /\p{L}+/gu,
  word: /[\p{L}\p{N}]+/gu,
  name: /\p{Lu}[\p{L}'’-]*/gu,
  capitals: /\p{Lu}+/gu,
  lower: /\p{Ll}+/gu,
  code: /[\p{L}\p{N}_.-]+/gu,
  chunk: /\S+/g,
  symbols: /[^\p{L}\p{N}\s]+/gu,
};
const SPLITS = [" ", ",", ";", ":", "/", "-", "_", ".", "|", "\t", "@", "(", ")", "[", "]", "<", ">", "=", "&", "?", "#", "'", '"', "+", "\\", "\n", "{", "}", "$", "%", "*", "~"];

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
};
const DAYS = { en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"] };
const monthOf = (word) => {
  const w = word.toLowerCase().replace(/\.$/, "");
  if (w.length < 3) return 0;
  for (const names of Object.values(MONTHS)) for (let i = 0; i < 12; i++) if (names[i].toLowerCase() === w || (w.length <= 4 && names[i].toLowerCase().startsWith(w))) return i + 1;
  return 0;
};
const YEAR = (y) => (y.length === 2 ? (+y > 68 ? 1900 : 2000) + +y : +y);
const TIME = /(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*([ap]\.?m\.?)?/i;

/** Reads a date. `order` settles 03/04: "dmy" or "mdy". */
export function parseDate(text, order) {
  const time = TIME.exec(text);
  let hour = time ? +time[1] : null;
  if (time?.[4]) hour = (hour % 12) + (/^p/i.test(time[4]) ? 12 : 0);
  const loose = text.replace(/([-/.])\1+/g, "$1");
  if (loose !== text) return parseDate(loose, order);
  const rest = time ? text.slice(0, time.index) + " " + text.slice(time.index + time[0].length) : text;
  let m, y, mo, d;
  if ((m = /\b(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)/.exec(rest))) [y, mo, d] = [+m[1], +m[2], +m[3]];
  else if ((m = /\b(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{4}|\d{2})\b/.exec(rest))) {
    [d, mo] = order === "dmy" ? [+m[1], +m[2]] : [+m[2], +m[1]];
    y = YEAR(m[3]);
  } else if ((m = /\b(\d{1,2})(?:st|nd|rd|th)?[-/. ,]*(?:de |of )?(\p{L}{3,})\.?[-/. ,]*(?:de |del )?(\d{4}|\d{2})?\b/iu.exec(rest)) && monthOf(m[2])) [d, mo, y] = [+m[1], monthOf(m[2]), m[3] ? YEAR(m[3]) : null];
  else if ((m = /(\p{L}{3,})\.?[-/. ,]*(\d{1,2})(?:st|nd|rd|th)?(?:[-/. ,]+(\d{4}|\d{2}))?\b/iu.exec(rest)) && monthOf(m[1])) [mo, d, y] = [monthOf(m[1]), +m[2], m[3] ? YEAR(m[3]) : null];
  else if ((m = /\b(\d{4})(\d{2})(\d{2})\b/.exec(rest)) && +m[2] <= 12 && +m[3] <= 31) [y, mo, d] = [+m[1], +m[2], +m[3]];
  else if ((m = /\b(\d{2})(\d{2})(\d{4})\b/.exec(rest))) [mo, d, y] = order === "dmy" ? [+m[2], +m[1], +m[3]] : [+m[1], +m[2], +m[3]];
  else if (!time) return null;
  if (mo !== undefined && (mo < 1 || mo > 12 || d < 1 || d > 31)) return null;
  return { y, mo, d, h: hour, mi: time ? +time[2] : null, s: time?.[3] ? +time[3] : null };
}
const two = (n) => (n == null ? null : String(n).padStart(2, "0"));
const one = (n) => (n == null ? null : String(n));
const weekday = (t) => (t.y && t.mo ? new Date(Date.UTC(t.y, t.mo - 1, t.d)).getUTCDay() : null);
const suffix = (d) => (d % 100 > 10 && d % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][d % 10] ?? "th"));
export const DATE_PARTS = {
  yyyy: (t) => one(t.y), yy: (t) => (t.y ? two(t.y % 100) : null), mm: (t) => two(t.mo), m: (t) => one(t.mo), dd: (t) => two(t.d), d: (t) => one(t.d),
  mon: (t) => (t.mo ? MONTHS.en[t.mo - 1].slice(0, 3) : null), month: (t) => (t.mo ? MONTHS.en[t.mo - 1] : null), mes: (t) => (t.mo ? MONTHS.es[t.mo - 1] : null),
  day: (t) => (weekday(t) === null ? null : DAYS.en[weekday(t)]), dia: (t) => (weekday(t) === null ? null : DAYS.es[weekday(t)]), ddd: (t) => (weekday(t) === null ? null : DAYS.en[weekday(t)].slice(0, 3)),
  th: (t) => (t.d ? t.d + suffix(t.d) : null), quarter: (t) => (t.mo ? String(Math.ceil(t.mo / 3)) : null),
  HH: (t) => two(t.h), H: (t) => one(t.h), hh: (t) => (t.h == null ? null : two(t.h % 12 || 12)), h: (t) => (t.h == null ? null : one(t.h % 12 || 12)),
  MM: (t) => two(t.mi), ss: (t) => (t.h == null ? null : two(t.s ?? 0)), ampm: (t) => (t.h == null ? null : t.h < 12 ? "AM" : "PM"),
};

export function parseNumber(text) {
  const m = /[-(]?\s*[$€£]?\s*-?\d[\d.,\s]*/.exec(text);
  if (!m) return null;
  let digits = m[0].replace(/[^\d.,]/g, "").replace(/[.,]$/, "");
  const comma = digits.lastIndexOf(","), dot = digits.lastIndexOf(".");
  if (comma > dot && (dot >= 0 || !/,\d{3}(,|$)/.test(digits))) digits = digits.replace(/\./g, "").replace(",", ".");
  else digits = digits.replace(/,/g, "");
  const value = Number(digits);
  return Number.isFinite(value) ? (/^\(|-/.test(m[0]) ? -value : value) : null;
}
const group = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const fixed = (n, places, grouped) => {
  const [whole, rest] = Math.abs(n).toFixed(places).split(".");
  return (n < 0 ? "-" : "") + (grouped ? group(whole) : whole) + (rest ? "." + rest : "");
};
export const NUMBERS = {
  plain: (n) => String(n), grouped: (n) => fixed(n, 0, true), whole: (n) => fixed(n, 0), down: (n) => fixed(Math.floor(n), 0), up: (n) => fixed(Math.ceil(n), 0),
  one: (n) => fixed(n, 1), two: (n) => fixed(n, 2), twoGrouped: (n) => fixed(n, 2, true), three: (n) => fixed(n, 3), oneGrouped: (n) => fixed(n, 1, true),
};

/** Moves a time to the start of its block of `floor` minutes, or to the nearest one, and adds `plus`. */
function moveTime(t, { floor, near, plus }) {
  if (t.h == null) return null;
  const minutes = t.h * 60 + t.mi + (near ? floor / 2 : 0), moved = Math.floor(minutes / floor) * floor + (plus ?? 0);
  return { ...t, h: Math.floor(moved / 60) % 24, mi: moved % 60, s: 0 };
}

const STEPS = [0.05, 0.1, 0.25, 0.5, 5, 10, 20, 25, 50, 100, 500, 1000, 100000];
const tidy = (n) => Number(n.toPrecision(12));
const TO = { down: Math.floor, up: Math.ceil, near: Math.round };

const at = (list, index) => list.at(index) ?? null;

/** Runs a piece on a row. Pieces are plain data, so a program can be saved as JSON. */
export function runAtom(atom, row) {
  if (atom.op === "text") return atom.value;
  const cell = row[atom.column];
  if (cell == null) return null;
  let part = cell;
  if (atom.op === "split") part = atom.by === " " || cell.includes(atom.by) ? at(cell.split(atom.by), atom.index) : null;
  else if (atom.op === "token") part = at(cell.match(TOKENS[atom.token]) ?? [], atom.index);
  else if (atom.op === "before") part = cell.includes(atom.mark) ? cell.slice(0, atom.last ? cell.lastIndexOf(atom.mark) : cell.indexOf(atom.mark)) : null;
  else if (atom.op === "after") part = cell.includes(atom.mark) ? cell.slice((atom.last ? cell.lastIndexOf(atom.mark) : cell.indexOf(atom.mark)) + atom.mark.length) : null;
  else if (atom.op === "between") {
    const start = cell.indexOf(atom.from), end = start < 0 ? -1 : cell.indexOf(atom.to, start + atom.from.length);
    part = end < 0 ? null : cell.slice(start + atom.from.length, end);
  } else if (atom.op === "slice") part = atom.index >= 0 ? cell.slice(atom.index, atom.index + atom.length) : cell.slice(atom.index, atom.index + atom.length || undefined);
  else if (atom.op === "date") {
    let t = parseDate(cell, atom.order);
    if (t && atom.floor) t = moveTime(t, atom);
    const value = t && DATE_PARTS[atom.part](t);
    return value == null ? null : CASES[atom.case ?? "same"](value);
  } else if (atom.op === "number") {
    let n = parseNumber(cell);
    if (n === null) return null;
    if (atom.step) n = tidy(TO[atom.to](tidy(n / atom.step)) * atom.step + (atom.plus ?? 0));
    if (atom.times) n = tidy(n * atom.times);
    return NUMBERS[atom.format](n);
  }
  if (part == null) return null;
  if (atom.trim) part = part.trim();
  if (atom.take) part = part.slice(0, atom.take);
  if (atom.pad) part = part.padStart(atom.pad, "0");
  return CASES[atom.case ?? "same"](part);
}

const CASE_COST = { same: 0, lower: 1, upper: 1, title: 1.2, sentence: 1.6, first: 1.2, firstUpper: 1.4, firstLower: 1.6, plain: 1.8, slug: 2.5, noSpaces: 2, oneSpace: 1, digits: 1.5, letters: 2, alnum: 2, initials: 1.5, capitals: 2.2, noZeros: 1.2 };

/** Every piece worth trying on these rows, with its cost. `rows` are the ones with examples. */
export function atomsFor(rows, columns) {
  const out = [], seen = new Set();
  const add = (atom, cost) => {
    const values = rows.map((r) => runAtom(atom, r));
    if (values.some((v) => v == null || v === "")) return;
    out.push({ atom, cost, values });
  };
  const cased = (atom, cost, cases = Object.keys(CASES)) => {
    for (const name of cases) add(name === "same" ? atom : { ...atom, case: name }, cost + CASE_COST[name]);
  };
  for (let column = 0; column < columns; column++) {
    const cells = rows.map((r) => r[column] ?? "");
    if (cells.some((c) => c === "")) continue;
    const far = column * 0.05;
    cased({ op: "cell", column }, 1 + far);
    if (cells.some((c) => c !== c.trim())) cased({ op: "cell", column, trim: true }, 1.1 + far);
    for (const by of SPLITS) {
      if (!cells.every((c) => c.includes(by))) continue;
      const most = Math.min(8, ...cells.map((c) => c.split(by).length));
      for (let i = 0; i < most; i++) for (const index of [i, -i - 1]) {
        const cost = 2 + i * 0.35 + (index < 0 ? 0.15 : 0) + far + (by === " " ? 0 : 0.1);
        cased({ op: "split", column, by, index }, cost);
        if (by !== " " && cells.some((c) => c.split(by).at(index) !== c.split(by).at(index).trim())) cased({ op: "split", column, by, index, trim: true }, cost + 0.1);
      }
      for (const last of [false, true]) for (const op of ["before", "after"]) cased({ op, column, mark: by, last, trim: true }, 2.3 + (last ? 0.2 : 0) + far, ["same", "lower", "upper", "title", "noSpaces", "digits", "alnum", "initials"]);
      for (const to of SPLITS) if (cells.every((c) => c.includes(to))) add({ op: "between", column, from: by, to, trim: true }, 3 + (/[()[\]<>{}]/.test(by) ? -0.7 : 0) + far);
    }
    for (const token of Object.keys(TOKENS)) {
      const most = Math.min(8, ...cells.map((c) => (c.match(TOKENS[token]) ?? []).length));
      for (let i = 0; i < most; i++) for (const index of [i, -i - 1])
        cased({ op: "token", column, token, index }, 2.2 + i * 0.35 + (index < 0 ? 0.15 : 0) + far, ["same", "lower", "upper", "title", "first", "firstUpper", "firstLower", "noZeros", "plain"]);
      for (let i = 0; i < Math.min(most, 4); i++) for (const index of [i, -i - 1]) {
        const base = { op: "token", column, token, index }, cost = 3.2 + i * 0.35 + (index < 0 ? 0.15 : 0) + far;
        if (token === "digits") for (let pad = 2; pad <= 10; pad++) if (cells.some((c) => c.match(TOKENS.digits).at(index).length < pad)) add({ ...base, pad }, cost + pad * 0.02);
        if (token === "letters") for (let take = 2; take <= 5; take++) for (const name of ["same", "upper", "lower"]) add({ ...base, take, ...(name !== "same" && { case: name }) }, cost + CASE_COST[name]);
      }
    }
    const shortest = Math.min(...cells.map((c) => c.length));
    for (let length = 1; length <= Math.min(shortest, 20); length++) for (let start = 0; start + length <= Math.min(shortest, 24); start++)
      for (const index of [start, -start - length]) cased({ op: "slice", column, index, length }, 3.4 + start * 0.05 + (index < 0 ? 0.2 : 0) + far, ["same", "lower", "upper"]);
    const orders = cells.some((c) => parseDate(c, "dmy") === null) ? [] : ["dmy"];
    if (cells.every((c) => parseDate(c, "mdy"))) orders.push("mdy");
    const same = cells.every((c) => JSON.stringify(parseDate(c, "dmy")) === JSON.stringify(parseDate(c, "mdy")));
    for (const order of same ? orders.slice(0, 1) : orders) for (const part of Object.keys(DATE_PARTS)) for (const c of ["same", "lower", "upper", "title"]) add(c === "same" ? { op: "date", column, order, part } : { op: "date", column, order, part, case: c }, 2.1 + CASE_COST[c] + far);
    if (cells.every((c) => TIME.test(c))) for (const floor of [5, 10, 15, 20, 30, 60, 120, 180, 240, 360]) for (const near of [false, true]) for (const plus of near ? [0] : [0, 15, 30, 60, 90, 120, 180, 240, floor - 1])
      for (const part of ["HH", "H", "hh", "h", "MM", "ampm"]) for (const c of part === "ampm" ? ["same", "lower"] : ["same"]) add({ op: "date", column, order: "mdy", part, floor, ...(near && { near }), ...(plus && { plus }), ...(c !== "same" && { case: c }) }, 3.6 + (plus ? 0.3 : 0) + (near ? 0.2 : 0) + far);
    if (cells.every((c) => parseNumber(c) !== null)) {
      const formats = ["plain", "grouped", "one", "two", "twoGrouped"];
      for (const step of STEPS) for (const to of Object.keys(TO)) for (const format of formats) add({ op: "number", column, format, step, to }, 3.6 + (to === "near" ? 0 : 0.2) + (step < 1 ? 0.1 : 0) + far);
      for (const step of [1, ...STEPS]) for (const plus of [step, step - 1, 1]) if (plus > 0) add({ op: "number", column, format: "plain", step, to: "down", plus }, 4.1 + far);
      for (const times of [100, 1000, 1e6, 0.01, 0.001, 1e-6, 1e-9]) for (const format of [...formats, "whole"]) add({ op: "number", column, format, times }, 4.2 + far);
    }
    if (cells.every((c) => parseNumber(c) !== null)) for (const format of Object.keys(NUMBERS)) add({ op: "number", column, format }, 2.4 + far);
  }
  return out.filter((a) => !seen.has(JSON.stringify(a.atom)) && seen.add(JSON.stringify(a.atom)));
}
