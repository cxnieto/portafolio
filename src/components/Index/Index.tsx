import { useDeferredValue, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useI18n } from "../../i18n/i18n";
import { friends, itemById, items, shelves, type Item } from "../../data/items";
import { families, type FamilyId } from "../../data/worldMap";
import { onOpenProject, openProject, projectInUrl } from "../../open";
import styles from "./Index.module.css";

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const order = new Map(shelves.best.map((id, i) => [id, i]));
const sorted = [...items].sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99));

/** The picture of a project. The ones without a window show what their terminal prints. */
function Face({ item, shot }: { item: Item; shot: number }) {
  const { t, pick } = useI18n();
  if (item.shots.length) return <img src={item.shots[shot]} alt={`${item.title}: ${pick(item.kind)}`} width="1280" height="800" />;
  if (!item.terminal) return null;
  const lines = item.terminal.split("\n");
  return (
    <pre className={styles.terminal} style={{ "--lines": lines.length } as CSSProperties} aria-label={`${item.title}. ${t("pick.output")}`}>
      {lines.map((line, i) => (
        <span key={i} data-tone={/^[$>#]/.test(line) ? "ask" : /^\+(?!\+)/.test(line) ? "plus" : /^-(?!-)/.test(line) ? "minus" : undefined}>{line || " "}</span>
      ))}
    </pre>
  );
}

function Sheet({ item }: { item: Item }) {
  const { t, pick } = useI18n();
  const [shot, setShot] = useState(0);
  const external = item.main && /^https?:/.test(item.main.href);
  return (
    <div className={styles.sheet} data-family={item.family}>
      <Face item={item} shot={shot} />
      {item.shots.length > 1 && (
        <div className={styles.shots} role="group" aria-label={t("pick.shots")}>
          {item.shots.map((s, i) => (
            <button key={s} type="button" aria-label={`${t("pick.shots")} ${i + 1}`} aria-pressed={i === shot} onClick={() => setShot(i)}>
              <img src={s} alt="" width="160" height="100" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <h3 tabIndex={-1}>{item.title}</h3>
      <p className={styles.kind}>{pick(item.kind)}</p>
      <p className={styles.text}>{pick(item.text)}</p>
      <div className={styles.go}>
        {item.main && <a className="btn" href={item.main.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{t(item.main.label)}</a>}
        {item.repo ? <a className={item.main ? "btn btnGhost" : "btn"} href={item.repo} target="_blank" rel="noopener noreferrer">{t("projects.code")}</a> : <span>{t("projects.private")}</span>}
      </div>
      {item.note && <p><b>{t(item.note.label)}.</b> {pick(item.note.text)}</p>}
      <p><b>{t("pick.made")}.</b> {item.tags.join(", ")}</p>
      {item.main?.label === "arcade.get" && <p>{t("arcade.note")}</p>}
      {friends(item.id).map((m) => (
        <p key={m.id}>
          {m.mine && `${pick(m.how)} `}
          <a href={`#p-${m.id}`} onClick={(e) => openProject(e, m.id)}>{itemById.get(m.id)!.title}</a>
          {!m.mine && ` ${pick(m.how)} ${item.title}`}
        </p>
      ))}
    </div>
  );
}

const start = () => {
  const id = projectInUrl();
  return { id: id && itemById.has(id) ? id : "neo", family: (id && families.some((f) => f.id === id) && !itemById.has(id) ? id : "all") as FamilyId | "all" };
};

function Index() {
  const { t, pick } = useI18n();
  const [{ id, family }, setPlace] = useState(start);
  const [text, setText] = useState("");
  const words = useDeferredValue(text);
  const root = useRef<HTMLElement>(null), pane = useRef<HTMLDivElement>(null);

  const found = useMemo(() => {
    const w = plain(words).split(/\s+/).map((x) => (x.length > 4 ? x.replace(/e?s$/, "") : x)).filter(Boolean);
    return sorted.filter((i) => (family === "all" || i.family === family) && w.every((x) => plain([i.title, i.kind.es, i.kind.en, i.text.es, i.text.en, ...i.tags].join(" ")).includes(x)));
  }, [words, family]);

  useEffect(() => {
    const show = () => {
      const key = projectInUrl();
      if (!key) return;
      const next = start();
      setText("");
      setPlace(next.family === "all" ? next : { id: shelves[next.family][0], family: next.family });
      (matchMedia("(max-width: 860px)").matches && itemById.has(key) ? pane.current : root.current)?.scrollIntoView();
    };
    if (projectInUrl()) root.current?.scrollIntoView();
    return onOpenProject(show);
  }, []);

  const choose = (next: string) => {
    setPlace({ id: next, family });
    if (matchMedia("(max-width: 860px)").matches) pane.current?.scrollIntoView();
  };

  return (
    <section id="proyectos" ref={root} className={styles.index}>
      <div className={styles.head}>
        <h2 className="title">{t("index.title")}</h2>
        <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={t("index.search")} aria-label={t("index.search")} />
        <div className={styles.tabs} role="group" aria-label={t("projects.families")}>
          {(["all", ...families.map((f) => f.id)] as const).map((f) => (
            <button key={f} type="button" data-family={f} aria-pressed={family === f} onClick={() => setPlace({ id, family: f })}>
              {f === "all" ? t("index.all") : pick(families.find((x) => x.id === f)!.name)} <span>{f === "all" ? items.length : items.filter((i) => i.family === f).length}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className={styles.list}>
        {found.map((i) => (
          <li key={i.id}>
            <button type="button" data-family={i.family} aria-pressed={i.id === id} onClick={() => choose(i.id)}>
              <b>{i.title}</b>
              <span>{pick(i.kind)}</span>
            </button>
          </li>
        ))}
        {!found.length && <li className={styles.none}>{t("index.none")}</li>}
      </ul>
      <div className={styles.pane} ref={pane}>
        <Sheet key={id} item={itemById.get(id)!} />
      </div>
    </section>
  );
}

export default Index;
