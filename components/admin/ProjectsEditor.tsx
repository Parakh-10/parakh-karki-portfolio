"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Project } from "@/lib/types";
import {
  AddButton,
  Field,
  IconButton,
  ImageInput,
  ObjectListEditor,
  SectionCard,
  StringListEditor,
  TextArea,
  TextInput,
} from "./primitives";

/* ------------------------------------------------------------------ */
/* Empty project                                                       */
/* ------------------------------------------------------------------ */

function EmptyProject(nextNumber: number): Project {
  const slugBase = `project-${Date.now().toString(36)}`;

  return {
    slug: slugBase,
    number: String(nextNumber).padStart(2, "0"),
    brand: "New Brand",
    category: "Category",
    year: new Date().getFullYear().toString(),
    role: "Role",
    tagline: "",
    summary: "",
    overview: "",
    challenge: "",
    direction: "",
    execution: "",
    outcomes: [],
    deliverables: [],
    results: [],
    hero: {
      src: "",
      alt: "",
      width: 0,
      height: 0,
    },
    gallery: [],
    accent: "#e53935",
  };
}

/* ------------------------------------------------------------------ */
/* Project card                                                        */
/* ------------------------------------------------------------------ */

function ProjectCard({
  project,
  onChange,
  onDelete,
}: {
  project: Project;
  onChange: (p: Project) => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/50">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-zinc-800 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex min-w-0 items-center gap-3 text-left"
        >
          {open ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-zinc-500" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" />
          )}

          <span className="truncate font-bold text-zinc-100">
            Project {project.number} — {project.brand || "Untitled"}
          </span>
        </button>

        <IconButton
          onClick={onDelete}
          label="Delete project"
          tone="danger"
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
        </IconButton>
      </div>

      {/* Content */}
      {open && (
        <div className="flex flex-col gap-5 p-4 md:p-5">
          {/* -------------------------------------------------------- */}
          {/* Identity                                                   */}
          {/* -------------------------------------------------------- */}

          <SectionCard title="Identity">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Field label="Sort / number">
                <TextInput
                  value={project.number}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      number: v,
                    })
                  }
                />
              </Field>

              <Field label="Brand name">
                <TextInput
                  value={project.brand}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      brand: v,
                    })
                  }
                />
              </Field>

              <Field label="Category">
                <TextInput
                  value={project.category}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      category: v,
                    })
                  }
                />
              </Field>

              <Field label="Year">
                <TextInput
                  value={project.year}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      year: v,
                    })
                  }
                />
              </Field>
            </div>

            <div className="mt-3">
              <Field
                label="Slug (web address — letters, dashes, lowercase)"
                hint="e.g. nawon"
              >
                <TextInput
                  value={project.slug}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      slug: v
                        .toLowerCase()
                        .replace(/[^a-z0-9-]/g, "-")
                        .replace(/-+/g, "-"),
                    })
                  }
                />
              </Field>
            </div>

            <div className="mt-3">
              <Field label="Your role on this project">
                <TextInput
                  value={project.role}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      role: v,
                    })
                  }
                />
              </Field>
            </div>
          </SectionCard>

          {/* -------------------------------------------------------- */}
          {/* Copy & Story                                               */}
          {/* -------------------------------------------------------- */}

          <SectionCard title="Copy & story">
            <div className="flex flex-col gap-3">
              <Field label="Tagline (shown on the case study intro)">
                <TextInput
                  value={project.tagline}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      tagline: v,
                    })
                  }
                />
              </Field>

              <Field label="Short summary (shown on the homepage card)">
                <TextArea
                  value={project.summary}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      summary: v,
                    })
                  }
                />
              </Field>

              <Field label="Overview">
                <TextArea
                  value={project.overview}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      overview: v,
                    })
                  }
                  rows={4}
                />
              </Field>

              <Field label="Challenge">
                <TextArea
                  value={project.challenge}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      challenge: v,
                    })
                  }
                  rows={4}
                />
              </Field>

              <Field label="Creative Direction">
                <TextArea
                  value={project.direction}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      direction: v,
                    })
                  }
                  rows={4}
                />
              </Field>

              <Field label="Execution">
                <TextArea
                  value={project.execution}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      execution: v,
                    })
                  }
                  rows={4}
                />
              </Field>
            </div>
          </SectionCard>

          {/* -------------------------------------------------------- */}
          {/* Images                                                     */}
          {/* -------------------------------------------------------- */}

          <SectionCard title="Images">
            <div className="flex flex-col gap-5">
              <Field label="Cover image (homepage card + case study hero)">
                <ImageInput
                  value={project.hero}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      hero: v,
                    })
                  }
                  label={project.brand}
                />
              </Field>

              <div>
                <span className="mb-2 block text-[13px] font-semibold text-zinc-200">
                  Gallery (case study selected work)
                </span>

                <div className="flex flex-col gap-4">
                  {project.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-3"
                    >
                      <ImageInput
                        value={img}
                        label={`Gallery ${i + 1}`}
                        onChange={(v) =>
                          onChange({
                            ...project,
                            gallery: project.gallery.map((g, gi) =>
                              gi === i ? v : g
                            ),
                          })
                        }
                      />

                      <div className="mt-2 flex justify-end">
                        <IconButton
                          onClick={() =>
                            onChange({
                              ...project,
                              gallery: project.gallery.filter(
                                (_, gi) => gi !== i
                              ),
                            })
                          }
                          label="Remove image"
                          tone="danger"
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
                        </IconButton>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3">
                  <AddButton
                    onClick={() =>
                      onChange({
                        ...project,
                        gallery: [
                          ...project.gallery,
                          {
                            src: "",
                            alt: `${project.brand} visual`,
                            width: 0,
                            height: 0,
                          },
                        ],
                      })
                    }
                  >
                    Add gallery image
                  </AddButton>
                </div>
              </div>

              <Field label="Accent colour (used on the case study page)">
                <TextInput
                  type="color"
                  value={project.accent}
                  onChange={(v) =>
                    onChange({
                      ...project,
                      accent: v,
                    })
                  }
                />
              </Field>
            </div>
          </SectionCard>

          {/* -------------------------------------------------------- */}
          {/* Outcomes                                                   */}
          {/* -------------------------------------------------------- */}

          <SectionCard
            title="Outcomes"
            description="3 short bullets about what the work delivered (no fake numbers)."
          >
            <StringListEditor
              items={project.outcomes}
              onChange={(v) =>
                onChange({
                  ...project,
                  outcomes: v,
                })
              }
              addLabel="Add outcome"
              placeholder="e.g. A consistent visual identity for the range"
            />
          </SectionCard>

          {/* -------------------------------------------------------- */}
          {/* Deliverables                                               */}
          {/* -------------------------------------------------------- */}

          <SectionCard title="Deliverables">
            <StringListEditor
              items={project.deliverables}
              onChange={(v) =>
                onChange({
                  ...project,
                  deliverables: v,
                })
              }
              addLabel="Add deliverable"
              placeholder="e.g. Product advertising creatives"
            />
          </SectionCard>

          {/* -------------------------------------------------------- */}
          {/* Results                                                    */}
          {/* -------------------------------------------------------- */}

          <SectionCard
            title="Results tiles"
            description="Label / value / note — use honest creative outcomes, not invented metrics."
          >
            <ObjectListEditor
              items={project.results}
              fields={[
                {
                  key: "label",
                  label: "Label",
                  placeholder: "e.g. Focus",
                },
                {
                  key: "value",
                  label: "Value",
                  placeholder: "e.g. Product-led",
                },
                {
                  key: "note",
                  label: "Note",
                  type: "textarea",
                  rows: 2,
                  placeholder: "Short explanation",
                },
              ]}
              onChange={(v) =>
                onChange({
                  ...project,
                  results: v,
                })
              }
              createEmpty={() => ({
                label: "",
                value: "",
                note: "",
              })}
              addLabel="Add result"
              titleOf={(r) =>
                (r.label as string) || "Result"
              }
            />
          </SectionCard>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Projects editor                                                    */
/* ------------------------------------------------------------------ */

export function ProjectsEditor({
  projects,
  onChange,
}: {
  projects: Project[];
  onChange: (projects: Project[]) => void;
}) {
  const nextNumber = useMemo(
    () => projects.length + 1,
    [projects.length]
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-zinc-100">
            My Works
          </h2>

          <p className="mt-1 text-[13px] text-zinc-500">
            Each work gets its own case-study page at{" "}
            <span className="text-zinc-300">
              /work/&lt;slug&gt;
            </span>
            . Added works appear on the homepage automatically.
          </p>
        </div>
      </div>

      {/* Project list */}
      <div className="flex flex-col gap-5">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onChange={(p) =>
              onChange(
                projects.map((it, idx) =>
                  idx === i ? p : it
                )
              )
            }
            onDelete={() =>
              onChange(
                projects.filter((_, idx) => idx !== i)
              )
            }
          />
        ))}
      </div>

      {/* Add project */}
      <AddButton
        onClick={() =>
          onChange([
            ...projects,
            EmptyProject(nextNumber),
          ])
        }
      >
        Add new work
      </AddButton>
    </div>
  );
}