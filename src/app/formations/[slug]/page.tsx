import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { trainings } from "@/data/site";
import { getPublicCatalog } from "@/lib/public-content";

export function generateStaticParams() {
  return trainings.map((training) => ({ slug: training.slug }));
}

export default function TrainingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p className="p-8 text-center">Chargement de la formation…</p>}>
      <TrainingDetailContent params={params} />
    </Suspense>
  );
}

async function TrainingDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalog = await getPublicCatalog("trainings");
  const training = catalog.find((item) => item.slug === slug);

  if (!training) {
    notFound();
  }

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <SiteHeader />

      <section className="page-hero mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="detail-panel rounded-[34px] p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80">Formation</p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-white">{training.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/80">{training.description}</p>
          <Link href="/contact" className="green-button mt-8 inline-flex rounded-full px-5 py-3 font-semibold text-white">
            S’inscrire à cette formation
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
