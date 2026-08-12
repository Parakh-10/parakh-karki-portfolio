import type { Metadata } from "next";
import { getContent } from "@/lib/content-server";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Brands } from "@/components/sections/Brands";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Philosophy } from "@/components/sections/Philosophy";
import { Process } from "@/components/sections/Process";
import { Gallery } from "@/components/sections/Gallery";
import { ResumeCTA } from "@/components/sections/ResumeCTA";
import { Contact } from "@/components/sections/Contact";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  const title = `${content.profile.name} — ${content.profile.role}`;
  return {
    title,
    description: content.hero.subheadline,
  };
}

export default async function Home() {
  const content = await getContent();
  const c = content;

  return (
    <>
      <Hero
        resumeUrl={c.settings.resumeUrl}
        hero={c.hero}
        projects={c.projects}
      />
      <Stats stats={c.stats} />
      <Brands brands={c.brands} />
      <FeaturedWork projects={c.projects} />
      <About
        avatar={c.profile.avatar}
        name={c.profile.name}
        eyebrow={c.profile.aboutEyebrow}
        heading1={c.profile.aboutHeading1}
        heading2={c.profile.aboutHeading2}
        bio={c.profile.bio}
        pillars={c.profile.pillars}
      />
      <Timeline experience={c.experience} />
      <Services services={c.services} />
      <Skills skillGroups={c.skillGroups} aiNote={c.aiNote} eyebrow={c.profile.skillsEyebrow} />
      <Philosophy lines={c.philosophy.lines} statement={c.philosophy.statement} />
      <Process process={c.process} />
      <Gallery
        galleryItems={c.galleryItems}
        categories={c.galleryCategories}
        firstProjectSlug={c.projects[0]?.slug ?? "#"}
      />
      <ResumeCTA resumeUrl={c.settings.resumeUrl} />
      <Contact contact={c.contact} />
    </>
  );
}