import { useEffect, useState } from "react";
import { useI18n, type L } from "../../i18n/i18n";
import { NEO_BETA, NEO_REPO, neoBeta, neoDecisions, neoStages } from "../../data/content";
import Dots from "../Evidence/Dots";
import styles from "./NeoCase.module.css";

/** What each stage does with a sample phrase. A phrase with fewer steps is dropped there. */
const phrases: { say: L; steps: L[] }[] = [
  {
    say: { es: "Neo, sube el volumen al 40", en: "Neo, set the volume to 40" },
    steps: [
      { es: "Hay voz", en: "There is speech" },
      { es: "Dice «Neo»", en: "It says “Neo”" },
      { es: "Voz a texto, en tu PC", en: "Speech to text, on your PC" },
      { es: "Regla directa, sin LLM", en: "Direct rule, no LLM" },
      { es: "Volumen a 40", en: "Volume to 40" },
      { es: "«Listo, volumen al 40»", en: "“Done, volume at 40”" },
    ],
  },
  {
    say: { es: "Neo, ¿qué ves en mi pantalla?", en: "Neo, what's on my screen?" },
    steps: [
      { es: "Hay voz", en: "There is speech" },
      { es: "Dice «Neo»", en: "It says “Neo”" },
      { es: "Voz a texto, en tu PC", en: "Speech to text, on your PC" },
      { es: "Ninguna regla sirve: razona el LLM local", en: "No rule fits: the local LLM reasons" },
      { es: "Un modelo de visión mira la pantalla", en: "A vision model looks at the screen" },
      { es: "«Veo VS Code con un error de tipos»", en: "“I see VS Code with a type error”" },
    ],
  },
  {
    say: { es: "¿Viste el partido de anoche?", en: "Did you watch the game last night?" },
    steps: [
      { es: "Hay voz", en: "There is speech" },
      { es: "No le hablan a NEO: se descarta", en: "Nobody is talking to NEO: discarded" },
    ],
  },
];

function NeoCase() {
  const { t, pick } = useI18n();
  const [phrase, setPhrase] = useState(0);
  const [reached, setReached] = useState(phrases[0].steps.length - 1);
  const [open, setOpen] = useState(3);
  const { steps } = phrases[phrase];
  const stage = neoStages[open];

  useEffect(() => {
    if (reached >= steps.length - 1) return;
    const id = window.setTimeout(() => setReached((n) => n + 1), 420);
    return () => window.clearTimeout(id);
  }, [reached, steps]);

  const say = (i: number) => {
    setPhrase(i);
    setReached(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? phrases[i].steps.length - 1 : 0);
    setOpen(phrases[i].steps.length < 6 ? 1 : 3);
  };

  return (
    <section id="neo" className="section" data-family="neo">
      <h2 className="title">{t("neo.title")}</h2>
      <p className="lead">{t("neo.lead")}</p>

      <div className={styles.phrases} role="group" aria-label={t("neo.say")}>
        {phrases.map((p, i) => (
          <button key={p.say.en} type="button" aria-pressed={i === phrase} onClick={() => say(i)}>
            {pick(p.say)}
          </button>
        ))}
      </div>

      <ol className={styles.route}>
        {neoStages.map((s, i) => {
          const passed = i <= reached && i < steps.length;
          const dropped = steps.length < 6 && i === steps.length - 1 && passed;
          return (
            <li key={s.id} className={`${passed ? styles.passed : ""} ${dropped ? styles.dropped : ""}`}>
              <button type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>
                {pick(s.name)}
              </button>
              <p>{passed ? pick(steps[i]) : ""}</p>
            </li>
          );
        })}
      </ol>
      <p className={styles.sample}>{t("term.note")}</p>

      <div className={styles.stage} aria-live="polite">
        <h3>{pick(stage.name)}</h3>
        <div>
          <p>{pick(stage.what)}</p>
          <p className={styles.how}>{stage.how.join(", ")}</p>
        </div>
        <p>
          <strong>{t("projects.learned")}:</strong> {pick(stage.lesson)}
        </p>
      </div>

      <div className={styles.next}>
        <div>
          <h3>{t("neo.beta.title")}</h3>
          <p className={styles.betaLead}>{t("neo.beta.lead")}</p>
          <details>
            <summary>{t("neo.beta.what")}</summary>
            <ul>
              {neoBeta.map((b) => (
                <li key={b.en}>{pick(b)}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>{t("neo.decisions")}</summary>
            <ul>
              {neoDecisions.map((d) => (
                <li key={d.en}>{pick(d)}</li>
              ))}
            </ul>
          </details>
          <div className={styles.actions}>
            <a href={NEO_REPO} className="btn" target="_blank" rel="noopener noreferrer">
              {t("neo.repo")}
            </a>
            <a href={NEO_BETA} className="btn btnGhost" target="_blank" rel="noopener noreferrer">
              {t("neo.beta.link")}
            </a>
          </div>
        </div>
        <div className={styles.measure}>
          <h3>{t("neo.measure.title")}</h3>
          <p className={styles.label}>{t("neo.measure.before")}</p>
          <Dots columns={32} parts={[[71, "good"], [5, "bad"], [116, "rest"]]} label={t("neo.measure.before")} />
          <p className={styles.label}>{t("neo.measure.after")}</p>
          <Dots columns={32} parts={[[110, "good"], [3, "bad"], [79, "rest"]]} label={t("neo.measure.after")} />
          <p className={styles.small}>{t("neo.measure.note")}</p>
        </div>
      </div>
    </section>
  );
}

export default NeoCase;
