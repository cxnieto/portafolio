import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useI18n } from "../../i18n/i18n";
import { NEO_REPO, projects } from "../../data/content";
import { gameRepo, games, gameThumb } from "../../data/games";
import { bridges, families, familyOf } from "../../data/worldMap";
import { along, bend, buildLayout, edges, neighbors, route, type MapNode } from "./layout";
import { openProject } from "../Catalog/openProject";
import { openGame } from "../Arcade/openGame";
import styles from "./WorldMap.module.css";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** The token rests on the rim of a hub, so it doesn't cover the name. */
const rest = (n: MapNode, mode: "wide" | "narrow"): [number, number] => {
  const rim = n.kind === "hub" ? (mode === "wide" ? 54 : 37) * Math.SQRT1_2 : 0;
  return [n.x + rim, n.y - rim];
};
const firstSentence = (text: string) => text.match(/^.+?[.?!](?=\s|$)/)?.[0] ?? text;
const headings: Record<string, [number, number]> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] };

function useMode() {
  const [mode, setMode] = useState<"wide" | "narrow">("wide");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const watch = new ResizeObserver(([entry]) => setMode(entry.contentRect.width >= 800 ? "wide" : "narrow"));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return { mode, box };
}

function WorldMap() {
  const { t, pick } = useI18n();
  const { mode, box } = useMode();
  const layout = useMemo(() => buildLayout(mode), [mode]);
  const [selected, setSelected] = useState("neo");
  const [trail, setTrail] = useState<string[]>([]);
  const token = useRef<SVGGElement>(null);
  const frame = useRef(0);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const { nodes, width, height } = layout;

  const place = useCallback(
    (id: string) => {
      const [x, y] = rest(nodes.get(id)!, mode);
      token.current?.setAttribute("transform", `translate(${x} ${y})`);
    },
    [nodes, mode],
  );

  useEffect(() => {
    place(selected);
    return () => cancelAnimationFrame(frame.current);
    // Only a new layout moves the token here; walks move it themselves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place]);

  const travel = (id: string) => {
    if (id === selected) return;
    const path = route(selected, id);
    cancelAnimationFrame(frame.current);
    setSelected(id);
    setTrail(path);
    if (calm()) return place(id);

    const stops = path.map((p) => nodes.get(p)!);
    const points = stops.slice(1).reduce(
      (all, to, i) => {
        const from = stops[i];
        const kind = edges.find((e) => (e.a === from.id && e.b === to.id) || (e.b === from.id && e.a === to.id))!.kind;
        const c = bend(from, to, kind, width, height);
        for (let k = 1; k <= 12; k++) {
          const [x, y] = along(from, c, to, k / 12);
          all.push({ x, y });
        }
        return all;
      },
      [{ x: stops[0].x, y: stops[0].y }],
    );
    const legs = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
    const total = legs.reduce((a, b) => a + b, 0);
    const time = Math.min(900, Math.max(320, total * 1.3));
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const k = Math.min(1, (now - start) / time);
      let left = (1 - (1 - k) ** 3) * total;
      let i = 0;
      while (i < legs.length - 1 && left > legs[i]) left -= legs[i++];
      const part = Math.min(1, left / legs[i]);
      const x = points[i].x + (points[i + 1].x - points[i].x) * part;
      const y = points[i].y + (points[i + 1].y - points[i].y) * part;
      token.current?.setAttribute("transform", `translate(${x} ${y})`);
      if (k < 1) frame.current = requestAnimationFrame(step);
      else place(id);
    };
    frame.current = requestAnimationFrame(step);
  };

  const onKey = (e: KeyboardEvent) => {
    const heading = headings[e.key];
    if (!heading) return;
    e.preventDefault();
    const from = nodes.get(selected)!;
    const best = (ids: Iterable<string>) => {
      let found = "";
      let score = Infinity;
      for (const id of ids) {
        const n = nodes.get(id)!;
        if (id === selected || (mode === "narrow" && n.kind !== "hub")) continue;
        const dx = n.x - from.x;
        const dy = n.y - from.y;
        const d = Math.hypot(dx, dy);
        const along = (dx * heading[0] + dy * heading[1]) / d;
        if (along > 0.45 && d / along ** 2 < score) {
          score = d / along ** 2;
          found = id;
        }
      }
      return found;
    };
    const next = best(neighbors.get(selected) ?? []) || best(nodes.keys());
    if (!next) return;
    travel(next);
    buttons.current.get(next)?.focus({ preventScroll: true });
  };

  const isNear = new Set([selected, ...(neighbors.get(selected) ?? [])]);
  const onTrail = (a: string, b: string) => trail.some((id, i) => i > 0 && ((trail[i - 1] === a && id === b) || (trail[i - 1] === b && id === a)));
  const labelOf = (n: MapNode) => (n.kind === "hub" ? pick(families.find((f) => f.id === n.family)!.name) : n.label);

  return (
    <header id="inicio" className={styles.hero}>
      <div className={styles.intro}>
        <h1>{t("hero.title")}</h1>
        <p className={styles.who}>
          <strong>Christian Xavier Nieto</strong>, {t("hero.role")}, Panamá. {t("hero.pitch")}
        </p>
        <p className={styles.open}>{t("hero.badge")}</p>
      </div>

      <div className={styles.world} ref={box}>
        <div
          className={`${styles.map} ${styles[mode]}`}
          style={{ aspectRatio: `${width} / ${height}` }}
          role="group"
          aria-label={t("map.label")}
          onKeyDown={onKey}
          key={mode}
        >
          <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
            {edges.map(({ a, b, kind }) => {
              const p = nodes.get(a)!;
              const q = nodes.get(b)!;
              const lit = selected === a || selected === b;
              return (
                <path
                  key={`${a}-${b}`}
                  d={`M${p.x} ${p.y}Q${bend(p, q, kind, width, height)} ${q.x} ${q.y}`}
                  data-family={q.family}
                  className={`${styles[kind]} ${lit ? styles.lit : ""} ${onTrail(a, b) ? styles.trail : ""}`}
                />
              );
            })}
          </svg>
          {[...nodes.values()].map((n) => {
            const hub = nodes.get(n.family)!;
            const style = {
              left: `${(n.x / width) * 100}%`,
              top: `${(n.y / height) * 100}%`,
              "--from-x": `${((hub.x - n.x) / width) * 100}cqw`,
              "--from-y": `${((hub.y - n.y) / width) * 100}cqw`,
            } as CSSProperties;
            const game = n.kind === "game" ? games.find((g) => g.id === n.id) : undefined;
            const className = `${styles.node} ${styles[n.kind]} ${selected === n.id ? styles.on : ""} ${isNear.has(n.id) ? styles.near : ""}`;
            const face = game ? <img src={gameThumb(game)} alt="" width="256" height="144" /> : <i aria-hidden="true" />;
            if (mode === "narrow" && n.kind !== "hub") {
              return (
                <span key={n.id} className={className} style={style} data-family={n.family} aria-hidden="true">
                  {face}
                </span>
              );
            }
            return (
              <button
                key={n.id}
                type="button"
                className={className}
                style={style}
                data-family={n.family}
                aria-pressed={selected === n.id}
                tabIndex={selected === n.id || (mode === "narrow" && familyOf.get(selected) === n.id) ? 0 : -1}
                ref={(el) => {
                  if (el) buttons.current.set(n.id, el);
                  else buttons.current.delete(n.id);
                }}
                onClick={() => travel(n.id)}
              >
                {n.kind !== "hub" && face}
                <span>{labelOf(n)}</span>
              </button>
            );
          })}
          <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className={styles.over}>
            <g ref={token}>
              <circle r={mode === "wide" ? 10 : 8} />
            </g>
          </svg>
        </div>
        {mode === "wide" && <p className={styles.hint}>{t("map.hint")}</p>}
      </div>

      <Card id={selected} travel={travel} chips={mode === "narrow"} />
    </header>
  );
}

function Card({ id, travel, chips }: { id: string; travel: (id: string) => void; chips: boolean }) {
  const { t, pick } = useI18n();
  const family = families.find((f) => f.id === familyOf.get(id))!;
  const project = projects.find((p) => p.id === id);
  const game = games.find((g) => g.id === id);
  const name = (key: string) => projects.find((p) => p.id === key)?.title ?? games.find((g) => g.id === key)?.title ?? key;
  const links = bridges.filter((b) => b.from === id || b.to === id);
  const members = [...family.projects, ...(family.id === "arcade" ? games.map((g) => g.id) : [])];

  return (
    <div className={styles.card} data-family={family.id}>
      <div aria-live="polite">
        <h2>{project?.title ?? game?.title ?? pick(family.name)}</h2>
        <p>{project ? firstSentence(pick(project.description)) : pick(game ? game.line : family.blurb)}</p>
      </div>
      {links.length > 0 && (
        <ul className={styles.links}>
          {links.map((b) => (
            <li key={b.from + b.to}>
              {b.from === id && `${pick(b.how)} `}
              <button type="button" onClick={() => travel(b.from === id ? b.to : b.from)}>
                {name(b.from === id ? b.to : b.from)}
              </button>
              {b.to === id && ` ${pick(b.how)} ${name(id)}`}
            </li>
          ))}
        </ul>
      )}
      <div className={styles.actions}>
        {project && (
          <a className="btn" href={`#p-${id}`} onClick={(e) => openProject(e, id)}>
            {t("map.details")}
          </a>
        )}
        {game && (
          <a className="btn" href="#juegos" onClick={() => openGame(id)}>
            {t("map.see")}
          </a>
        )}
        {!project && !game && (
          <a
            className="btn"
            href={{ neo: "#neo", lab: "#pruebas", workshop: "#p-workshop", arcade: "#juegos" }[family.id]}
            onClick={(e) => family.id === "workshop" && openProject(e, "workshop")}
          >
            {t(`map.go.${family.id}`)}
          </a>
        )}
        {(project?.repoUrl || game || id === "neo") && (
          <a className="btn btnGhost" href={project?.repoUrl ?? (game ? game.play ?? gameRepo(game) : NEO_REPO)} target="_blank" rel="noopener noreferrer">
            {t(game?.play ? "arcade.play" : "projects.code")}
          </a>
        )}
        {project && !project.repoUrl && <span className={styles.private}>{t("projects.private")}</span>}
      </div>
      {chips && (
        <ul className={styles.chips} aria-label={pick(family.name)}>
          {members.map((m) => (
            <li key={m}>
              <button type="button" aria-pressed={m === id} onClick={() => travel(m)}>
                {name(m)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default WorldMap;
