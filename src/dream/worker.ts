/** The network, away from the page so that it never stops the scroll. The engine is tools/dream/dream.c. */
interface Engine {
  memory: WebAssembly.Memory;
  weight(k: number): number;
  bias(k: number): number;
  frames(): number;
  gelu(): number;
  next(button: number): void;
}
const IN = [20, 24, 24, 48, 48, 72, 72, 72, 144, 48, 96, 24, 48, 24, 24], OUT = [24, 24, 48, 48, 72, 72, 72, 72, 48, 48, 24, 24, 24, 24, 4], CELLS = 48 * 48;

function half(h: number) {
  const e = (h >> 10) & 31, f = h & 1023, v = e ? 2 ** (e - 15) * (1 + f / 1024) : (2 ** -14 * f) / 1024;
  return h >> 15 ? -v : v;
}
/** The error function, summed by Simpson's rule: it runs once, to fill a table. */
function erf(x: number) {
  const n = 120, step = Math.min(Math.abs(x), 6) / n, g = (v: number) => Math.exp(-v * v);
  let sum = 0;
  for (let i = 0; i < n; i++) sum += ((g(i * step) + 4 * g((i + 0.5) * step) + g((i + 1) * step)) * step) / 6;
  return (Math.sign(x) * sum * 2) / Math.sqrt(Math.PI);
}

async function load(): Promise<Engine> {
  const [code, data] = await Promise.all(["dream.wasm", "dream.bin"].map((f) => fetch(`/dream/${f}`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${f}: ${r.status}`))))));
  const x = (await WebAssembly.instantiate(code, {})).instance.exports as unknown as Engine;
  const packed = new Uint16Array(data);
  let at = 0;
  const fill = (to: number, n: number) => {
    const out = new Float32Array(x.memory.buffer, to, n);
    for (let i = 0; i < n; i++) out[i] = half(packed[at++]);
  };
  IN.forEach((from, k) => {
    fill(x.weight(k), OUT[k] * from * (k === 14 ? 1 : 9));
    fill(x.bias(k), OUT[k]);
  });
  const table = new Float32Array(x.memory.buffer, x.gelu(), 4097);
  for (let i = 0; i < 4097; i++) table[i] = (i / 256 - 8) * 0.5 * (1 + erf((i / 256 - 8) / Math.SQRT2));
  return x;
}

const engine = load();
engine.then(() => postMessage({ ready: true }), () => postMessage({ failed: true }));
onmessage = async (e: MessageEvent<{ past: Uint8Array[]; button: number; turn: number }>) => {
  const x = await engine, cells = new Uint8Array(x.memory.buffer, x.frames(), 6 * CELLS), start = performance.now();
  e.data.past.forEach((f, i) => cells.set(f, i * CELLS));
  x.next(e.data.button);
  postMessage({ frame: cells.slice(4 * CELLS, 5 * CELLS), sure: cells.slice(5 * CELLS, 6 * CELLS), ms: performance.now() - start, turn: e.data.turn });
};
