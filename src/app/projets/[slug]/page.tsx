import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { projects } from "@/data/site";
import { getPublicCatalog } from "@/lib/public-content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p className="p-8 text-center">Chargement du projet…</p>}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalog = await getPublicCatalog("projects");
  const project = catalog.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <SiteHeader />

      <section className="page-hero mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="detail-image-frame overflow-hidden rounded-[34px] p-4">
          <img src={project.image} alt={project.title} className="h-[360px] w-full rounded-[26px] object-cover" />
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-tag">Projet</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-[var(--brand-900)]">{project.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
              {project.description ?? "Une réalisation pensée pour renforcer la performance, l’efficacité opérationnelle et la valeur organisationnelle."}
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
