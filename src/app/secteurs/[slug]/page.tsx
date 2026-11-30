import { notFound } from "next/navigation";
import Link from "next/link";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { sectors } from "@/data/site";

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = sectors.find((item) => item.slug === slug);

  if (!sector) {
    notFound();
  }

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <SiteHeader />

      <section className="page-hero mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="detail-image-frame overflow-hidden rounded-[34px] p-4">
          <div className="overflow-hidden rounded-[26px]">
            <img src={sector.image} alt={sector.imageAlt} className="h-[360px] w-full object-cover" />
          </div>
          {"imageCredit" in sector && sector.imageCredit && (
            <PhotoCredit credit={sector.imageCredit} />
          )}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-tag">Secteur</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-[var(--brand-900)]">{sector.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">{sector.description}</p>
          </div>

          <div className="detail-panel rounded-[30px] p-7 text-white">
            <h2 className="text-2xl font-black">Un accompagnement adapté à votre contexte</h2>
            <p className="mt-4 text-white/80">Nous identifions vos enjeux, les leviers à actionner et la meilleure trajectoire de transformation.</p>
            <Link href="/contact" className="green-button mt-6 inline-flex rounded-full px-5 py-3 font-semibold text-white">
              Demander un accompagnement
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
