import { useI18n } from "../../i18n/i18n";
import { stack } from "../../data/content";
import styles from "./Skills.module.css";

function Skills() {
  const { t, pick } = useI18n();

  return (
    <section id="stack" className="section">
      <div className="reveal">
        <p className="kicker">{t("stack.kicker")}</p>
        <h2 className="h2">{t("stack.title")}</h2>
        <p className="lead">{t("stack.lead")}</p>
      </div>
      <div className={styles.grid}>
        {stack.map((g, i) => (
          <div
            key={g.title.en}
            className={`${styles.group} ${i === 0 ? styles.primary : ""} reveal`}
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            <h3>{pick(g.title)}</h3>
            <ul>
              {g.items.map((item) => {
                const name = typeof item.name === "string" ? item.name : pick(item.name);
                return (
                  <li key={name} className={item.ai ? styles.ai : undefined}>
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
