import { useI18n } from "../../i18n/i18n";
import { projects } from "../../data/content";
import styles from "./Projects.module.css";

function Projects() {
  const { t, pick } = useI18n();

  return (
    <section id="proyectos" className="section">
      <div className="reveal">
        <p className="kicker">{t("projects.kicker")}</p>
        <h2 className="h2">{t("projects.title")}</h2>
        <p className="lead">{t("projects.lead")}</p>
      </div>
      <div className={styles.grid}>
        {projects.map((p, i) => (
          <article key={p.id} className={`${styles.card} reveal`} style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
            <div className={styles.head}>
              <span className={styles.kind}>{pick(p.kind)}</span>
              <span className={styles.links}>
                {p.demoUrl && (
                  <a
                    className={styles.demo}
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t("projects.demo")}: ${p.title}`}
                  >
                    {t("projects.demo")} ↗
                  </a>
                )}
                <a
                  className={styles.code}
                  href={p.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("projects.code")}: ${p.title}`}
                >
                  {t("projects.code")} ↗
                </a>
              </span>
            </div>
            <h3 className={styles.title}>{p.title}</h3>
            <p className={styles.desc}>{pick(p.description)}</p>
            <p className={styles.learned}>
              <strong>{t("projects.learned")}:</strong> {pick(p.learned)}
            </p>
            <ul className={styles.tags}>
              {p.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
