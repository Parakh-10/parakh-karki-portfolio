"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { ContactInfo } from "@/lib/types";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Contact({ contact }: { contact: ContactInfo }) {
  const reduce = useReducedMotion();

  const channels = [
    {
      label: "Email Me",
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "in/parakh-karki",
      href: contact.linkedin,
      icon: LinkedinIcon,
    },
    {
      label: "Instagram",
      value: `@${contact.instagram.replace(/\/+$/, "").split("/").pop() ?? ""}`,
      href: contact.instagram,
      icon: InstagramIcon,
    },
    {
      label: "WhatsApp",
      value: "Let's talk",
      href: contact.whatsapp,
      icon: WhatsAppIcon,
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-44" aria-label="Contact">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionLabel>Contact</SectionLabel>

        <h2 className="mt-8 max-w-5xl text-[clamp(2.5rem,7vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[var(--fg)]">
          Let&apos;s build something{" "}
          <span className="text-[var(--accent)]">people remember.</span>
        </h2>

        <p className="mt-8 max-w-lg text-pretty leading-relaxed text-[var(--muted)]">
          Available for creative marketing, social media, brand campaigns and
          selected collaborations.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel, i) => (
            <motion.a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : i * 0.08 }}
              className="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] p-7 transition-colors duration-500 hover:border-[var(--accent)]"
            >
              <div className="flex w-full items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--fg)] transition-colors duration-500 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                  <channel.icon className="h-[18px] w-[18px]" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[var(--muted)] transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--accent)]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--fg)]">{channel.label}</h3>
                <p className="mt-1 truncate text-sm text-[var(--muted)]">{channel.value}</p>
              </div>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}