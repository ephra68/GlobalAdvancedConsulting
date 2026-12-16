import { promises as fs } from "fs";
import path from "path";

import Database from "better-sqlite3";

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

export type AdminStore = {
  services: Service[];
  sectors: Sector[];
  projects: Project[];
  trainings: Training[];
  news: NewsItem[];
  reviews: Testimonial[];
  messages: Array<Record<string, unknown>>;
  settings: {
    phone: string;
    email: string;
    whatsapp: string;
    city: string;
    facebook: string;
    linkedin: string;
    youtube: string;
  };
};

const storePath = path.join(process.cwd(), "src/data/admin-store.json");
const sqlitePath = path.join(process.cwd(), "src/data/global-ac.sqlite");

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

function openDatabase() {
  const db = new Database(sqlitePath);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_entries (
      resource TEXT NOT NULL,
      item_id TEXT NOT NULL,
      payload TEXT NOT NULL,
      PRIMARY KEY (resource, item_id)
    );
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS store_metadata (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  const seeded = db.prepare("SELECT value FROM store_metadata WHERE key = ?").get("catalogs_seeded");
  if (!seeded) {
    const seedCatalog = db.prepare(
      "INSERT INTO site_entries (resource, item_id, payload) VALUES (?, ?, ?)",
    );
    const countForResource = db.prepare(
      "SELECT COUNT(*) AS count FROM site_entries WHERE resource = ?",
    );

    db.transaction(() => {
      for (const resource of resourceNames) {
        if (resource === "messages" || resource === "reviews") continue;
        const row = countForResource.get(resource) as { count: number };
        if (row.count > 0) continue;

        const items = initialStore[resource] as Array<Record<string, unknown>>;
        for (const item of items) {
          const itemId = `${resource}-${String(item.slug)}`;
          seedCatalog.run(
            resource,
            itemId,
            JSON.stringify({ ...item, id: itemId, status: "published" }),
          );
        }
      }

      db.prepare("INSERT INTO store_metadata (key, value) VALUES (?, ?)").run(
        "catalogs_seeded",
        new Date().toISOString(),
      );
    })();
  }

  return db;
}

async function readJsonStore(): Promise<AdminStore> {
  try {
    await fs.access(storePath);
    const raw = await fs.readFile(storePath, "utf8");
    return JSON.parse(raw) as AdminStore;
  } catch {
    await fs.mkdir(path.dirname(storePath), { recursive: true });
    await fs.writeFile(storePath, JSON.stringify(initialStore, null, 2), "utf8");
    return initialStore;
  }
}

async function writeJsonStore(store: AdminStore): Promise<void> {
  await fs.mkdir(path.dirname(storePath), { recursive: true });
  await fs.writeFile(storePath, JSON.stringify(store, null, 2), "utf8");
}

export async function readStore(): Promise<AdminStore> {
  const db = openDatabase();

  try {
    const rows = db.prepare("SELECT resource, item_id, payload FROM site_entries ORDER BY resource, item_id").all() as Array<{ resource: string; item_id: string; payload: string }>;
    const messages = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all() as Array<{ id: string; name: string; email: string; phone: string | null; subject: string; message: string; created_at: string }>;
    const settingsRows = db.prepare("SELECT key, value FROM settings").all() as Array<{ key: string; value: string }>;

    const store = { ...initialStore } as AdminStore;
    const grouped = Object.fromEntries(
      resourceNames.map((resource) => [resource, [] as Array<Record<string, unknown>>]),
    );

    for (const row of rows) {
      grouped[row.resource] ??= [];
      grouped[row.resource].push(JSON.parse(row.payload) as Record<string, unknown>);
    }

    for (const resource of resourceNames) {
      (store as Record<string, unknown>)[resource] = grouped[resource] ?? [];
    }

    store.messages = messages.map((message) => ({
      id: message.id,
      name: message.name,
      email: message.email,
      phone: message.phone ?? "",
      subject: message.subject,
      message: message.message,
      createdAt: message.created_at,
    }));

    const nextSettings = Object.fromEntries(settingsRows.map((row) => [row.key, JSON.parse(row.value)])) as Partial<typeof initialStore.settings>;
    store.settings = { ...initialStore.settings, ...nextSettings };

    return store;
  } catch {
    const fallback = await readJsonStore();
    await writeStore(fallback);
    return fallback;
  } finally {
    db.close();
  }
}

export async function writeStore(store: AdminStore): Promise<void> {
  const db = openDatabase();

  try {
    db.transaction(() => {
      db.prepare("DELETE FROM site_entries").run();
      db.prepare("DELETE FROM messages").run();
      db.prepare("DELETE FROM settings").run();

      for (const resource of resourceNames) {
        const items = (store[resource] ?? []) as Array<Record<string, unknown>>;
        for (const item of items) {
          const itemId = String(item.id ?? `${resource}-${Math.random().toString(36).slice(2, 8)}`);
          db.prepare("INSERT INTO site_entries (resource, item_id, payload) VALUES (?, ?, ?)").run(
            resource,
            itemId,
            JSON.stringify({ ...item, id: itemId }),
          );
        }
      }

      for (const message of store.messages ?? []) {
        const record = message as Record<string, unknown>;
        db.prepare(
          "INSERT INTO messages (id, name, email, phone, subject, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ).run(
          String(record.id ?? makeId("msg")),
          String(record.name ?? ""),
          String(record.email ?? ""),
          String(record.phone ?? "") || null,
          String(record.subject ?? ""),
          String(record.message ?? ""),
          String(record.createdAt ?? new Date().toISOString()),
        );
      }

      for (const [key, value] of Object.entries(store.settings ?? {})) {
        db.prepare("INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)").run(
          key,
          JSON.stringify(value),
          new Date().toISOString(),
        );
      }
    })();

    await writeJsonStore(store);
  } finally {
    db.close();
  }
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
