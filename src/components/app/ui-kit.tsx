import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  type Counts,
  type ExecStatus,
  type ProjectStatus,
  type Severity,
  total,
  pct,
} from "@/lib/demo-data";

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  eyebrow?: ReactNode;
}) {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:flex sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <div className="mb-1 text-sm text-muted-foreground">{eyebrow}</div>}
        <h1 className="truncate text-2xl font-semibold sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-xl border bg-card shadow-card", className)}>
      {title && (
        <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
          <h2 className="text-sm font-semibold">{title}</h2>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  tone?: "default" | "pass" | "fail" | "blocked";
}) {
  const dot = { default: "bg-primary", pass: "bg-pass", fail: "bg-fail", blocked: "bg-blocked" }[
    tone
  ];
  return (
    <div className="rounded-xl border bg-card p-5 shadow-card">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className={cn("size-1.5 rounded-full", dot)} />
        {label}
      </div>
      <div className="mt-2 font-display text-3xl font-semibold tabular-nums">{value}</div>
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}

export function ExecutionBar({ counts, className }: { counts: Counts; className?: string }) {
  const t = total(counts) || 1;
  const segs = [
    { v: counts.passed, c: "bg-pass", l: "Passed" },
    { v: counts.failed, c: "bg-fail", l: "Failed" },
    { v: counts.blocked, c: "bg-blocked", l: "Blocked" },
    { v: counts.notRun, c: "bg-notrun", l: "Not run" },
  ];
  return (
    <div
      className={cn("flex h-2 w-full gap-px overflow-hidden rounded-full bg-muted", className)}
      role="img"
      aria-label={segs.map((s) => `${s.l} ${s.v}`).join(", ")}
    >
      {segs.map(
        (s) =>
          s.v > 0 && <div key={s.l} className={s.c} style={{ width: `${(s.v / t) * 100}%` }} />,
      )}
    </div>
  );
}

export function ExecutionLegend({ counts }: { counts: Counts }) {
  const t = total(counts);
  const items = [
    { l: "Passed", v: counts.passed, c: "bg-pass" },
    { l: "Failed", v: counts.failed, c: "bg-fail" },
    { l: "Blocked", v: counts.blocked, c: "bg-blocked" },
    { l: "Not run", v: counts.notRun, c: "bg-notrun" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((i) => (
        <div key={i.l}>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className={cn("size-2 rounded-sm", i.c)} />
            {i.l}
          </div>
          <div className="mt-0.5 text-lg font-semibold tabular-nums">
            {i.v} <span className="text-xs font-normal text-muted-foreground">{pct(i.v, t)}%</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const statusStyles: Record<string, string> = {
  Passed: "bg-pass-soft text-pass",
  Failed: "bg-fail-soft text-fail",
  Blocked: "bg-blocked-soft text-blocked-foreground",
  "Not run": "bg-muted text-muted-foreground",
  Planning: "bg-muted text-muted-foreground",
  "In progress": "bg-accent text-accent-foreground",
  "Sign-off": "bg-blocked-soft text-blocked-foreground",
  Closed: "bg-pass-soft text-pass",
  Critical: "bg-fail text-destructive-foreground",
  High: "bg-fail-soft text-fail",
  Medium: "bg-blocked-soft text-blocked-foreground",
  Low: "bg-muted text-muted-foreground",
  Open: "bg-fail-soft text-fail",
  "Ready to retest": "bg-blocked-soft text-blocked-foreground",
  Resolved: "bg-pass-soft text-pass",
};

export function StatusBadge({
  status,
}: {
  status: ExecStatus | ProjectStatus | Severity | string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium",
        statusStyles[status] ?? "bg-muted text-muted-foreground",
      )}
    >
      {status}
    </span>
  );
}

export function ComingNext({
  title,
  description,
  points,
}: {
  title: string;
  description: string;
  points: string[];
}) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <Panel>
        <p className="text-sm font-medium">Planned for an upcoming step</p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
              {p}
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}

/** Logo image when present, otherwise an initials monogram in the brand colour. */
export function BrandMark({
  name,
  initials,
  logoUrl,
  color,
  size = "md",
}: {
  name: string;
  initials: string;
  logoUrl?: string | undefined;
  color: string;
  size?: "sm" | "md" | "lg";
}) {
  const dim = { sm: "size-6 text-[10px]", md: "size-9 text-xs", lg: "size-14 text-base" }[size];
  if (logoUrl)
    return (
      <img
        src={logoUrl}
        alt={`${name} logo`}
        className={cn("shrink-0 rounded-md border bg-card object-contain", dim)}
      />
    );
  return (
    <span
      aria-label={`${name} logo`}
      role="img"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md font-semibold text-white",
        dim,
      )}
      style={{ backgroundColor: color }}
    >
      {initials}
    </span>
  );
}

export function ColorField({
  label,
  value,
  onChange,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <span className="mt-1.5 flex items-center gap-2">
        <input
          type="color"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="h-9 w-12 shrink-0 cursor-pointer rounded-md border bg-card p-1 disabled:opacity-50"
        />
        <input
          type="text"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-full min-w-0 rounded-md border bg-card px-3 font-mono text-xs disabled:opacity-50"
        />
      </span>
    </label>
  );
}

/** Miniature of what a guest tester sees with the given branding. */
export function PortalPreview({
  brand,
  sourceLabel,
}: {
  brand: {
    name: string;
    initials: string;
    logoUrl?: string | undefined;
    primary: string;
    secondary: string;
  };
  sourceLabel: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border bg-background">
      <div className="flex items-center gap-2 border-b bg-card px-3 py-2">
        <BrandMark
          name={brand.name}
          initials={brand.initials}
          logoUrl={brand.logoUrl}
          color={brand.primary}
          size="sm"
        />
        <span className="truncate text-xs font-semibold">{brand.name}</span>
        <span className="ml-auto text-[10px] text-muted-foreground">Tester portal</span>
      </div>
      <div className="space-y-2 p-3" style={{ backgroundColor: brand.secondary }}>
        <div className="text-xs font-semibold">Test 3 of 12 · Post a vendor invoice</div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/70">
          <div className="h-full w-1/4" style={{ backgroundColor: brand.primary }} />
        </div>
        <div className="flex gap-1.5">
          <span
            className="rounded px-2 py-1 text-[10px] font-medium text-white"
            style={{ backgroundColor: brand.primary }}
          >
            Pass
          </span>
          <span className="rounded bg-white px-2 py-1 text-[10px] font-medium">Fail</span>
          <span className="rounded bg-white px-2 py-1 text-[10px] font-medium">Blocked</span>
        </div>
      </div>
      <div className="border-t bg-card px-3 py-1.5 text-[10px] text-muted-foreground">
        Branding: {sourceLabel}
      </div>
    </div>
  );
}

export const brandingSourceLabel = {
  client: "Client branding",
  organization: "Inherited from organization",
  default: "UAT Portal default",
} as const;

/** Small file picker that shows the chosen logo for this session only. */
export function LogoPicker({
  onPick,
  onClear,
  hasLogo,
}: {
  onPick: (url: string) => void;
  onClear: () => void;
  hasLogo: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <label className="inline-flex cursor-pointer items-center rounded-md border bg-card px-3 py-1.5 font-medium hover:bg-muted">
        Choose logo
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onPick(URL.createObjectURL(f));
          }}
        />
      </label>
      {hasLogo && (
        <button
          type="button"
          onClick={onClear}
          className="text-muted-foreground hover:text-foreground"
        >
          Remove
        </button>
      )}
      <span className="text-xs text-muted-foreground">Preview only — not uploaded or saved.</span>
    </div>
  );
}

export function TextField({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
