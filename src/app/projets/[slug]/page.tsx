import { notFound } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { projects } from "@/data/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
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
            <Link href="/projets">Projets</Link>
            <Link href="/services">Services</Link>
            <Link href="/secteurs">Secteurs</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="page-hero mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="detail-image-frame overflow-hidden rounded-[34px] p-4">
          <img src={project.image} alt={project.title} className="h-[360px] w-full rounded-[26px] object-cover" />
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-tag">Projet</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-[var(--brand-900)]">{project.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
              Une réalisation pensée pour renforcer la performance, l’efficacité opérationnelle et la valeur organisationnelle.
            </p>
          </div>

          <div className="detail-panel rounded-[30px] p-7 text-white">
            <h2 className="text-2xl font-black">Une expertise orientée résultats</h2>
            <p className="mt-4 text-white/80">Nous combinons diagnostic, stratégie, organisation et accompagnement opérationnel pour maximiser l’impact.</p>
            <Link href="/contact" className="green-button mt-6 inline-flex rounded-full px-5 py-3 font-semibold text-white">
              Demander plus d’informations
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
