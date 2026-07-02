import { useI18n } from "../../i18n/i18n";
import { CONTACT_EMAIL, GITHUB_PROFILE, LINKEDIN_URL } from "../../data/projects";
import styles from "./Contact.module.css";

function Contact() {
  const { t } = useI18n();

  return (
    <>
      <section id="contacto" className={styles.section}>
        <h2 className={styles.heading}>
          <span>04.</span>
          {t("contact.title")}
        </h2>
        <p className={styles.text}>{t("contact.text")}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <a
            className={styles.secondary}
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className={styles.secondary}
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} Christian Xavier Nieto · {t("contact.footer")}
      </footer>
    </>
  );
}

export default Contact;
