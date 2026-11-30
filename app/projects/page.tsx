import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { ProjectCard } from "@/components/site/project-card";
import { LinkButton } from "@/components/ui/link-button";
import { GithubIcon } from "@/components/ui/icons";
import { featuredProjects, profile } from "@/lib/portfolio-data";
import { projectScreenshots } from "@/lib/project-screenshots";

const workProjects = [
  ...featuredProjects.filter(({ slug }) => projectScreenshots[slug]),
  ...featuredProjects.filter(({ slug }) => !projectScreenshots[slug]),
];

export const metadata: Metadata = {
  title: "Work",
  description: "Selected software projects by Marc Gerald Dagode.",
};

export default function ProjectsPage() {
  return (
    <main className="shell page">
      <PageIntro
        action={
          <LinkButton href={profile.github} target="_blank">
            <GithubIcon />
            GitHub profile
          </LinkButton>
        }
        description="Developer tools, business applications, and university projects. A selection of what I build, the problems behind it, and where I contribute."
        eyebrow="Selected work"
        title="Things I’ve built."
      />
      <div className="project-grid project-grid--all">
        {workProjects.map((project) => (
          <ProjectCard detailed key={project.slug} project={project} />
        ))}
      </div>
      <p className="page-note">
        More experiments and coursework live on{" "}
        <a href={profile.github} rel="noreferrer" target="_blank">
          GitHub
        </a>
        .
      </p>
    </main>
  );
}
