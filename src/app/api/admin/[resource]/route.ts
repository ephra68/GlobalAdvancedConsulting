import { NextResponse } from "next/server";

import { makeId, readStore, resourceNames, writeStore } from "@/lib/admin-store";
import { getRequestSession } from "@/lib/auth";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { resource } = await params;
  if (!resourceNames.includes(resource as (typeof resourceNames)[number])) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  const store = await readStore();
  return NextResponse.json({ items: (store as Record<string, unknown>)[resource] ?? [] });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { resource } = await params;
  if (!resourceNames.includes(resource as (typeof resourceNames)[number])) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Payload JSON invalide." }, { status: 400 });
  }

  const sanitized = Object.fromEntries(
    Object.entries(body).map(([key, value]) => [
      key,
      typeof value === "string" ? value.replace(/[<>]/g, "").trim().slice(0, 2000) : value,
    ]),
  ) as Record<string, unknown>;

  const store = await readStore();
  const collection = (store as Record<string, unknown>)[resource] as Array<Record<string, unknown>>;
  const item = { ...sanitized, id: (sanitized.id as string) ?? makeId(resource) };
  collection.push(item);
  await writeStore(store);

  return NextResponse.json({ ok: true, item });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { resource } = await params;
  if (!resourceNames.includes(resource as (typeof resourceNames)[number])) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  const body = (await request.json()) as { id?: string };
  const store = await readStore();
  const collection = (store as Record<string, unknown>)[resource] as Array<Record<string, unknown>>;
  const nextCollection = collection.filter((item) => item.id !== body.id);
  (store as Record<string, unknown>)[resource] = nextCollection;
  await writeStore(store);

  return NextResponse.json({ ok: true, deleted: body.id });
}
