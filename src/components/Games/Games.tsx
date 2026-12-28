import { useI18n } from "../../i18n/i18n";
import { itemById } from "../../data/items";
import { openProject } from "../../open";
import styles from "./Games.module.css";

const SHOWN = ["ya-casi-llego", "wickwarden", "smorcery"];

function Games() {
  const { t, pick } = useI18n();
  return (
    <section id="juegos" className={styles.games}>
      <div className={styles.head}>
        <h2 className="title">{t("games.title")}</h2>
        <p className="lead">{t("games.lead")}</p>
        <a className="btn btnGhost" href="#p-arcade" onClick={(e) => openProject(e, "arcade")}>{t("games.rest")}</a>
      </div>
      {SHOWN.map((id) => {
        const g = itemById.get(id)!;
        return (
          <article key={id}>
            <img src={g.shots[0]} alt={`${g.title}: ${pick(g.kind)}`} width="1280" height="800" loading="lazy" />
            <div>
              <h3>{g.title}</h3>
              <p>{pick(g.text)}</p>
              <a className="btn" href={g.main!.href} target="_blank" rel="noopener noreferrer">{t(g.main!.label)}</a>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default Games;
