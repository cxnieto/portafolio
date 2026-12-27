// Every sound is made on the spot, without files: a little band, engines, horns and cards.
export const tune = { quiet: false, silent: false }
let audio, master, noise
function ready() {
  if (!audio) { audio = new AudioContext(); master = audio.createDynamicsCompressor(); master.connect(audio.destination); noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  if (audio.state === 'suspended') void audio.resume()
  return audio.currentTime
}
/** A note: [frequency or [from, to], seconds, shape, loudness, start] */
function note([f, long, type = 'triangle', loud = 0.14, after = 0], out = master) { const at = audio.currentTime + after, o = audio.createOscillator(), g = audio.createGain(), [a, b] = Array.isArray(f) ? f : [f, f]; o.type = type; o.frequency.setValueAtTime(a, at); if (a !== b) o.frequency.exponentialRampToValueAtTime(b, at + long); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(loud, at + 0.008); g.gain.exponentialRampToValueAtTime(0.0005, at + long); o.connect(g).connect(out); o.start(at); o.stop(at + long + 0.02) }
/** Air: [from Hz, to Hz, seconds, loudness, start] */
function air([a, b, long, loud = 0.2, after = 0, q = 1], out = master) { const at = audio.currentTime + after, s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(a, at); f.frequency.exponentialRampToValueAtTime(b, at + long); g.gain.setValueAtTime(loud, at); g.gain.exponentialRampToValueAtTime(0.0005, at + long); s.connect(f).connect(g).connect(out); s.start(at, Math.random() * 0.5); s.stop(at + long + 0.02) }
const make = (notes = [], airs = []) => () => { if (tune.quiet) return; try { ready(); for (const n of notes) note(n); for (const a of airs) air(a) } catch { /* no sound here */ } }
const scale = [523, 587, 659, 784, 880, 1047, 1175, 1319]
export const sounds = {
  tap: make([[[420, 640], 0.07, 'square', 0.05]], [[2400, 1200, 0.04, 0.08]]), hop: make([[[300, 720], 0.16, 'sine', 0.2]]),
  step: k => make([[[scale[k % 8] * 0.75, scale[k % 8]], 0.1, 'sine', 0.16]], [[900, 300, 0.05, 0.1]])(),
  roll: make([], [[1800, 900, 0.05, 0.3], [1500, 800, 0.05, 0.25, 0.09], [2000, 900, 0.04, 0.2, 0.17], [1500, 700, 0.05, 0.2, 0.24]]), knock: (n = 1) => make([[[190, 70], 0.12, 'sine', 0.3 * n]], [[1200, 300, 0.07, 0.35 * n]])(),
  coin: make([[988, 0.08, 'square', 0.06], [1319, 0.3, 'square', 0.06, 0.07]]), good: make([[523, 0.12, 'triangle', 0.14], [659, 0.12, 'triangle', 0.14, 0.08], [784, 0.26, 'triangle', 0.16, 0.16]]),
  bad: make([[[330, 220], 0.18, 'sawtooth', 0.09], [[247, 130], 0.34, 'sawtooth', 0.09, 0.16]]), fall: make([[[900, 160], 0.5, 'sine', 0.18]]), flip: make([], [[1200, 4200, 0.09, 0.16]]), dash: make([], [[500, 3200, 0.24, 0.2]]),
  horn: make([[330, 0.16, 'square', 0.07], [415, 0.16, 'square', 0.07], [330, 0.34, 'square', 0.07, 0.2], [415, 0.34, 'square', 0.07, 0.2]]), motor: make([[[60, 150], 0.7, 'sawtooth', 0.13], [[90, 210], 0.7, 'square', 0.04]], [[200, 700, 0.6, 0.12]]), train: make([[622, 0.5, 'triangle', 0.1], [784, 0.5, 'triangle', 0.1, 0.02]], [[300, 2600, 0.9, 0.16, 0.2]]),
  siren: make([0, 1, 2].flatMap(i => [[[660, 990], 0.2, 'triangle', 0.1, i * 0.4], [[990, 660], 0.2, 'triangle', 0.1, i * 0.4 + 0.2]])), crash: make([[[160, 40], 0.5, 'sawtooth', 0.22]], [[3000, 200, 0.6, 0.55], [5000, 2400, 0.3, 0.2, 0.06]]), clang: make([[520, 0.7, 'square', 0.05], [787, 0.6, 'square', 0.05], [1113, 0.5, 'triangle', 0.08]], [[2600, 1200, 0.1, 0.35]]),
  splash: make([[[500, 1400], 0.12, 'sine', 0.1, 0.05]], [[1600, 400, 0.7, 0.35, 0, 0.6]]), bark: make([[[520, 260], 0.1, 'sawtooth', 0.16], [[560, 250], 0.13, 'sawtooth', 0.16, 0.17]], [[1100, 500, 0.08, 0.2], [1100, 500, 0.1, 0.2, 0.17]]), crowd: make([0, 1, 2, 3].map(i => [[300 + i * 40, 240 + i * 30], 0.2, 'sawtooth', 0.05, i * 0.24]), [0, 1, 2, 3, 4].map(i => [900, 700, 0.12, 0.2, i * 0.24])),
  turn: make([[659, 0.12, 'triangle', 0.14], [988, 0.3, 'triangle', 0.16, 0.11]]), firework: make([[[300, 1300], 0.2, 'sine', 0.05]], [[2500, 300, 0.7, 0.24, 0.12, 0.7]]), win: make([523, 659, 784, 1047, 784, 1047, 1319].flatMap((f, i) => [[f, i > 5 ? 0.9 : 0.2, 'triangle', 0.16, i * 0.13], [f / 2, i > 5 ? 0.9 : 0.2, 'square', 0.04, i * 0.13]]))
}

// The band: sixteen steps to a bar, four chords, bass, marimba, shaker and drum. The tune is made up as it goes, inside the chord.
const CHORDS = [[262, 330, 392], [220, 262, 330], [294, 349, 440], [196, 247, 294]], BASS = [131, 110, 147, 98], STEP = 0.137
let playing = null, next = 0, step = 0, band
export function music(on) {
  clearInterval(playing); playing = null
  if (!on || tune.silent) { if (band) band.gain.setTargetAtTime(0, audio.currentTime, 0.3); return }
  playing = setInterval(() => {
    if (document.hidden || !navigator.userActivation?.hasBeenActive) return
    try { const now = ready(); band ??= (() => { const x = audio.createGain(); x.gain.value = 0; x.connect(master); return x })(); band.gain.setTargetAtTime(0.5, now, 0.6); if (next < now) next = now + 0.05
      while (next < now + 0.3) { const s = step % 16, bar = Math.floor(step / 16) % 4, c = CHORDS[bar], after = next - now
        if ([0, 6, 10].includes(s)) note([BASS[bar], 0.3, 'triangle', 0.2, after], band)
        if ([0, 3, 6, 8, 11, 14].includes(s) && Math.random() < 0.8) note([c[(Math.random() * 3) | 0] * (Math.random() < 0.4 ? 4 : 2), 0.22, 'sine', 0.1, after], band)
        if ([4, 12].includes(s)) c.forEach(f => note([f, 0.12, 'triangle', 0.035, after], band))
        air([7000, 6000, 0.035, s % 4 === 2 ? 0.07 : 0.03, after], band); if (s % 8 === 0) note([[120, 45], 0.14, 'sine', 0.3, after], band); if (s % 8 === 4) air([2200, 1500, 0.07, 0.1, after], band)
        step++; next += STEP * (s % 2 ? 0.92 : 1.08) }
    } catch { clearInterval(playing) }
  }, 90)
}
