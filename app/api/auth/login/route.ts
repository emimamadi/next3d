import { NextResponse } from "next/server";
import { createSessionToken, validateAdminCredentials } from "../../../../lib/auth";

const AUTH_COOKIE = "forme-auth-session";
const EIGHT_HOURS = 60 * 60 * 8;
const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function POST(request: Request) {
  const adminConfigured =
    process.env.ADMIN_USERNAME &&
    process.env.ADMIN_PASSWORD &&
    process.env.AUTH_SECRET &&
    process.env.AUTH_SECRET.length >= 32;

  if (!adminConfigured) {
    return NextResponse.json(
      { error: "Admin authentication is not configured on the server." },
      { status: 503 },
    );
  }

  let credentials: unknown;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (
    typeof credentials !== "object" ||
    credentials === null ||
    !("username" in credentials) ||
    !("password" in credentials) ||
    !("remember" in credentials) ||
    typeof credentials.username !== "string" ||
    typeof credentials.password !== "string" ||
    typeof credentials.remember !== "boolean"
  ) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!validateAdminCredentials(credentials.username, credentials.password)) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }

  const lifetime = credentials.remember ? THIRTY_DAYS : EIGHT_HOURS;
  const expiresAt = Date.now() + lifetime * 1000;
  const token = createSessionToken(credentials.username, expiresAt);
  if (!token) {
    return NextResponse.json(
      { error: "Admin authentication is not configured on the server." },
      { status: 503 },
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
    ...(credentials.remember ? {} : { maxAge: EIGHT_HOURS }),
  });
  return response;
}
