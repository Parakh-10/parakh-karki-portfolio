import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getContent } from "@/lib/content-server";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getContent();
  const now = new Date();

  const projectRoutes = content.projects.map((project) => ({
    url: `${site.baseUrl}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: site.baseUrl,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    ...projectRoutes,
  ];
}