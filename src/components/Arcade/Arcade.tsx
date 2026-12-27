import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useI18n } from "../../i18n/i18n";
import { gameRepo, games, gameShot, gameThumb } from "../../data/games";
import { onOpenGame } from "./openGame";
import styles from "./Arcade.module.css";

function Arcade() {
  const { t, pick } = useI18n();
  const [at, setAt] = useState(0);
  const [shot, setShot] = useState(1);
  const strip = useRef<HTMLDivElement>(null);
  const game = games[at];

  const choose = (i: number) => {
    setAt(i);
    setShot(1);
  };

  useEffect(() => onOpenGame((id) => choose(games.findIndex((g) => g.id === id))), []);

  const onKey = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (at + move + games.length) % games.length;
    choose(next);
    (strip.current?.children[next] as HTMLElement).focus();
  };

  return (
    <section id="juegos" className={styles.arcade} aria-label={t("arcade.label")}>
      <img key={gameShot(game, shot)} className={styles.shot} src={gameShot(game, shot)} alt={`${game.title}, ${t("arcade.shot")} ${shot}`} width="1280" height="720" loading="lazy" />
      <div className={styles.info}>
        <div className={styles.about} aria-live="polite">
          <h2>{game.title}</h2>
          <p>{pick(game.line)}</p>
          <p className={styles.origin}>{pick(game.origin)}</p>
        </div>
        <div className={styles.actions}>
          <a className="btn" href={game.play ?? `${gameRepo(game)}/releases/latest`} target="_blank" rel="noopener noreferrer">
            {t(game.play ? "arcade.play" : "arcade.get")}
          </a>
          {!game.play && (
            <a className="btn btnGhost" href={gameRepo(game)} target="_blank" rel="noopener noreferrer">
              {t("projects.code")}
            </a>
          )}
          <button type="button" className="btn btnGhost" onClick={() => setShot((shot % game.shots) + 1)}>
            {t("arcade.more")} ({shot}/{game.shots})
          </button>
        </div>
        <div className={styles.strip} role="group" aria-label={t("arcade.pick")} ref={strip} onKeyDown={onKey}>
          {games.map((g, i) => (
            <button key={g.id} type="button" aria-label={g.title} aria-pressed={i === at} tabIndex={i === at ? 0 : -1} onClick={() => choose(i)}>
              <img src={gameThumb(g)} alt="" width="256" height="144" loading="lazy" />
            </button>
          ))}
        </div>
        <p className={styles.note}>{t("arcade.note")}</p>
      </div>
    </section>
  );
}

export default Arcade;
