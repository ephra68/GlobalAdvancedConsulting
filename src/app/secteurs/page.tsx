import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SiteFooter } from "@/components/SiteFooter";
import { sectors } from "@/data/site";

export default function SectorsPage() {
  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Accueil GLOBAL AC">
            <Logo compact />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <Link href="/a-propos">À propos</Link>
            <Link href="/services">Services</Link>
            <Link href="/projets">Projets</Link>
            <Link href="/formations">Formations</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="subpage-hero py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-tag">Secteurs</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.06em] sm:text-5xl lg:text-6xl">
            Des interventions adaptées aux réalités du terrain.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Nous mobilisons nos compétences dans des secteurs stratégiques à fort impact pour accompagner des projets de développement durable.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-tag">Domaines d’intervention</p>
          <h2 className="mt-3 section-title text-3xl md:text-4xl">Des expertises alignées sur les enjeux de terrain</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {sectors.map((sector) => (
            <article key={sector.slug} className="sector-card group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
              <div className="sector-card-media overflow-hidden">
                <img src={sector.image} alt={sector.imageAlt} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="sector-card-content p-5">
                <h2 className="text-xl font-black text-[var(--brand-900)]">{sector.title}</h2>
                <p className="sector-card-description mt-3 text-sm leading-6 text-[var(--muted)]">{sector.description}</p>
                <Link href={`/secteurs/${sector.slug}`} className="mt-5 inline-flex font-semibold text-[var(--brand-600)]">
                  Voir le secteur <span aria-hidden="true">→</span>
                </Link>
              </div>
              {"imageCredit" in sector && sector.imageCredit && (
                <PhotoCredit credit={sector.imageCredit} />
              )}
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
