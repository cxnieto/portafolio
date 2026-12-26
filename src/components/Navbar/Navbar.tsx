import { useEffect, useState } from "react";
import { useI18n, type UiKey } from "../../i18n/i18n";
import styles from "./Navbar.module.css";

const links: { href: string; key: UiKey }[] = [
  { href: "#neo", key: "nav.neo" },
  { href: "#proyectos", key: "nav.projects" },
  { href: "#trayectoria", key: "nav.experience" },
  { href: "#stack", key: "nav.stack" },
  { href: "#contacto", key: "nav.contact" },
];

function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`} aria-label="Main">
      <a href="#inicio" className={styles.brand} onClick={() => setOpen(false)}>
        <img className={styles.logo} src="/favicon.svg" alt="" width="34" height="34" />
        Christian <span className={styles.accent}>Nieto</span>
      </a>
      <ul id="nav-links" className={`${styles.links} ${open ? styles.open : ""}`}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setOpen(false)}>
              {t(link.key)}
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.right}>
        <div className={styles.lang} role="group" aria-label="Language">
          {(["es", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              className={lang === l ? styles.langActive : styles.langBtn}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={t("nav.menu")}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
