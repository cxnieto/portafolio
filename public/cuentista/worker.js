// The model runs here, away from the page, so that the page answers while it writes.
import { Memory, choose, likely, load } from './engine.js'

const PARAGRAPH = 0 // The model learned from paragraphs with this between them.
let memory, tokenizer, turn = 0, ready
const rest = () => new Promise(done => setTimeout(done))
const say = id => (id === PARAGRAPH ? '\n\n' : tokenizer.decode([id]).replaceAll('\uFFFD', ''))

async function download() {
  const answer = await fetch('model.bin')
  if (!answer.ok) throw new Error(`model.bin: ${answer.status}`)
  const parts = [], reader = answer.body.getReader()
  for (let got = 0; ;) {
    const { done, value } = await reader.read()
    if (done) break
    parts.push(value)
    postMessage({ down: got += value.length })
  }
  const made = load(await new Blob(parts).arrayBuffer())
  tokenizer = made.tokenizer
  memory = new Memory(made.model)
}

async function write({ text, ids, heat, count }) {
  const mine = ++turn
  await (ready ??= download())
  if (turn !== mine) return
  if (text !== undefined) postMessage({ begin: ids = tokenizer.encode(text) })
  ids = [...ids]
  for (let n = 1; ; n++) {
    let read = 0
    for (const _ of memory.follow(ids)) if (++read % 4 === 0) { await rest(); if (turn !== mine) return }
    const options = likely(memory.logits, heat), { id } = choose(options)
    const seen = options.slice(0, 7)
    if (!seen.some(o => o.id === id)) seen[6] = options.find(o => o.id === id)
    ids.push(id)
    postMessage({ id, text: say(id), options: seen.map(o => ({ ...o, text: say(o.id) })) })
    await rest()
    if (turn !== mine) return
    if (n >= count * 2 || (n >= count && /[.!?]\s*$/.test(say(id)))) return postMessage({ pause: true })
  }
}

onmessage = async ({ data }) => {
  if (data.stop) return void turn++
  try { await write(data) } catch (e) { if (!memory) ready = undefined; postMessage({ error: String(e.message) }) }
}
