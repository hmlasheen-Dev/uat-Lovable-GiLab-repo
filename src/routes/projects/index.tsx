import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Users, Bug, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, ExecutionBar, StatusBadge, BrandMark } from "@/components/app/ui-kit";
import { useBranding } from "@/lib/branding-store";
import { projects, total, executed, pct, formatDate } from "@/lib/demo-data";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — UAT Portal" },
      { name: "description", content: "All UAT projects with status, progress, testers and open defects." },
      { property: "og:title", content: "Projects — UAT Portal" },
      { property: "og:description", content: "All UAT projects with status, progress, testers and open defects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { getClient } = useBranding();
  return (
    <>
      <PageHeader
        title="Projects"
        description={`${projects.length} UAT projects across your clients.`}
        actions={<Button disabled title="Project creation comes in a later step"><Plus /> New project</Button>}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => {
          const progress = pct(executed(p.counts), total(p.counts));
          return (
            <Link
              key={p.id}
              to="/projects/$projectId"
              params={{ projectId: p.id }}
              className="group rounded-xl border bg-card p-5 shadow-card transition hover:border-primary/40"
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <ClientLine name={getClient(p.clientId)?.name ?? p.client} client={getClient(p.clientId)} />
                  <h2 className="mt-1 text-base font-semibold leading-snug group-hover:text-primary">{p.name}</h2>
                </div>
                <StatusBadge status={p.status} />
              </div>
              <div className="mt-5 flex items-baseline justify-between text-sm">
                <span className="text-muted-foreground">Executed</span>
                <span className="font-semibold tabular-nums">{progress}% <span className="font-normal text-muted-foreground">of {total(p.counts)}</span></span>
              </div>
              <ExecutionBar counts={p.counts} className="mt-2" />
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t pt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Users className="size-3.5" />{p.testers} testers</span>
                <span className="flex items-center gap-1.5"><Bug className="size-3.5" />{p.openDefects} open defects</span>
                <span className="flex items-center gap-1.5"><CalendarDays className="size-3.5" />Ends {formatDate(p.endDate)}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

function ClientLine({ name, client }: { name: string; client: ReturnType<ReturnType<typeof useBranding>["getClient"]> }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      {client && <BrandMark name={client.name} initials={client.initials} logoUrl={client.logoUrl} color={client.primary} size="sm" />}
      <span className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">{name}</span>
    </div>
  );
}
