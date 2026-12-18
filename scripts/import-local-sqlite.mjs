import "dotenv/config";

import Database from "better-sqlite3";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const sqlitePath = resolve("src/data/global-ac.sqlite");
const connectionString = process.env.DATABASE_URL;

if (!existsSync(sqlitePath)) {
  throw new Error(`Local SQLite database not found: ${sqlitePath}`);
}
if (!connectionString) {
  throw new Error("DATABASE_URL must contain the Neon pooled connection string.");
}

const sqlite = new Database(sqlitePath, { readonly: true, fileMustExist: true });
const entries = sqlite
  .prepare("SELECT resource, item_id, payload FROM site_entries")
  .all()
  .filter((row) => row.resource !== "messages");
const messages = sqlite
  .prepare(
    "SELECT id, name, email, phone, subject, message, created_at FROM messages",
  )
  .all();
const settings = sqlite.prepare("SELECT key, value FROM settings").all();
const metadata = sqlite.prepare("SELECT key, value FROM store_metadata").all();
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

try {
  const [entryCount, messageCount, settingCount, metadataCount] = await Promise.all([
    prisma.siteEntry.count(),
    prisma.message.count(),
    prisma.siteSetting.count(),
    prisma.storeMetadata.count(),
  ]);
  if (entryCount + messageCount + settingCount + metadataCount > 0) {
    throw new Error("Neon database is not empty; refusing to overwrite existing data.");
  }

  await prisma.$transaction(async (transaction) => {
    if (entries.length) {
      await transaction.siteEntry.createMany({
        data: entries.map((row) => ({
          id: row.item_id,
          resource: row.resource,
          content: row.payload,
          updatedAt: new Date(),
        })),
      });
    }
    if (messages.length) {
      await transaction.message.createMany({
        data: messages.map((row) => ({
          id: row.id,
          name: row.name,
          email: row.email,
          phone: row.phone,
          subject: row.subject,
          message: row.message,
          createdAt: new Date(row.created_at),
        })),
      });
    }
    if (settings.length) {
      await transaction.siteSetting.createMany({
        data: settings.map((setting) => ({ ...setting, updatedAt: new Date() })),
      });
    }
    if (metadata.length) {
      await transaction.storeMetadata.createMany({ data: metadata });
    }
  });

  console.info(
    `Imported ${entries.length} catalogue entries, ${messages.length} messages, ${settings.length} settings, and ${metadata.length} metadata rows.`,
  );
} finally {
  sqlite.close();
  await prisma.$disconnect();
}
