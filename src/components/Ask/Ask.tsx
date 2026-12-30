import { useState, type FormEvent } from "react";
import { createAsk, plain, type Answer, type Library } from "../../ask";
import { aboutItem, itemById } from "../../data/items";
import { useI18n, type L } from "../../i18n/i18n";
import { openProject } from "../../open";
import styles from "./Ask.module.css";

const examples: L[] = [
  { es: "¿Tiene experiencia con RAG?", en: "Does he have experience with RAG?" },
  { es: "¿Ha entrenado un modelo de lenguaje?", en: "Has he trained a language model?" },
  { es: "¿Cómo frena la inyección de prompts?", en: "How does he stop prompt injection?" },
  { es: "¿Usa PostgreSQL?", en: "Does he use PostgreSQL?" },
];

type Ready = { ask: ReturnType<typeof createAsk>; read: string };
let loading: Promise<Ready> | undefined;

/** The READMEs weigh about 90 KB, so they are downloaded once and only when somebody is going to ask. */
const load = () =>
  (loading ??= fetch("/ask.json")
    .then((res) => {
      if (!res.ok) throw new Error(`ask.json answered ${res.status}`);
      return res.json() as Promise<Library>;
    })
    .then((library) => ({ ask: createAsk(library, aboutItem), read: library.read }))
    .catch((error: unknown) => {
      loading = undefined;
      throw error;
    }));

const letters = (s: string) => plain(s).replace(/[^a-z0-9]/g, "");
const sameName = (heading: string, title: string) => letters(heading).startsWith(letters(title));

const warm = () => void load().catch(() => undefined);

function Ask() {
  const { t, pick, lang } = useI18n();
  const [text, setText] = useState("");
  const [result, setResult] = useState<(Answer & { read: string }) | "failed" | null>(null);

  const answer = async (question: string) => {
    if (!question.trim()) return;
    try {
      const { ask, read } = await load();
      setResult({ ...ask(question), read });
    } catch {
      setResult("failed");
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void answer(text);
  };

  return (
    <section id="preguntas" className={`section ${styles.ask}`}>
      <div>
        <h2 className="title">{t("ask.title")}</h2>
        <p className="lead">{t("ask.lead")}</p>
        <form className={styles.form} role="search" onSubmit={submit}>
          <input type="search" value={text} maxLength={200} onFocus={warm} onChange={(e) => setText(e.target.value)} placeholder={t("ask.placeholder")} aria-label={t("ask.placeholder")} />
          <button type="submit" className="btn">{t("ask.go")}</button>
        </form>
        <ul className={styles.examples} aria-label={t("ask.examples")}>
          {examples.map((x) => (
            <li key={x.en}>
              <button
                type="button"
                onPointerEnter={warm}
                onClick={() => {
                  setText(pick(x));
                  void answer(pick(x));
                }}
              >
                {pick(x)}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.answer} aria-live="polite">
        {result === "failed" && <p>{t("ask.failed")}</p>}
        {result && result !== "failed" && (
          <>
            {result.missing.length > 0 && (
              <p className={styles.missing}>
                {t("ask.missing")} <b>{result.missing.join(", ")}</b>.
              </p>
            )}
            {!result.hits.length && !result.missing.length && <p className={styles.missing}>{t("ask.none")}</p>}
            {result.hits.map(({ id, sha, passage: [heading, quote, from, to] }) => {
              const item = itemById.get(id)!;
              return (
                <article key={id} data-family={item.family}>
                  <h3>
                    <a href={`#p-${id}`} onClick={(e) => openProject(e, id)}>{item.title}</a>
                  </h3>
                  <p className={styles.kind}>{pick(item.kind)}</p>
                  <blockquote lang="en">{quote}</blockquote>
                  <a className={styles.source} href={`${item.repo}/blob/${sha}/README.md?plain=1#L${from}${to > from ? `-L${to}` : ""}`} target="_blank" rel="noopener noreferrer">
                    README, {t(to > from ? "ask.lines" : "ask.line")} {to > from ? `${from}–${to}` : from}
                    {!sameName(heading, item.title) && ` · ${heading}`}
                  </a>
                  <p className={styles.made}><b>{t("pick.made")}.</b> {item.tags.join(", ")}</p>
                </article>
              );
            })}
            {result.hits.length > 0 && (
              <p className={styles.note}>
                {t("ask.note")} {new Date(`${result.read}T12:00:00`).toLocaleDateString(lang === "es" ? "es-PA" : "en-US", { dateStyle: "long" })}.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Ask;
