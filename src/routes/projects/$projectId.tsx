import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ChevronLeft, Download, UserPlus, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageHeader,
  Panel,
  ExecutionBar,
  ExecutionLegend,
  StatusBadge,
  StatCard,
} from "@/components/app/ui-kit";
import { getProject, total, executed, pct, formatDate } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const project = getProject(params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.project.name} — UAT Portal` : "Project — UAT Portal";
    const d = loaderData
      ? `UAT progress for ${loaderData.project.client}.`
      : "UAT project overview.";
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <h1 className="text-xl font-semibold">Project not found</h1>
      <Link to="/projects" className="mt-3 inline-block text-sm text-primary hover:underline">
        Back to projects
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="py-20 text-center text-sm text-muted-foreground">
      This project couldn't be loaded.
    </div>
  ),
  component: ProjectOverview,
});

const tabs = ["Overview", "Test Suites", "Testers", "Defects", "Activity"];

function ProjectOverview() {
  const { project: p } = Route.useLoaderData();
  const t = total(p.counts);
  const done = p.signOff.filter((s) => s.done).length;

  return (
    <>
      <Link
        to="/projects"
        className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" /> Projects
      </Link>
      <PageHeader
        eyebrow={
          <span className="flex flex-wrap items-center gap-2">
            {p.client} <StatusBadge status={p.status} />
          </span>
        }
        title={p.name}
        description={`${formatDate(p.startDate)} – ${formatDate(p.endDate)} · Owner: ${p.owner}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to="/portal/$projectId" params={{ projectId: p.id }}>
                <ExternalLink /> Tester portal
              </Link>
            </Button>
            <Button variant="outline" disabled title="Coming in a later step">
              <UserPlus /> Invite testers
            </Button>
            <Button variant="outline" disabled title="Coming in a later step">
              <Download /> Export report
            </Button>
          </>
        }
      />

      <nav className="-mx-1 mb-6 flex gap-1 overflow-x-auto border-b" aria-label="Project sections">
        {tabs.map((tab, i) => (
          <span
            key={tab}
            aria-current={i === 0 ? "page" : undefined}
            className={cn(
              "whitespace-nowrap border-b-2 px-3 pb-2.5 text-sm",
              i === 0
                ? "border-primary font-medium text-foreground"
                : "border-transparent text-muted-foreground/70",
            )}
          >
            {tab}
          </span>
        ))}
      </nav>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Executed"
          value={`${pct(executed(p.counts), t)}%`}
          hint={`${executed(p.counts)} of ${t} tests`}
        />
        <StatCard
          label="Pass rate"
          value={`${pct(p.counts.passed, executed(p.counts))}%`}
          hint="of executed tests"
          tone="pass"
        />
        <StatCard label="Open defects" value={p.openDefects} tone="fail" />
        <StatCard label="Testers" value={p.testers} tone="blocked" />
      </div>

      <Panel title="Execution status" className="mt-6">
        <ExecutionBar counts={p.counts} className="h-3" />
        <div className="mt-5">
          <ExecutionLegend counts={p.counts} />
        </div>
      </Panel>

      {p.suites.length > 0 ? (
        <>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Panel title="Test suites">
              <ul className="space-y-4">
                {p.suites.map((s) => (
                  <li key={s.name}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="font-medium">{s.name}</span>
                      <span className="tabular-nums text-muted-foreground">
                        {executed(s.counts)}/{total(s.counts)}
                      </span>
                    </div>
                    <ExecutionBar counts={s.counts} />
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Tester workload">
              <ul className="divide-y">
                {p.testerLoad.map((tl) => (
                  <li
                    key={tl.name}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">{tl.name}</div>
                      <div className="truncate text-xs text-muted-foreground">
                        {tl.role} · {tl.lastActive}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-muted sm:block">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${pct(tl.done, tl.assigned)}%` }}
                        />
                      </div>
                      <span className="w-12 text-right text-sm tabular-nums">
                        {tl.done}/{tl.assigned}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Panel title="Top open defects" className="lg:col-span-2">
              <ul className="divide-y">
                {p.defects.map((d) => (
                  <li
                    key={d.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium">{d.title}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {d.id} · {d.testCase} · {d.owner}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-2">
                      <StatusBadge status={d.severity} />
                      <StatusBadge status={d.status} />
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel
              title="Sign-off checklist"
              action={
                <span className="text-xs text-muted-foreground">
                  {done}/{p.signOff.length}
                </span>
              }
            >
              <ul className="space-y-3">
                {p.signOff.map((s) => (
                  <li key={s.label} className="flex gap-3 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border",
                        s.done ? "border-pass bg-pass text-primary-foreground" : "border-input",
                      )}
                    >
                      {s.done && <Check className="size-3" />}
                    </span>
                    <span className={s.done ? "text-muted-foreground line-through" : ""}>
                      {s.label}
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </>
      ) : (
        <Panel className="mt-6">
          <p className="text-sm text-muted-foreground">
            Detailed sample data is available for the SAP S/4HANA Finance Rollout project.
          </p>
        </Panel>
      )}
    </>
  );
}
