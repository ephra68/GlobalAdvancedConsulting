"use client";

import { useEffect, useMemo, useState } from "react";

const tabs = [
  { key: "dashboard", label: "Dashboard" },
  { key: "services", label: "Services" },
  { key: "sectors", label: "Secteurs" },
  { key: "projects", label: "Projets" },
  { key: "trainings", label: "Formations" },
  { key: "news", label: "Actualités" },
  { key: "messages", label: "Messages" },
  { key: "settings", label: "Paramètres" },
] as const;

const resourceFields: Record<string, Array<{ key: string; label: string; type?: string; textarea?: boolean }>> = {
  services: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug" },
    { key: "short", label: "Résumé" },
    { key: "description", label: "Description", textarea: true },
    { key: "icon", label: "Icône" },
  ],
  sectors: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug" },
    { key: "description", label: "Description", textarea: true },
  ],
  projects: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug" },
    { key: "category", label: "Catégorie" },
  ],
  trainings: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug" },
    { key: "description", label: "Description", textarea: true },
  ],
  news: [
    { key: "title", label: "Titre" },
    { key: "slug", label: "Slug" },
    { key: "date", label: "Date" },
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

type ActiveTab = (typeof tabs)[number]["key"];

type ResourceKey = Exclude<ActiveTab, "dashboard" | "settings">;

export default function AdminDashboardClient() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [metrics, setMetrics] = useState({
    services: 0,
    sectors: 0,
    projects: 0,
    trainings: 0,
    news: 0,
    messages: 0,
  });
  const [resourceData, setResourceData] = useState<Record<ResourceKey, unknown[]>>({
    services: [],
    sectors: [],
    projects: [],
    trainings: [],
    news: [],
    messages: [],
  });
  const [settings, setSettings] = useState(initialSettings);
  const [formState, setFormState] = useState<Record<string, Record<string, string>>>({});

  const activeFields = useMemo(() => {
    if (activeTab === "dashboard" || activeTab === "settings") return [];
    return resourceFields[activeTab] ?? [];
  }, [activeTab]);

  const load = async () => {
    const [dashboardRes, settingsRes] = await Promise.all([
      fetch("/api/admin/dashboard"),
      fetch("/api/admin/settings"),
    ]);

    if (dashboardRes.status === 401 || settingsRes.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    const dashboardJson = await dashboardRes.json();
    const settingsJson = await settingsRes.json();
    setMetrics(dashboardJson.metrics ?? metrics);
    setSettings(settingsJson.settings ?? initialSettings);

    const resourcePromises = (Object.keys(resourceFields) as ResourceKey[]).map(async (resource) => {
      const res = await fetch(`/api/admin/${resource}`);
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return [resource, []] as const;
      }
      const json = await res.json();
      return [resource, json.items ?? []] as const;
    });

    const allResources = await Promise.all(resourcePromises);
    const nextData = {} as Record<ResourceKey, unknown[]>;
    for (const [resource, items] of allResources) {
      nextData[resource] = items;
    }
    setResourceData(nextData);
  };

  useEffect(() => {
    load();
  }, []);

  const defaultForm = (resource: string) =>
    Object.fromEntries((resourceFields[resource] ?? []).map((field) => [field.key, ""]));

  const updateForm = (resource: string, field: string, value: string) => {
    setFormState((prev) => ({
      ...prev,
      [resource]: {
        ...(prev[resource] ?? defaultForm(resource)),
        [field]: value,
      },
    }));
  };

  const submitResource = async (resource: ResourceKey) => {
    const payload = {
      ...(formState[resource] ?? defaultForm(resource)),
      id: `item-${Date.now()}`,
    };

    const response = await fetch(`/api/admin/${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    if (response.ok) {
      setFormState((prev) => ({ ...prev, [resource]: defaultForm(resource) }));
      await load();
    }
  };

  const deleteItem = async (resource: ResourceKey, id: string) => {
    const response = await fetch(`/api/admin/${resource}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    if (response.ok) {
      await load();
    }
  };

  const saveSettings = async () => {
    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings }),
    });

    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    if (response.ok) {
      await load();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/admin/login";
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Services", value: metrics.services },
          { label: "Secteurs", value: metrics.sectors },
          { label: "Projets", value: metrics.projects },
          { label: "Formations", value: metrics.trainings },
        ].map((card) => (
          <div key={card.label} className="rounded-[24px] bg-white p-5 shadow-sm">
            <div className="text-sm text-slate-500">{card.label}</div>
            <div className="mt-3 text-3xl font-black text-slate-900">{card.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] bg-white p-5 shadow-sm">
          <div className="mb-5 text-sm font-semibold text-slate-500">Activités récentes</div>
          <div className="space-y-3">
            {[
              "Nouveau message reçu du secteur santé",
              "Une nouvelle inscription à la formation digital",
              "Mise à jour du service conseil stratégique",
              "Projet innovation ajouté à la page publique",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-5 shadow-sm">
          <div className="mb-5 text-sm font-semibold text-slate-500">Statut</div>
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-between rounded-2xl bg-emerald-50 p-3 text-emerald-700">
              <span>Messages</span>
              <strong>{metrics.messages}</strong>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-sky-50 p-3 text-sky-700">
              <span>Actualités</span>
              <strong>{metrics.news}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResourceManager = (resource: ResourceKey) => {
    const fields = resourceFields[resource] ?? [];
    const list = resourceData[resource] ?? [];

    return (
      <div className="space-y-6">
        <div className="rounded-[28px] bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black text-slate-900">Ajouter un élément</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <label key={field.key} className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                {field.label}
                {field.textarea ? (
                  <textarea
                    value={formState[resource]?.[field.key] ?? ""}
                    onChange={(event) => updateForm(resource, field.key, event.target.value)}
                    rows={4}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)]"
                  />
                ) : (
                  <input
                    value={formState[resource]?.[field.key] ?? ""}
                    onChange={(event) => updateForm(resource, field.key, event.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)]"
                  />
                )}
              </label>
            ))}
          </div>
          <button
            type="button"
            onClick={() => submitResource(resource)}
            className="mt-5 inline-flex rounded-full bg-[var(--brand-900)] px-5 py-3 font-semibold text-white"
          >
            Enregistrer
          </button>
        </div>

        <div className="rounded-[28px] bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black text-slate-900">Liste des éléments</h2>
          <div className="mt-5 space-y-3">
            {list.length === 0 && <div className="text-sm text-slate-500">Aucun élément pour le moment.</div>}
            {list.map((item) => {
              const record = item as Record<string, unknown>;
              const title = (record.title ?? record.name ?? record.subject ?? record.email ?? "Élément") as string;
              const id = (record.id ?? "") as string;

              return (
                <div key={id || title} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="font-semibold text-slate-900">{title}</div>
                    <div className="text-xs text-slate-500">
                      {((record.slug ?? record.email ?? record.subject ?? "-") as string)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => id && deleteItem(resource, id)}
                    className="rounded-full bg-red-100 px-3 py-2 text-xs font-semibold text-red-700"
                  >
                    Supprimer
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <aside className="w-full max-w-[260px] bg-[var(--brand-900)] p-5 text-white">
        <div className="mb-8">
          <div className="text-2xl font-black tracking-[-0.06em]">GLOBAL AC</div>
          <div className="mt-1 text-xs uppercase tracking-[0.24em] text-white/70">Admin</div>
        </div>

        <nav className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                activeTab === tab.key ? "bg-white/12 font-semibold" : "text-white/80 hover:bg-white/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 lg:p-8">
        <header className="mb-8 rounded-[26px] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Tableau de bord</p>
              <h1 className="text-2xl font-black text-slate-900">Administration GLOBAL AC</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-900)] text-lg font-bold text-white">A</div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </header>

        {activeTab === "dashboard" && renderDashboard()}
        {activeTab === "settings" && (
          <div className="rounded-[28px] bg-white p-5 shadow-sm">
            <h2 className="text-xl font-black text-slate-900">Paramètres généraux</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {Object.entries(settings).map(([key, value]) => (
                <label key={key} className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                  {key}
                  <input
                    value={value}
                    onChange={(event) => setSettings((prev) => ({ ...prev, [key]: event.target.value }))}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none transition focus:border-[var(--brand-600)]"
                  />
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={saveSettings}
              className="mt-5 inline-flex rounded-full bg-[var(--brand-900)] px-5 py-3 font-semibold text-white"
            >
              Enregistrer les paramètres
            </button>
          </div>
        )}

        {activeTab !== "dashboard" && activeTab !== "settings" && renderResourceManager(activeTab as ResourceKey)}
      </main>
    </div>
  );
}
