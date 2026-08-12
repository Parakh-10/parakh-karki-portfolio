import { NextResponse, type NextRequest } from "next/server";
import { createSession, sessionCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const password = typeof body?.password === "string" ? body.password : "";
    if (!password) {
      return NextResponse.json({ ok: false, error: "Password is required" }, { status: 400 });
    }
    const token = await createSession(password);
    if (!token) {
      return NextResponse.json({ ok: false, error: "Incorrect password" }, { status: 401 });
    }
    const res = NextResponse.json({ ok: true });
    res.headers.set("Set-Cookie", sessionCookie(token));
    return res;
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Login failed" },
      { status: 500 }
    );
  }
}