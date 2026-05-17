import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "job_agent_session";
const sessionValue = "job-agent";

function authIsRequired() {
  return process.env.NODE_ENV === "production" || Boolean(process.env.JOB_AGENT_PASSWORD);
}

export function authConfigurationError() {
  if (!authIsRequired()) return null;
  if (!process.env.JOB_AGENT_PASSWORD) return "JOB_AGENT_PASSWORD is required.";
  if (!process.env.SESSION_SECRET) return "SESSION_SECRET is required.";
  return null;
}

function sign(value: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is required.");
  return createHmac("sha256", secret).update(value).digest("hex");
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function createSessionCookieValue() {
  return `${sessionValue}.${sign(sessionValue)}`;
}

export function verifySessionCookieValue(value: string | undefined | null) {
  if (!authIsRequired()) return true;
  if (!value || authConfigurationError()) return false;

  const [payload, signature] = value.split(".");
  if (payload !== sessionValue || !signature) return false;

  return safeEqual(signature, sign(payload));
}

export async function isCurrentUserAuthenticated() {
  const cookieStore = await cookies();
  return verifySessionCookieValue(cookieStore.get(cookieName)?.value);
}

export function isRequestAuthenticated(request: Request) {
  const rawCookie = request.headers.get("cookie") ?? "";
  const sessionCookie = rawCookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${cookieName}=`))
    ?.slice(cookieName.length + 1);

  return verifySessionCookieValue(sessionCookie ? decodeURIComponent(sessionCookie) : null);
}

export function verifyPassword(password: string) {
  if (!authIsRequired()) return true;
  const expected = process.env.JOB_AGENT_PASSWORD;
  if (!expected || authConfigurationError()) return false;
  return safeEqual(password, expected);
}

export async function setSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(cookieName, createSessionCookieValue(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(cookieName);
}
