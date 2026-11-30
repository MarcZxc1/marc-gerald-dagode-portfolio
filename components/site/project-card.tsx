import Link from "next/link";
import { ProjectScreenshotFigure } from "@/components/site/project-screenshots";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/icons";
import type { featuredProjects } from "@/lib/portfolio-data";
import { projectScreenshots } from "@/lib/project-screenshots";

type Project = (typeof featuredProjects)[number];

type ProjectCardProps = {
  project: Project;
  detailed?: boolean;
};

export function ProjectCard({ detailed = false, project }: ProjectCardProps) {
  const hasCaseStudy = Boolean(project.caseStudyHref);
  const screenshot = projectScreenshots[project.slug]?.[0];

  return (
    <article
      className={`project-card${hasCaseStudy ? " project-card--case-study" : ""}`}
      data-slot="project-card"
    >
      {project.caseStudyHref ? (
        <Link
          aria-label={`Read the ${project.name} project notes`}
          className="project-card__cover-link"
          href={project.caseStudyHref}
        />
      ) : null}
      <div className="project-card__topline">
        <span className="project-card__status">
          <span aria-hidden="true" />
          {project.status}
        </span>
        <span>{project.year}</span>
      </div>
      <p className="project-card__kicker">{project.kicker}</p>
      <h2>
        {hasCaseStudy ? (
          project.name
        ) : project.href ? (
          <a href={project.href} rel="noreferrer" target="_blank">
            {project.name}
            <ArrowUpRightIcon />
          </a>
        ) : (
          project.name
        )}
      </h2>
      <p className="project-card__summary">{project.summary}</p>
      {screenshot ? (
        <ProjectScreenshotFigure
          screenshot={screenshot}
          showCaption={!hasCaseStudy}
          sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 900px) calc(50vw - 52px), (max-width: 1216px) calc(50vw - 68px), 540px"
        />
      ) : null}
      {detailed ? (
        <ul className="project-card__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}
      <ul aria-label={`${project.name} technologies`} className="tag-list">
        {project.stack.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      {hasCaseStudy ? (
        <span aria-hidden="true" className="project-card__cta">
          Read project notes
          <ArrowRightIcon />
        </span>
      ) : null}
    </article>
  );
}
