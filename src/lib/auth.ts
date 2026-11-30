export const ADMIN_SESSION_COOKIE = "global_ac_admin_session";

export type AdminSession = {
  email: string;
  exp: number;
};

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function hashValue(value: string): Promise<string> {
  const encoder = new TextEncoder();
  const hash = await globalThis.crypto.subtle.digest("SHA-256", encoder.encode(value));
  return bytesToBase64Url(new Uint8Array(hash));
}

function normalize(str: string): Uint8Array {
  return new TextEncoder().encode(str);
}

export function getAdminCredentials() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be configured.");
  }

  return {
    email,
    password,
  };
}

function getAdminSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET must be configured.");
  }

  return secret;
}

export async function buildSessionToken(session: AdminSession): Promise<string> {
  const payload = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(session)));
  const signature = await hashValue(`${payload}.${getAdminSessionSecret()}`);
  return `${payload}.${signature}`;
}

export async function verifySessionToken(token: string | null | undefined): Promise<AdminSession | null> {
  if (!token) return null;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = await hashValue(`${payload}.${getAdminSessionSecret()}`);

  if (signature !== expected) {
    return null;
  }

  try {
    const parsed = JSON.parse(new TextDecoder().decode(base64UrlToBytes(payload))) as AdminSession;
    if (!parsed.email || !parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function comparePasswords(candidate: string, target: string): boolean {
  const candidateBuffer = normalize(candidate);
  const targetBuffer = normalize(target);

  if (candidateBuffer.length !== targetBuffer.length) {
    return false;
  }

  let result = 0;
  for (let index = 0; index < candidateBuffer.length; index += 1) {
    result |= candidateBuffer[index] ^ targetBuffer[index];
  }
  return result === 0;
}

export function parseCookieHeader(headerValue: string | null): Record<string, string> {
  if (!headerValue) return {};

  return Object.fromEntries(
    headerValue
      .split(";")
      .map((cookie) => cookie.trim())
      .filter(Boolean)
      .map((cookie) => {
        const separatorIndex = cookie.indexOf("=");
        if (separatorIndex === -1) {
          return [cookie, ""];
        }
        const key = cookie.slice(0, separatorIndex);
        const value = cookie.slice(separatorIndex + 1);
        return [key, decodeURIComponent(value)];
      }),
  );
}

export async function getRequestSession(request: Request): Promise<AdminSession | null> {
  const cookies = parseCookieHeader(request.headers.get("cookie"));
  const sessionToken = cookies[ADMIN_SESSION_COOKIE];
  return verifySessionToken(sessionToken);
}

export async function createSessionCookie(session: AdminSession) {
  const isProduction = process.env.NODE_ENV === "production";
  const value = await buildSessionToken(session);

  return {
    name: ADMIN_SESSION_COOKIE,
    value,
    options: {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax" as const,
      path: "/",
      maxAge: 60 * 60 * 12,
    },
  };
}

export function clearSessionCookie() {
  return {
    name: ADMIN_SESSION_COOKIE,
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
      maxAge: 0,
    },
  };
}
