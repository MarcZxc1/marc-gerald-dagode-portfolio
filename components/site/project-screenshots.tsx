import Image from "next/image";
import type { ProjectScreenshot } from "@/lib/project-screenshots";

export function ProjectScreenshotFigure({
  screenshot,
  sizes,
  showCaption = true,
}: {
  screenshot: ProjectScreenshot;
  sizes: string;
  showCaption?: boolean;
}) {
  const { image, alt, caption, title } = screenshot;

  return (
    <figure className="project-screenshot">
      <Image
        alt={alt}
        className="project-screenshot__image"
        sizes={sizes}
        src={image}
      />
      {showCaption ? (
        <figcaption>
          <span>{caption}</span>
          <a aria-label={`View full size: ${title}`} href={image.src}>
            View full size
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}

export function ProjectScreenshots({
  screenshots,
}: {
  screenshots: readonly ProjectScreenshot[];
}) {
  return (
    <section
      aria-labelledby="project-screenshots-title"
      className="case-study__screenshots"
    >
      <h2 id="project-screenshots-title">Project screenshots</h2>
      {screenshots.map((screenshot) => (
        <ProjectScreenshotFigure
          key={screenshot.image.src}
          screenshot={screenshot}
          sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 64px), (max-width: 1216px) calc(100vw - 96px), 1120px"
        />
      ))}
    </section>
  );
}
