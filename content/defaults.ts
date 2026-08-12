import defaults from "@/content/defaults.json";
import type { SiteContent } from "@/lib/types";

/** Built-in default content — used when content.json is missing or broken. */
export const DEFAULT_CONTENT = defaults as SiteContent;

/** Deep merge: content.json wins over defaults (per field), arrays copied. */
export function mergeContent(base: SiteContent, override: Partial<SiteContent>): SiteContent {
  const out = { ...base } as Record<keyof SiteContent, unknown>;
  (Object.keys(override) as Array<keyof SiteContent>).forEach((key) => {
    const val = override[key];
    if (val === undefined) return;
    const cur = out[key];
    if (
      cur !== null &&
      typeof cur === "object" &&
      !Array.isArray(cur) &&
      val !== null &&
      typeof val === "object" &&
      !Array.isArray(val)
    ) {
      out[key] = { ...(cur as object), ...(val as object) };
    } else {
      out[key] = val;
    }
  });
  return out as unknown as SiteContent;;
}