"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Upload, X, Plus, GripVertical, Trash2 } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Small form primitives used across the admin editors                */
/* ------------------------------------------------------------------ */

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-semibold text-zinc-200">{label}</span>
        {hint ? <span className="text-[11px] text-zinc-500">{hint}</span> : null}
      </span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-[#e53935]/60 focus:ring-2 focus:ring-[#e53935]/20";

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={inputCls}
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      placeholder={placeholder}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} resize-y leading-relaxed`}
    />
  );
}

export function SectionCard({
  title,
  description,
  children,
  actions,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 md:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-zinc-100">{title}</h3>
          {description ? <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{description}</p> : null}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function IconButton({
  onClick,
  label,
  children,
  tone = "default",
}: {
  onClick: () => void;
  label: string;
  children: ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid h-8 w-8 place-items-center rounded-md border transition-colors ${
        tone === "danger"
          ? "border-zinc-800 text-zinc-400 hover:border-red-500/60 hover:text-red-400"
          : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
      }`}
    >
      {children}
    </button>
  );
}

export function AddButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg border border-dashed border-zinc-700 px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-[#e53935]/60 hover:text-[#e53935]"
    >
      <Plus className="h-4 w-4" />
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Image input — upload to server, or paste a URL                     */
/* ------------------------------------------------------------------ */

export function ImageInput({
  value,
  onChange,
  label = "Image",
}: {
  value: { src: string; alt: string; width: number; height: number };
  onChange: (v: { src: string; alt: string; width: number; height: number }) => void;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function onFile(file: File) {
    setError("");
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Upload failed");
      onChange({ src: data.url, alt: value.alt, width: data.width, height: data.height });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div className="flex items-start gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
          {value.src ? (
            <Image
              src={value.src}
              alt={value.alt || label}
              width={64}
              height={64}
              className="h-full w-full object-cover"
              unoptimized
            />
          ) : (
            <div className="grid h-full w-full place-items-center text-[10px] text-zinc-600">none</div>
          )}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            <label
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 px-3 py-1.5 text-[13px] font-medium text-zinc-200 transition-colors hover:border-[#e53935]/60 hover:text-[#e53935] ${
                uploading ? "opacity-60" : ""
              }`}
            >
              <Upload className="h-3.5 w-3.5" />
              {uploading ? "Uploading…" : "Upload"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void onFile(f);
                  e.target.value = "";
                }}
              />
            </label>
            {value.src ? (
              <button
                type="button"
                onClick={() => onChange({ src: "", alt: value.alt, width: 0, height: 0 })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-1.5 text-[13px] text-zinc-400 transition-colors hover:border-red-500/60 hover:text-red-400"
              >
                <X className="h-3.5 w-3.5" /> Remove
              </button>
            ) : null}
          </div>
          <input
            value={value.src}
            onChange={(e) => onChange({ ...value, src: e.target.value })}
            placeholder="/admin-uploads/file.png or https://…"
            className={`${inputCls} mt-2`}
          />
          {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <TextInput
          value={value.alt}
          onChange={(v) => onChange({ ...value, alt: v })}
          placeholder="Alt text (accessibility)"
        />
        <div className="flex gap-2">
          <TextInput
            value={value.width === 0 ? "" : String(value.width)}
            onChange={(v) => onChange({ ...value, width: parseInt(v) || 0 })}
            placeholder="Width px"
            type="number"
          />
          <TextInput
            value={value.height === 0 ? "" : String(value.height)}
            onChange={(v) => onChange({ ...value, height: parseInt(v) || 0 })}
            placeholder="Height px"
            type="number"
          />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reusable string-list editor (add / edit / remove items)            */
/* ------------------------------------------------------------------ */

export function StringListEditor({
  items,
  onChange,
  placeholder,
  addLabel,
}: {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  addLabel: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <TextInput
            value={item}
            onChange={(v) => onChange(items.map((it, idx) => (idx === i ? v : it)))}
            placeholder={placeholder}
          />
          <IconButton
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            label="Remove item"
            tone="danger"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </IconButton>
        </div>
      ))}
      <AddButton onClick={() => onChange([...items, ""])}>{addLabel}</AddButton>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reusable object-list editor                                        */
/* ------------------------------------------------------------------ */

export interface FieldDef {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "color" | "url";
  placeholder?: string;
  rows?: number;
  hint?: string;
}

export function ObjectListEditor<T extends Record<string, unknown>>({
  items,
  fields,
  onChange,
  createEmpty,
  addLabel,
  titleOf,
  icon,
}: {
  items: T[];
  fields: FieldDef[];
  onChange: (items: T[]) => void;
  createEmpty: () => T;
  addLabel: string;
  titleOf?: (item: T, i: number) => string;
  icon?: string;
}) {
  function set(idx: number, key: string, v: unknown) {
    onChange(items.map((it, i) => (i === idx ? { ...it, [key]: v } : it)));
  }
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => {
        const title = titleOf ? titleOf(item, i) : `Item ${i + 1}`;
        return (
          <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-zinc-300">
                <GripVertical className="h-4 w-4 shrink-0 text-zinc-600" />
                <span className="truncate">
                  {icon ? <span className="mr-1.5">{icon}</span> : null}
                  {title}
                </span>
              </div>
              <IconButton
                onClick={() => onChange(items.filter((_, idx) => idx !== i))}
                label="Delete item"
                tone="danger"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </IconButton>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {fields.map((field) => (
                <div key={field.key} className={field.type === "textarea" ? "md:col-span-2" : ""}>
                  <Field label={field.label} hint={field.hint}>
                    {field.type === "textarea" ? (
                      <TextArea
                        value={String(item[field.key] ?? "")}
                        rows={field.rows ?? 3}
                        placeholder={field.placeholder}
                        onChange={(v) => set(i, field.key, v)}
                      />
                    ) : (
                      <TextInput
                        type={field.type === "number" ? "number" : field.type === "color" ? "color" : field.type === "url" ? "url" : "text"}
                        value={String(item[field.key] ?? "")}
                        placeholder={field.placeholder}
                        onChange={(v) =>
                          set(i, field.key, field.type === "number" ? (parseInt(v) || 0) : v)
                        }
                      />
                    )}
                  </Field>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <AddButton onClick={() => onChange([...items, createEmpty()])}>{addLabel}</AddButton>
    </div>
  );
}