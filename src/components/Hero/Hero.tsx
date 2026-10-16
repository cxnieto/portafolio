import { useEffect, useState } from "react";
import { useI18n, type L, type UiKey } from "../../i18n/i18n";
import { GITHUB_PROFILE, LINKEDIN_URL } from "../../data/content";
import styles from "./Hero.module.css";

interface Line {
  tag: string;
  text: L;
  voice?: boolean;
}

const script: Line[] = [
  { tag: "vad", text: { es: "voz detectada", en: "speech detected" } },
  { tag: "wake", text: { es: "\"Neo\" reconocido", en: "\"Neo\" recognized" } },
  {
    tag: "stt",
    text: { es: "\"Neo, sube el volumen al 40\"", en: "\"Neo, set volume to 40\"" },
    voice: true,
  },
  { tag: "intent", text: { es: "volumen → regla directa, sin LLM", en: "volume → direct rule, no LLM" } },
  { tag: "tts", text: { es: "\"Listo, volumen al 40.\"", en: "\"Done, volume at 40.\"" }, voice: true },
  {
    tag: "stt",
    text: { es: "\"Neo, ¿qué ves en mi pantalla?\"", en: "\"Neo, what's on my screen?\"" },
    voice: true,
  },
  { tag: "llm", text: { es: "qwen2.5 + moondream · local", en: "qwen2.5 + moondream · local" } },
  {
    tag: "tts",
    text: { es: "\"Veo VS Code con un error de tipos.\"", en: "\"I see VS Code with a type error.\"" },
    voice: true,
  },
];

const stats: [UiKey, UiKey][] = [
  ["hero.stat1.v", "hero.stat1.l"],
  ["hero.stat2.v", "hero.stat2.l"],
  ["hero.stat3.v", "hero.stat3.l"],
];

function Terminal() {
  const { t, pick } = useI18n();
  const [shown, setShown] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? script.length : 1,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setShown((n) => (n >= script.length + 2 ? 1 : n + 1)),
      1100,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <figure className={styles.term}>
      <div className={styles.termBar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.termTitle}>{t("term.title")}</span>
        <span className={styles.live}>LIVE</span>
      </div>
      <ol className={styles.termBody} aria-live="off">
        {script.slice(0, Math.min(shown, script.length)).map((line, i) => (
          <li key={i} className={styles.line}>
            <span className={`${styles.tag} ${styles[`tag_${line.tag}`]}`}>{line.tag}</span>
            <span className={line.voice ? styles.voice : undefined}>{pick(line.text)}</span>
          </li>
        ))}
        <li className={styles.cursor} aria-hidden="true" />
      </ol>
      <figcaption className={styles.termNote}>{t("term.note")}</figcaption>
    </figure>
  );
}

function Hero() {
  const { t } = useI18n();

  return (
    <header id="inicio" className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.badge}>
          <span className={styles.pulse} aria-hidden="true" />
          {t("hero.badge")}
        </p>
        <h1 className={styles.title}>
          Christian Xavier <span className={styles.accent}>Nieto</span>
        </h1>
        <p className={styles.role}>
          <span className={styles.sep}>&gt;</span> {t("hero.role")}
          <span className={styles.motto}>{t("hero.tagline")}</span>
        </p>
        <p className={styles.pitch}>{t("hero.pitch")}</p>
        <div className={styles.actions}>
          <a href="#neo" className="btn btnPrimary">
            {t("hero.cta.neo")} <span aria-hidden="true">→</span>
          </a>
          <a href="#contacto" className="btn btnGhost">
            {t("hero.cta.contact")}
          </a>
          <a href={GITHUB_PROFILE} className={styles.icon} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
            </svg>
          </a>
          <a href={LINKEDIN_URL} className={styles.icon} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm1.8 13.1H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
            </svg>
          </a>
        </div>
        <dl className={styles.stats}>
          {stats.map(([v, l]) => (
            <div key={v}>
              <dt>{t(v)}</dt>
              <dd>{t(l)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Terminal />
    </header>
  );
}

export default Hero;
