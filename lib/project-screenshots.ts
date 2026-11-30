import type { StaticImageData } from "next/image";
import type { featuredProjects } from "@/lib/portfolio-data";
import qwykzCommandBuilder from "@/public/screenshots/qwykz-command-builder.webp";

export type ProjectScreenshot = {
  image: StaticImageData;
  title: string;
  alt: string;
  caption: string;
};

type ProjectSlug = (typeof featuredProjects)[number]["slug"];

export const projectScreenshots: Partial<
  Record<ProjectSlug, readonly [ProjectScreenshot, ...ProjectScreenshot[]]>
> = {
  qwykz: [
    {
      image: qwykzCommandBuilder,
      title: "Qwykz command builder",
      alt: "Qwykz command builder with a Rust API preset, Docker PostgreSQL, Redis, and the generated terminal command.",
      caption: "Qwykz’s web companion generates a CLI command from the options you select.",
    },
  ],
};
