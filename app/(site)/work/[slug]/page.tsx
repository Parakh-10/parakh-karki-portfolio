import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content-server";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import { site } from "@/lib/site";

interface Params {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const content = await getContent();
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.brand} — Case Study | ${content.profile.name}`,
    description: `${project.brand} — ${project.tagline}`,
    alternates: { canonical: `${site.baseUrl}/work/${slug}` },
    openGraph: {
      type: "article",
      title: `${project.brand} — Case Study | ${content.profile.name}`,
      description: project.summary,
      images: [{ url: project.hero.src, alt: project.hero.alt }],
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const content = await getContent();
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const current = content.projects.findIndex((p) => p.slug === slug);
  const next = content.projects[(current + 1) % content.projects.length];
  return <CaseStudyView project={project} next={next} />;
}