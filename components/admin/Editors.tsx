"use client";

import { useState } from "react";
import type { SiteContent } from "@/lib/types";
import {
  Field,
  ImageInput,
  ObjectListEditor,
  SectionCard,
  StringListEditor,
  TextArea,
  TextInput,
} from "./primitives";

type Patch = (key: keyof SiteContent, value: unknown) => void;

/* ------------------------------------------------------------------ */
/* Profile                                                            */
/* ------------------------------------------------------------------ */

export function ProfileEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const p = content.profile;

  return (
    <>
      <SectionCard title="Identity">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Full name">
            <TextInput
              value={p.name}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  name: v,
                })
              }
            />
          </Field>

          <Field label="Role title">
            <TextInput
              value={p.role}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  role: v,
                })
              }
            />
          </Field>

          <Field label="Short role (nav & footer)">
            <TextInput
              value={p.roleShort}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  roleShort: v,
                })
              }
            />
          </Field>
        </div>

        <div className="mt-3">
          <Field
            label="Portrait / photo"
            hint="Used in the About section"
          >
            <ImageInput
              value={{
                src: p.avatar,
                alt: `${p.name} portrait`,
                width: 0,
                height: 0,
              }}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  avatar: v.src,
                })
              }
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        title="Biography"
        description="Paragraphs shown in the About section"
      >
        <StringListEditor
          items={p.bio}
          onChange={(v) =>
            patch("profile", {
              ...p,
              bio: v,
            })
          }
          addLabel="Add paragraph"
        />

        <div className="mt-4">
          <Field label="Role keywords (chips)">
            <StringListEditor
              items={p.pillars}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  pillars: v,
                })
              }
              addLabel="Add keyword"
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard title="About headings">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Eyebrow">
            <TextInput
              value={p.aboutEyebrow}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  aboutEyebrow: v,
                })
              }
            />
          </Field>

          <Field label="Heading (accented)">
            <TextInput
              value={p.aboutHeading2}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  aboutHeading2: v,
                })
              }
            />
          </Field>
        </div>

        <div className="mt-3">
          <Field label="Heading (plain)">
            <TextInput
              value={p.aboutHeading1}
              onChange={(v) =>
                patch("profile", {
                  ...p,
                  aboutHeading1: v,
                })
              }
            />
          </Field>
        </div>
      </SectionCard>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */

export function HeroEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const h = content.hero;

  return (
    <SectionCard
      title="Homepage hero"
      description="The first thing visitors see."
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Field label="Eyebrow line">
          <TextInput
            value={h.eyebrowPrefix}
            onChange={(v) =>
              patch("hero", {
                ...h,
                eyebrowPrefix: v,
              })
            }
          />
        </Field>

        <Field label="Headline line 1">
          <TextInput
            value={h.headline1}
            onChange={(v) =>
              patch("hero", {
                ...h,
                headline1: v,
              })
            }
          />
        </Field>

        <Field label="Headline line 2">
          <TextInput
            value={h.headline2}
            onChange={(v) =>
              patch("hero", {
                ...h,
                headline2: v,
              })
            }
          />
        </Field>

        <Field label="Primary button">
          <TextInput
            value={h.primaryCta}
            onChange={(v) =>
              patch("hero", {
                ...h,
                primaryCta: v,
              })
            }
          />
        </Field>

        <Field label="Secondary button">
          <TextInput
            value={h.secondaryCta}
            onChange={(v) =>
              patch("hero", {
                ...h,
                secondaryCta: v,
              })
            }
          />
        </Field>
      </div>

      <div className="mt-3">
        <Field label="Subheadline">
          <TextArea
            value={h.subheadline}
            onChange={(v) =>
              patch("hero", {
                ...h,
                subheadline: v,
              })
            }
          />
        </Field>
      </div>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* Philosophy                                                         */
/* ------------------------------------------------------------------ */

export function PhilosophyEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const ph = content.philosophy;

  return (
    <SectionCard
      title="Creative philosophy"
      description="The large statement section."
    >
      <Field label="Statement lines">
        <StringListEditor
          items={ph.lines}
          onChange={(v) =>
            patch("philosophy", {
              ...ph,
              lines: v,
            })
          }
          addLabel="Add line"
        />
      </Field>

      <div className="mt-4">
        <Field label="Supporting paragraph">
          <TextArea
            value={ph.statement}
            rows={4}
            onChange={(v) =>
              patch("philosophy", {
                ...ph,
                statement: v,
              })
            }
          />
        </Field>
      </div>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* Experience                                                         */
/* ------------------------------------------------------------------ */

export function ExperienceEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const items =
    content.experience as unknown as Record<string, unknown>[];

  return (
    <SectionCard
      title="Experience"
      description="Work history shown as a timeline."
    >
      <ObjectListEditor
        items={items}
        fields={[
          {
            key: "role",
            label: "Role",
            placeholder: "e.g. Social Media Executive",
          },
          {
            key: "company",
            label: "Company",
            placeholder: "e.g. Equity Trade International",
          },
          {
            key: "period",
            label: "Period",
            placeholder: "e.g. January 2026 — Present",
          },
          {
            key: "description",
            label: "Description",
            type: "textarea",
            rows: 3,
          },
        ]}
        onChange={(v) =>
          patch(
            "experience",
            v as unknown as SiteContent["experience"]
          )
        }
        createEmpty={() => ({
          role: "",
          company: "",
          period: "",
          description: "",
        })}
        addLabel="Add experience"
        titleOf={(e) =>
          [
            (e.role as string) || "New role",
            (e.company as string) || "",
          ]
            .filter(Boolean)
            .join(" · ")
        }
      />
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                           */
/* ------------------------------------------------------------------ */

export function ServicesEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const items =
    content.services as unknown as Record<string, unknown>[];

  return (
    <SectionCard
      title="Services"
      description="The six service cards."
    >
      <ObjectListEditor
        items={items}
        fields={[
          {
            key: "title",
            label: "Service",
            placeholder: "e.g. Social Media Management",
          },
          {
            key: "description",
            label: "Description",
            type: "textarea",
            rows: 2,
          },
        ]}
        onChange={(v) =>
          patch(
            "services",
            v as unknown as SiteContent["services"]
          )
        }
        createEmpty={() => ({
          title: "",
          description: "",
        })}
        addLabel="Add service"
        titleOf={(s) =>
          (s.title as string) || "Service"
        }
      />
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* Skills                                                             */
/* ------------------------------------------------------------------ */

function SkillGroupCard({
  group,
  index,
  onChange,
  onDelete,
}: {
  group: SiteContent["skillGroups"][number];
  index: number;
  onChange: (
    g: SiteContent["skillGroups"][number]
  ) => void;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Field label={`Group ${index + 1}`}>
          <TextInput
            value={group.label}
            onChange={(v) =>
              onChange({
                ...group,
                label: v,
              })
            }
            placeholder="e.g. Marketing"
          />
        </Field>

        <button
          type="button"
          onClick={onDelete}
          className="mt-5 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-zinc-800 text-zinc-400 transition-colors hover:border-red-500/60 hover:text-red-400"
          aria-label="Delete group"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2 3h12M6 3V2h4v1M4 3l1 11h6l1-11" />
          </svg>
        </button>
      </div>

      <StringListEditor
        items={group.skills}
        onChange={(v) =>
          onChange({
            ...group,
            skills: v,
          })
        }
        addLabel="Add skill"
        placeholder="e.g. Adobe Photoshop"
      />
    </div>
  );
}

export function SkillsEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const groups = content.skillGroups;

  return (
    <SectionCard
      title="Skills & tools"
      description="Categorised skill groups."
    >
      <div className="flex flex-col gap-4">
        {groups.map((group, i) => (
          <SkillGroupCard
            key={i}
            group={group}
            index={i}
            onChange={(g) =>
              patch(
                "skillGroups",
                groups.map((it, idx) =>
                  idx === i ? g : it
                )
              )
            }
            onDelete={() =>
              patch(
                "skillGroups",
                groups.filter(
                  (_, idx) => idx !== i
                )
              )
            }
          />
        ))}
      </div>

      <div className="mt-4">
        <Field label="AI note">
          <TextArea
            value={content.aiNote}
            rows={3}
            onChange={(v) =>
              patch("aiNote", v)
            }
          />
        </Field>
      </div>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* Stats / Brands / Process                                           */
/* ------------------------------------------------------------------ */

export function BrandsStatsProcessEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  return (
    <>
      <SectionCard
        title="Quick stats"
        description="The numbers strip under the hero."
      >
        <ObjectListEditor
          items={
            content.stats as unknown as Record<
              string,
              unknown
            >[]
          }
          fields={[
            {
              key: "value",
              label: "Value",
              placeholder: "e.g. 1.5+ or Multi-platform",
            },
            {
              key: "label",
              label: "Label",
              placeholder: "e.g. Years of Experience",
            },
            {
              key: "numeric",
              label: "Count-up number?",
              type: "text",
              hint: "Use true or false",
            },
          ]}
          onChange={(v) =>
            patch(
              "stats",
              v.map((s) => ({
                ...s,
                numeric:
                  String(s.numeric).toLowerCase() ===
                  "true" ||
                  s.numeric === true,
              })) as SiteContent["stats"]
            )
          }
          createEmpty={() => ({
            value: "",
            label: "",
            numeric: false,
          })}
          addLabel="Add stat"
          titleOf={(s) =>
            [
              (s.value as string) || "",
              (s.label as string) || "",
            ]
              .filter(Boolean)
              .join(" — ")
          }
        />
      </SectionCard>

      <SectionCard
        title="Brands"
        description="The scrolling brand strip."
      >
        <ObjectListEditor
          items={
            content.brands as unknown as Record<
              string,
              unknown
            >[]
          }
          fields={[
            {
              key: "name",
              label: "Brand",
              placeholder: "e.g. NAWON",
            },
            {
              key: "descriptor",
              label: "Descriptor",
              placeholder: "e.g. Basil Seed Drinks",
            },
          ]}
          onChange={(v) =>
            patch(
              "brands",
              v as unknown as SiteContent["brands"]
            )
          }
          createEmpty={() => ({
            name: "",
            descriptor: "",
          })}
          addLabel="Add brand"
          titleOf={(b) =>
            (b.name as string) || "Brand"
          }
        />
      </SectionCard>

      <SectionCard
        title="Process"
        description="The five-step horizontal section."
      >
        <ObjectListEditor
          items={
            content.process as unknown as Record<
              string,
              unknown
            >[]
          }
          fields={[
            {
              key: "index",
              label: "Number",
              placeholder: "e.g. 01",
            },
            {
              key: "title",
              label: "Title",
              placeholder: "e.g. Discover",
            },
            {
              key: "description",
              label: "Description",
              type: "textarea",
              rows: 2,
            },
          ]}
          onChange={(v) =>
            patch(
              "process",
              v as unknown as SiteContent["process"]
            )
          }
          createEmpty={() => ({
            index: String(
              content.process.length + 1
            ).padStart(2, "0"),
            title: "",
            description: "",
          })}
          addLabel="Add step"
          titleOf={(p) =>
            (p.title as string) || "Step"
          }
        />
      </SectionCard>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Insights                                                           */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* Insights                                                           */
/* ------------------------------------------------------------------ */

function InsightsEditor({
  title,
  content,
  patch,
  field,
}: {
  title: string;
  content: SiteContent;
  patch: Patch;
  field:
  | "metaAdsInsights"
  | "performanceInsights";
}) {
  const sections = content[field];

  function updateSection(
    index: number,
    value: SiteContent[typeof field][number]
  ) {
    patch(
      field,
      sections.map((section, i) =>
        i === index ? value : section
      )
    );
  }

  function deleteSection(index: number) {
    patch(
      field,
      sections.filter((_, i) => i !== index)
    );
  }

  function addSection() {
    patch(field, [
      ...sections,
      {
        title: "",
        insight: "",
        image: {
          src: "",
          alt: `${title} screenshot`,
          width: 0,
          height: 0,
        },
        metrics: [],
      },
    ]);
  }

  return (
    <SectionCard
      title={title}
      description="Add multiple screenshots, insights and performance sections."
    >
      <div className="flex flex-col gap-6">
        {sections.map((section, index) => (
          <div
            key={index}
            className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-zinc-300">
                {title} #{index + 1}
              </span>

              <button
                type="button"
                onClick={() => deleteSection(index)}
                className="grid h-8 w-8 place-items-center rounded-md border border-zinc-800 text-zinc-400 transition-colors hover:border-red-500/60 hover:text-red-400"
                aria-label={`Delete ${title} ${index + 1}`}
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M2 3h12M6 3V2h4v1M4 3l1 11h6l1-11" />
                </svg>
              </button>
            </div>

            <Field
              label="Insights screenshot"
              hint="Upload a screenshot from Meta Ads Manager or your analytics dashboard."
            >
              <ImageInput
                value={
                  section.image || {
                    src: "",
                    alt: `${title} screenshot`,
                    width: 0,
                    height: 0,
                  }
                }
                label={`Upload ${title} screenshot ${index + 1}`}
                onChange={(image) =>
                  updateSection(index, {
                    ...section,
                    image,
                  })
                }
              />
            </Field>

            <div className="mt-5 grid grid-cols-1 gap-3">
              <Field label="Section title">
                <TextInput
                  value={section.title}
                  onChange={(value) =>
                    updateSection(index, {
                      ...section,
                      title: value,
                    })
                  }
                />
              </Field>

              <Field label="Insight / description">
                <TextArea
                  value={section.insight}
                  rows={5}
                  onChange={(value) =>
                    updateSection(index, {
                      ...section,
                      insight: value,
                    })
                  }
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Metrics">
                <ObjectListEditor
                  items={
                    section.metrics as unknown as Record<
                      string,
                      unknown
                    >[]
                  }
                  fields={[
                    {
                      key: "label",
                      label: "Metric label",
                      placeholder:
                        "e.g. Campaign Reach",
                    },
                    {
                      key: "value",
                      label: "Metric value",
                      placeholder:
                        "e.g. 262K+",
                    },
                    {
                      key: "note",
                      label: "Note",
                      placeholder:
                        "Optional supporting note",
                    },
                  ]}
                  onChange={(metrics) =>
                    updateSection(index, {
                      ...section,
                      metrics:
                        metrics as unknown as SiteContent[typeof field][number]["metrics"],
                    })
                  }
                  createEmpty={() => ({
                    label: "",
                    value: "",
                    note: "",
                  })}
                  addLabel="Add metric"
                  titleOf={(metric) =>
                    [
                      (metric.label as string) ||
                      "New metric",
                      (metric.value as string) || "",
                    ]
                      .filter(Boolean)
                      .join(" — ")
                  }
                />
              </Field>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={addSection}
          className="inline-flex items-center gap-2 rounded-lg border border-dashed border-zinc-700 px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-[#e53935]/60 hover:text-[#e53935]"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M8 3v10M3 8h10" />
          </svg>

          Add {title}
        </button>
      </div>
    </SectionCard>
  );
}

export function MetaAdsInsightsEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  return (
    <InsightsEditor
      title="Meta Ads Insights"
      content={content}
      patch={patch}
      field="metaAdsInsights"
    />
  );
}

export function PerformanceInsightsEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  return (
    <InsightsEditor
      title="Overall Performance Insights"
      content={content}
      patch={patch}
      field="performanceInsights"
    />
  );
}


/* ------------------------------------------------------------------ */
/* Gallery                                                            */
/* ------------------------------------------------------------------ */

export function GalleryEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const cats = content.galleryCategories;

  return (
    <>
      <SectionCard
        title="Gallery categories"
        description="The filter buttons."
      >
        <StringListEditor
          items={cats}
          onChange={(v) =>
            patch("galleryCategories", v)
          }
          addLabel="Add category"
          placeholder="e.g. Campaigns"
        />
      </SectionCard>

      <SectionCard
        title="Gallery items"
        description="For each item, pick an image and tick its categories."
      >
        <div className="flex flex-col gap-4">
          {content.galleryItems.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-zinc-300">
                  Gallery item {i + 1}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    patch(
                      "galleryItems",
                      content.galleryItems.filter(
                        (_, idx) => idx !== i
                      )
                    )
                  }
                  className="grid h-8 w-8 place-items-center rounded-md border border-zinc-800 text-zinc-400 transition-colors hover:border-red-500/60 hover:text-red-400"
                  aria-label="Remove item"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M2 3h12M6 3V2h4v1M4 3l1 11h6l1-11" />
                  </svg>
                </button>
              </div>

              <ImageInput
                value={{
                  src: item.src,
                  alt: item.alt,
                  width: item.width,
                  height: item.height,
                }}
                label={`Gallery ${i + 1}`}
                onChange={(v) =>
                  patch(
                    "galleryItems",
                    content.galleryItems.map(
                      (it, idx) =>
                        idx === i
                          ? {
                            ...it,
                            ...v,
                          }
                          : it
                    )
                  )
                }
              />

              <div className="mt-3">
                <Field label="Categories">
                  <div className="flex flex-wrap gap-2">
                    {cats.map((cat) =>
                      cat.toLowerCase() === "all" ? null : (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            const has =
                              item.categories.includes(cat);

                            const nextCats = has
                              ? item.categories.filter(
                                (c) => c !== cat
                              )
                              : [
                                ...item.categories,
                                cat,
                              ];

                            patch(
                              "galleryItems",
                              content.galleryItems.map(
                                (it, idx) =>
                                  idx === i
                                    ? {
                                      ...it,
                                      categories:
                                        nextCats,
                                    }
                                    : it
                              )
                            );
                          }}
                          className={`rounded-full border px-3 py-1 text-[13px] transition-colors ${item.categories.includes(cat)
                            ? "border-[#e53935] bg-[#e53935]/15 text-[#ff8a80]"
                            : "border-zinc-700 text-zinc-400 hover:border-zinc-500"
                            }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                </Field>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() =>
              patch("galleryItems", [
                ...content.galleryItems,
                {
                  src: "",
                  alt: "",
                  width: 0,
                  height: 0,
                  categories: [],
                },
              ])
            }
            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-zinc-700 px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-[#e53935]/60 hover:text-[#e53935]"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M8 3v10M3 8h10" />
            </svg>
            Add gallery item
          </button>
        </div>
      </SectionCard>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Contact & Settings                                                 */
/* ------------------------------------------------------------------ */

export function ContactEditor({
  content,
  patch,
}: {
  content: SiteContent;
  patch: Patch;
}) {
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");

  const [pwMsg, setPwMsg] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const [savingPw, setSavingPw] = useState(false);

  const c = content.contact;

  async function changePassword() {
    setPwMsg(null);

    if (newPw.length < 6) {
      setPwMsg({
        ok: false,
        text: "New password must be at least 6 characters.",
      });
      return;
    }

    setSavingPw(true);

    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          current: currentPw,
          next: newPw,
        }),
      });

      const data = await res.json();

      if (!data.ok) {
        throw new Error(data.error || "Failed");
      }

      setPwMsg({
        ok: true,
        text: "Password updated.",
      });

      setCurrentPw("");
      setNewPw("");
    } catch (err) {
      setPwMsg({
        ok: false,
        text:
          err instanceof Error
            ? err.message
            : "Failed to change password",
      });
    } finally {
      setSavingPw(false);
    }
  }

  return (
    <>
      <SectionCard
        title="Contact details"
        description="Shown on the contact section, footer and resume button."
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Email">
            <TextInput
              type="email"
              value={c.email}
              onChange={(v) =>
                patch("contact", {
                  ...c,
                  email: v,
                })
              }
            />
          </Field>

          <Field label="Location">
            <TextInput
              value={c.location}
              onChange={(v) =>
                patch("contact", {
                  ...c,
                  location: v,
                })
              }
            />
          </Field>

          <Field label="LinkedIn URL">
            <TextInput
              value={c.linkedin}
              onChange={(v) =>
                patch("contact", {
                  ...c,
                  linkedin: v,
                })
              }
            />
          </Field>

          <Field label="Instagram URL">
            <TextInput
              value={c.instagram}
              onChange={(v) =>
                patch("contact", {
                  ...c,
                  instagram: v,
                })
              }
            />
          </Field>

          <Field label="WhatsApp link">
            <TextInput
              value={c.whatsapp}
              onChange={(v) =>
                patch("contact", {
                  ...c,
                  whatsapp: v,
                })
              }
              placeholder="https://wa.me/977..."
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        title="Resume"
        description="File lives in /public/resume — keep the same path or enter a new one."
      >
        <Field label="Resume file path">
          <TextInput
            value={content.settings.resumeUrl}
            onChange={(v) =>
              patch("settings", {
                ...content.settings,
                resumeUrl: v,
              })
            }
          />
        </Field>
      </SectionCard>

      <SectionCard title="Change admin password">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Current password">
            <TextInput
              type="password"
              value={currentPw}
              onChange={setCurrentPw}
            />
          </Field>

          <Field
            label="New password"
            hint="min 6 characters"
          >
            <TextInput
              type="password"
              value={newPw}
              onChange={setNewPw}
            />
          </Field>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={changePassword}
            disabled={savingPw}
            className="inline-flex items-center gap-2 rounded-lg bg-[#e53935] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {savingPw
              ? "Saving..."
              : "Update password"}
          </button>

          {pwMsg ? (
            <span
              className={`text-sm ${pwMsg.ok
                ? "text-emerald-400"
                : "text-red-400"
                }`}
            >
              {pwMsg.text}
            </span>
          ) : null}
        </div>

        <p className="mt-3 text-[12px] text-zinc-600">
          Default password is{" "}
          <span className="font-mono text-zinc-400">
            admin123
          </span>{" "}
          - change it once you're in.
        </p>
      </SectionCard>
    </>
  );
}