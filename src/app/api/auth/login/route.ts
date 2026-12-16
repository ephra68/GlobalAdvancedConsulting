import { NextResponse } from "next/server";

import { comparePasswords, createSessionCookie, getAdminCredentials, getRequestSession } from "@/lib/auth";

export async function POST(request: Request) {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json(
      { error: "Connexion admin non configurée. Renseignez ADMIN_EMAIL, ADMIN_PASSWORD et ADMIN_SESSION_SECRET dans .env." },
      { status: 503 },
    );
  }

  const body = (await request.json()) as { email?: string; password?: string };
  const { email, password } = body;
  const credentials = getAdminCredentials();

  if (!email || !password) {
    return NextResponse.json({ error: "Email et mot de passe requis." }, { status: 400 });
  }

  const emailMatches = email.trim().toLowerCase() === credentials.email.trim().toLowerCase();
  const passwordMatches = comparePasswords(password, credentials.password);

  if (!emailMatches || !passwordMatches) {
    return NextResponse.json({ error: "Identifiants incorrects." }, { status: 401 });
  }

  const session = { email: credentials.email, exp: Date.now() + 12 * 60 * 60 * 1000 };
  const cookie = await createSessionCookie(session);
  const response = NextResponse.json({ ok: true, email: session.email });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}

export async function GET(request: Request) {
  const session = await getRequestSession(request);
  return NextResponse.json({ authenticated: Boolean(session), email: session?.email ?? null });
}
