import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { useI18n } from "../../i18n/i18n";
import { Breakout, S } from "../../dream/game";
import styles from "./Dream.module.css";

const TICK = 66, LOOK = 4, PX = 16;
const DREAM = ["#9d7bff", "#7f8dff", "#5fa8ff", "#4fd0f0"], CELLS = S * S;
type Reply = { ready?: true; failed?: true; frame: Uint8Array; sure: Uint8Array; ms: number; turn: number };

/** One board in two halves: the game on the left of `cut`, what the network imagines on the right. */
function draw(canvas: HTMLCanvasElement, real: Uint8Array, dream: Uint8Array, cut: number, raw: boolean, sure?: Uint8Array) {
  const c = canvas.getContext("2d")!, w = canvas.width, edge = cut * w;
  c.shadowBlur = 0;
  c.fillStyle = "#101830";
  c.fillRect(0, 0, w, w);
  c.fillStyle = "#0b1424";
  c.fillRect(edge, 0, w - edge, w);
  const side = (frame: Uint8Array, dreamed: boolean) => {
    c.save();
    c.beginPath();
    c.rect(dreamed ? edge : 0, 0, dreamed ? w - edge : edge, w);
    c.clip();
    for (let y = 2; y < S; y++)
      for (let x = 2, end; x < S - 2; x = end) {
        const kind = frame[y * S + x], i = y * S + x;
        end = x + 1;
        if (kind < 2 || (dreamed && !raw && sure && sure[i] < 30)) continue;
        while (end < S - 2 && frame[y * S + end] === kind && end - x < (kind === 2 ? 3 : 48)) end++;
        c.fillStyle = dreamed ? (kind === 2 ? DREAM[((y >> 1) - 3) & 3] : "#64ffda") : kind === 2 ? "#7c88a8" : "#ffffff";
        c.shadowColor = c.fillStyle;
        c.shadowBlur = dreamed ? 22 : 0;
        const gap = kind === 2 ? 1.5 : 0;
        c.beginPath();
        c.roundRect(x * PX + gap, y * PX - (kind === 2 ? 3 : 0), (end - x) * PX - 2 * gap, PX + (kind === 2 ? 6 : 1), kind === 2 ? 5 : 2);
        c.fill();
      }
    c.restore();
  };
  side(real, false);
  side(dream, true);
}
/** The dream still follows the game while its ball is next to the real one and it has not invented others. */
function follows(frame: Uint8Array, [bx, by]: [number, number]) {
  let near = 0, loose = 0;
  for (let y = 14; y < 42; y++)
    for (let x = 2; x < S - 2; x++) {
      if (frame[y * S + x] !== 3) continue;
      if (x >= bx - 2 && x <= bx + 3 && y >= by - 2 && y <= by + 3) near++;
      else loose++;
    }
  return loose < 6 && (near > 1 || by < 14 || by > 39);
}

function Dream() {
  const { t } = useI18n();
  const board = useRef<HTMLCanvasElement>(null), stage = useRef<HTMLDivElement>(null), cut = useRef(0.5);
  const keys = useRef({ left: false, right: false, last: -1e9 }), paint = useRef(() => {});
  const [state, setState] = useState({ ms: 0, wrong: 0, held: 0, lost: false, mine: false, failed: false });
  const [split, setSplit] = useState(50), [alone, setAlone] = useState(false);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const flags = useRef({ paused, alone });

  useEffect(() => {
    flags.current = { paused, alone };
  }, [paused, alone]);

  useEffect(() => {
    const game = new Breakout(), net = new Worker(new URL("../../dream/worker.ts", import.meta.url), { type: "module" });
    let seenFrames: Uint8Array[] = [], past: Uint8Array[] = [], busy = true, failed = false, held = 0, astray = 0, seen = true, turn = 0, times: number[] = [];
    let last: [Uint8Array, Uint8Array, Uint8Array?];
    const show = () => draw(board.current!, last[0], last[1], cut.current, flags.current.alone, last[2]);
    paint.current = show;
    const restart = () => {
      seenFrames = [];
      for (let i = 0; i < 4; i++) {
        seenFrames.push(game.frame());
        if (i < 3) game.step(game.pilot());
      }
      past = [...seenFrames];
      [held, astray] = [0, 0];
      turn++;
      last = [past[3], past[3]];
      show();
    };
    restart();
    net.onmessage = ({ data }: MessageEvent<Reply>) => {
      if (data.failed) return void ((failed = true), (busy = false), setState((s) => ({ ...s, failed: true })));
      busy = false;
      if (data.ready || data.turn !== turn) return;
      past = [...past.slice(1), data.frame];
      const real = seenFrames[3];
      last = [real, data.frame, data.sure];
      show();
      times = [...times.slice(-14), data.ms];
      astray = follows(data.frame, game.ball) ? 0 : astray + 1;
      held++;
      let wrong = 0;
      for (let i = 0; i < CELLS; i++) if (real[i] !== data.frame[i]) wrong++;
      const ms = [...times].sort((a, b) => a - b)[times.length >> 1], lost = flags.current.alone && astray > 6;
      setState((s) => ({ ...s, ms, wrong, held, lost, mine: performance.now() - keys.current.last < 4000 }));
      if (!flags.current.alone && held >= LOOK) [past, held, astray] = [[...seenFrames], 0, 0];
    };
    const timer = setInterval(() => {
      if (busy || flags.current.paused || !seen || document.hidden) return;
      const k = keys.current, mine = performance.now() - k.last < 4000, button = mine ? (k.left && !k.right ? 0 : k.right && !k.left ? 2 : 1) : game.pilot();
      if (game.step(button)) return restart();
      seenFrames = [...seenFrames.slice(1), game.frame()];
      if (failed) {
        last = [seenFrames[3], seenFrames[3]];
        return show();
      }
      busy = true;
      net.postMessage({ past, button, turn });
    }, TICK);
    const watch = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    watch.observe(stage.current!);
    const press = (e: KeyboardEvent, down: boolean) => {
      const side = ({ ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" } as const)[e.key as "a"];
      if (!side || !seen || (e.target as HTMLElement).closest?.("input")) return;
      Object.assign(keys.current, { [side]: down, last: performance.now() });
    };
    const down = (e: KeyboardEvent) => press(e, true), up = (e: KeyboardEvent) => press(e, false);
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    return () => {
      clearInterval(timer);
      net.terminate();
      watch.disconnect();
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
    };
  }, []);

  const slide = (v: number) => {
    cut.current = v / 100;
    setSplit(v);
    paint.current();
  };
  const hold = (side: "left" | "right", down: boolean) => (e: PointerEvent) => {
    e.preventDefault();
    Object.assign(keys.current, { [side]: down, last: performance.now() });
  };
  const pad = (side: "left" | "right") => ({ onPointerDown: hold(side, true), onPointerUp: hold(side, false), onPointerLeave: hold(side, false), onPointerCancel: hold(side, false) });

  return (
    <header id="inicio" className={styles.hero}>
      <div className={styles.words}>
        <p className={styles.me}>{t("dream.me")}</p>
        <h1>{t("dream.title")}</h1>
        <p className={styles.lead}>{t("dream.lead")}</p>
        <div className={styles.go}>
          <a className="btn" href="#proyectos">{t("dream.work")}</a>
          <a className="btn btnGhost" href="#contacto">{t("nav.contact")}</a>
        </div>
        <p className={styles.open}>{t("hero.badge")}</p>
      </div>

      <div className={styles.stage} ref={stage}>
        <div className={styles.names} aria-hidden="true">
          <p>{t("dream.real")}</p>
          <p>{t("dream.net")}</p>
        </div>
        <div className={styles.board} style={{ "--cut": `${split}%` } as CSSProperties}>
          <canvas ref={board} width={S * PX} height={S * PX} role="img" aria-label={t("dream.alt")} />
          <input type="range" min="0" max="100" value={split} aria-label={t("dream.slide")} onChange={(e) => slide(+e.target.value)} />
          <span aria-hidden="true" />
        </div>
        <div className={styles.pads}>
          <button type="button" aria-label={t("dream.left")} {...pad("left")}>←</button>
          <p>{state.failed ? t("dream.failed") : state.mine ? t("dream.yours") : t("dream.keys")}</p>
          <button type="button" aria-label={t("dream.right")} {...pad("right")}>→</button>
        </div>
      </div>

      <dl className={styles.facts}>
        <div>
          <dt>{state.ms ? `${state.ms.toFixed(state.ms < 10 ? 1 : 0)} ms` : "…"}</dt>
          <dd>{t("dream.ms")}</dd>
        </div>
        <div>
          <dt data-lost={state.lost}>{state.lost ? t("dream.lost") : `${state.wrong} / ${CELLS}`}</dt>
          <dd>{state.lost ? t("dream.lost.note") : t("dream.wrong")}</dd>
        </div>
        <div className={styles.dare}>
          <button type="button" aria-pressed={alone} onClick={() => setAlone((v) => !v)}>{alone ? t("dream.help") : t("dream.alone")}</button>
          <p>{alone ? `${state.held} ${t("dream.alone.count")}` : t("dream.alone.note")}</p>
        </div>
        <div className={styles.tools}>
          <button type="button" onClick={() => setPaused((v) => !v)}>{paused ? t("dream.play") : t("dream.pause")}</button>
          <a href="#p-dreamcart">{t("dream.how")}</a>
        </div>
      </dl>
    </header>
  );
}

export default Dream;
