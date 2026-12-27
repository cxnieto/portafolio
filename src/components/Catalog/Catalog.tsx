import { useEffect, useState } from "react";
import { useI18n } from "../../i18n/i18n";
import { projects } from "../../data/content";
import { games } from "../../data/games";
import { families, familyOf, type FamilyId } from "../../data/worldMap";
import { onOpenProject, projectInUrl } from "./openProject";
import styles from "./Catalog.module.css";

function fromUrl() {
  const id = projectInUrl();
  const family = id && familyOf.get(id);
  return id && family ? { id, family } : undefined;
}

function Catalog() {
  const { t, pick } = useI18n();
  const [family, setFamily] = useState<FamilyId>(() => fromUrl()?.family ?? "neo");
  const [target, setTarget] = useState(fromUrl);
  const shown = families.find((f) => f.id === family)!;

  useEffect(
    () =>
      onOpenProject(() => {
        const next = fromUrl();
        if (!next) return;
        setFamily(next.family);
        setTarget(next);
      }),
    [],
  );

  useEffect(() => {
    if (!target) return;
    const row = document.getElementById(`p-${target.id}`);
    if (row instanceof HTMLDetailsElement) row.open = true;
    (row ?? document.getElementById("proyectos"))?.scrollIntoView();
    row?.querySelector("summary")?.focus({ preventScroll: true });
  }, [target]);

  return (
    <section id="proyectos" className="section" data-family={family}>
      <h2 className="title">{t("projects.title")}</h2>
      <p className="lead">{t("projects.lead")}</p>
      <div className={styles.tabs} role="group" aria-label={t("projects.families")}>
        {families.map((f) => (
          <button key={f.id} type="button" data-family={f.id} aria-pressed={f.id === family} onClick={() => setFamily(f.id)}>
            {pick(f.name)} <span>{f.projects.length + (f.id === "arcade" ? games.length : 0)}</span>
          </button>
        ))}
      </div>
      <p className={styles.blurb}>{family === "arcade" ? t("projects.gamesLead") : pick(shown.blurb)}</p>
      <div className={styles.rows} key={family}>
        {shown.projects.map((id) => {
          const p = projects.find((x) => x.id === id)!;
          return (
            <details key={id} id={`p-${id}`}>
              <summary>
                <span className={styles.name}>{p.title}</span>
                <span className={styles.kind}>{pick(p.kind)}</span>
              </summary>
              <div className={styles.body}>
                <p>{pick(p.description)}</p>
                <p>
                  <strong>{t("projects.learned")}:</strong> {pick(p.learned)}
                </p>
                <p className={styles.tags}>{p.tags.join(", ")}</p>
                <p className={styles.links}>
                  {p.repoUrl ? (
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t("projects.code")}: ${p.title}`}>
                      {t("projects.code")}
                    </a>
                  ) : (
                    <span>{t("projects.private")}</span>
                  )}
                  {p.demoUrl && (
                    <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t("projects.demo")}: ${p.title}`}>
                      {t("projects.demo")}
                    </a>
                  )}
                </p>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

export default Catalog;
