import { NextResponse } from "next/server";

import { readStore, saveSettings } from "@/lib/admin-store";
import { getRequestSession } from "@/lib/auth";

export async function GET(request: Request) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const store = await readStore();
  return NextResponse.json({ settings: store.settings });
}

export async function PUT(request: Request) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const body = (await request.json()) as {
    settings?: {
      phone?: string;
      email?: string;
      whatsapp?: string;
      city?: string;
      facebook?: string;
      linkedin?: string;
      youtube?: string;
    };
  };
  const store = await readStore();
  store.settings = { ...store.settings, ...(body.settings ?? {}) };
  await saveSettings(store.settings);

  return NextResponse.json({ ok: true, settings: store.settings });
}
