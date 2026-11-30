import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { services } from "@/data/site";

export default function ServicesPage() {
  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Accueil GLOBAL AC">
            <Logo compact />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <Link href="/a-propos">À propos</Link>
            <Link href="/secteurs">Secteurs</Link>
            <Link href="/projets">Projets</Link>
            <Link href="/formations">Formations</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="subpage-hero py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <p className="section-tag">Services</p>
            <h1 className="mt-4 text-4xl font-black tracking-[-0.06em] sm:text-5xl lg:text-6xl">
              Des services pensés pour la performance durable.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
              GLOBAL AC accompagne les organisations dans la structuration, le pilotage et la réussite de leurs projets, avec des solutions sur mesure et des engagements concrets.
            </p>
          </div>
          <div className="soft-card rounded-[28px] p-6 text-slate-900">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Conseil", value: "Stratégie" },
                { label: "Études", value: "Diagnostics" },
                { label: "Formation", value: "Compétences" },
                { label: "Pilotage", value: "Projet" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-slate-500">{item.label}</div>
                  <div className="mt-2 text-xl font-black text-[var(--brand-900)]">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-tag">Notre offre</p>
          <h2 className="mt-3 section-title text-3xl md:text-4xl">Une expertise complète au service de vos objectifs</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article key={service.slug} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,33,137,0.12)]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-900)] text-xl text-white">
                {service.icon}
              </div>
              <h2 className="text-xl font-black text-[var(--brand-900)]">{service.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{service.short}</p>
              <Link href={`/services/${service.slug}`} className="mt-5 inline-flex font-semibold text-[var(--brand-600)]">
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
