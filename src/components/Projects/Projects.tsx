import { useI18n } from "../../i18n/i18n";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

function Projects() {
  const { t } = useI18n();

  return (
    <section id="proyectos" className={styles.section}>
      <h2 className={styles.heading}>
        <span>02.</span>
        {t("projects.title")}
      </h2>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
