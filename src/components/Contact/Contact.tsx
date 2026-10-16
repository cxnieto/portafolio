import { useI18n } from "../../i18n/i18n";
import { CONTACT_EMAIL, GITHUB_PROFILE, LINKEDIN_URL } from "../../data/content";
import styles from "./Contact.module.css";

function Contact() {
  const { t } = useI18n();

  return (
    <>
      <section id="contacto" className="section">
        <div className={`${styles.box} reveal`}>
          <p className="kicker">{t("contact.kicker")}</p>
          <h2 className={styles.title}>{t("contact.title")}</h2>
          <p className={styles.text}>{t("contact.text")}</p>
          <div className={styles.actions}>
            <a className="btn btnPrimary" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <a className="btn btnGhost" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn btnGhost" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} Christian Xavier Nieto · Panamá · {t("contact.footer")}
      </footer>
    </>
  );
}

export default Contact;
