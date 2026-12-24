import { useEffect, useState } from "react";
import { useI18n } from "../../i18n/i18n";
import { NEO_BETA, NEO_REPO, neoBeta, neoDecisions, neoStages } from "../../data/content";
import styles from "./NeoCase.module.css";

const icons: Record<string, string> = {
  listen: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-7 9a7 7 0 0 0 14 0M12 19v2",
  wake: "M4 12h2l2-5 3 10 3-14 3 9h3",
  transcribe: "M4 6h16M4 12h10M4 18h13",
  decide: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6",
  act: "M14 4l6 6-9 9H5v-6l9-9ZM12 6l6 6",
  speak: "M4 9v6h4l5 4V5L8 9H4Zm13 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12",
};

const STEP_MS = 4200;

function NeoCase() {
  const { t, pick } = useI18n();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % neoStages.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, playing]);

  const stage = neoStages[active];
  const select = (i: number) => {
    setActive(i);
    setPlaying(false);
  };

  return (
    <section id="neo" className={`section ${styles.wrap}`}>
      <div className="reveal">
        <p className="kicker">{t("neo.kicker")}</p>
        <h2 className="h2">{t("neo.title")}</h2>
        <p className="lead">{t("neo.lead")}</p>
      </div>

      <div className={`${styles.panel} reveal`}>
        <div className={styles.pipeline} role="tablist" aria-label="NEO pipeline">
          <div className={styles.track} aria-hidden="true">
            <div
              className={styles.progress}
              style={{ width: `${(active / (neoStages.length - 1)) * 100}%` }}
            />
          </div>
          {neoStages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={i === active}
              aria-controls="neo-stage"
              className={`${styles.node} ${i === active ? styles.nodeActive : ""} ${i < active ? styles.nodeDone : ""}`}
              onClick={() => select(i)}
            >
              <span className={styles.nodeIcon}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icons[s.id]} />
                </svg>
              </span>
              <span className={styles.nodeNum}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.nodeName}>{pick(s.name)}</span>
            </button>
          ))}
        </div>

        <div id="neo-stage" role="tabpanel" aria-labelledby={`tab-${stage.id}`} className={styles.detail} key={stage.id}>
          <div className={styles.detailHead}>
            <span className={styles.stepLabel}>
              {t("neo.step")} {active + 1}/{neoStages.length}
            </span>
            <h3>{pick(stage.name)}</h3>
            <button type="button" className={styles.play} onClick={() => setPlaying((p) => !p)}>
              {playing ? `❚❚ ${t("neo.pause")}` : `▶ ${t("neo.play")}`}
            </button>
          </div>
          <div className={styles.cols}>
            <div>
              <h4>{t("neo.what")}</h4>
              <p>{pick(stage.what)}</p>
            </div>
            <div>
              <h4>{t("neo.how")}</h4>
              <ul className={styles.chips}>
                {stage.how.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className={styles.lesson}>
              <h4>{t("neo.lesson")}</h4>
              <p>{pick(stage.lesson)}</p>
            </div>
          </div>
          {playing && <div className={styles.timer} style={{ animationDuration: `${STEP_MS}ms` }} />}
        </div>
      </div>

      <div className={`${styles.decisions} reveal`}>
        <h3>{t("neo.decisions")}</h3>
        <ul>
          {neoDecisions.map((d, i) => (
            <li key={i}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {pick(d)}
            </li>
          ))}
        </ul>
        <a href={NEO_REPO} className="btn btnGhost" target="_blank" rel="noopener noreferrer">
          {t("neo.repo")} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className={`${styles.decisions} ${styles.beta} reveal`}>
        <p className={styles.betaTag}>{t("neo.beta.tag")}</p>
        <h3>{t("neo.beta.title")}</h3>
        <ul>
          {neoBeta.map((b) => (
            <li key={b.en}>{pick(b)}</li>
          ))}
        </ul>
        <p className={styles.measured}>{t("neo.beta.measured")}</p>
        <a href={NEO_BETA} className="btn btnGhost" target="_blank" rel="noopener noreferrer">
          {t("neo.beta.link")} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default NeoCase;
