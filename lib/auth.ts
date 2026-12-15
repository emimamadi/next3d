import { createHmac, timingSafeEqual } from "node:crypto";

type AuthConfig = {
  adminUsername: string;
  adminPassword: string;
  secret: string;
};

function getAuthConfig(): AuthConfig | null {
  const adminUsername = process.env.ADMIN_USERNAME?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const secret = process.env.AUTH_SECRET;

  if (!adminUsername || !adminPassword || !secret || secret.length < 32) return null;

  return { adminUsername, adminPassword, secret };
}

function secureEqual(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function validateAdminCredentials(username: string, password: string): boolean {
  const config = getAuthConfig();
  if (!config) return false;

  const usernameMatches = secureEqual(username.trim().toLowerCase(), config.adminUsername);
  const passwordMatches = secureEqual(password, config.adminPassword);
  return usernameMatches && passwordMatches;
}

export function createSessionToken(username: string, expiresAt: number): string | null {
  const config = getAuthConfig();
  if (!config) return null;

  const payload = Buffer.from(JSON.stringify({
    username: username.trim().toLowerCase(),
    expiresAt,
  })).toString("base64url");
  const signature = createHmac("sha256", config.secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  const config = getAuthConfig();
  if (!config || !token) return false;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return false;

  const expectedSignature = createHmac("sha256", config.secret)
    .update(payload)
    .digest("base64url");
  if (!secureEqual(signature, expectedSignature)) return false;

  try {
    const session: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (
      typeof session !== "object" ||
      session === null ||
      !("username" in session) ||
      !("expiresAt" in session) ||
      typeof session.username !== "string" ||
      typeof session.expiresAt !== "number"
    ) {
      return false;
    }

    return (
      secureEqual(session.username, config.adminUsername) &&
      Number.isFinite(session.expiresAt) &&
      session.expiresAt > Date.now()
    );
  } catch {
    return false;
  }
}
