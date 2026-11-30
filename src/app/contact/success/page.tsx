import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

export default function ContactSuccessPage({
  searchParams,
}: {
  searchParams?: { name?: string | string[] };
}) {
  const name =
    typeof searchParams?.name === "string"
      ? searchParams.name
      : Array.isArray(searchParams?.name)
        ? searchParams.name[0]
        : "cher(e) client";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-16 text-[var(--ink)]">
      <div className="w-full max-w-xl rounded-[32px] bg-white p-8 text-center shadow-[0_25px_60px_rgba(10,56,137,0.08)] ring-1 ring-slate-200">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">✓</div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--brand-600)]">Confirmation</p>
        <h1 className="mt-3 text-3xl font-black tracking-[-0.05em] text-slate-900">Merci, {name} !</h1>
        <p className="mt-4 text-base text-slate-600">
          Votre demande a bien été reçue. Notre équipe vous répondra dans les meilleurs délais.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[var(--brand-900)] px-5 py-3 font-semibold text-white"
          >
            Retour à l’accueil
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700"
          >
            Nouveau message
          </Link>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
