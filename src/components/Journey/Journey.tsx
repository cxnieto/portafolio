import { useI18n } from "../../i18n/i18n";
import { experience, learning, stack } from "../../data/content";
import styles from "./Journey.module.css";

function Journey() {
  const { t, pick } = useI18n();

  return (
    <section id="trayectoria" className="section">
      <h2 className="title">{t("exp.title")}</h2>
      <ol className={styles.jobs}>
        {experience.map((e) => (
          <li key={e.org}>
            <p className={styles.period}>{pick(e.period)}</p>
            <div>
              <h3>{pick(e.role)}</h3>
              <p className={styles.org}>
                {e.org}
                {e.link && (
                  <>
                    , <a href={e.link.url} target="_blank" rel="noopener noreferrer">{e.link.label}</a>
                  </>
                )}
              </p>
            </div>
            <div className={styles.points}>
              {e.points.map((p) => (
                <p key={p.en}>{pick(p)}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.split}>
        <div id="stack">
          <h3>{t("stack.title")}</h3>
          <p>{t("stack.lead")}</p>
          <dl>
            {stack.map((g) => (
              <div key={g.title.en}>
                <dt>{pick(g.title)}</dt>
                <dd>
                  {g.items.map((item) => {
                    const name = typeof item.name === "string" ? item.name : pick(item.name);
                    return (
                      <span key={name} className={item.ai ? styles.ai : undefined}>
                        {name}
                      </span>
                    );
                  })}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>{t("learning.title")}</h3>
          {learning.map((l) => (
            <div key={l.title.en} className={styles.learn}>
              <p className={styles.period}>{t(l.status === "now" ? "learning.now" : "learning.next")}</p>
              <p className={styles.goal}>{pick(l.title)}</p>
              <p>{pick(l.detail)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
