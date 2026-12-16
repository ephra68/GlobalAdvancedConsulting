import { Suspense } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getPublicCatalog } from "@/lib/public-content";

export default function NewsPage() {
  return (
    <Suspense fallback={<p className="p-8 text-center">Chargement des actualités…</p>}>
      <NewsContent />
    </Suspense>
  );
}

async function NewsContent() {
  const news = await getPublicCatalog("news");

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <SiteHeader />

      <section className="subpage-hero py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-tag">Actualités</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.06em] sm:text-5xl lg:text-6xl">
            Suivez les dernières publications et événements.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Les sujets qui nous inspirent, les initiatives portées par nos équipes et les conversations qui façonnent l’avenir des organisations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-tag">Dernières publications</p>
          <h2 className="mt-3 section-title text-3xl md:text-4xl">Des idées, des évolutions et des perspectives utiles</h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {news.map((item, index) => (
            <article key={item.slug} className="stagger-card overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm" style={{ animationDelay: `${index * 3}s` }}>
              <div className="relative">
                <img src={item.image} alt={item.title} className="h-60 w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[var(--brand-900)] shadow-sm">
                  {item.date}
                </span>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-black leading-tight text-[var(--brand-900)]">{item.title}</h2>
                <Link href={`/actualites/${item.slug}`} className="mt-5 inline-flex font-semibold text-[var(--brand-600)]">
                  Lire l’article <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
