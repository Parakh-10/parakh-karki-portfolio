import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ResumeCTA({ resumeUrl }: { resumeUrl: string }) {
  return (
    <section className="relative overflow-hidden border-y border-[var(--line)] py-28 md:py-40" aria-label="Resume">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,57,53,0.12),transparent_65%)] blur-3xl"
      />
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-6 text-center md:px-10">
        <SectionLabel>Resume</SectionLabel>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-3xl text-balance text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--fg)]">
            Want the full story?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-pretty leading-relaxed text-[var(--muted)]">
            Roles, responsibilities and the full picture of what I do — in one
            clean document.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10">
            <Button href={resumeUrl} external download>
              <Download className="h-4 w-4" />
              Download Resume
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}