import { NextResponse, type NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth";
import { saveContent } from "@/lib/content-server";
import { DEFAULT_CONTENT } from "@/content/defaults";
import type { SiteContent } from "@/lib/types";

const TOP_LEVEL_KEYS = Object.keys(DEFAULT_CONTENT) as Array<keyof SiteContent>;

/** Keeps only known sections so a bad payload can never corrupt the file. */
function sanitize(raw: unknown): SiteContent {
  const source =
    raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const next: Record<string, unknown> = {};
  TOP_LEVEL_KEYS.forEach((key) => {
    if (source[key] !== undefined) next[key] = source[key];
  });
  return { ...DEFAULT_CONTENT, ...(next as Partial<SiteContent>) };
}

export async function POST(req: NextRequest) {
  const authed = await requireAuth(req);
  if (!authed) {
    return NextResponse.json({ ok: false, error: "Not authorised" }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid content" }, { status: 400 });
    }
    const content = sanitize(body);
    await saveContent(content);
    return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Save failed" },
      { status: 500 }
    );
  }
}