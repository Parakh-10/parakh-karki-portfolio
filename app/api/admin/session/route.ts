import { NextResponse, type NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const authed = await requireAuth(req);
  return NextResponse.json({ ok: authed });
}