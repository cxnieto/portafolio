import { useI18n } from "../../i18n/i18n";
import styles from "./Hero.module.css";

function Hero() {
  const { t } = useI18n();
  return (
    <header id="inicio" className={styles.hero}>
      <h1>{t("hero.title")}</h1>
      <div>
        <p>
          <strong>Christian Xavier Nieto</strong>, {t("hero.role")}, Panamá. {t("hero.pitch")}
        </p>
        <p className={styles.open}>{t("hero.badge")}</p>
      </div>
    </header>
  );
}

export default Hero;
