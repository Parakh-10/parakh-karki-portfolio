"use client";

import { useCallback, useEffect, useState } from "react";
import type { SiteContent } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  ContactEditor,
  ExperienceEditor,
  HeroEditor,
  PhilosophyEditor,
  ProfileEditor,
  ServicesEditor,
  SkillsEditor,
  BrandsStatsProcessEditor,
  GalleryEditor,
} from "./Editors";
import { ProjectsEditor } from "./ProjectsEditor";

type TabKey =
  | "dashboard"
  | "works"
  | "experience"
  | "services"
  | "skills"
  | "gallery"
  | "profile"
  | "philosophy"
  | "brands"
  | "contact";

const TABS: { key: TabKey; label: string; group?: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "works", label: "My Works", group: "Portfolio" },
  { key: "experience", label: "Experience", group: "Portfolio" },
  { key: "gallery", label: "Gallery", group: "Portfolio" },
  { key: "profile", label: "Profile & Text", group: "About" },
  { key: "philosophy", label: "Philosophy", group: "About" },
  { key: "services", label: "Services", group: "Content" },
  { key: "skills", label: "Skills", group: "Content" },
  { key: "brands", label: "Stats & Brands", group: "Content" },
  { key: "contact", label: "Contact & Settings", group: "Settings" },
];

function Login({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Login failed");
      onLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-[#0a0a0a] px-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e53935]/15 font-extrabold text-[#ff8a80]">
          PK
        </div>
        <h1 className="text-xl font-bold text-zinc-100">Admin panel</h1>
        <p className="mt-1 text-sm text-zinc-500">Enter the admin password to manage your portfolio.</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          className="mt-6 w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-[#e53935]/60"
        />
        {error ? <p className="mt-2 text-sm text-red-400">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="mt-4 w-full rounded-lg bg-[#e53935] py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "Checking…" : "Login"}
        </button>
        <p className="mt-4 text-[12px] leading-relaxed text-zinc-600">
          Default password: <span className="font-mono text-zinc-400">admin123</span>. Change it in
          Contact &amp; Settings after logging in.
        </p>
      </form>
    </div>
  );
}

export function AdminApp() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<TabKey>("dashboard");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const loadContent = useCallback(async () => {
    const res = await fetch("/api/content");
    const data = await res.json();
    if (data.ok) {
      setContent(data.content);
      setDirty(false);
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/session");
        const data = await res.json();
        if (data.ok) {
          const loaded = await loadContent();
          setAuthed(loaded);
        } else {
          setAuthed(false);
        }
      } catch {
        setAuthed(false);
      }
    })();
  }, [loadContent]);

  const patch = useCallback((key: keyof SiteContent, value: unknown) => {
    setContent((prev) => (prev ? { ...prev, [key]: value as never } : prev));
    setDirty(true);
  }, []);

  async function save() {
    if (!content) return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Save failed");
      setDirty(false);
      setStatus({ ok: true, text: `Saved · ${new Date().toLocaleTimeString()}` });
    } catch (err) {
      setStatus({ ok: false, text: err instanceof Error ? err.message : "Save failed" });
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  if (authed === null) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#0a0a0a] text-sm text-zinc-500">
        Loading…
      </div>
    );
  }

  if (!authed || !content) {
    return <Login onLogin={() => { void loadContent().then(setAuthed); }} />;
  }

  const groups = [...new Set(TABS.map((t) => t.group ?? "").filter(Boolean))];

  return (
    <div className="min-h-svh bg-[#0a0a0a] text-zinc-200">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-zinc-800 bg-[#0a0a0a]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e53935]/15">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-6 w-6 object-contain"
              />
            </span>
            <div>
              <p className="text-sm font-bold text-zinc-100">Portfolio Admin</p>
              <p className="text-[11px] text-zinc-500">Content editor — saves to content.json</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-lg border border-zinc-700 px-3 py-2 text-[13px] font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100 sm:inline-flex"
            >
              View site ↗
            </a>
            <button
              type="button"
              onClick={save}
              disabled={saving || !dirty}
              className={cn(
                "rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors",
                dirty
                  ? "bg-[#e53935] text-white hover:opacity-90"
                  : "cursor-not-allowed border border-zinc-800 text-zinc-500"
              )}
            >
              {saving ? "Saving…" : dirty ? "Save changes" : "Saved ✓"}
            </button>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-zinc-800 px-3 py-2 text-[13px] text-zinc-400 transition-colors hover:text-zinc-100"
            >
              Logout
            </button>
          </div>
        </div>
        {status ? (
          <div className="border-t border-zinc-800 bg-zinc-900/40 px-5 py-1.5 text-[12px]">
            <span className={status.ok ? "text-emerald-400" : "text-red-400"}>
              {status.ok ? "✓ " : "✕ "}
              {status.text}
            </span>
          </div>
        ) : null}
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 lg:flex-row">
        {/* Sidebar */}
        <aside className="lg:w-52 lg:shrink-0">
          <nav className="flex flex-col gap-1">
            {groups.map((group) => (
              <div key={group}>
                <p className="mb-1 mt-3 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
                  {group}
                </p>
                {TABS.filter((t) => (t.group ?? "") === group).map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTab(t.key)}
                    className={cn(
                      "w-full rounded-lg px-2 py-2 text-left text-[13px] transition-colors",
                      tab === t.key
                        ? "bg-zinc-800 text-zinc-50"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        {/* Panel */}
        <main className="min-w-0 flex-1">
          {tab === "dashboard" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:col-span-2">
                <h2 className="text-lg font-bold text-zinc-100">Welcome, Parakh 👋</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Use the menu to edit your portfolio. Everything here saves to{" "}
                  <span className="font-mono text-zinc-300">content/content.json</span> and the public
                  site picks changes up automatically — just open or refresh your site in another tab.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                  <li>• <span className="text-zinc-200">My Works</span> — add/edit/delete projects and their case studies.</li>
                  <li>• <span className="text-zinc-200">Experience</span> — your work history timeline.</li>
                  <li>• <span className="text-zinc-200">Gallery</span> — the filterable design grid.</li>
                  <li>• <span className="text-zinc-200">Profile &amp; Text</span> — hero, bio and headings.</li>
                  <li>• <span className="text-zinc-200">Contact &amp; Settings</span> — email, socials and your password.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <h3 className="text-sm font-bold text-zinc-100">Quick numbers</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between"><dt className="text-zinc-500">Works</dt><dd className="font-semibold text-zinc-200">{content.projects.length}</dd></div>
                  <div className="flex justify-between"><dt className="text-zinc-500">Experience</dt><dd className="font-semibold text-zinc-200">{content.experience.length}</dd></div>
                  <div className="flex justify-between"><dt className="text-zinc-500">Gallery items</dt><dd className="font-semibold text-zinc-200">{content.galleryItems.length}</dd></div>
                  <div className="flex justify-between"><dt className="text-zinc-500">Services</dt><dd className="font-semibold text-zinc-200">{content.services.length}</dd></div>
                  <div className="flex justify-between"><dt className="text-zinc-500">Skills groups</dt><dd className="font-semibold text-zinc-200">{content.skillGroups.length}</dd></div>
                </dl>
                <a href="/" target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-lg bg-zinc-800 px-4 py-2.5 text-center text-[13px] font-medium text-zinc-100 transition-colors hover:bg-zinc-700">
                  Open website ↗
                </a>
              </div>
            </div>
          ) : null}

          {tab === "works" ? (
            <ProjectsEditor projects={content.projects} onChange={(v) => patch("projects", v)} />
          ) : null}
          {tab === "experience" ? <ExperienceEditor content={content} patch={patch} /> : null}
          {tab === "services" ? <ServicesEditor content={content} patch={patch} /> : null}
          {tab === "skills" ? <SkillsEditor content={content} patch={patch} /> : null}
          {tab === "gallery" ? <GalleryEditor content={content} patch={patch} /> : null}
          {tab === "profile" ? (
            <>
              <ProfileEditor content={content} patch={patch} />
              <HeroEditor content={content} patch={patch} />
            </>
          ) : null}
          {tab === "philosophy" ? <PhilosophyEditor content={content} patch={patch} /> : null}
          {tab === "brands" ? <BrandsStatsProcessEditor content={content} patch={patch} /> : null}
          {tab === "contact" ? <ContactEditor content={content} patch={patch} /> : null}
        </main>
      </div>
    </div>
  );
}