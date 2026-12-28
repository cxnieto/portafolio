import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useI18n } from "../../i18n/i18n";
import { Breakout, S } from "../../dream/game";
import styles from "./Dream.module.css";

const COLOR = ["#0a0f1e", "#8892b0", "#8b7bff", "#64ffda"];
const TICK = 66;
type Reply = { ready?: true; failed?: true; frame: Uint8Array; sure: Uint8Array; ms: number; turn: number };

/** Every cell is as big as the network is sure of it. Without `sure` they are all whole. */
function draw(canvas: HTMLCanvasElement, frame: Uint8Array, sure?: Uint8Array) {
  const px = canvas.width / S, c = canvas.getContext("2d")!;
  c.fillStyle = COLOR[0];
  c.fillRect(0, 0, canvas.width, canvas.width);
  for (let i = 0; i < S * S; i++) {
    const k = sure ? Math.min(1, sure[i] / 200) : 1, kind = frame[i] || (k < 0.75 ? 2 : 0);
    if (!kind) continue;
    const size = px * (frame[i] ? 0.25 + 0.7 * k : 0.5 * (1 - k)), x = (i % S) * px, y = Math.floor(i / S) * px;
    c.fillStyle = COLOR[kind];
    c.fillRect(x + (px - size) / 2, y + (px - size) / 2, size, size);
  }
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
  const dream = useRef<HTMLCanvasElement>(null), real = useRef<HTMLCanvasElement>(null), stage = useRef<HTMLDivElement>(null);
  const keys = useRef({ left: false, right: false, last: -1e9 }), wake = useRef(() => {});
  const [state, setState] = useState({ ms: 0, held: 0, lost: false, mine: false, failed: false, live: false });
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const stop = useRef(paused);

  useEffect(() => {
    stop.current = paused;
  }, [paused]);

  useEffect(() => {
    const game = new Breakout(), net = new Worker(new URL("../../dream/worker.ts", import.meta.url), { type: "module" });
    let past: Uint8Array[] = [], busy = true, failed = false, held = 0, astray = 0, seen = true, turn = 0, times: number[] = [];
    const sync = () => {
      past = [];
      for (let i = 0; i < 4; i++) {
        past.push(game.frame());
        if (i < 3) game.step(game.pilot());
      }
      [held, astray] = [0, 0];
      turn++;
      draw(dream.current!, past[3]);
      draw(real.current!, past[3]);
    };
    sync();
    wake.current = sync;
    net.onmessage = ({ data }: MessageEvent<Reply>) => {
      if (data.failed) return void ((failed = true), (busy = false), setState((s) => ({ ...s, failed: true })));
      busy = false;
      if (data.ready) return setState((s) => ({ ...s, live: true }));
      if (data.turn !== turn) return;
      past = [...past.slice(1), data.frame];
      draw(dream.current!, data.frame, data.sure);
      times = [...times.slice(-14), data.ms];
      if (follows(data.frame, game.ball)) [held, astray] = [held + 1, 0];
      else astray++;
      const ms = [...times].sort((a, b) => a - b)[times.length >> 1], lost = astray > 6;
      setState((s) => ({ ...s, ms, held, lost, mine: performance.now() - keys.current.last < 4000 }));
      if (astray > 30) sync();
    };
    const timer = setInterval(() => {
      if (busy || stop.current || !seen || document.hidden) return;
      const k = keys.current, mine = performance.now() - k.last < 4000, button = mine ? (k.left && !k.right ? 0 : k.right && !k.left ? 2 : 1) : game.pilot();
      if (game.step(button)) return sync();
      draw(real.current!, game.frame());
      if (failed) return draw(dream.current!, game.frame());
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
        <canvas ref={dream} width={S * 16} height={S * 16} role="img" aria-label={t("dream.alt")} />
        <div className={styles.pads}>
          <button type="button" aria-label={t("dream.left")} {...pad("left")}>←</button>
          <p>{state.failed ? t("dream.failed") : state.mine ? t("dream.yours") : t("dream.keys")}</p>
          <button type="button" aria-label={t("dream.right")} {...pad("right")}>→</button>
        </div>
      </div>

      <dl className={styles.facts}>
        <div className={styles.real}>
          <canvas ref={real} width={S * 4} height={S * 4} aria-hidden="true" />
          <div>
            <dt>{t("dream.real")}</dt>
            <dd>{t("dream.real.note")}</dd>
          </div>
        </div>
        <div>
          <dt>{state.live && state.ms ? `${state.ms.toFixed(state.ms < 10 ? 1 : 0)} ms` : "…"}</dt>
          <dd>{t("dream.ms")}</dd>
        </div>
        <div>
          <dt data-lost={state.lost}>{state.lost ? t("dream.lost") : state.held}</dt>
          <dd>{state.lost ? t("dream.lost.note") : t("dream.held")}</dd>
        </div>
        <div className={styles.tools}>
          <button type="button" onClick={() => wake.current()}>{t("dream.wake")}</button>
          <button type="button" onClick={() => setPaused((v) => !v)}>{paused ? t("dream.play") : t("dream.pause")}</button>
          <a href="#p-dreamcart">{t("dream.how")}</a>
        </div>
      </dl>
    </header>
  );
}

export default Dream;
