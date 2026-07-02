import { useI18n } from "../../i18n/i18n";
import styles from "./Navbar.module.css";

interface NavLink {
  href: string;
  key: string;
}

const links: NavLink[] = [
  { href: "#sobre-mi", key: "nav.about" },
  { href: "#proyectos", key: "nav.projects" },
  { href: "#skills", key: "nav.skills" },
  { href: "#contacto", key: "nav.contact" },
];

function Navbar() {
  const { t, lang, setLang } = useI18n();

  return (
    <nav className={styles.nav}>
      <a href="#inicio" className={styles.brand}>
        Christian <span>Nieto</span>
      </a>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{t(link.key)}</a>
          </li>
        ))}
      </ul>
      <div className={styles.lang} role="group" aria-label="Language selector">
        <button
          type="button"
          className={lang === "es" ? styles.langActive : styles.langBtn}
          aria-pressed={lang === "es"}
          onClick={() => setLang("es")}
        >
          ES
        </button>
        <button
          type="button"
          className={lang === "en" ? styles.langActive : styles.langBtn}
          aria-pressed={lang === "en"}
          onClick={() => setLang("en")}
        >
          EN
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
