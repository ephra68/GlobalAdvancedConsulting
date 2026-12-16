import { Suspense } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getPublicCatalog } from "@/lib/public-content";

export default function ProjectsPage() {
  return (
    <Suspense fallback={<p className="p-8 text-center">Chargement des projets…</p>}>
      <ProjectsContent />
    </Suspense>
  );
}

async function ProjectsContent() {
  const projects = await getPublicCatalog("projects");

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <SiteHeader />

      <section className="subpage-hero py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-tag">Projets</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.06em] sm:text-5xl lg:text-6xl">
            Nos réalisations inspirées par l’impact.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Chaque mission est pensée pour générer des résultats concrets, renforcer les capacités internes et créer une vraie valeur pour les parties prenantes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-tag">Réalisations</p>
          <h2 className="mt-3 section-title text-3xl md:text-4xl">Des projets qui mobilisent expertise, méthode et vision</h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.slug} className="stagger-card overflow-hidden rounded-[30px] bg-white shadow-[var(--shadow-soft)]" style={{ animationDelay: `${index * 3}s` }}>
              <img src={project.image} alt={project.title} className="h-64 w-full object-cover" />
              <div className="p-6">
                <span className="inline-flex rounded-full bg-[var(--surface)] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[var(--brand-600)]">
                  {project.category}
                </span>
                <h2 className="mt-4 text-2xl font-black leading-tight text-[var(--brand-900)]">{project.title}</h2>
                <Link href={`/projets/${project.slug}`} className="mt-5 inline-flex font-semibold text-[var(--brand-600)]">
                  Voir le détail <span aria-hidden="true">→</span>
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
