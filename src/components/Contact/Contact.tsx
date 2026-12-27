import { useI18n } from "../../i18n/i18n";
import { CONTACT_EMAIL, GITHUB_PROFILE, LINKEDIN_URL } from "../../data/content";
import styles from "./Contact.module.css";

function Contact() {
  const { t } = useI18n();

  return (
    <footer id="contacto" className={`section ${styles.contact}`}>
      <h2>{t("contact.title")}</h2>
      <div className={styles.reach}>
        <p>{t("contact.text")}</p>
        <ul>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <p className={styles.sign}>
        <span>Christian Xavier Nieto, Panamá, {new Date().getFullYear()}</span>
        <span lang="en">{t("hero.tagline")}</span>
      </p>
    </footer>
  );
}

export default Contact;
