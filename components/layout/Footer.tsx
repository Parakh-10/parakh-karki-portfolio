import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";

export function Footer({
  roleShort,
  location,
  email,
  linkedin,
  instagram,
}: {
  roleShort: string;
  location: string;
  email: string;
  linkedin: string;
  instagram: string;
}) {
  const socials = [
    { label: "Email", href: `mailto:${email}`, icon: Mail },
    { label: "LinkedIn", href: linkedin, icon: LinkedinIcon },
    { label: "Instagram", href: instagram, icon: InstagramIcon },
  ];

  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              {roleShort}. Based in {location}.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
              Navigate
            </span>
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative w-fit text-sm text-[var(--fg)]/80 transition-colors duration-300 hover:text-[var(--accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
              Connect
            </span>
            <div className="flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--fg)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Parakh Karki. All rights reserved.</span>
          <a href="/admin" className="transition-colors duration-300 hover:text-[var(--accent)]">
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}