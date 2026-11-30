import { notFound } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { services } from "@/data/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Accueil GLOBAL AC">
            <Logo compact />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <Link href="/services">Services</Link>
            <Link href="/secteurs">Secteurs</Link>
            <Link href="/projets">Projets</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="page-hero mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="detail-image-frame overflow-hidden rounded-[34px] p-4">
          <img src={service.image} alt={service.title} className="h-[360px] w-full rounded-[26px] object-cover" />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-tag">Service</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-[var(--brand-900)]">{service.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">{service.description}</p>
            <ul className="mt-6 space-y-3 text-base text-slate-700">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-green)] text-xs font-bold text-white">✓</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-panel rounded-[30px] p-7 text-white">
            <h2 className="text-2xl font-black">Besoin d’un accompagnement ?</h2>
            <p className="mt-4 text-white/80">Discutons votre besoin et définissons la meilleure approche pour votre organisation.</p>
            <Link href="/contact" className="green-button mt-6 inline-flex rounded-full px-5 py-3 font-semibold text-white">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
