import { Suspense } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getPublicCatalog } from "@/lib/public-content";

export default function TrainingsPage() {
  return (
    <Suspense fallback={<p className="p-8 text-center">Chargement des formations…</p>}>
      <TrainingsContent />
    </Suspense>
  );
}

async function TrainingsContent() {
  const trainings = await getPublicCatalog("trainings");

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <SiteHeader />

      <section className="subpage-hero py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-tag">Formations</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.06em] sm:text-5xl lg:text-6xl">
            Formations pour renforcer les compétences d’aujourd’hui.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Des programmes pratiques, adaptés aux réalités du terrain et à la montée en compétence des équipes au sein des organisations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-tag">Nos programmes</p>
          <h2 className="mt-3 section-title text-3xl md:text-4xl">Des parcours de formation structurés et utiles</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {trainings.map((training, index) => (
            <article key={training.slug} className="stagger-card rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,33,137,0.12)]" style={{ animationDelay: `${index * 3}s` }}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-900)] text-lg font-bold text-white">✓</div>
              <h2 className="text-xl font-black text-[var(--brand-900)]">{training.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{training.description}</p>
              <Link href={`/formations/${training.slug}`} className="mt-5 inline-flex font-semibold text-[var(--brand-600)]">
                En savoir plus <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
