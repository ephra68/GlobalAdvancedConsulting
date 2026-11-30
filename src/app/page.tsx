import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SiteFooter } from "@/components/SiteFooter";
import { sectors } from "@/data/site";

const values = [
  { title: "Expertise", text: "Des compétences pointues et éprouvées.", icon: "◈" },
  { title: "Innovation", text: "Des solutions créatives et adaptées.", icon: "✦" },
  { title: "Engagement", text: "Un partenariat fiable, à vos côtés.", icon: "✓" },
  { title: "Performance", text: "Des résultats concrets et durables.", icon: "◎" },
  { title: "Intégrité", text: "Éthique, transparence et professionnalisme.", icon: "◇" },
];

const approach = [
  {
    title: "Étude",
    icon: "⌕",
    text: "Nous fournissons à nos clients des données pertinentes pour une prise de décision efficace concernant leurs projets et l’amélioration de leurs performances.",
  },
  {
    title: "Conseil",
    icon: "◎",
    text: "Nos missions de conseil nous permettent d’aider nos partenaires à mettre en œuvre les changements souhaités afin de faciliter leur innovation et transformation.",
  },
  {
    title: "Formation",
    icon: "▣",
    text: "Nos formations sont assurées par des formateurs expérimentés et basées sur des études de cas et des besoins réels, pour un impact durable sur vos équipes.",
  },
];

const projects = [
  {
    title: "Numérisation des services publics",
    category: "Public",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Étude d’impact environnemental",
    category: "Environnement",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Infrastructure numérique",
    category: "Technologie",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
  },
];

const formations = [
  "Informatique & Digital",
  "Gestion de Projet",
  "Cybersécurité",
  "Analyse des Données",
];

const articles = [
  {
    date: "25 Sep",
    title: "Séminaire d’innovation agricole au Tchad",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    date: "18 Sep",
    title: "Partenariat stratégique pour un numérique inclusif",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    date: "10 Sep",
    title: "L’IA au service du développement",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Home() {
  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Accueil GLOBAL AC" className="flex items-center">
            <Logo compact />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
            {[
              { label: "Accueil", href: "/" },
              { label: "À propos", href: "/a-propos" },
              { label: "Services", href: "/services" },
              { label: "Secteurs", href: "/secteurs" },
              { label: "Projets", href: "/projets" },
              { label: "Formations", href: "/formations" },
              { label: "Actualités", href: "/actualites" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="transition hover:text-[var(--brand-600)]">
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/contact" className="header-contact-button">
            Nous contacter
            <span className="header-contact-icon" aria-hidden="true">→</span>
          </Link>
        </div>
      </header>

      <section className="home-hero relative overflow-hidden border-b border-slate-200/80">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2200&q=85"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="home-hero-overlay absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-15" />
        <div className="hero-glow" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:px-8 lg:py-20">
          <div className="hero-copy flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm sm:px-5 sm:py-3 sm:text-base lg:text-lg">
              Expertise, innovation et performance
            </div>

            <h1 className="max-w-xl text-4xl font-black leading-[0.98] tracking-[-0.06em] text-white sm:text-5xl lg:text-[4.2rem]">
              Au cœur de la réussite de vos projets.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              GLOBAL Advanced Consulting accompagne les organisations publiques et privées dans leurs projets de développement à fort impact.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/#approche" className="green-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-semibold shadow-lg shadow-green-600/20">
                Découvrir notre approche <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/55 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/15">
                Demander un devis
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-white/75">
              {[
                "Assistance technique", "Conseil", "Étude", "Formation",
              ].map((label) => (
                <span key={label} className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual relative flex items-center justify-center">
            <div className="absolute bottom-3 left-10 right-10 h-20 rounded-full bg-sky-950/40 blur-3xl" />

            <div className="relative w-full max-w-xl rounded-[32px] border border-white/15 bg-white/10 p-4 shadow-[0_30px_80px_rgba(5,20,50,0.3)] backdrop-blur-sm">
              <div className="hero-image overflow-hidden rounded-[28px]">
                <img
                  src="https://images.unsplash.com/photo-1509099381441-ea3c0cf98b94?auto=format&fit=crop&w=1200&q=80"
                  alt="Agricultrice travaillant dans un champ tropical"
                  className="h-[420px] w-full object-cover sm:h-[540px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="soft-card rounded-[30px] p-7 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-900)] text-lg font-bold text-white">GA</div>
              <div>
                <p className="section-tag">Qui sommes-nous ?</p>
                <h2 className="site-identity-title mt-2">GLOBAL Advanced Consulting</h2>
              </div>
            </div>

            <p className="text-base leading-7 text-[var(--muted)]">
              GLOBAL Advanced Consulting accompagne les organisations publiques et privées dans leurs projets de développement à travers des services d’ingénierie, de conseil, de formation et d’assistance technique dans des secteurs stratégiques à fort impact.
            </p>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              Nous mobilisons des compétences et mettons en œuvre notre savoir-faire pour réaliser des prestations de qualité et accompagner nos clients et partenaire dans leurs projets de développement durable.
            </p>
          </div>
        </div>
      </section>

      <section id="approche" className="bg-white/75 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="section-tag">Notre approche</p>
              <h2 className="mt-3 section-title">Étude, conseil et formation au service de vos projets.</h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {approach.map((item) => (
              <article key={item.title} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,33,137,0.12)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-900)] text-xl text-white">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black text-[var(--brand-900)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="section-tag">Nos secteurs d’intervention</p>
            <h2 className="mt-3 section-title">Une expertise ancrée dans les réalités de chaque secteur.</h2>
          </div>
          <Link href="/secteurs" className="link-arrow hidden text-sm font-semibold text-[var(--brand-600)] sm:inline-flex">
            Tous nos secteurs <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {sectors.map((sector) => (
            <article key={sector.slug} className="sector-card group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
              <Link href={`/secteurs/${sector.slug}`} className="flex flex-1 flex-col">
                <div className="sector-card-media overflow-hidden">
                  <img src={sector.image} alt={sector.imageAlt} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="sector-card-content p-5">
                  <h3 className="text-xl font-black text-[var(--brand-900)]">
                    {sector.title}
                  </h3>
                  <p className="sector-card-description mt-3 text-sm leading-6 text-[var(--muted)]">{sector.description}</p>
                  <span className="link-arrow mt-4 inline-flex text-sm font-semibold text-[var(--brand-600)]">
                    Découvrir <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
              {"imageCredit" in sector && sector.imageCredit && (
                <PhotoCredit credit={sector.imageCredit} />
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--surface-strong)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="section-tag">Nos réalisations</p>
              <h2 className="mt-3 section-title">Des projets concrets, visibles et porteurs d’impact.</h2>
            </div>
            <Link href="/projets" className="hidden text-sm font-semibold text-[var(--brand-600)] sm:inline-flex">
              Voir le détail <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-[30px] bg-white shadow-[var(--shadow-soft)]">
                <img src={project.image} alt={project.title} className="h-64 w-full object-cover" />
                <div className="p-6">
                  <span className="inline-flex rounded-full bg-[var(--surface)] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[var(--brand-600)]">
                    {project.category}
                  </span>
                  <h3 className="mt-4 text-2xl font-black leading-tight text-[var(--brand-900)]">{project.title}</h3>
                  <Link href="/projets" className="link-arrow mt-5 inline-flex items-center gap-2 font-semibold text-[var(--brand-600)]">
                    Voir le projet <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="section-tag">Nos formations</p>
            <h2 className="mt-3 section-title">Renforcer les compétences au cœur de la transformation.</h2>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2">
            {formations.map((training) => (
              <div key={training} className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-900)] text-sm font-bold text-white">
                  ✓
                </div>
                <p className="text-lg font-bold text-[var(--brand-900)]">{training}</p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-[var(--brand-900)] via-[var(--brand-600)] to-[var(--brand-400)] p-8 text-white shadow-[var(--shadow-strong)]">
            <p className="text-sm uppercase tracking-[0.22em] text-white/75">Formations</p>
            <h3 className="mt-4 text-3xl font-black tracking-[-0.04em]">Poursuivre votre montée en compétence.</h3>
            <p className="mt-4 text-white/80">Des programmes concrets, pratiques et adaptés aux enjeux de performance de vos équipes.</p>
            <Link href="/contact" className="mt-6 inline-flex rounded-full bg-white px-5 py-3 font-semibold text-[var(--brand-900)]">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="section-tag">Actualités</p>
              <h2 className="mt-3 section-title">Des idées, des tendances et des partenariats inspirants.</h2>
            </div>
            <Link href="/actualites" className="link-arrow hidden text-sm font-semibold text-[var(--brand-600)] sm:inline-flex">
              Voir toutes les actualités <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {articles.map((article) => (
              <article key={article.title} className="overflow-hidden rounded-[30px] border border-slate-200 bg-slate-50 shadow-sm">
                <div className="relative">
                  <img src={article.image} alt={article.title} className="h-60 w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[var(--brand-900)] shadow-sm">
                    {article.date}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black leading-tight text-[var(--brand-900)]">{article.title}</h3>
                  <Link href="/actualites" className="link-arrow mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-600)]">
                    Lire plus <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="contact-panel grid gap-8 rounded-[36px] p-7 lg:grid-cols-[1fr_1.15fr] lg:p-10">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80">Contact</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">Une équipe à votre écoute.</h2>
            <p className="mt-4 max-w-md text-base text-white/80">
              Partagez vos besoins, décrivez votre projet et obtenez un accompagnement pensé pour votre contexte.
            </p>
            <div className="mt-8 space-y-4 text-sm text-white/90">
              <p>📞 +235 66 10 28 28 · +235 98 76 99 82</p>
              <p>✉️ gaconsulting235@gmail.com</p>
              <p>📍 Siège : Quartier SABANGALI, N’Djamena-Tchad</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/15 bg-white p-7 text-[var(--ink)] shadow-[0_24px_60px_rgba(5,20,50,0.18)] sm:p-9">
            <p className="section-tag">Un premier échange</p>
            <h3 className="mt-3 text-3xl font-black tracking-[-0.04em] text-[var(--brand-900)]">
              Parlons de votre projet.
            </h3>
            <p className="mt-4 max-w-lg leading-7 text-[var(--muted)]">
              Présentez-nous votre besoin : notre équipe vous aidera à identifier les prochaines étapes et l’accompagnement adapté.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[var(--surface)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-600)]">Téléphone</p>
                <a className="mt-2 inline-flex font-semibold text-[var(--brand-900)]" href="tel:+23566102828">+235 66 10 28 28</a>
                <a className="mt-1 inline-flex font-semibold text-[var(--brand-900)]" href="tel:+23598769982">+235 98 76 99 82</a>
              </div>
              <div className="rounded-2xl bg-[var(--surface)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-600)]">Email</p>
                <a className="mt-2 inline-flex font-semibold text-[var(--brand-900)]" href="mailto:gaconsulting235@gmail.com">gaconsulting235@gmail.com</a>
              </div>
            </div>
            <Link href="/contact" className="green-button mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white">
              Décrire mon besoin <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="section-tag">Nos valeurs</p>
            <h2 className="mt-3 section-title">Les principes qui guident chaque mission.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {values.map((item) => (
              <article key={item.title} className="flex h-full flex-col rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-900)] text-lg text-white">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black text-[var(--brand-900)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
