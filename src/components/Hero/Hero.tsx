import { useI18n } from "../../i18n/i18n";
import styles from "./Hero.module.css";

function Hero() {
  const { t } = useI18n();

  return (
    <header id="inicio" className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <p className={styles.eyebrow}>{t("hero.eyebrow")}</p>
      <h1 className={styles.title}>
        Christian Xavier <span className={styles.accent}>Nieto</span>
      </h1>
      <p className={styles.tagline}>{t("hero.tagline")}</p>
      <div className={styles.actions}>
        <a href="#proyectos" className={styles.primary}>
          {t("hero.cta.projects")}
        </a>
        <a href="#contacto" className={styles.secondary}>
          {t("hero.cta.contact")}
        </a>
      </div>
    </header>
  );
}

export default Hero;
