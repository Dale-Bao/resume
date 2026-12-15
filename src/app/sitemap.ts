import type { MetadataRoute } from "next";
import { config } from "@/data/config";

// generated once at build time (needed for the static GitHub Pages export)
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: config.site,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...(config.resumePdf
      ? [{ url: `${config.site}/resume`, changeFrequency: "monthly" as const, priority: 0.8 }]
      : []),
  ];
}
