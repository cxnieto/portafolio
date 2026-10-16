import { useI18n } from "../../i18n/i18n";
import { experience, learning } from "../../data/content";
import styles from "./Journey.module.css";

function Journey() {
  const { t, pick } = useI18n();

  return (
    <section id="trayectoria" className="section">
      <div className="reveal">
        <p className="kicker">{t("exp.kicker")}</p>
        <h2 className="h2">{t("exp.title")}</h2>
      </div>
      <div className={styles.layout}>
        <ol className={styles.timeline}>
          {experience.map((e) => (
            <li key={e.org} className={`${styles.item} reveal`}>
              <span className={styles.dot} aria-hidden="true" />
              <p className={styles.period}>{pick(e.period)}</p>
              <h3 className={styles.role}>{pick(e.role)}</h3>
              <p className={styles.org}>
                {e.org}
                {e.link && (
                  <>
                    {" · "}
                    <a href={e.link.url} target="_blank" rel="noopener noreferrer">
                      {e.link.label} ↗
                    </a>
                  </>
                )}
              </p>
              <ul className={styles.points}>
                {e.points.map((p, i) => (
                  <li key={i}>{pick(p)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <aside className={`${styles.learning} reveal`}>
          <p className="kicker">{t("learning.kicker")}</p>
          <h3>{t("learning.title")}</h3>
          <ul>
            {learning.map((l, i) => (
              <li key={i} className={styles.learnItem}>
                <span className={l.status === "now" ? styles.now : styles.next}>
                  {t(l.status === "now" ? "learning.now" : "learning.next")}
                </span>
                <h4>{pick(l.title)}</h4>
                <p>{pick(l.detail)}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default Journey;
