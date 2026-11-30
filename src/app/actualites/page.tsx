import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { news } from "@/data/site";

export default function NewsPage() {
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
            <Link href="/secteurs">Secteurs</Link>
            <Link href="/projets">Projets</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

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
          {news.map((item) => (
            <article key={item.slug} className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm">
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
