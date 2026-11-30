import { notFound } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { trainings } from "@/data/site";

export function generateStaticParams() {
  return trainings.map((training) => ({ slug: training.slug }));
}

export default async function TrainingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const training = trainings.find((item) => item.slug === slug);

  if (!training) {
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
            <Link href="/formations">Formations</Link>
            <Link href="/services">Services</Link>
            <Link href="/secteurs">Secteurs</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="page-hero mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="detail-panel rounded-[34px] p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80">Formation</p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-white">{training.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/80">{training.description}</p>
          <Link href="/contact" className="green-button mt-8 inline-flex rounded-full px-5 py-3 font-semibold text-white">
            S’inscrire à cette formation
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
