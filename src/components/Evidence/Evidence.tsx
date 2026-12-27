import { useEffect, useRef } from "react";
import { useI18n } from "../../i18n/i18n";
import { projects } from "../../data/content";
import { experiments } from "../../data/experiments";
import { openProject } from "../Catalog/openProject";
import Dots from "./Dots";
import styles from "./Evidence.module.css";

function Evidence() {
  const { t, pick } = useI18n();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add(styles.drawn);
          watch.unobserve(e.target);
        }),
      { threshold: 0.35 },
    );
    root.current!.querySelectorAll("article").forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, []);

  return (
    <section id="pruebas" className={`section ${styles.paper}`} ref={root}>
      <h2 className="title">{t("proof.title")}</h2>
      <p className="lead">{t("proof.lead")}</p>
      <div className={styles.grid}>
        {experiments.map((x) => (
          <article key={x.project} className={x.wide ? styles.wide : undefined}>
            <div>
              <h3>{pick(x.claim)}</h3>
              <p>{pick(x.method)}</p>
            </div>
            <div className={styles.rows}>
              {x.rows.map((r) => (
                <div key={r.label.en}>
                  <p className={styles.label}>{pick(r.label)}</p>
                  <div className={styles.draw}>
                    <Dots parts={r.parts} columns={x.columns} label={pick(r.label)} />
                  </div>
                </div>
              ))}
            </div>
            <p className={styles.limit}>
              {pick(x.limit)}{" "}
              <a href={`#p-${x.project}`} onClick={(e) => openProject(e, x.project)}>
                {t("proof.see")} {projects.find((p) => p.id === x.project)!.title}
              </a>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Evidence;
