import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";

const pillars = [
  { title: "Mission", text: "Accompagner les organisations dans leur transformation par des solutions concrètes, utiles et durables." },
  { title: "Vision", text: "Devenir le partenaire de référence des acteurs publics et privés pour une croissance responsable et innovante." },
  { title: "Valeurs", text: "Expertise, innovation, engagement, performance et intégrité." },
];

const team = [
  { name: "Direction générale", role: "Stratégie & gouvernance" },
  { name: "Conseil", role: "Transformation organisationnelle" },
  { name: "Études", role: "Études et diagnostics" },
  { name: "Formation", role: "Accompagnement des compétences" },
];

export default function AboutPage() {
  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Accueil GLOBAL AC">
            <Logo compact />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <Link href="/">Accueil</Link>
            <Link href="/services">Services</Link>
            <Link href="/secteurs">Secteurs</Link>
            <Link href="/projets">Projets</Link>
            <Link href="/formations">Formations</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <p className="section-tag">À propos</p>
            <h1 className="mt-4 section-title text-4xl md:text-5xl">
              Une expertise au service du développement durable.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
              GLOBAL AC accompagne les organisations publiques et privées dans la mise en œuvre de projets de transformation, d’innovation et de performance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/services" className="green-button inline-flex rounded-full px-6 py-3 font-semibold text-white">
                Découvrir nos services
              </Link>
              <Link href="/contact" className="blue-button inline-flex rounded-full px-6 py-3 font-semibold text-white">
                Nous contacter
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[30px] bg-[var(--surface)] p-4 shadow-[var(--shadow-soft)]">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
              alt="Équipe en réunion de travail"
              className="h-[420px] w-full rounded-[24px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-strong)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="section-tag">Nos fondements</p>
            <h2 className="mt-3 section-title text-3xl md:text-4xl">Des principes qui guident chaque mission</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="rounded-[26px] bg-white p-6 shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-900)] text-lg font-bold text-white">
                  ✓
                </div>
                <h2 className="text-2xl font-black text-[var(--brand-900)]">{pillar.title}</h2>
                <p className="mt-3 text-base leading-7 text-[var(--muted)]">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-tag">Équipe</p>
          <h2 className="mt-3 section-title text-3xl md:text-4xl">Des professionnels engagés</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="rounded-[28px] border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand-900)] to-[var(--brand-600)] text-2xl font-black text-white">
                {member.name.charAt(0)}
              </div>
              <div className="mt-5 text-xl font-black text-[var(--brand-900)]">{member.name}</div>
              <div className="mt-2 text-sm text-[var(--muted)]">{member.role}</div>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
