"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Logo } from "@/components/Logo";

const tabs = [
  { key: "dashboard", label: "Vue d’ensemble", description: "Activité du site" },
  { key: "services", label: "Services", description: "Offres et expertises" },
  { key: "sectors", label: "Secteurs", description: "Domaines d’intervention" },
  { key: "projects", label: "Projets", description: "Réalisations" },
  { key: "trainings", label: "Formations", description: "Programmes" },
  { key: "news", label: "Actualités", description: "Articles et publications" },
  { key: "reviews", label: "Avis clients", description: "Témoignages" },
  { key: "messages", label: "Messages", description: "Demandes de contact" },
  { key: "settings", label: "Paramètres", description: "Coordonnées du site" },
] as const;

type ResourceField = {
  key: string;
  label: string;
  type?: "select" | "checkbox";
  textarea?: boolean;
  options?: Array<{ value: string; label: string }>;
};

const publishField: ResourceField = {
  key: "status",
  label: "Publication",
  type: "select",
  options: [
    { value: "draft", label: "Brouillon" },
    { value: "published", label: "Publié" },
  ],
};

const resourceFields: Record<string, ResourceField[]> = {
  services: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug (minuscules, tirets)" },
    { key: "short", label: "Résumé" },
    { key: "description", label: "Description", textarea: true },
    { key: "icon", label: "Icône" },
    { key: "image", label: "URL de l’image" },
    { key: "bullets", label: "Points clés (un par ligne)", textarea: true },
    publishField,
  ],
  sectors: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug (minuscules, tirets)" },
    { key: "description", label: "Description", textarea: true },
    { key: "image", label: "URL de l’image" },
    { key: "imageAlt", label: "Description de l’image" },
    { key: "imageCreditTitle", label: "Crédit image — titre" },
    { key: "imageCreditAuthor", label: "Crédit image — auteur" },
    { key: "imageCreditLicense", label: "Crédit image — licence" },
    { key: "imageCreditLicenseUrl", label: "URL de la licence" },
    { key: "imageCreditSourceUrl", label: "URL de la source" },
    publishField,
  ],
  projects: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug (minuscules, tirets)" },
    { key: "category", label: "Catégorie" },
    { key: "description", label: "Description", textarea: true },
    { key: "image", label: "URL de l’image" },
    publishField,
  ],
  trainings: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug (minuscules, tirets)" },
    { key: "description", label: "Description", textarea: true },
    publishField,
  ],
  news: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug (minuscules, tirets)" },
    { key: "date", label: "Date" },
    { key: "image", label: "URL de l’image" },
    { key: "excerpt", label: "Résumé", textarea: true },
    { key: "content", label: "Contenu", textarea: true },
    publishField,
  ],
  reviews: [
    { key: "name", label: "Nom à afficher" },
    { key: "role", label: "Fonction" },
    { key: "organization", label: "Organisation" },
    { key: "quote", label: "Avis du client", textarea: true },
    {
      key: "consent",
      label: "J’ai l’autorisation du client pour publier cet avis et son attribution.",
      type: "checkbox",
    },
    publishField,
  ],
  messages: [
    { key: "name", label: "Nom" },
    { key: "email", label: "Email" },
    { key: "subject", label: "Objet" },
    { key: "message", label: "Message", textarea: true },
  ],
};

const initialSettings = {
  phone: "",
  email: "",
  whatsapp: "",
  city: "",
  facebook: "",
  linkedin: "",
  youtube: "",
};

const settingLabels: Record<keyof typeof initialSettings, string> = {
  phone: "Téléphone",
  email: "Adresse e-mail",
  whatsapp: "WhatsApp",
  city: "Ville et adresse",
  facebook: "Lien Facebook",
  linkedin: "Lien LinkedIn",
  youtube: "Lien YouTube",
};

type ActiveTab = (typeof tabs)[number]["key"];
type ResourceKey = Exclude<ActiveTab, "dashboard" | "settings">;

export default function AdminDashboardClient() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [metrics, setMetrics] = useState({
    services: 0,
    sectors: 0,
    projects: 0,
    trainings: 0,
    news: 0,
    reviews: 0,
    messages: 0,
  });
  const [resourceData, setResourceData] = useState<Record<ResourceKey, unknown[]>>({
    services: [],
    sectors: [],
    projects: [],
    trainings: [],
    news: [],
    reviews: [],
    messages: [],
  });
  const [settings, setSettings] = useState(initialSettings);
  const [formState, setFormState] = useState<Record<string, Record<string, string>>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const defaultForm = (resource: string) =>
    Object.fromEntries(
      (resourceFields[resource] ?? []).map((field) => [
        field.key,
        field.key === "status" ? "draft" : field.key === "consent" ? "false" : "",
      ]),
    );

  const load = useCallback(async () => {
    try {
      const [dashboardRes, settingsRes] = await Promise.all([
        fetch("/api/admin/dashboard"),
        fetch("/api/admin/settings"),
      ]);

      if (dashboardRes.status === 401 || settingsRes.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!dashboardRes.ok || !settingsRes.ok) {
        throw new Error("Impossible de charger le tableau de bord.");
      }

      const [dashboardJson, settingsJson] = await Promise.all([
        dashboardRes.json(),
        settingsRes.json(),
      ]);
      setMetrics(dashboardJson.metrics);
      setSettings(settingsJson.settings);

      const allResources = await Promise.all(
        (Object.keys(resourceFields) as ResourceKey[]).map(async (resource) => {
          const response = await fetch(`/api/admin/${resource}`);
          if (response.status === 401) {
            router.replace("/admin/login");
            return [resource, []] as const;
          }
          if (!response.ok) {
            throw new Error(`Impossible de charger la rubrique « ${resource} ».`);
          }
          const json = await response.json();
          return [resource, json.items ?? []] as const;
        }),
      );

      const nextData = {} as Record<ResourceKey, unknown[]>;
      for (const [resource, items] of allResources) {
        nextData[resource] = items;
      }
      setResourceData(nextData);
      setNotice("");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Erreur inattendue pendant le chargement.");
    }
  }, [router]);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) return load();
      return undefined;
    });
    return () => {
      active = false;
    };
  }, [load]);

  const updateForm = (resource: string, field: string, value: string) => {
    setFormState((prev) => ({
      ...prev,
      [resource]: {
        ...(prev[resource] ?? defaultForm(resource)),
        [field]: value,
      },
    }));
  };

  const serializeForm = (resource: ResourceKey, form: Record<string, string>) => {
    const payload: Record<string, unknown> = { ...form };
    if (resource === "services") {
      payload.bullets = form.bullets.split(/\r?\n/).map((bullet) => bullet.trim()).filter(Boolean);
    }
    if (resource === "reviews") {
      payload.consent = form.consent === "true";
    }
    return payload;
  };

  const submitResource = async (resource: ResourceKey) => {
    const form = formState[resource] ?? defaultForm(resource);
    const payload = serializeForm(resource, form);
    if (editingId) payload.id = editingId;

    try {
      const response = await fetch(`/api/admin/${resource}`, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Impossible d’enregistrer cet élément.");

      setFormState((prev) => ({ ...prev, [resource]: defaultForm(resource) }));
      setEditingId(null);
      await load();
      setNotice("Modifications enregistrées.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Erreur inattendue pendant l’enregistrement.");
    }
  };

  const deleteItem = async (resource: ResourceKey, id: string) => {
    if (!window.confirm("Supprimer définitivement cet élément ?")) return;

    try {
      const response = await fetch(`/api/admin/${resource}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Impossible de supprimer cet élément.");
      await load();
      setNotice("Élément supprimé.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Erreur inattendue pendant la suppression.");
    }
  };

  const startEditing = (resource: ResourceKey, record: Record<string, unknown>) => {
    const values: Record<string, string> = {};
    const credit =
      typeof record.imageCredit === "object" && record.imageCredit !== null
        ? (record.imageCredit as Record<string, unknown>)
        : {};
    for (const field of resourceFields[resource] ?? []) {
      let value = record[field.key];
      if (field.key.startsWith("imageCredit") && resource === "sectors") {
        const creditKey = field.key.slice("imageCredit".length);
        const property = creditKey.charAt(0).toLowerCase() + creditKey.slice(1);
        value = credit[property];
      }
      if (field.key === "bullets" && Array.isArray(value)) {
        values[field.key] = value.join("\n");
      } else if (typeof value === "boolean") {
        values[field.key] = String(value);
      } else if (field.key === "status" && value !== "draft" && value !== "published") {
        values[field.key] = "published";
      } else {
        values[field.key] = typeof value === "string" ? value : "";
      }
    }
    setFormState((prev) => ({ ...prev, [resource]: values }));
    setEditingId(String(record.id));
    setNotice("");
  };

  const cancelEditing = (resource: ResourceKey) => {
    setEditingId(null);
    setFormState((prev) => ({ ...prev, [resource]: defaultForm(resource) }));
  };

  const saveSettings = async () => {
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Impossible d’enregistrer les paramètres.");
      await load();
      setNotice("Paramètres enregistrés.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Erreur inattendue pendant l’enregistrement.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  const renderDashboard = () => (
    <div className="space-y-7">
      <section className="overflow-hidden rounded-[26px] bg-[linear-gradient(115deg,#061b5f_0%,#063b93_65%,#087eae_100%)] p-6 text-white shadow-[0_20px_50px_rgba(0,33,137,0.16)] sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-100/80">Espace de gestion</p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">Votre site, sous contrôle.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
              Gérez les contenus et choisissez ce qui est publié sur votre vitrine.
            </p>
          </div>
          <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
            <svg className="h-8 w-8 text-cyan-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 7h8M8 11h6" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </section>

      <section aria-label="Statistiques du contenu">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Contenus du site</h2>
            <p className="mt-1 text-sm text-slate-500">Nombre d’éléments enregistrés par rubrique</p>
          </div>
          <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:inline-flex">
            Données en direct
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { key: "services", label: "Services", value: metrics.services, accent: "bg-blue-50 text-blue-700" },
            { key: "sectors", label: "Secteurs", value: metrics.sectors, accent: "bg-cyan-50 text-cyan-700" },
            { key: "projects", label: "Projets", value: metrics.projects, accent: "bg-violet-50 text-violet-700" },
            { key: "trainings", label: "Formations", value: metrics.trainings, accent: "bg-emerald-50 text-emerald-700" },
            { key: "news", label: "Actualités", value: metrics.news, accent: "bg-amber-50 text-amber-700" },
            { key: "reviews", label: "Avis clients", value: metrics.reviews, accent: "bg-rose-50 text-rose-700" },
            { key: "messages", label: "Messages reçus", value: metrics.messages, accent: "bg-slate-100 text-slate-700" },
          ].map((card) => (
            <button
              key={card.key}
              type="button"
              onClick={() => setActiveTab(card.key as ResourceKey)}
              className="group flex min-h-28 items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-[0_3px_12px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
            >
              <span>
                <span className="block text-sm font-medium text-slate-500">{card.label}</span>
                <span className="mt-2 block text-3xl font-bold tracking-tight text-slate-900">{card.value}</span>
              </span>
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg font-bold ${card.accent}`} aria-hidden="true">
                {card.label.slice(0, 1)}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_3px_12px_rgba(15,23,42,0.03)] sm:p-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Accès rapides</h2>
          <p className="mt-1 text-sm text-slate-500">Ouvrez une rubrique pour mettre à jour votre site.</p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {tabs.filter((tab) => tab.key !== "dashboard" && tab.key !== "settings").map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:border-blue-200 hover:bg-blue-50/60"
            >
              <span>
                <span className="block text-sm font-semibold text-slate-800">{tab.label}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{tab.description}</span>
              </span>
              <span className="text-lg text-slate-400" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );

  const renderResourceManager = (resource: ResourceKey) => {
    const fields = resourceFields[resource] ?? [];
    const list = resourceData[resource] ?? [];
    const isEditing = editingId !== null;

    return (
      <div className="space-y-6">
        {resource !== "messages" && (
          <div className="rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_3px_12px_rgba(15,23,42,0.03)] sm:p-7">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-[var(--brand-900)]" aria-hidden="true">
                +
              </span>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {isEditing ? "Modifier un élément" : "Ajouter un élément"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Renseignez les informations puis choisissez si l’élément doit être publié.
                </p>
              </div>
            </div>
            {resource === "reviews" && (
              <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                Publiez uniquement un avis réel, avec l’accord de la personne citée. Un avis en brouillon reste invisible sur le site.
              </p>
            )}
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {fields.map((field) => (
                <label key={field.key} className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                  {field.label}
                  {field.type === "checkbox" ? (
                    <input
                      type="checkbox"
                      checked={formState[resource]?.[field.key] === "true"}
                      onChange={(event) => updateForm(resource, field.key, String(event.target.checked))}
                      className="h-5 w-5 accent-[var(--brand-900)]"
                    />
                  ) : field.type === "select" ? (
                    <select
                      value={formState[resource]?.[field.key] ?? "draft"}
                      onChange={(event) => updateForm(resource, field.key, event.target.value)}
                        className="min-h-12 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)] focus:bg-white focus:ring-4 focus:ring-blue-100"
                    >
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  ) : field.textarea ? (
                    <textarea
                      value={formState[resource]?.[field.key] ?? ""}
                      onChange={(event) => updateForm(resource, field.key, event.target.value)}
                      rows={4}
                      className="min-h-12 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)] focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />
                  ) : (
                    <input
                      value={formState[resource]?.[field.key] ?? ""}
                      onChange={(event) => updateForm(resource, field.key, event.target.value)}
                      className="min-h-12 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)] focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void submitResource(resource)}
                className="inline-flex min-h-11 items-center rounded-xl bg-[var(--brand-900)] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
              >
                {isEditing ? "Enregistrer les modifications" : "Enregistrer"}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => cancelEditing(resource)}
                  className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Annuler
                </button>
              )}
            </div>
          </div>
        )}

        <div className="rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_3px_12px_rgba(15,23,42,0.03)] sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                {resource === "messages" ? "Messages reçus" : "Contenus enregistrés"}
              </h2>
              <p className="mt-1 text-sm text-slate-500">Consultez et mettez à jour les éléments de cette rubrique.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {list.length} élément{list.length > 1 ? "s" : ""}
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {list.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
                <p className="text-sm font-semibold text-slate-700">Aucun élément pour le moment</p>
                <p className="mt-1 text-sm text-slate-500">Les contenus de cette rubrique apparaîtront ici.</p>
              </div>
            )}
            {list.map((item) => {
              const record = item as Record<string, unknown>;
              const title = String(record.title ?? record.name ?? record.subject ?? record.email ?? "Élément");
              const id = String(record.id ?? "");

              return (
                <div key={id || title} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900">{title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      {String(record.slug ?? record.email ?? record.subject ?? "-")}
                      {typeof record.status === "string" ? (
                        <span className={`rounded-full px-2.5 py-1 font-semibold ${
                          record.status === "published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                        }`}>
                          {record.status === "published" ? "Publié" : "Brouillon"}
                        </span>
                      ) : resource !== "messages" ? (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">Publié</span>
                      ) : null}
                    </div>
                    {typeof record.quote === "string" && (
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{record.quote}</p>
                    )}
                    {typeof record.message === "string" && (
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{record.message}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {resource !== "messages" && (
                      <button
                        type="button"
                        onClick={() => startEditing(resource, record)}
                        className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[var(--brand-900)]"
                      >
                        Modifier
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => id && void deleteItem(resource, id)}
                      className="min-h-10 rounded-lg border border-red-100 bg-white px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const activeSection = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setEditingId(null);
    setNotice("");
  };

  return (
    <div className="min-h-screen bg-[#f3f6fb] text-slate-800">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[272px] flex-col border-r border-slate-200/80 bg-white px-5 py-6 lg:flex">
        <div className="flex min-h-[148px] items-center justify-center rounded-2xl border border-slate-100 bg-white px-5 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
          <Logo className="h-[132px] w-auto max-w-full object-contain" priority />
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700" aria-hidden="true">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
              <path d="m8 12 2.5 2.5L16 9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>
            <span className="block text-xs font-bold text-slate-800">Administration</span>
            <span className="block text-[11px] text-slate-500">Espace sécurisé</span>
          </span>
        </div>

        <nav aria-label="Navigation d’administration" className="mt-7 flex-1 space-y-1">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Menu principal</p>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              aria-current={activeTab === tab.key ? "page" : undefined}
              onClick={() => handleTabChange(tab.key)}
              className={`group flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm transition ${
                activeTab === tab.key
                  ? "bg-blue-50 font-semibold text-[var(--brand-900)]"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                activeTab === tab.key ? "bg-[var(--brand-900)] text-white" : "bg-slate-100 text-slate-500 group-hover:bg-white"
              }`} aria-hidden="true">
                {tab.label.slice(0, 1)}
              </span>
              {tab.label}
              {activeTab === tab.key && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--brand-600)]" />}
            </button>
          ))}
        </nav>

        <div className="space-y-2 border-t border-slate-100 pt-4">
          <Link href="/" className="flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-[var(--brand-900)]">
            <span aria-hidden="true">↗</span> Voir le site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-700"
          >
            <span aria-hidden="true">⇥</span> Déconnexion
          </button>
        </div>
      </aside>

      <div className="lg:pl-[272px]">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 shadow-[0_2px_12px_rgba(15,23,42,0.03)] backdrop-blur-xl">
          <div className="flex min-h-[72px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-9">
            <div className="flex min-w-0 items-center gap-3">
              <div className="lg:hidden">
                <Logo compact className="h-[54px] w-auto object-contain" priority />
              </div>
              <div className="min-w-0">
                <p className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:block">
                  GLOBAL Advanced Consulting
                </p>
                <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:mt-0.5 sm:text-xl">
                  {activeSection.label}
                </h1>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/"
                className="hidden min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[var(--brand-900)] sm:inline-flex lg:hidden"
              >
                Voir le site <span aria-hidden="true">↗</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 lg:hidden"
                aria-label="Se déconnecter"
              >
                <span aria-hidden="true">⇥</span>
                <span className="hidden sm:inline">Quitter</span>
              </button>
            </div>
          </div>

          <nav aria-label="Sections d’administration" className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 lg:hidden">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-current={activeTab === tab.key ? "page" : undefined}
                onClick={() => handleTabChange(tab.key)}
                className={`min-h-9 shrink-0 rounded-lg px-3 text-xs font-semibold transition ${
                  activeTab === tab.key
                    ? "bg-[var(--brand-900)] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-9 lg:py-10">
          <div className="mb-6">
            <p className="text-sm text-slate-500">{activeSection.description}</p>
          </div>

          {notice && (
            <p role="status" className="mb-6 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-900">
              {notice}
            </p>
          )}

          {activeTab === "dashboard" && renderDashboard()}
          {activeTab === "settings" && (
            <div className="max-w-4xl rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_3px_12px_rgba(15,23,42,0.03)] sm:p-7">
              <div className="mb-6">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">Coordonnées et réseaux sociaux</h2>
                <p className="mt-1 text-sm text-slate-500">Ces informations sont utilisées pour joindre votre équipe.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {(Object.entries(settings) as Array<[keyof typeof initialSettings, string]>).map(([key, value]) => (
                  <label key={key} className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                    {settingLabels[key]}
                    <input
                      value={value}
                      onChange={(event) => setSettings((prev) => ({ ...prev, [key]: event.target.value }))}
                      className="min-h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand-600)] focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />
                  </label>
                ))}
              </div>
              <button
                type="button"
                onClick={() => void saveSettings()}
                className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[var(--brand-900)] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
              >
                Enregistrer les paramètres
              </button>
            </div>
          )}

          {activeTab !== "dashboard" && activeTab !== "settings" && renderResourceManager(activeTab)}
        </main>
      </div>
    </div>
  );
}
