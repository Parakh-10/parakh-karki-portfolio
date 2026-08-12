/**
 * Generates the brand asset placeholders used across the portfolio.
 * Replace files in /public with the real supplied assets when available —
 * filenames are designed to be swapped 1:1.
 *
 * Run: node scripts/generate-assets.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

function ensure(path) {
  mkdirSync(path, { recursive: true });
}

function write(filePath, content) {
  ensure(dirname(filePath));
  writeFileSync(filePath, content, "utf8");
  console.log("wrote", filePath.replace(ROOT, "/public"));
}

/* ---------------------------------------------------------------- */
/* SVG helpers                                                       */
/* ---------------------------------------------------------------- */

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function text({ x, y, size, weight = 700, letterSpacing = "0", fill, content, transform, family = "Inter, system-ui, sans-serif", anchor = "start" }) {
  const attrs = [
    `font-family="${family}"`,
    `font-size="${size}"`,
    `font-weight="${weight}"`,
    `fill="${fill}"`,
    `letter-spacing="${letterSpacing}"`,
    `x="${x}"`,
    `y="${y}"`,
    anchor !== "start" ? `text-anchor="${anchor}"` : "",
    transform ? `transform="${transform}"` : "",
  ].filter(Boolean);
  return `<text ${attrs.join(" ")}>${esc(content)}</text>`;
}

function vgrad(id, stops) {
  const g = stops.map(
    (s, i) =>
      `<stop offset="${Math.round((i / (stops.length - 1)) * 100)}%" stop-color="${
        s[0]
      }"${s[1] ? ` stop-opacity="${s[1]}"` : ""}/>`
  );
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${g.join("")}</linearGradient></defs>`;
}

function wrap(w, h, bg, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg}${inner}</svg>`;
}

function rings(cx, cy, r, color, opacity, count = 4, sw = 1.2) {
  let out = "";
  for (let i = 0; i < count; i++) {
    out += `<circle cx="${cx}" cy="${cy}" r="${r + i * 26}" fill="none" stroke="${color}" stroke-opacity="${opacity - i * 0.16}" stroke-width="${sw}"/>`;
  }
  return out;
}

/* ---------------------------------------------------------------- */
/* Brand lockups                                                     */
/* ---------------------------------------------------------------- */

// PK monogram mark
write(
  join(ROOT, "brand", "logo-mark.svg"),
  wrap(160, 160, "", `
  <rect width="160" height="160" rx="28" fill="#050505"/>
  <rect x="1.5" y="1.5" width="157" height="157" rx="26.5" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
  <text x="80" y="102" font-family="Inter, system-ui, sans-serif" font-size="66" font-weight="700" letter-spacing="-4" fill="#F5F5F5" text-anchor="middle">PK</text>
  <rect x="80" y="112" width="34" height="4" fill="#E53935"/>
`)
);

// Full logo — dark bg (used on dark theme nav)
write(
  join(ROOT, "brand", "logo.svg"),
  wrap(480, 160, "", `
  <text x="0" y="96" font-family="Inter, system-ui, sans-serif" font-size="58" font-weight="800" letter-spacing="-3" fill="#F5F5F5">PK</text>
  <rect x="0" y="116" width="22" height="4" fill="#E53935"/>
  <text x="92" y="64" font-family="Inter, system-ui, sans-serif" font-size="30" font-weight="700" letter-spacing="1" fill="#F5F5F5">PARAKH KARKI</text>
  <text x="92" y="90" font-family="Inter, system-ui, sans-serif" font-size="14" font-weight="500" letter-spacing="4" fill="#9A9A9A">CREATIVE MARKETING &amp; SOCIAL MEDIA</text>
`)
);

// Monochrome dark-on-light full logo (light theme)
write(
  join(ROOT, "brand", "logo-dark.svg"),
  wrap(480, 160, "", `
  <text x="0" y="96" font-family="Inter, system-ui, sans-serif" font-size="58" font-weight="800" letter-spacing="-3" fill="#141414">PK</text>
  <rect x="0" y="116" width="22" height="4" fill="#C62828"/>
  <text x="92" y="64" font-family="Inter, system-ui, sans-serif" font-size="30" font-weight="700" letter-spacing="1" fill="#141414">PARAKH KARKI</text>
  <text x="92" y="90" font-family="Inter, system-ui, sans-serif" font-size="14" font-weight="500" letter-spacing="4" fill="#6F6A63">CREATIVE MARKETING &amp; SOCIAL MEDIA</text>
`)
);

// Monochrome / single accent (white wordmark, red tick)
write(
  join(ROOT, "brand", "logo-mono.svg"),
  wrap(480, 160, "", `
  <text x="0" y="96" font-family="Inter, system-ui, sans-serif" font-size="58" font-weight="800" letter-spacing="-3" fill="#F5F5F5">PK</text>
  <text x="92" y="76" font-family="Inter, system-ui, sans-serif" font-size="28" font-weight="700" letter-spacing="1.5" fill="#F5F5F5">PARAKH KARKI</text>
  <text x="92" y="104" font-family="Inter, system-ui, sans-serif" font-size="14" font-weight="500" letter-spacing="6" fill="#9A9A9A">CREATIVE MARKETING</text>
`)
);

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#050505"/><text x="16" y="21" font-family="Arial, sans-serif" font-size="15" font-weight="800" letter-spacing="-1" fill="#F5F5F5" text-anchor="middle">PK</text><rect x="16" y="23.5" width="8" height="1.6" fill="#E53935"/></svg>`;
write(join(ROOT, "brand", "favicon.svg"), FAVICON);
mkdirSync(join(ROOT, "..", "app"), { recursive: true });
write(join(ROOT, "..", "app", "icon.svg"), FAVICON);

/* ---------------------------------------------------------------- */
/* Hero / editorial collage                                          */
/* ---------------------------------------------------------------- */

function coverBase(w, h, id, bg, accent, brand, sub, tag, ratio) {
  const veg = vgrad(id, bg);
  const big = Math.round(w * 0.86);
  return wrap(
    w, h,
    veg,
    `<rect width="${w}" height="${h}" rx="16" fill="url(#${id})"/>
     <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="15" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
     ${ratio}
     <circle cx="${w - 70}" cy="70" r="34" fill="none" stroke="${accent}" stroke-opacity="0.6" stroke-width="1.4"/>
     <circle cx="${w - 70}" cy="70" r="56" fill="none" stroke="${accent}" stroke-opacity="0.25" stroke-width="1"/>
     ${text({ x: 40, y: 78, size: 13, weight: 600, letterSpacing: "3", fill: accent, content: sub })}
     <text x="40" y="${h - 62}" font-family="Inter, system-ui, sans-serif" font-size="${big}" font-weight="800" letter-spacing="-4" fill="#FFFFFF" opacity="0.96">${brand}</text>
     <text x="40" y="${h - 28}" font-family="Inter, system-ui, sans-serif" font-size="18" font-weight="500" letter-spacing="1" fill="#FFFFFF" opacity="0.6">${tag}</text>
     <rect x="40" y="${h - 96}" width="46" height="5" fill="${accent}"/>`
  );
}

// NAWON — basil seed drink
write(
  join(ROOT, "projects", "nawon", "hero.svg"),
  coverBase(
    900, 1125, "nw", [["#1a2e1f", 1], ["#0b120e", 1]],
    "#8fbc94", "NAWON", "BASIL SEED DRINKS", "Kiwi Mint · Basil Seed", ""
  )
);
write(
  join(ROOT, "projects", "nawon", "kiwi-mint.svg"),
  coverBase(
    720, 900, "km", [["#234d33", 1], ["#0d1712", 1]],
    "#7fe08a", "NAWON", "KIWI MINT", "Basil seeds · Kiwi &amp; mint", ""
  )
);
write(
  join(ROOT, "projects", "nawon", "blueberry.svg"),
  coverBase(
    720, 900, "bb", [["#1d2540", 1], ["#0b0e18", 1]],
    "#7e9bff", "NAWON", "BLUEBERRY", "Basil seeds · Wild blueberry", ""
  )
);
write(
  join(ROOT, "projects", "nawon", "basil-seed.svg"),
  coverBase(
    720, 900, "bs", [["#16301f", 1], ["#0a110c", 1]],
    "#a5c9a5", "NAWON", "BASIL SEED", "Refreshing · Nutritious", ""
  )
);

// 3 SISTERS — malt beverage
write(
  join(ROOT, "projects", "three-sisters", "hero.svg"),
  coverBase(
    900, 1125, "ts", [["#3a2b17", 1], ["#120d06", 1]],
    "#e0a458", "3 SISTERS", "MALT BEVERAGES", "Work ends. Good times begin.", ""
  )
);
write(
  join(ROOT, "projects", "three-sisters", "summer.svg"),
  coverBase(
    720, 900, "sm", [["#2c4a52", 1], ["#0d1618", 1]],
    "#7fc7d6", "3 SISTERS", "SUMMER CAMPAIGN", "Sun · Ice · Good company", ""
  )
);
write(
  join(ROOT, "projects", "three-sisters", "good-times.svg"),
  coverBase(
    720, 900, "gt", [["#2b1a14", 1], ["#0e0705", 1]],
    "#ff8a70", "3 SISTERS", "GOOD TIMES", "Work ends. Good times begin.", ""
  )
);
write(
  join(ROOT, "projects", "three-sisters", "three-pour.svg"),
  coverBase(
    720, 900, "tp", [["#3a2413", 1], ["#120a04", 1]],
    "#e0a458", "3 SISTERS", "THREE POURS", "One for each sister", ""
  )
);

// SUPERCHEF — food
write(
  join(ROOT, "projects", "superchef", "hero.svg"),
  coverBase(
    900, 1125, "sc", [["#4a1712", 1], ["#160604", 1]],
    "#ff6f5e", "SUPERCHEF", "FOOD PRODUCTS", "Quality ingredients in every tin", ""
  )
);
write(
  join(ROOT, "projects", "superchef", "kidney-beans.svg"),
  coverBase(
    720, 900, "kb", [["#3f1f12", 1], ["#120805", 1]],
    "#e8875a", "SUPERCHEF", "KIDNEY BEANS", "Slow-cooked · Ready to serve", ""
  )
);
write(
  join(ROOT, "projects", "superchef", "baked-beans.svg"),
  coverBase(
    720, 900, "bbf", [["#46140e", 1], ["#140403", 1]],
    "#ff8b6b", "SUPERCHEF", "BAKED BEANS", "Hearty · Savoury · Homestyle", ""
  )
);
write(
  join(ROOT, "projects", "superchef", "promo.svg"),
  coverBase(
    720, 900, "pr", [["#3a2211", 1], ["#110a04", 1]],
    "#f2b26b", "SUPERCHEF", "CAMPAIGN CREATIVE", "Made in the kitchen, loved at the table", ""
  )
);

// Gallery extras (social-first scraps)
write(
  join(ROOT, "projects", "nawon", "social-1.svg"),
  coverBase(
    720, 720, "s1", [["#203a29", 1], ["#0c1310", 1]],
    "#8fbc94", "NAWON", "SOCIAL — 1:1", "Basil seed refreshment", ""
  )
);
write(
  join(ROOT, "projects", "three-sisters", "social-1.svg"),
  coverBase(
    720, 720, "ss1", [["#33240f", 1], ["#100a04", 1]],
    "#e0a458", "3 SISTERS", "SOCIAL — 1:1", "The golden hour pour", ""
  )
);
write(
  join(ROOT, "projects", "superchef", "social-1.svg"),
  coverBase(
    720, 720, "sc1", [["#431a11", 1], ["#140605", 1]],
    "#ff6f5e", "SUPERCHEF", "SOCIAL — 1:1", "Open. Cook. Enjoy.", ""
  )
);

/* ---------------------------------------------------------------- */
/* Profile portrait placeholder                                      */
/* ---------------------------------------------------------------- */
write(
  join(ROOT, "profile", "parakh.svg"),
  wrap(900, 1125, "", `
  ${vgrad("pf", [["#141414", 1], ["#050505", 1]])}
  <rect width="900" height="1125" fill="url(#pf)"/>
  ${rings(450, 560, 180, "#E53935", 0.5, 4, 1.4)}
  ${rings(450, 560, 320, "#ffffff", 0.06, 3, 1)}
  <circle cx="450" cy="500" r="150" fill="#E53935" fill-opacity="0.12"/>
  <circle cx="450" cy="500" r="150" fill="none" stroke="#E53935" stroke-opacity="0.5" stroke-width="1.4"/>
  <text x="450" y="560" font-family="Inter, system-ui, sans-serif" font-size="460" font-weight="800" letter-spacing="-22" fill="#F5F5F5" text-anchor="middle">P</text>
  <text x="450" y="980" font-family="Inter, system-ui, sans-serif" font-size="44" font-weight="700" letter-spacing="4" fill="#F5F5F5" text-anchor="middle">PARAKH KARKI</text>
  <text x="450" y="1030" font-family="Inter, system-ui, sans-serif" font-size="20" font-weight="500" letter-spacing="6" fill="#9A9A9A" text-anchor="middle">CREATIVE MARKETING &amp; SOCIAL MEDIA</text>
  <rect x="425" y="1080" width="50" height="5" fill="#E53935"/>
`)
);

/* ---------------------------------------------------------------- */
/* Resume placeholder PDF                                            */
/* ---------------------------------------------------------------- */
function buildPdf(lines) {
  const out = [];
  let content = "BT\n";
  lines.forEach((l) => {
    content += `/F1 ${l.size} Tf ${l.x} ${l.y} Td (${l.t}) Tj T\n`;
  });
  content += "ET\n";

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${content.length} >>\nstream\n${content}endstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  out.push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  const offsets = [0];
  objects.forEach((obj, i) => {
    offsets.push(Buffer.byteLength(out.join(""), "binary"));
    out.push(`${i + 1} 0 obj\n${obj}\nendobj\n`);
  });
  const xrefStart = Buffer.byteLength(out.join(""), "binary");
  out.push(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`);
  for (let i = 0; i < objects.length; i++) {
    out.push(`${String(offsets[i + 1]).padStart(10, "0")} 00000 n \n`);
  }
  out.push(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);
  return out.join("");
}

write(
  join(ROOT, "resume", "Parakh-Karki-Resume.pdf"),
  buildPdf([
    { t: "PARAKH KARKI", size: 24, x: 70, y: 760 },
    { t: "Creative Marketing & Social Media Executive", size: 13, x: 70, y: 740 },
    { t: "EXPERIENCE", size: 12, x: 70, y: 690 },
    { t: "Social Media Executive - Equity Trade International (Jan 2026 - Present)", size: 11, x: 70, y: 665 },
    { t: "Social Media Handler - British Color Industries Pvt. Ltd. (Feb 2024 - Dec 2025)", size: 11, x: 70, y: 645 },
    { t: "SKILLS", size: 12, x: 70, y: 600 },
    { t: "Social Media Strategy, Content Strategy, Campaign Planning, Brand Communication", size: 11, x: 70, y: 575 },
    { t: "Adobe Photoshop, Canva, Visual Storytelling, Product Advertising", size: 11, x: 70, y: 555 },
    { t: "Meta Business Suite, Audience Insights, Campaign Performance, KPI Tracking", size: 11, x: 70, y: 535 },
    { t: "Replace this file with the real uploaded resume before going live.", size: 9, x: 70, y: 90 },
  ])
);

console.log("\nAll placeholder assets generated in /public");