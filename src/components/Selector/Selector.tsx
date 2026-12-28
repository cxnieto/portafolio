import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { useI18n } from "../../i18n/i18n";
import { friends, itemById, shelves, type Item, type Shelf } from "../../data/items";
import { families } from "../../data/worldMap";
import { onOpenProject, projectInUrl } from "./open";
import styles from "./Selector.module.css";

const TABS: Shelf[] = ["best", ...families.map((f) => f.id)];
const home = (id: string, shelf: Shelf): Shelf => (shelves[shelf].includes(id) ? shelf : itemById.get(id)!.family);

function fromUrl(): { id: string; shelf: Shelf } | undefined {
  if (location.hash === "#juegos") return { id: shelves.arcade[0], shelf: "arcade" };
  const id = projectInUrl();
  if (!id) return;
  if (id in shelves) return { id: shelves[id as Shelf][0], shelf: id as Shelf };
  return itemById.has(id) ? { id, shelf: home(id, "best") } : undefined;
}

/** The picture of a project. The ones without a window show what their terminal prints. */
function Face({ item, shot, eager }: { item: Item; shot: number; eager?: boolean }) {
  const { t, pick } = useI18n();
  if (item.shots.length) return <img src={item.shots[Math.min(shot, item.shots.length - 1)]} alt={`${item.title}: ${pick(item.kind)}`} width="1280" height="800" draggable={false} loading={eager ? "eager" : "lazy"} />;
  if (!item.terminal) return <div className={styles.plain}>{item.title}</div>;
  return (
    <pre className={styles.terminal} style={{ "--lines": item.terminal.split("\n").length } as CSSProperties} aria-label={`${item.title}. ${t("pick.output")}`}>
      {item.terminal.split("\n").map((line, i) => (
        <span key={i} data-tone={/^[$>#]/.test(line) ? "ask" : /^\+(?!\+)/.test(line) ? "plus" : /^-(?!-)/.test(line) ? "minus" : undefined}>
          {line || " "}
        </span>
      ))}
    </pre>
  );
}

function Selector() {
  const { t, pick } = useI18n();
  const [{ id, shelf }, setPlace] = useState(() => fromUrl() ?? { id: "neo", shelf: "best" as Shelf });
  const [shot, setShot] = useState(0);
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const drag = useRef<number | null>(null);

  const list = shelves[shelf];
  const at = list.indexOf(id);
  const item = itemById.get(id)!;
  const mates = friends(id);

  const go = useCallback((next: string, on: Shelf) => {
    setPlace({ id: next, shelf: on });
    setShot(0);
  }, []);
  const step = (n: number) => go(list[(at + n + list.length) % list.length], shelf);

  useEffect(() => {
    const show = () => {
      const next = fromUrl();
      if (!next) return;
      go(next.id, next.shelf);
      document.getElementById("proyectos")?.scrollIntoView();
      root.current?.focus({ preventScroll: true });
    };
    if (fromUrl()) document.getElementById("proyectos")?.scrollIntoView();
    return onOpenProject(show);
  }, [go]);

  useEffect(() => {
    const box = strip.current;
    const on = box?.querySelector<HTMLElement>("[aria-pressed='true']");
    if (box && on) box.scrollTo({ left: on.offsetLeft - box.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
  }, [id, shelf]);

  const onKey = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    step(move);
  };
  const onDown = (e: PointerEvent) => {
    drag.current = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (drag.current === null) return;
    const moved = e.clientX - drag.current;
    drag.current = null;
    if (Math.abs(moved) > 48) step(moved < 0 ? 1 : -1);
  };
  const lean = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--y", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  // Five are drawn: the chosen one, its neighbors, and the next ones that will come in.
  const near = (list.length >= 5 ? [-2, -1, 0, 1, 2] : [0]).map((slot) => ({ slot, item: itemById.get(list[(at + slot + list.length) % list.length])! }));
  const external = item.main && /^https?:/.test(item.main.href);

  return (
    <section id="proyectos" ref={root} className={styles.selector} data-family={item.family} aria-label={t("pick.help")} onKeyDown={onKey} tabIndex={-1}>
      <span id="juegos" />
      <div className={styles.tabs} role="group" aria-label={t("projects.families")}>
        {TABS.map((s) => (
          <button key={s} type="button" data-family={s} aria-pressed={s === shelf} onClick={() => go(shelves[s][0], s)}>
            {s === "best" ? t("pick.best") : pick(families.find((f) => f.id === s)!.name)} <span>{shelves[s].length}</span>
          </button>
        ))}
      </div>

      <div className={styles.stage} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => (drag.current = null)}>
        {near.map(({ slot, item: x }) => (
          <div key={x.id} className={styles.card} style={{ "--slot": slot, "--far": Math.abs(slot) } as CSSProperties} data-slot={slot} aria-hidden={slot !== 0} onPointerMove={slot === 0 ? lean : undefined} onClick={slot === 0 ? undefined : () => step(slot)}>
            <Face item={x} shot={slot === 0 ? shot : 0} eager={slot === 0} />
          </div>
        ))}
        <button type="button" className={`${styles.arrow} ${styles.prev}`} onClick={() => step(-1)} aria-label={t("pick.prev")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 4.500 7.500 12l7.500 7.500" />
          </svg>
        </button>
        <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => step(1)} aria-label={t("pick.next")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 4.500 7.500 7.500L9 19.500" />
          </svg>
        </button>
        {item.shots.length > 0 && (
          <div className={styles.shots} role="group" aria-label={t("pick.shots")}>
            {item.shots.length > 1 && item.shots.map((s, i) => <button key={s} type="button" aria-label={`${t("pick.shots")} ${i + 1}`} aria-pressed={i === shot} onClick={() => setShot(i)} />)}
            <button type="button" className={styles.zoom} onClick={() => zoom.current?.showModal()}>
              {t("pick.zoom")}
            </button>
          </div>
        )}
      </div>

      <div className={styles.name} aria-live="polite" key={id}>
        <h2>{item.title}</h2>
        <p>{pick(item.kind)}</p>
      </div>
      <div className={styles.actions}>
        {item.main && (
          <a className={`btn ${styles.start}`} href={item.main.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {t(item.main.label)}
          </a>
        )}
        {item.repo ? (
          <a className={`btn ${item.main ? "btnGhost" : styles.start}`} href={item.repo} target="_blank" rel="noopener noreferrer">
            {t("projects.code")}
          </a>
        ) : (
          <span className={styles.private}>{t("projects.private")}</span>
        )}
      </div>

      <div className={styles.strip} role="group" aria-label={t("pick.title")} ref={strip}>
        {list.map((x) => {
          const i = itemById.get(x)!;
          return (
            <button key={x} type="button" aria-pressed={x === id} data-family={i.family} onClick={() => go(x, shelf)}>
              {i.thumb ? <img src={i.thumb} alt="" width="240" height="150" loading="lazy" /> : <i aria-hidden="true">{i.terminal ? "›_" : i.title[0]}</i>}
              <span>{i.title}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.sheet} key={`sheet-${id}`}>
        <p className={styles.text}>{pick(item.text)}</p>
        {item.note && (
          <div>
            <h3>{t(item.note.label)}</h3>
            <p>{pick(item.note.text)}</p>
          </div>
        )}
        <div>
          <h3>{t("pick.made")}</h3>
          <p>{item.tags.join(", ")}</p>
          {item.main?.label === "arcade.get" && <p className={styles.small}>{t("arcade.note")}</p>}
          {mates.length > 0 && (
            <>
              <h3>{t("pick.with")}</h3>
              <ul>
                {mates.map((m) => (
                  <li key={m.id}>
                    {m.mine && `${pick(m.how)} `}
                    <button type="button" data-family={itemById.get(m.id)!.family} onClick={() => go(m.id, home(m.id, shelf))}>
                      {itemById.get(m.id)!.title}
                    </button>
                    {!m.mine && ` ${pick(m.how)} ${item.title}`}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <dialog ref={zoom} className={styles.dialog} aria-label={item.title} onClick={(e) => e.target === e.currentTarget && zoom.current?.close()}>
        {item.shots.length > 0 && <img src={item.shots[Math.min(shot, item.shots.length - 1)]} alt={`${item.title}: ${pick(item.kind)}`} />}
        <button type="button" className="btn" onClick={() => zoom.current?.close()}>
          {t("pick.close")}
        </button>
      </dialog>
    </section>
  );
}

export default Selector;
