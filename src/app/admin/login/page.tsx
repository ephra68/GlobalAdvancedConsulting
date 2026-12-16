"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Logo } from "@/components/Logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? "La connexion a échoué. Vérifiez vos identifiants.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Le service est momentanément indisponible. Réessayez dans quelques instants.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f3f6fb] px-4 py-10 sm:px-6 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -bottom-48 -right-32 h-[34rem] w-[34rem] rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,33,137,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,33,137,0.025)_1px,transparent_1px)] bg-[size:44px_44px]" />
      </div>

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/80 bg-white shadow-[0_35px_100px_rgba(15,35,80,0.16)] lg:min-h-[620px] lg:grid-cols-[0.92fr_1.08fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,#041c66_0%,#07398f_58%,#087eae_100%)] p-10 text-white lg:flex xl:p-14">
          <div aria-hidden="true" className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-28 h-[26rem] w-[26rem] rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute bottom-12 right-10 h-40 w-40 rounded-full bg-cyan-300/10 blur-2xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/85">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Espace professionnel
            </div>
            <h1 className="mt-10 max-w-sm text-4xl font-bold leading-tight tracking-[-0.04em] xl:text-[2.8rem]">
              Le pilotage de votre site, en toute simplicité.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-blue-100/85">
              Gérez vos pages, vos actualités et vos avis clients depuis un espace unique et sécurisé.
            </p>
          </div>

          <div className="relative flex min-h-[190px] items-center justify-center rounded-[28px] border border-white/70 bg-white px-6 py-3 shadow-[0_24px_70px_rgba(0,14,60,0.2)]">
            <Logo className="h-[174px] w-auto max-w-full object-contain" priority />
          </div>

          <p className="relative text-xs text-blue-100/60">
            GLOBAL Advanced Consulting · Administration
          </p>
        </section>

        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-16">
          <div className="mb-9 flex items-center justify-between gap-4 lg:hidden">
            <Logo className="h-[76px] w-auto object-contain" priority />
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[var(--brand-900)]">
              Administration
            </span>
          </div>

          <div className="max-w-md">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-600)]">
              Espace d’administration
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl">
              Heureux de vous revoir.
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-500">
              Connectez-vous pour accéder à la gestion de votre site.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
              <label className="block text-sm font-semibold text-slate-700">
                Adresse e-mail
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2.5 block min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[var(--brand-600)] focus:bg-white focus:ring-4 focus:ring-blue-100"
                  placeholder="nom@entreprise.com"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Mot de passe
                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2.5 block min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[var(--brand-600)] focus:bg-white focus:ring-4 focus:ring-blue-100"
                  placeholder="Votre mot de passe"
                />
              </label>

              {error && (
                <div
                  id="login-error"
                  role="alert"
                  className="flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800"
                >
                  <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
                    <path d="M12 8v4m0 4h.01" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-900)] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_22px_rgba(0,33,137,0.18)] transition hover:-translate-y-0.5 hover:bg-[#07349d] hover:shadow-[0_14px_28px_rgba(0,33,137,0.24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-600)] disabled:cursor-wait disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Vérification…
                  </>
                ) : (
                  <>
                    Accéder à mon espace
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 flex items-center gap-3 text-xs leading-5 text-slate-400">
              <svg className="h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <rect x="4" y="10" width="16" height="11" rx="2" strokeWidth="1.7" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              Connexion protégée · Vos identifiants restent confidentiels
            </div>

            <Link href="/" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[var(--brand-900)]">
              <span aria-hidden="true">←</span> Retour au site
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
