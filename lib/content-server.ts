import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import path from "node:path";
import { DEFAULT_CONTENT, mergeContent } from "@/content/defaults";
import type { SiteContent } from "@/lib/types";

const CONTENT_DIR = path.join(process.cwd(), "content");
const CONTENT_PATH = path.join(CONTENT_DIR, "content.json");

/**
 * Reads the editable content. Falls back to built-in defaults when the file
 * is missing or unreadable so the site never breaks.
 */
export async function getContent(): Promise<SiteContent> {
  try {
    const raw = await readFile(CONTENT_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return mergeContent(DEFAULT_CONTENT, parsed);
  } catch {
    return DEFAULT_CONTENT;
  }
}

/** Atomically persists the editable content (with a rolling backup). */
export async function saveContent(data: SiteContent): Promise<void> {
  await mkdir(CONTENT_DIR, { recursive: true });
  const payload = JSON.stringify(data, null, 2);
  const tmp = `${CONTENT_PATH}.tmp`;
  await writeFile(tmp, payload, "utf8");
  await rename(tmp, CONTENT_PATH);
  try {
    await writeFile(path.join(CONTENT_DIR, "content.backup.json"), payload, "utf8");
  } catch {
    /* backup is best-effort */
  }
}

/** Creates content.json from defaults if it does not exist yet. */
export async function ensureContentFile(): Promise<void> {
  try {
    await readFile(CONTENT_PATH, "utf8");
  } catch {
    await saveContent(DEFAULT_CONTENT);
  }
}