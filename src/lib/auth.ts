import "server-only";
import { scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { env, isSupabaseConfigured } from "./env";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number, opts: object) => Promise<Buffer>;

export const SESSION_COOKIE = "admin_session";
const SESSION_DAYS = 7;

// Хэш демо-пароля «demo12345». Работает ТОЛЬКО в демо-режиме (без Supabase и без своего хэша).
const DEMO_HASH =
  "scrypt:grLvliD57tIv-6_JkfRJzQ:tmj-RTTXlhGZ5xLyPT3wRSU7esTXGa6spWp64NPHlyMzjVQ9_XXMs2TDPsou-q8pBIRixNOJ8uxB_CAeAtPG5Q";
const DEMO_SECRET = "demo-mode-session-secret-change-me-in-production";

export function authMode(): "configured" | "demo" | "misconfigured" {
  if (env.adminPasswordHash && env.sessionSecret.length >= 32) return "configured";
  if (!isSupabaseConfigured && !env.adminPasswordHash) return "demo";
  return "misconfigured";
}

function secretKey() {
  const mode = authMode();
  const secret = mode === "configured" ? env.sessionSecret : mode === "demo" ? DEMO_SECRET : "";
  if (!secret) throw new Error("ADMIN_SESSION_SECRET не задан");
  return new TextEncoder().encode(secret);
}

export async function verifyPassword(password: string): Promise<boolean> {
  const mode = authMode();
  if (mode === "misconfigured") return false;
  const stored = mode === "configured" ? env.adminPasswordHash : DEMO_HASH;
  const [algo, saltB64, hashB64] = stored.split(":");
  if (algo !== "scrypt" || !saltB64 || !hashB64) return false;
  const expected = Buffer.from(hashB64, "base64url");
  const actual = await scrypt(password, Buffer.from(saltB64, "base64url"), expected.length, { N: 16384, r: 8, p: 1 });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function createSession() {
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secretKey());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || authMode() === "misconfigured") return false;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    return payload.role === "admin";
  } catch {
    return false;
  }
}

/** Вызывать в начале каждой админ-страницы и каждого серверного действия админки. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/* Простая защита от перебора пароля: не более 5 попыток за 10 минут с одного IP */
const attempts = new Map<string, { count: number; until: number }>();
export function loginAllowed(ip: string) {
  const now = Date.now();
  const a = attempts.get(ip);
  if (!a || a.until < now) return true;
  return a.count < 5;
}
export function registerFailedLogin(ip: string) {
  const now = Date.now();
  const a = attempts.get(ip);
  if (!a || a.until < now) attempts.set(ip, { count: 1, until: now + 10 * 60_000 });
  else a.count++;
}
export function resetLogin(ip: string) {
  attempts.delete(ip);
}
