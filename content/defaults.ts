import defaults from "@/content/defaults.json";
import type { SiteContent } from "@/lib/types";

/**
 * Built-in default content.
 *
 * The defaults.json file is the source of the initial
 * website content.
 */
export const DEFAULT_CONTENT =
  defaults as unknown as SiteContent;

/**
 * Deep merge:
 *
 * - override values win over defaults
 * - nested objects are merged
 * - arrays are replaced as a whole
 */
export function mergeContent(
  base: SiteContent,
  override: Partial<SiteContent>
): SiteContent {
  const out = {
    ...base,
  } as Record<keyof SiteContent, unknown>;

  for (const key of Object.keys(override) as Array<
    keyof SiteContent
  >) {
    const val = override[key];

    if (val === undefined) {
      continue;
    }

    const cur = out[key];

    /*
     * Merge plain objects recursively.
     * Arrays are intentionally replaced completely.
     */
    if (
      cur !== null &&
      typeof cur === "object" &&
      !Array.isArray(cur) &&
      val !== null &&
      typeof val === "object" &&
      !Array.isArray(val)
    ) {
      out[key] = {
        ...(cur as unknown as Record<string, unknown>),
        ...(val as unknown as Record<string, unknown>),
      };
    } else {
      out[key] = val;
    }
  }

  return out as SiteContent;
}