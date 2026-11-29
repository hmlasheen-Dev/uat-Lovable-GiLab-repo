import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { type Counts, type ExecStatus, type ProjectStatus, type Severity, total, pct } from "@/lib/demo-data";

export function PageHeader({ title, description, actions, eyebrow }: { title: string; description?: string; actions?: ReactNode; eyebrow?: ReactNode }) {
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

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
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

export function StatCard({ label, value, hint, tone = "default" }: { label: string; value: ReactNode; hint?: string; tone?: "default" | "pass" | "fail" | "blocked" }) {
  const dot = { default: "bg-primary", pass: "bg-pass", fail: "bg-fail", blocked: "bg-blocked" }[tone];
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
      {segs.map((s) => s.v > 0 && <div key={s.l} className={s.c} style={{ width: `${(s.v / t) * 100}%` }} />)}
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

export function StatusBadge({ status }: { status: ExecStatus | ProjectStatus | Severity | string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium", statusStyles[status] ?? "bg-muted text-muted-foreground")}>
      {status}
    </span>
  );
}

export function ComingNext({ title, description, points }: { title: string; description: string; points: string[] }) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <Panel>
        <p className="text-sm font-medium">Planned for an upcoming step</p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {points.map((p) => (
            <li key={p} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />{p}</li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
