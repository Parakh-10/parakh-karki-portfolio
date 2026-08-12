import { NextResponse, type NextRequest } from "next/server";
import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireAuth } from "@/lib/auth";
import { getImageDimensions } from "@/lib/image-dims";

const UPLOAD_DIR = path.join(process.cwd(), "public", "admin-uploads");
const MAX_SIZE = 10 * 1024 * 1024;
const ALLOWED = new Set(["png", "jpg", "jpeg", "webp", "gif", "svg"]);

export async function POST(req: NextRequest) {
  const authed = await requireAuth(req);
  if (!authed) {
    return NextResponse.json({ ok: false, error: "Not authorised" }, { status: 401 });
  }
  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ ok: false, error: "No file provided" }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ ok: false, error: "File is too large (max 10MB)" }, { status: 400 });
    }
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED.has(ext)) {
      return NextResponse.json(
        { ok: false, error: "Unsupported file type. Use PNG, JPG, WebP, GIF or SVG." },
        { status: 400 }
      );
    }

    const dims = await getImageDimensions(file);
    const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));

    return NextResponse.json({
      ok: true,
      url: `/admin-uploads/${name}`,
      width: dims?.width ?? 1200,
      height: dims?.height ?? 1200,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}