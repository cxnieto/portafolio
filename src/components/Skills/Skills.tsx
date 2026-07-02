import { useI18n } from "../../i18n/i18n";
import styles from "./Skills.module.css";

interface SkillGroup {
  titleKey: string;
  items: string[];
}

const groups: SkillGroup[] = [
  { titleKey: "skills.web", items: ["React", "TypeScript", "JavaScript", "PHP", "HTML", "CSS"] },
  { titleKey: "skills.games", items: ["Unity", "C#", "Game Dev"] },
  { titleKey: "skills.systems", items: ["C++17", "Estructuras de datos", "RAII"] },
  { titleKey: "skills.data", items: ["SQL", "MySQL", "PostgreSQL", "PDO", "XAMPP"] },
  { titleKey: "skills.ai", items: ["Python", "Ollama", "ChatGPT", "Claude", "Gemini", "Git"] },
];

function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className={styles.section}>
      <h2 className={styles.heading}>
        <span>03.</span>
        {t("skills.title")}
      </h2>
      <div className={styles.grid}>
        {groups.map((group, index) => (
          <div
            key={group.titleKey}
            className={styles.group}
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <h3 className={styles.groupTitle}>{t(group.titleKey)}</h3>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
