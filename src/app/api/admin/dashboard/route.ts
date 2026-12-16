import { NextResponse } from "next/server";

import { readStore } from "@/lib/admin-store";
import { getRequestSession } from "@/lib/auth";

export async function GET(request: Request) {
  if (!(await getRequestSession(request))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const store = await readStore();

  return NextResponse.json({
    metrics: {
      services: store.services.length,
      sectors: store.sectors.length,
      projects: store.projects.length,
      trainings: store.trainings.length,
      news: store.news.length,
      reviews: store.reviews.length,
      messages: store.messages.length,
    },
  });
}
