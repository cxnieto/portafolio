import { useI18n } from "../../i18n/i18n";
import type { Project } from "../../data/projects";
import styles from "./Projects.module.css";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { t } = useI18n();

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className={styles.cardHead}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <span className={styles.badge}>{project.category}</span>
      </div>
      <p className={styles.desc}>{project.description}</p>
      <ul className={styles.tags}>
        {project.tags.map((tag) => (
          <li key={tag} className={styles.tag}>
            {tag}
          </li>
        ))}
      </ul>
      {project.repoUrl && (
        <a
          className={styles.link}
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("projects.viewGithub")} →
        </a>
      )}
    </article>
  );
}

export default ProjectCard;
