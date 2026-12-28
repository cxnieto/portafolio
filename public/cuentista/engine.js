// The model in plain JavaScript: the same steps as model.py, one token at a time and remembering the ones before.

const SPLIT = /'s|'t|'re|'ve|'m|'ll|'d| ?\p{L}+| ?\p{N}| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu

/** The tokenizer writes each byte as a letter that can be seen. This is the table of GPT-2. */
function letters() {
  const seen = [...Array(256).keys()].filter(b => (b >= 33 && b <= 126) || (b >= 161 && b <= 172) || b >= 174)
  let extra = 256
  return Array.from({ length: 256 }, (_, b) => String.fromCodePoint(seen.includes(b) ? b : extra++))
}

export class Tokenizer {
  constructor(tokens, merges) {
    this.tokens = tokens
    this.ids = new Map(tokens.map((t, i) => [t, i]))
    this.rank = new Map(merges.map((m, i) => [m, i]))
    this.letter = letters()
    this.byte = new Map(this.letter.map((c, b) => [c, b]))
  }

  encode(text) {
    // A digit is always alone, and the space before it is another piece.
    const pieces = text.split(/(\p{N})/u).flatMap(p => p.match(SPLIT) ?? [])
    return pieces.flatMap(piece => {
      let parts = [...new TextEncoder().encode(piece)].map(b => this.letter[b])
      for (;;) {
        let best = Infinity, at = -1
        for (let i = 0; i + 1 < parts.length; i++) {
          const r = this.rank.get(`${parts[i]} ${parts[i + 1]}`) ?? Infinity
          if (r < best) { best = r; at = i }
        }
        if (at < 0) break
        const pair = parts[at] + parts[at + 1]
        const next = []
        for (let i = 0; i < parts.length; i++) {
          if (parts[i] + (parts[i + 1] ?? '') === pair && this.rank.get(`${parts[i]} ${parts[i + 1]}`) === best) { next.push(pair); i++ } else next.push(parts[i])
        }
        parts = next
      }
      return parts.map(p => this.ids.get(p))
    })
  }

  /** Half of a letter can be in one token and half in the next, so the bytes of all of them are read together. */
  decode(ids) {
    return new TextDecoder().decode(Uint8Array.from(ids.flatMap(i => (i === 0 ? [] : [...this.tokens[i]].map(c => this.byte.get(c))))))
  }
}

export function load(buffer) {
  const magic = new TextDecoder().decode(new Uint8Array(buffer, 0, 4))
  if (magic !== 'CUEN') throw new Error('not a model')
  const size = new DataView(buffer).getUint32(4, true)
  const { config, tensors, tokens, merges } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 8, size)))
  let at = 8 + size
  const weights = {}
  for (const t of tensors) {
    const count = t.size ?? t.rows
    t.floats = new Float32Array(buffer.slice(at, at + count * 4))
    at += count * 4
  }
  for (const t of tensors) {
    if (t.size) { weights[t.name] = t.floats; continue }
    const small = new Int8Array(buffer, at, t.rows * t.columns), full = new Float32Array(small.length)
    for (let r = 0, i = 0; r < t.rows; r++) for (let c = 0; c < t.columns; c++, i++) full[i] = small[i] * t.floats[r]
    weights[t.name] = full
    at += small.length
  }
  return { model: new Model(config, weights), tokenizer: new Tokenizer(tokens, merges) }
}

function multiply(out, w, x) {
  const n = x.length
  for (let r = 0, i = 0; r < out.length; r++) {
    let a = 0, b = 0, c = 0, d = 0
    for (let k = 0; k < n; k += 4, i += 4) {
      a += w[i] * x[k]; b += w[i + 1] * x[k + 1]; c += w[i + 2] * x[k + 2]; d += w[i + 3] * x[k + 3]
    }
    out[r] = a + b + c + d
  }
  return out
}

function norm(out, x, scale, eps) {
  let sum = 0
  for (const v of x) sum += v * v
  const by = 1 / Math.sqrt(sum / x.length + eps)
  for (let i = 0; i < x.length; i++) out[i] = x[i] * by * scale[i]
  return out
}

export class Model {
  constructor(c, weights) {
    this.c = c
    this.w = weights
    this.head = c.width / c.heads
    const kv = this.head * c.kv_heads, f = n => new Float32Array(n)
    this.turns = Float64Array.from({ length: this.head / 2 }, (_, i) => c.rope_base ** ((-2 * i) / this.head))
    this.keys = Array.from({ length: c.layers }, () => f(kv * c.context))
    this.values = Array.from({ length: c.layers }, () => f(kv * c.context))
    this.is = { x: f(c.width), h: f(c.width), q: f(c.width), k: f(kv), v: f(kv), mix: f(c.width), o: f(c.width), gate: f(c.hidden), up: f(c.hidden), scores: f(c.context), logits: f(c.vocab) }
    this.used = 0
  }

  /** Forgets everything after a place, to go on from there in another way. */
  back(to) { this.used = Math.min(this.used, to) }

  rotate(v, place) {
    for (let start = 0; start < v.length; start += this.head) {
      for (let i = 0; i < this.turns.length; i++) {
        const angle = place * this.turns[i], cos = Math.cos(angle), sin = Math.sin(angle), at = start + 2 * i
        const [a, b] = [v[at], v[at + 1]]
        v[at] = a * cos - b * sin
        v[at + 1] = a * sin + b * cos
      }
    }
  }

  /** Reads one token and says how much it expects each of the others to come next. */
  read(token) {
    const { c, w, head, is } = this
    if (this.used >= c.context) throw new Error('full')
    const place = this.used++, kv = head * c.kv_heads, share = c.heads / c.kv_heads, root = Math.sqrt(head)
    is.x.set(w['embed.weight'].subarray(token * c.width, (token + 1) * c.width))
    for (let l = 0; l < c.layers; l++) {
      const of = n => w[`blocks.${l}.${n}.weight`], keys = this.keys[l], values = this.values[l]
      norm(is.h, is.x, of('attn_norm'), c.eps)
      multiply(is.q, of('q'), is.h); multiply(is.k, of('k'), is.h); multiply(is.v, of('v'), is.h)
      this.rotate(is.q, place); this.rotate(is.k, place)
      keys.set(is.k, place * kv); values.set(is.v, place * kv)
      is.mix.fill(0)
      for (let h = 0; h < c.heads; h++) {
        const group = Math.floor(h / share) * head
        let most = -Infinity, sum = 0
        for (let p = 0; p <= place; p++) {
          let s = 0
          for (let i = 0; i < head; i++) s += is.q[h * head + i] * keys[p * kv + group + i]
          is.scores[p] = s / root
          most = Math.max(most, is.scores[p])
        }
        for (let p = 0; p <= place; p++) sum += is.scores[p] = Math.exp(is.scores[p] - most)
        for (let p = 0; p <= place; p++) {
          const s = is.scores[p] / sum
          for (let i = 0; i < head; i++) is.mix[h * head + i] += s * values[p * kv + group + i]
        }
      }
      multiply(is.o, of('o'), is.mix)
      for (let i = 0; i < c.width; i++) is.x[i] += is.o[i]
      norm(is.h, is.x, of('ffn_norm'), c.eps)
      multiply(is.gate, of('gate'), is.h); multiply(is.up, of('up'), is.h)
      for (let i = 0; i < c.hidden; i++) is.up[i] *= is.gate[i] / (1 + Math.exp(-is.gate[i]))
      multiply(is.o, of('down'), is.up)
      for (let i = 0; i < c.width; i++) is.x[i] += is.o[i]
    }
    norm(is.h, is.x, w['norm.weight'], c.eps)
    return multiply(is.logits, w['embed.weight'], is.h)
  }
}

/** The most likely ones, with their chance. The chance is over all the words, not only these. */
export function likely(logits, heat, count = 40) {
  let most = -Infinity, sum = 0
  for (const v of logits) most = Math.max(most, v)
  const chance = Float64Array.from(logits, v => { const e = Math.exp((v - most) / heat); sum += e; return e })
  return [...chance.keys()].sort((a, b) => chance[b] - chance[a]).slice(0, count).map(id => ({ id, chance: chance[id] / sum }))
}

export function choose(options, random = Math.random) {
  let left = random() * options.reduce((a, o) => a + o.chance, 0)
  return options.find(o => (left -= o.chance) <= 0) ?? options[0]
}

/** What the model has read. Going back to an earlier word only reads again what changed after it. */
export class Memory {
  constructor(model, keep = model.c.context / 2) {
    this.model = model
    this.keep = keep
    this.start = 0
    this.read = []
  }

  /** Reads until the end of `ids`, a token each time it is asked. Afterwards `logits` is what comes next. */
  *follow(ids) {
    const { context } = this.model.c
    let same = 0
    while (same < this.read.length && this.read[same] === ids[this.start + same]) same++
    // The last one is read again even if it is the same: what matters is what the model says after it.
    same = Math.min(same, ids.length - this.start - 1)
    const left = ids.length - this.start
    if (left > context || (this.start && left < this.keep)) { this.start = ids.length > context ? ids.length - this.keep : 0; same = 0 }
    this.read.length = Math.max(0, same)
    this.model.back(this.read.length)
    while (this.start + this.read.length < ids.length) {
      const id = ids[this.start + this.read.length]
      this.logits = this.model.read(id)
      this.read.push(id)
      yield
    }
  }
}
