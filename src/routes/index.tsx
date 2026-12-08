import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, Panel, StatCard, ExecutionBar, StatusBadge } from "@/components/app/ui-kit";
import {
  projects,
  recentActivity,
  total,
  executed,
  pct,
  formatDate,
  currentUser,
} from "@/lib/demo-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — UAT Portal" },
      {
        name: "description",
        content: "See every UAT project's progress, failures and open defects at a glance.",
      },
      { property: "og:title", content: "Dashboard — UAT Portal" },
      {
        property: "og:description",
        content: "See every UAT project's progress, failures and open defects at a glance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const active = projects.filter((p) => p.status === "In progress" || p.status === "Sign-off");
  const sum = active.reduce(
    (a, p) => ({
      passed: a.passed + p.counts.passed,
      failed: a.failed + p.counts.failed,
      blocked: a.blocked + p.counts.blocked,
      notRun: a.notRun + p.counts.notRun,
    }),
    { passed: 0, failed: 0, blocked: 0, notRun: 0 },
  );
  const openDefects = active.reduce((a, p) => a + p.openDefects, 0);
  const attention = projects[0]!;
  const upcoming = [...active].sort((a, b) => a.endDate.localeCompare(b.endDate));

  return (
    <>
      <PageHeader
        eyebrow={`Good afternoon, ${currentUser.name.split(" ")[0]}`}
        title="Dashboard"
        description="Where your UAT projects stand today."
        actions={
          <Button asChild>
            <Link to="/projects">
              <Plus /> New project
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Active projects"
          value={active.length}
          hint={`${projects.length} in total`}
        />
        <StatCard
          label="Pass rate"
          value={`${pct(sum.passed, executed(sum))}%`}
          hint="of executed tests"
          tone="pass"
        />
        <StatCard
          label="Open defects"
          value={openDefects}
          hint="across active projects"
          tone="fail"
        />
        <StatCard
          label="Waiting to run"
          value={sum.notRun}
          hint={`${pct(sum.notRun, total(sum))}% of scope`}
          tone="blocked"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Panel
          title="Project progress"
          className="lg:col-span-2"
          action={
            <Link to="/projects" className="text-sm font-medium text-primary hover:underline">
              All projects
            </Link>
          }
        >
          <ul className="space-y-5">
            {active.map((p) => (
              <li key={p.id}>
                <div className="mb-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: p.id }}
                    className="min-w-0 hover:underline"
                  >
                    <div className="truncate text-sm font-medium">{p.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{p.client}</div>
                  </Link>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={p.status} />
                    <span className="w-10 text-right text-sm font-semibold tabular-nums">
                      {pct(executed(p.counts), total(p.counts))}%
                    </span>
                  </div>
                </div>
                <ExecutionBar counts={p.counts} />
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-4 border-t pt-4 text-xs text-muted-foreground">
            {[
              ["bg-pass", "Passed"],
              ["bg-fail", "Failed"],
              ["bg-blocked", "Blocked"],
              ["bg-notrun", "Not run"],
            ].map(([c, l]) => (
              <span key={l} className="flex items-center gap-1.5">
                <span className={`size-2 rounded-sm ${c}`} />
                {l}
              </span>
            ))}
          </div>
        </Panel>

        <Panel title="Needs attention">
          <ul className="space-y-4">
            {attention.defects.slice(0, 3).map((d) => (
              <li key={d.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-snug">{d.title}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {d.id} · {attention.client}
                  </div>
                </div>
                <StatusBadge status={d.severity} />
              </li>
            ))}
            <li className="rounded-lg bg-blocked-soft p-3 text-sm text-blocked-foreground">
              James O'Connor has 16 tests left and was last active 3 days ago.
            </li>
          </ul>
          <Link
            to="/projects/$projectId"
            params={{ projectId: attention.id }}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Review failures <ArrowRight className="size-4" />
          </Link>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Panel title="Recent activity" className="lg:col-span-2">
          <ul className="divide-y">
            {recentActivity.map((a, i) => (
              <li
                key={i}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 text-sm">
                  <span className="font-medium">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>
                </div>
                <span className="text-xs text-muted-foreground">{a.when}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Upcoming deadlines">
          <ul className="space-y-3">
            {upcoming.map((p) => (
              <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-sm">
                <span className="truncate">{p.name}</span>
                <span className="tabular-nums text-muted-foreground">{formatDate(p.endDate)}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
