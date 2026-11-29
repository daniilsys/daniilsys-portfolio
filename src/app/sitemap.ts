import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/projects";
import { SITE_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudies.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: p.caseStudy.updated,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
