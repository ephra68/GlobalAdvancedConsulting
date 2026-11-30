import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { news } from "@/data/site";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = news.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <SiteHeader />

      <section className="page-hero mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="detail-image-frame overflow-hidden rounded-[34px] p-4">
          <img src={post.image} alt={post.title} className="h-[360px] w-full rounded-[26px] object-cover" />
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-600)]">
              {post.date}
            </div>
            <h1 className="mt-4 text-4xl font-black tracking-[-0.05em] text-[var(--brand-900)]">{post.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
              Une publication d’actualité qui met en avant les initiatives, les partenariats et les réflexions qui déplacent l’impact de nos missions.
            </p>
          </div>

          <div className="detail-panel rounded-[30px] p-7 text-white">
            <h2 className="text-2xl font-black">Enjeux & perspectives</h2>
            <p className="mt-4 text-white/80">Une lecture utile pour mieux comprendre les tendances et les priorités qui orientent aujourd’hui les organisations.</p>
            <Link href="/contact" className="green-button mt-6 inline-flex rounded-full px-5 py-3 font-semibold text-white">
              En savoir plus
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
