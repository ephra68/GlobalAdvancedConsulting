"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "Demande de devis",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Une erreur est survenue.");
      }

      setForm(initialForm);
      window.location.href = `/contact/success?name=${encodeURIComponent(form.name || "client")}`;
    } catch (error) {
      setFeedback({
        type: "error",
        message: error instanceof Error ? error.message : "Une erreur est survenue.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="site-shell min-h-screen text-[var(--ink)]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Accueil GLOBAL AC">
            <Logo compact />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <Link href="/a-propos">À propos</Link>
            <Link href="/services">Services</Link>
            <Link href="/secteurs">Secteurs</Link>
            <Link href="/projets">Projets</Link>
            <Link href="/formations">Formations</Link>
          </nav>
        </div>
      </header>

      <section className="page-hero mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="contact-panel grid gap-8 rounded-[36px] p-7 lg:grid-cols-[1fr_1.15fr] lg:p-10">
          <div className="flex flex-col justify-center">
            <p className="section-tag">Contact</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">Nous sommes à votre écoute</h1>
            <p className="mt-4 max-w-md text-base text-white/80">
              Contactez-nous pour discuter de votre besoin, obtenir un devis ou organiser un premier échange.
            </p>
            <div className="mt-8 space-y-4 text-sm text-white/90">
              <p>📞 +235 66 10 28 28 · +235 98 76 99 82</p>
              <p>✉️ gaconsulting235@gmail.com</p>
              <p>📍 Siège : Quartier SABANGALI, N’Djamena-Tchad</p>
            </div>
            <a
              href="https://wa.me/23566102828?text=Bonjour%2C%20je%20souhaite%20contacter%20GLOBAL%20Advanced%20Consulting."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Écrire à GLOBAL Advanced Consulting sur WhatsApp"
              className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-[#25d366] px-5 py-3 font-semibold text-[#073b20] shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <svg
                viewBox="0 0 32 32"
                aria-hidden="true"
                className="h-6 w-6"
              >
                <path
                  d="M16 3a12.2 12.2 0 0 0-10.5 18.4L4 28l6.8-1.8A12.2 12.2 0 1 0 16 3Z"
                  fill="none"
                  stroke="white"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  d="M12.1 9.5c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.6 4 6.3 5.4 3.1 1.2 3.7 1 4.4.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5l-2.4-1.1c-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.5-.2.2-.4.3-.8.1-.4-.2-1.7-.6-3.2-1.9-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.3 0-.5 0-.7l-1.1-2.3Z"
                  fill="white"
                />
              </svg>
              <span>Nous écrire sur WhatsApp</span>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[28px] bg-white p-6 text-[var(--ink)] shadow-[0_20px_50px_rgba(5,20,50,0.08)]">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Nom complet
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--brand-600)]"
                  placeholder="Votre nom"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--brand-600)]"
                  placeholder="votre@email.com"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Téléphone
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--brand-600)]"
                  placeholder="+235 ..."
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Objet
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)]"
                >
                  <option>Demande de devis</option>
                  <option>Partenariat</option>
                  <option>Information</option>
                </select>
              </label>
            </div>
            <label className="mt-4 flex flex-col gap-2 text-sm font-medium">
              Message
              <textarea
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--brand-600)]"
                placeholder="Décrivez votre besoin ..."
              />
            </label>

            {feedback.message ? (
              <p
                className={`mt-4 rounded-xl px-3 py-2 text-sm ${
                  feedback.type === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {feedback.message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="green-button mt-6 inline-flex rounded-full px-6 py-3 font-semibold text-white shadow-lg shadow-green-600/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
            </button>
          </form>
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
        aria-labelledby="contact-map-title"
      >
        <div className="mb-6 text-center">
          <p className="section-tag">Nous trouver</p>
          <h2
            id="contact-map-title"
            className="mt-2 text-3xl font-black tracking-[-0.04em] text-[var(--ink)] sm:text-4xl"
          >
            Notre localisation à N’Djamena
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--muted)]">
            La carte indique le quartier Sabangali ; le repère reste approximatif en attendant une adresse précise.
          </p>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(0,33,137,0.1)]">
          <iframe
            title="Carte approximative du quartier Sabangali à N’Djamena"
            src="https://maps.google.com/maps?q=Quartier%20Sabangali%2C%20N%27Djamena%2C%20Tchad&output=embed"
            className="h-[320px] w-full sm:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="mt-4 text-center">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Quartier+Sabangali%2C+N%27Djamena%2C+Tchad"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--brand-900)] underline-offset-4 hover:underline"
          >
            Ouvrir dans Google Maps
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
