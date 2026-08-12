import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { getContent } from "@/lib/content-server";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const content = await getContent();
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <CustomCursor />
      <div className="grain" aria-hidden="true" />
      <Navbar
        resumeUrl={content.settings.resumeUrl}
        roleShort={content.profile.roleShort}
        location={content.contact.location}
      />
      <main className="relative">{children}</main>
      <Footer
        roleShort={content.profile.roleShort}
        location={content.contact.location}
        email={content.contact.email}
        linkedin={content.contact.linkedin}
        instagram={content.contact.instagram}
      />
    </>
  );
}