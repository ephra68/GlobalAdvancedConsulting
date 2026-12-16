import { connection } from "next/server";

import { readStore, type ResourceName } from "@/lib/admin-store";
import type {
  NewsItem,
  Project,
  Sector,
  Service,
  Training,
} from "@/data/site";

type CatalogResource = Exclude<ResourceName, "messages" | "reviews">;

function publishedItems<Item extends { status?: string }>(items: Item[]): Item[] {
  return items.filter((item) => item.status !== "draft");
}

export function getPublicCatalog(resource: "services"): Promise<Service[]>;
export function getPublicCatalog(resource: "sectors"): Promise<Sector[]>;
export function getPublicCatalog(resource: "projects"): Promise<Project[]>;
export function getPublicCatalog(resource: "trainings"): Promise<Training[]>;
export function getPublicCatalog(resource: "news"): Promise<NewsItem[]>;
export async function getPublicCatalog(
  resource: CatalogResource,
): Promise<Service[] | Sector[] | Project[] | Training[] | NewsItem[]> {
  await connection();
  const store = await readStore();
  switch (resource) {
    case "services":
      return publishedItems(store.services);
    case "sectors":
      return publishedItems(store.sectors);
    case "projects":
      return publishedItems(store.projects);
    case "trainings":
      return publishedItems(store.trainings);
    case "news":
      return publishedItems(store.news);
  }
}

export async function getPublicContent() {
  await connection();
  const store = await readStore();

  return {
    services: publishedItems(store.services),
    sectors: publishedItems(store.sectors),
    projects: publishedItems(store.projects),
    trainings: publishedItems(store.trainings),
    news: publishedItems(store.news),
    reviews: publishedItems(store.reviews),
  };
}
