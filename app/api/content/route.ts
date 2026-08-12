import { NextResponse } from "next/server";
import { ensureContentFile, getContent } from "@/lib/content-server";

export async function GET() {
  try {
    await ensureContentFile();
    const content = await getContent();
    return NextResponse.json({ ok: true, content });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to load content" },
      { status: 500 }
    );
  }
}