import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";

const AUTH_PATH = path.join(process.cwd(), "content", "auth.json");
const COOKIE_NAME = "pk_admin";
const SESSION_DAYS = 7;

interface AuthRecord {
  salt: string;
  passwordHash: string;
  tokenSecret: string;
}

const DEFAULT_PASSWORD = "admin123";

function hashPassword(password: string, salt: string): string {
  const derived = scryptSync(password, salt, 64);
  return derived.toString("base64");
}

/**
 * Production: credentials come from environment variables (set them in Vercel):
 *   ADMIN_PASSWORD      - the admin password
 *   ADMIN_TOKEN_SECRET  - a long random string (e.g. `openssl rand -hex 32`)
 * Local dev: falls back to content/auth.json (git-ignored).
 */
function envAuth(): AuthRecord | null {
  const password = process.env.ADMIN_PASSWORD;
  const tokenSecret = process.env.ADMIN_TOKEN_SECRET;
  if (!password || !tokenSecret || tokenSecret.length < 32) return null;
  const salt = createHmac("sha256", tokenSecret).update("pk-admin-salt").digest("hex");
  return { salt, passwordHash: hashPassword(password, salt), tokenSecret };
}

async function readAuth(): Promise<AuthRecord> {
  const fromEnv = envAuth();
  if (fromEnv) return fromEnv;
  if (process.env.NODE_ENV === "production") {
    throw new Error("Admin is disabled: set ADMIN_PASSWORD and ADMIN_TOKEN_SECRET.");
  }
  try {
    const raw = await readFile(AUTH_PATH, "utf8");
    const parsed = JSON.parse(raw) as AuthRecord;
    if (parsed.salt && parsed.passwordHash && parsed.tokenSecret) return parsed;
  } catch {
    /* fall through to create */
  }
  return createAuth();
}

async function createAuth(): Promise<AuthRecord> {
  const salt = randomBytes(16).toString("hex");
  const tokenSecret = randomBytes(32).toString("hex");
  const record: AuthRecord = {
    salt,
    passwordHash: hashPassword(DEFAULT_PASSWORD, salt),
    tokenSecret,
  };
  await mkdir(path.dirname(AUTH_PATH), { recursive: true });
  await writeFile(AUTH_PATH, JSON.stringify(record, null, 2), "utf8");
  return record;
}

/** Verifies a plaintext password against the stored scrypt hash. */
export async function verifyPassword(password: string): Promise<boolean> {
  const auth = await readAuth();
  const candidate = hashPassword(password, auth.salt);
  const a = Buffer.from(candidate, "base64");
  const b = Buffer.from(auth.passwordHash, "base64");
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Sets a new password (writes a fresh salt + hash). */
export async function setPassword(nextPassword: string): Promise<void> {
  if (envAuth()) {
    throw new Error("Password is managed via the ADMIN_PASSWORD environment variable.");
  }
  const auth = await readAuth();
  const salt = randomBytes(16).toString("hex");
  const record: AuthRecord = {
    salt,
    passwordHash: hashPassword(nextPassword, salt),
    tokenSecret: auth.tokenSecret,
  };
  await writeFile(AUTH_PATH, JSON.stringify(record, null, 2), "utf8");
}

/** Signs a session token (expiry embedded). */
function signToken(auth: AuthRecord): string {
  const exp = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = `${exp}`;
  const sig = createHmac("sha256", auth.tokenSecret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function verifyToken(token: string, auth: AuthRecord): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [expStr, sig] = parts;
  if (expStr.length > 32) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = createHmac("sha256", auth.tokenSecret).update(expStr).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Cookies for route handlers. */
export interface CookieOptions {
  httpOnly?: boolean;
  sameSite?: "lax" | "strict" | "none";
  path?: string;
  maxAge?: number;
  secure?: boolean;
}

export function serializeCookie(
  name: string,
  value: string,
  options: CookieOptions = {}
): string {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  if (options.httpOnly) parts.push("HttpOnly");
  if (options.secure) parts.push("Secure");
  if (options.sameSite) parts.push(`SameSite=${options.sameSite}`);
  if (options.path) parts.push(`Path=${options.path}`);
  if (options.maxAge !== undefined) parts.push(`Max-Age=${options.maxAge}`);
  return parts.join("; ");
}

function parseCookies(req: NextRequest): Record<string, string> {
  const out: Record<string, string> = {};
  const header = req.headers.get("cookie");
  if (!header) return out;
  header.split(";").forEach((pair) => {
    const idx = pair.indexOf("=");
    if (idx === -1) return;
    const k = pair.slice(0, idx).trim();
    const v = decodeURIComponent(pair.slice(idx + 1).trim());
    out[k] = v;
  });
  return out;
}

export function sessionCookie(token: string): string {
  return serializeCookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export function clearSessionCookie(): string {
  return serializeCookie(COOKIE_NAME, "", { path: "/", maxAge: 0 });
}

/** Returns a signed session token if the password is correct. */
export async function createSession(password: string): Promise<string | null> {
  const ok = await verifyPassword(password);
  if (!ok) return null;
  const auth = await readAuth();
  return signToken(auth);
}

/** Verifies the current request session. */
export async function requireAuth(req: NextRequest): Promise<boolean> {
  const cookies = parseCookies(req);
  const token = cookies[COOKIE_NAME];
  if (!token) return false;
  const auth = await readAuth();
  return verifyToken(token, auth);
}

export const DEFAULT_ADMIN_PASSWORD = DEFAULT_PASSWORD;