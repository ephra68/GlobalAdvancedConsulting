import {
  news,
  projects,
  sectors,
  services,
  trainings,
  type NewsItem,
  type Project,
  type Sector,
  type Service,
  type Testimonial,
  type Training,
} from "@/data/site";
import { prisma } from "@/lib/db";

export const resourceNames = [
  "services",
  "sectors",
  "projects",
  "trainings",
  "news",
  "reviews",
  "messages",
] as const;

export type ResourceName = (typeof resourceNames)[number];
export type EditableResource = Exclude<ResourceName, "messages">;

type SiteSettings = {
  phone: string;
  email: string;
  whatsapp: string;
  city: string;
  facebook: string;
  linkedin: string;
  youtube: string;
};

export type AdminStore = {
  services: Service[];
  sectors: Sector[];
  projects: Project[];
  trainings: Training[];
  news: NewsItem[];
  reviews: Testimonial[];
  messages: Array<Record<string, unknown>>;
  settings: SiteSettings;
};

const catalogResources: EditableResource[] = [
  "services",
  "sectors",
  "projects",
  "trainings",
  "news",
  "reviews",
];

const initialStore: AdminStore = {
  services,
  sectors,
  projects,
  trainings,
  news,
  reviews: [],
  messages: [],
  settings: {
    phone: "+235 66 10 28 28",
    email: "contact@global-ac.com",
    whatsapp: "+235 66 10 28 28",
    city: "N'Djamena, Tchad",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
};

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002"
  );
}

async function seedInitialCatalogs(): Promise<void> {
  if (await prisma.storeMetadata.findUnique({ where: { key: "catalogs_seeded" } })) {
    return;
  }

  try {
    await prisma.$transaction(async (transaction) => {
      if (await transaction.storeMetadata.findUnique({ where: { key: "catalogs_seeded" } })) {
        return;
      }

      if ((await transaction.siteEntry.count()) === 0) {
        const entries = catalogResources
          .filter((resource) => resource !== "reviews")
          .flatMap((resource) =>
            initialStore[resource].map((item) => {
              const id = `${resource}-${item.slug}`;
              return {
                id,
                resource,
                content: JSON.stringify({ ...item, id, status: "published" }),
                updatedAt: new Date(),
              };
            }),
          );
        await transaction.siteEntry.createMany({ data: entries });
      }

      await transaction.storeMetadata.create({
        data: { key: "catalogs_seeded", value: new Date().toISOString() },
      });
    });
  } catch (error) {
    if (
      isUniqueConstraintError(error) &&
      (await prisma.storeMetadata.findUnique({ where: { key: "catalogs_seeded" } }))
    ) {
      return;
    }
    throw error;
  }
}

function parseEntryContent(content: string): Record<string, unknown> {
  const parsed: unknown = JSON.parse(content);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("Invalid catalog entry stored in the database.");
  }
  return parsed as Record<string, unknown>;
}

export async function readStore(): Promise<AdminStore> {
  await seedInitialCatalogs();

  const [entries, messages, settings] = await Promise.all([
    prisma.siteEntry.findMany({ orderBy: [{ resource: "asc" }, { id: "asc" }] }),
    prisma.message.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.siteSetting.findMany(),
  ]);

  const store: AdminStore = {
    ...initialStore,
    services: [],
    sectors: [],
    projects: [],
    trainings: [],
    news: [],
    reviews: [],
    messages: messages.map((message) => ({
      id: message.id,
      name: message.name,
      email: message.email,
      phone: message.phone ?? "",
      subject: message.subject,
      message: message.message,
      createdAt: message.createdAt.toISOString(),
    })),
    settings: { ...initialStore.settings },
  };

  for (const entry of entries) {
    if (!catalogResources.includes(entry.resource as EditableResource)) {
      throw new Error(`Unknown catalog resource in database: ${entry.resource}`);
    }
    const item = parseEntryContent(entry.content);

    switch (entry.resource as EditableResource) {
      case "services":
        store.services.push(item as unknown as Service);
        break;
      case "sectors":
        store.sectors.push(item as unknown as Sector);
        break;
      case "projects":
        store.projects.push(item as unknown as Project);
        break;
      case "trainings":
        store.trainings.push(item as unknown as Training);
        break;
      case "news":
        store.news.push(item as unknown as NewsItem);
        break;
      case "reviews":
        store.reviews.push(item as unknown as Testimonial);
        break;
    }
  }

  const settingNames = Object.keys(initialStore.settings) as Array<keyof SiteSettings>;
  for (const setting of settings) {
    if (!settingNames.includes(setting.key as keyof SiteSettings)) {
      throw new Error(`Unknown site setting in database: ${setting.key}`);
    }
    store.settings[setting.key as keyof SiteSettings] = JSON.parse(setting.value) as string;
  }

  return store;
}

export async function insertItem(
  resource: EditableResource,
  item: Record<string, unknown>,
): Promise<void> {
  await prisma.siteEntry.create({
    data: {
      id: String(item.id),
      resource,
      content: JSON.stringify(item),
    },
  });
}

export async function updateItem(
  resource: EditableResource,
  id: string,
  item: Record<string, unknown>,
): Promise<boolean> {
  const result = await prisma.siteEntry.updateMany({
    where: { id, resource },
    data: { content: JSON.stringify(item) },
  });
  return result.count === 1;
}

export async function deleteItem(resource: EditableResource, id: string): Promise<boolean> {
  const result = await prisma.siteEntry.deleteMany({ where: { id, resource } });
  return result.count === 1;
}

export async function deleteMessage(id: string): Promise<boolean> {
  const result = await prisma.message.deleteMany({ where: { id } });
  return result.count === 1;
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  await prisma.$transaction(
    Object.entries(settings).map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        create: { key, value: JSON.stringify(value) },
        update: { value: JSON.stringify(value) },
      }),
    ),
  );
}

export async function createMessage(message: {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}): Promise<void> {
  await prisma.message.create({
    data: {
      ...message,
      phone: message.phone || null,
      createdAt: new Date(message.createdAt),
    },
  });
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
