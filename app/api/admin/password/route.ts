import { NextResponse, type NextRequest } from "next/server";
import { requireAuth, setPassword, verifyPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const authed = await requireAuth(req);
  if (!authed) {
    return NextResponse.json({ ok: false, error: "Not authorised" }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => null);
    const current = typeof body?.current === "string" ? body.current : "";
    const next = typeof body?.next === "string" ? body.next : "";
    if (next.length < 6) {
      return NextResponse.json(
        { ok: false, error: "New password must be at least 6 characters" },
        { status: 400 }
      );
    }
    const valid = await verifyPassword(current);
    if (!valid) {
      return NextResponse.json({ ok: false, error: "Current password is incorrect" }, { status: 400 });
    }
    await setPassword(next);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to change password" },
      { status: 500 }
    );
  }
}