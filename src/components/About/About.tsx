import { useI18n } from "../../i18n/i18n";
import styles from "./About.module.css";

interface Fact {
  labelKey: string;
  valueKey: string;
}

const facts: Fact[] = [
  { labelKey: "about.location.label", valueKey: "about.location.value" },
  { labelKey: "about.studies.label", valueKey: "about.studies.value" },
  { labelKey: "about.role.label", valueKey: "about.role.value" },
  { labelKey: "about.focus.label", valueKey: "about.focus.value" },
];

function About() {
  const { t } = useI18n();

  return (
    <section id="sobre-mi" className={styles.section}>
      <h2 className={styles.heading}>
        <span>01.</span>
        {t("about.title")}
      </h2>
      <div className={styles.body}>
        <div>
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
        </div>
        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.labelKey} className={styles.fact}>
              <dt>{t(fact.labelKey)}</dt>
              <dd>{t(fact.valueKey)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
