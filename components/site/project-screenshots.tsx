import Image from "next/image";
import type { ProjectScreenshot } from "@/lib/project-screenshots";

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
      {screenshots.map(({ image, alt, caption, title }) => (
        <figure className="project-screenshot" key={image.src}>
          <Image
            alt={alt}
            className="project-screenshot__image"
            sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 64px), (max-width: 1216px) calc(100vw - 96px), 1120px"
            src={image}
          />
          <figcaption>
            <span>{caption}</span>
            <a aria-label={`View full size: ${title}`} href={image.src}>
              View full size
            </a>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
