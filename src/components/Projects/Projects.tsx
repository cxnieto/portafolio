import { useState } from "react";
import { useI18n } from "../../i18n/i18n";
import { featured, projects } from "../../data/content";
import styles from "./Projects.module.css";

const top = featured.map((id) => projects.find((p) => p.id === id)!);
const rest = projects.filter((p) => !featured.includes(p.id));

function Projects() {
  const { t, pick } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <section id="proyectos" className="section">
      <div className="reveal">
        <p className="kicker">{t("projects.kicker")}</p>
        <h2 className="h2">{t("projects.title")}</h2>
        <p className="lead">{t("projects.lead")}</p>
      </div>
      <div className={styles.grid}>
        {top.map((p, i) => (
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
                {p.repoUrl ? (
                  <a
                    className={styles.code}
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t("projects.code")}: ${p.title}`}
                  >
                    {t("projects.code")} ↗
                  </a>
                ) : (
                  <span className={styles.private}>{t("projects.private")}</span>
                )}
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
      <button className={styles.more} type="button" aria-expanded={open} aria-controls="more-projects" onClick={() => setOpen(!open)}>
        {open ? t("projects.less") : `${t("projects.more")} (${rest.length})`}
      </button>
      <ul id="more-projects" className={styles.rest} hidden={!open}>
        {rest.map((p) => (
          <li key={p.id}>
            <h3>
              {p.repoUrl ? (
                <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                  {p.title} ↗
                </a>
              ) : (
                <>
                  {p.title} <span className={styles.private}>{t("projects.private")}</span>
                </>
              )}
              {p.demoUrl && (
                <a className={styles.restDemo} href={p.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t("projects.demo")}: ${p.title}`}>
                  {t("projects.demo")} ↗
                </a>
              )}
            </h3>
            <p>{pick(p.description)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
