import { NextResponse } from "next/server";

import {
  deleteItem,
  deleteMessage,
  insertItem,
  makeId,
  readStore,
  resourceNames,
  updateItem,
} from "@/lib/admin-store";
import { getRequestSession } from "@/lib/auth";

type EditableResource = Exclude<(typeof resourceNames)[number], "messages">;

function isResourceName(resource: string): resource is (typeof resourceNames)[number] {
  return (resourceNames as readonly string[]).includes(resource);
}

const requiredFields: Record<EditableResource, string[]> = {
  services: ["title", "slug", "short", "description"],
  sectors: ["title", "slug", "description"],
  projects: ["title", "slug", "category"],
  trainings: ["title", "slug", "description"],
  news: ["title", "slug", "date"],
  reviews: ["name", "quote"],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizePayload(body: Record<string, unknown>) {
  const sanitized = Object.fromEntries(
    Object.entries(body).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.trim().slice(0, 12000)];
      }
      if (key === "bullets" && Array.isArray(value)) {
        return [key, value.filter((bullet): bullet is string => typeof bullet === "string").map((bullet) => bullet.trim().slice(0, 300))];
      }
      return [key, value];
    }),
  );

  const creditFields = [
    "imageCreditTitle",
    "imageCreditAuthor",
    "imageCreditLicense",
    "imageCreditLicenseUrl",
    "imageCreditSourceUrl",
  ];
  if (creditFields.some((field) => field in sanitized)) {
    const credit = {
      title: sanitized.imageCreditTitle,
      author: sanitized.imageCreditAuthor,
      license: sanitized.imageCreditLicense,
      licenseUrl: sanitized.imageCreditLicenseUrl,
      sourceUrl: sanitized.imageCreditSourceUrl,
    };
    for (const field of creditFields) delete sanitized[field];
    sanitized.imageCredit = Object.values(credit).some(Boolean) ? credit : null;
  }

  return sanitized;
}

function validateItem(
  resource: EditableResource,
  item: Record<string, unknown>,
  collection: Array<Record<string, unknown>>,
  currentId?: string,
): string | null {
  for (const field of requiredFields[resource]) {
    if (typeof item[field] !== "string" || !item[field]) {
      return `Le champ « ${field} » est obligatoire.`;
    }
  }

  if (resource !== "reviews") {
    const slug = item.slug;
    if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return "Le slug doit contenir uniquement des lettres minuscules, chiffres et tirets.";
    }
    if (collection.some((entry) => entry.slug === slug && entry.id !== currentId)) {
      return "Ce slug est déjà utilisé dans cette rubrique.";
    }
  }

  if (item.status !== "draft" && item.status !== "published") {
    return "Choisissez un statut de publication valide.";
  }

  if (
    item.status === "published" &&
    ["services", "sectors", "projects", "news"].includes(resource) &&
    (typeof item.image !== "string" || !item.image)
  ) {
    return "Ajoutez une image avant de publier cet élément.";
  }
  if (
    resource === "news" &&
    item.status === "published" &&
    !(
      (typeof item.excerpt === "string" && item.excerpt) ||
      (typeof item.content === "string" && item.content)
    )
  ) {
    return "Ajoutez un résumé ou un contenu avant de publier cette actualité.";
  }
  if (
    resource === "projects" &&
    item.status === "published" &&
    (typeof item.description !== "string" || !item.description)
  ) {
    return "Ajoutez une description avant de publier ce projet.";
  }

  if (resource === "reviews" && item.status === "published" && item.consent !== true) {
    return "Confirmez l’autorisation du client avant de publier cet avis.";
  }

  for (const field of ["image", "imageCreditLicenseUrl", "imageCreditSourceUrl"]) {
    const value = item[field];
    if (typeof value === "string" && value && !/^(https?:\/\/|\/(?!\/))/.test(value)) {
      return `Le champ « ${field} » doit être une URL http(s) ou un chemin local.`;
    }
  }

  if (resource === "sectors" && isRecord(item.imageCredit)) {
    const credit = item.imageCredit;
    if (Object.values(credit).some(Boolean)) {
      for (const field of ["title", "author", "license", "licenseUrl", "sourceUrl"]) {
        if (typeof credit[field] !== "string" || !credit[field]) {
          return "Complétez le titre, l’auteur, la licence et les liens de source et de licence de l’image.";
        }
      }
      for (const field of ["licenseUrl", "sourceUrl"]) {
        if (typeof credit[field] !== "string" || !/^https?:\/\//.test(credit[field])) {
          return `Le lien « ${field} » du crédit image doit commencer par http:// ou https://.`;
        }
      }
    }
  }

  return null;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { resource } = await params;
  if (!isResourceName(resource)) {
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
  if (!isResourceName(resource)) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!isRecord(parsed)) {
      return NextResponse.json({ error: "Le contenu doit être un objet JSON." }, { status: 400 });
    }
    body = parsed;
  } catch {
    return NextResponse.json({ error: "Payload JSON invalide." }, { status: 400 });
  }

  if (resource === "messages") {
    return NextResponse.json({ error: "Les messages proviennent du formulaire de contact." }, { status: 405 });
  }

  const sanitized = sanitizePayload(body);
  const store = await readStore();
  const collection = store[resource] as Array<Record<string, unknown>>;
  const validationError = validateItem(resource, sanitized, collection);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const item = { ...sanitized, id: makeId(resource) };
  await insertItem(resource, item);

  return NextResponse.json({ ok: true, item });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { resource } = await params;
  if (!isResourceName(resource)) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }
  if (resource === "messages") {
    return NextResponse.json({ error: "Les messages reçus ne peuvent pas être modifiés." }, { status: 405 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!isRecord(parsed)) {
      return NextResponse.json({ error: "Le contenu doit être un objet JSON." }, { status: 400 });
    }
    body = parsed;
  } catch {
    return NextResponse.json({ error: "Payload JSON invalide." }, { status: 400 });
  }

  if (typeof body.id !== "string" || !body.id) {
    return NextResponse.json({ error: "Identifiant d’élément manquant." }, { status: 400 });
  }

  const sanitized = sanitizePayload(body);
  const store = await readStore();
  const collection = store[resource] as Array<Record<string, unknown>>;
  const index = collection.findIndex((entry) => entry.id === body.id);
  if (index === -1) {
    return NextResponse.json({ error: "Élément introuvable." }, { status: 404 });
  }

  const item: Record<string, unknown> = { ...collection[index], ...sanitized, id: body.id };
  if (item.imageCredit === null) delete item.imageCredit;
  const validationError = validateItem(resource, item, collection, body.id);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const updated = await updateItem(resource, body.id, item);
  if (!updated) {
    return NextResponse.json({ error: "Élément introuvable." }, { status: 404 });
  }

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
  if (!isResourceName(resource)) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON invalide." }, { status: 400 });
  }
  if (!isRecord(body) || typeof body.id !== "string" || !body.id) {
    return NextResponse.json({ error: "Identifiant d’élément manquant." }, { status: 400 });
  }

  const deleted =
    resource === "messages"
      ? await deleteMessage(body.id)
      : await deleteItem(resource, body.id);
  if (!deleted) {
    return NextResponse.json({ error: "Élément introuvable." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, deleted: body.id });
}
