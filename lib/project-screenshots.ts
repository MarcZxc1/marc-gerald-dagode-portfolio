import type { StaticImageData } from "next/image";
import type { featuredProjects } from "@/lib/portfolio-data";
import bvaDashboard from "@/public/screenshots/bva-dashboard.webp";
import diffguardReviewDashboard from "@/public/screenshots/diffguard-review-dashboard.webp";
import homeRepairMarketplace from "@/public/screenshots/home-repair-marketplace.webp";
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
  diffguard: [
    {
      image: diffguardReviewDashboard,
      title: "DiffGuard review dashboard",
      alt: "DiffGuard dashboard showing the enforcement pilot gate, rule precision, and recent pull request review runs.",
      caption: "DiffGuard’s review dashboard with a synthetic repository and review runs.",
    },
  ],
  "business-virtual-assistant": [
    {
      image: bvaDashboard,
      title: "Business Virtual Assistant dashboard",
      alt: "Business Virtual Assistant dashboard showing marketplace filters, sales and order totals, a sales forecast, and a low-stock alert.",
      caption: "BVA’s dashboard shows marketplace totals, a sales forecast, and stock alerts for a demo shop.",
    },
  ],
  "home-repair-platform": [
    {
      image: homeRepairMarketplace,
      title: "Home Repair marketplace",
      alt: "Home Repair marketplace homepage with service search, popular repair categories, and an itemized sample escrow ledger.",
      caption: "The redesigned Home Repair homepage shows service search and a sample escrow ledger.",
    },
  ],
};
