"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      router.push("/admin");
      router.refresh();
      return;
    }

    const payload = (await response.json()) as { error?: string };
    setError(payload.error ?? "Erreur de connexion.");
    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(18,169,214,0.12),_transparent_20%),linear-gradient(135deg,_#063a91_0%,_#0679e8_50%,_#12a9d6_100%)] p-4">
      <div className="w-full max-w-md rounded-[28px] bg-white p-8 shadow-[0_25px_60px_rgba(10,56,137,0.28)]">
        <div className="mb-7 text-center">
          <div className="text-3xl font-black tracking-[-0.06em] text-[var(--brand-900)]">GLOBAL AC</div>
          <div className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Connexion admin</div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)]"
              placeholder="admin@global-ac.com"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Mot de passe
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)]"
              placeholder="••••••••"
            />
          </label>

          {error && <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[var(--brand-900)] px-5 py-3 font-semibold text-white disabled:opacity-70"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </main>
  );
}
