export const site = {
  name: "Parakh Karki",
  monogram: "PK",
  role: "Creative Marketing & Social Media Executive",
  roleShort: "Creative Marketing & Social Media",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://parakhkarki.com",
  description:
    "Portfolio of Parakh Karki, a creative marketing and social media professional specializing in social media strategy, product advertising, campaign design and visual storytelling.",
  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
