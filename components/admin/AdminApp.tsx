"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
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
  MetaAdsInsightsEditor,
  PerformanceInsightsEditor,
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
  | "insights"
  | "contact";

const TABS: {
  key: TabKey;
  label: string;
  group: string;
}[] = [
    {
      key: "dashboard",
      label: "Dashboard",
      group: "Overview",
    },

    {
      key: "works",
      label: "My Works",
      group: "Portfolio",
    },
    {
      key: "experience",
      label: "Experience",
      group: "Portfolio",
    },
    {
      key: "gallery",
      label: "Gallery",
      group: "Portfolio",
    },

    {
      key: "profile",
      label: "Profile & Text",
      group: "About",
    },
    {
      key: "philosophy",
      label: "Philosophy",
      group: "About",
    },

    {
      key: "services",
      label: "Services",
      group: "Content",
    },
    {
      key: "skills",
      label: "Skills",
      group: "Content",
    },
    {
      key: "brands",
      label: "Stats & Brands",
      group: "Content",
    },

    {
      key: "insights",
      label: "Performance Insights",
      group: "Analytics",
    },

    {
      key: "contact",
      label: "Contact & Settings",
      group: "Settings",
    },
  ];

/* ---------------- Login ---------------- */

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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password,
        }),
      });

      const data = await res.json();

      if (!data.ok) {
        throw new Error(data.error || "Login failed");
      }

      onLogin();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed"
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-[#0a0a0a] px-5 text-sm text-zinc-500">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8"
      >
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e53935]/15 font-extrabold text-[#ff8a80]">
          PK
        </div>

        <h1 className="text-xl font-bold text-zinc-100">
          Admin panel
        </h1>

        <p className="mt-1 text-sm text-zinc-500">
          Enter the admin password to manage your portfolio.
        </p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          className="mt-6 w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-[#e53935]/60"
        />

        {error ? (
          <p className="mt-2 text-sm text-red-400">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="mt-4 w-full rounded-lg bg-[#e53935] py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "Checking…" : "Login"}
        </button>

        <p className="mt-4 text-[12px] leading-relaxed text-zinc-600">
          Default password:{" "}
          <span className="font-mono text-zinc-400">
            admin123
          </span>
          . Change it once you're in.
        </p>
      </form>
    </div>
  );
}

/* ---------------- Dashboard ---------------- */

function Dashboard({
  content,
}: {
  content: SiteContent;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:col-span-2">
        <h2 className="text-lg font-bold text-zinc-100">
          Welcome, Parakh 👋
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Use the menu to edit your portfolio.
          Everything here saves to{" "}
          <span className="font-mono text-zinc-300">
            content/content.json
          </span>{" "}
          and the public site picks changes up
          automatically.
        </p>

        <div className="mt-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
            Portfolio
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              My Works
            </span>{" "}
            — projects and case studies.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Experience
            </span>{" "}
            — work history timeline.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Gallery
            </span>{" "}
            — portfolio image grid.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Profile & Text
            </span>{" "}
            — name, bio, hero and headings.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Philosophy
            </span>{" "}
            — creative philosophy section.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Services
            </span>{" "}
            — service cards.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Skills
            </span>{" "}
            — skills and tools.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Stats & Brands
            </span>{" "}
            — numbers, brands and process.
          </p>

          <p className="text-sm text-zinc-400">
            <span className="text-zinc-200">
              Performance Insights
            </span>{" "}
            — Meta Ads and overall performance.
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block rounded-lg bg-zinc-800 px-4 py-2.5 text-center text-[13px] font-medium text-zinc-100 transition-colors hover:bg-zinc-700"
        >
          Open website ↗
        </a>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h3 className="text-sm font-bold text-zinc-100">
          Quick numbers
        </h3>

        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-zinc-500">
              Works
            </dt>
            <dd className="font-semibold text-zinc-200">
              {content.projects.length}
            </dd>
          </div>

          <div className="flex justify-between">
            <dt className="text-zinc-500">
              Experience
            </dt>
            <dd className="font-semibold text-zinc-200">
              {content.experience.length}
            </dd>
          </div>

          <div className="flex justify-between">
            <dt className="text-zinc-500">
              Gallery items
            </dt>
            <dd className="font-semibold text-zinc-200">
              {content.galleryItems.length}
            </dd>
          </div>

          <div className="flex justify-between">
            <dt className="text-zinc-500">
              Services
            </dt>
            <dd className="font-semibold text-zinc-200">
              {content.services.length}
            </dd>
          </div>

          <div className="flex justify-between">
            <dt className="text-zinc-500">
              Skills groups
            </dt>
            <dd className="font-semibold text-zinc-200">
              {content.skillGroups.length}
            </dd>
          </div>
        </dl>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 block rounded-lg bg-zinc-800 px-4 py-2.5 text-center text-[13px] font-medium text-zinc-100 transition-colors hover:bg-zinc-700"
        >
          Open website ↗
        </a>
      </div>
    </div>
  );
}

/* ---------------- Admin App ---------------- */

export function AdminApp() {
  const [authed, setAuthed] =
    useState<boolean | null>(null);

  const [content, setContent] =
    useState<SiteContent | null>(null);

  const [tab, setTab] =
    useState<TabKey>("dashboard");

  const [dirty, setDirty] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [status, setStatus] =
    useState<{
      ok: boolean;
      text: string;
    } | null>(null);

  /* Load content */

  const loadContent = useCallback(async () => {
    try {
      const res = await fetch("/api/content");

      const data = await res.json();

      if (data.ok) {
        setContent(data.content);
        setDirty(false);
        return true;
      }

      return false;
    } catch {
      return false;
    }
  }, []);

  /* Check admin session */

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          "/api/admin/session"
        );

        const data = await res.json();

        if (data.ok) {
          const loaded =
            await loadContent();

          setAuthed(loaded);
        } else {
          setAuthed(false);
        }
      } catch {
        setAuthed(false);
      }
    })();
  }, [loadContent]);

  /* Patch content */

  const patch = useCallback(
    (
      key: keyof SiteContent,
      value: unknown
    ) => {
      setContent((prev) =>
        prev
          ? {
            ...prev,
            [key]: value as never,
          }
          : prev
      );

      setDirty(true);
      setStatus(null);
    },
    []
  );

  /* Save */

  async function save() {
    if (!content) return;

    setSaving(true);
    setStatus(null);

    try {
      const res = await fetch(
        "/api/admin/save",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(content),
        }
      );

      const data = await res.json();

      if (!data.ok) {
        throw new Error(
          data.error || "Save failed"
        );
      }

      setDirty(false);

      setStatus({
        ok: true,
        text: `Saved · ${new Date().toLocaleTimeString()}`,
      });
    } catch (err) {
      setStatus({
        ok: false,
        text:
          err instanceof Error
            ? err.message
            : "Save failed",
      });
    } finally {
      setSaving(false);
    }
  }

  /* Logout */

  async function logout() {
    await fetch(
      "/api/admin/logout",
      {
        method: "POST",
      }
    );

    window.location.reload();
  }

  /* Loading */

  if (authed === null) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#0a0a0a] text-sm text-zinc-500">
        Loading…
      </div>
    );
  }

  /* Login */

  if (!authed || !content) {
    return (
      <Login
        onLogin={() => {
          void loadContent().then(
            setAuthed
          );
        }}
      />
    );
  }

  /* Admin */

  return (
    <div className="min-h-svh bg-[#0a0a0a] text-zinc-200">

      {/* Top bar */}

      <header className="sticky top-0 z-20 border-b border-zinc-800 bg-[#0a0a0a]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">

          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e53935]/15 text-xs font-extrabold text-[#ff8a80]">
              PK
            </span>

            <div>
              <p className="text-sm font-bold text-zinc-100">
                Portfolio Admin
              </p>

              <p className="text-[11px] text-zinc-500">
                Content editor — saves to content.json
              </p>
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
              disabled={
                saving || !dirty
              }
              className={cn(
                "rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors",
                dirty
                  ? "bg-[#e53935] text-white hover:opacity-90"
                  : "cursor-not-allowed border border-zinc-800 text-zinc-500"
              )}
            >
              {saving
                ? "Saving…"
                : dirty
                  ? "Save changes"
                  : "Saved ✓"}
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
      </header>

      {/* Main */}

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 lg:flex-row">

        {/* Sidebar */}

        <aside className="lg:w-56 lg:shrink-0">

          <nav className="flex flex-col gap-1">

            {TABS.map(
              (t, index) => {
                const previous =
                  TABS[index - 1];

                const showGroup =
                  !previous ||
                  previous.group !==
                  t.group;

                return (
                  <div key={t.key}>

                    {showGroup ? (
                      <div className="mb-2 mt-5 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-600 first:mt-0">
                        {t.group}
                      </div>
                    ) : null}

                    <button
                      type="button"
                      onClick={() =>
                        setTab(t.key)
                      }
                      className={cn(
                        "w-full rounded-lg px-3 py-2 text-left text-[13px] transition-colors",
                        tab === t.key
                          ? "bg-zinc-800 text-zinc-50"
                          : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                      )}
                    >
                      {t.label}
                    </button>

                  </div>
                );
              }
            )}

          </nav>
        </aside>

        {/* Content panel */}

        <main className="min-w-0 flex-1">

          {status ? (
            <div
              className={cn(
                "mb-5 rounded-lg border px-4 py-3 text-sm",
                status.ok
                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                  : "border-red-500/20 bg-red-500/10 text-red-400"
              )}
            >
              {status.text}
            </div>
          ) : null}

          {/* Dashboard */}

          {tab === "dashboard" ? (
            <Dashboard
              content={content}
            />
          ) : null}

          {/* Works */}

          {tab === "works" ? (
            <ProjectsEditor
              projects={content.projects}
              onChange={(v) =>
                patch(
                  "projects",
                  v
                )
              }
            />
          ) : null}

          {/* Experience */}

          {tab === "experience" ? (
            <ExperienceEditor
              content={content}
              patch={patch}
            />
          ) : null}

          {/* Services */}

          {tab === "services" ? (
            <ServicesEditor
              content={content}
              patch={patch}
            />
          ) : null}

          {/* Skills */}

          {tab === "skills" ? (
            <SkillsEditor
              content={content}
              patch={patch}
            />
          ) : null}

          {/* Gallery */}

          {tab === "gallery" ? (
            <GalleryEditor
              content={content}
              patch={patch}
            />
          ) : null}

          {/* Profile + Hero */}

          {tab === "profile" ? (
            <div className="space-y-6">
              <ProfileEditor
                content={content}
                patch={patch}
              />

              <HeroEditor
                content={content}
                patch={patch}
              />
            </div>
          ) : null}

          {/* Philosophy */}

          {tab === "philosophy" ? (
            <PhilosophyEditor
              content={content}
              patch={patch}
            />
          ) : null}

          {/* Stats / Brands / Process */}

          {tab === "brands" ? (
            <BrandsStatsProcessEditor
              content={content}
              patch={patch}
            />
          ) : null}

          {/* Performance Insights */}

          {tab === "insights" ? (
            <div className="space-y-6">

              <MetaAdsInsightsEditor
                content={content}
                patch={patch}
              />

              <PerformanceInsightsEditor
                content={content}
                patch={patch}
              />

            </div>
          ) : null}

          {/* Contact */}

          {tab === "contact" ? (
            <ContactEditor
              content={content}
              patch={patch}
            />
          ) : null}

        </main>
      </div>
    </div>
  );
}