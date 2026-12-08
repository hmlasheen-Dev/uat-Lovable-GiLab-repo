import { createFileRoute, Link, type SearchSchemaInput } from "@tanstack/react-router";
import {
  Plus,
  Users,
  Bug,
  CalendarDays,
  Search,
  LayoutGrid,
  List,
  FolderSearch,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  filterProjects,
  readProjectFilters,
  projectStatuses,
  type ProjectFilters,
} from "@/lib/project-filters";
import { Button } from "@/components/ui/button";
import { PageHeader, ExecutionBar, StatusBadge, BrandMark } from "@/components/app/ui-kit";
import { useBranding } from "@/lib/branding-store";
import { projects, total, executed, pct, formatDate } from "@/lib/demo-data";

export const Route = createFileRoute("/projects/")({
  validateSearch: (raw: SearchSchemaInput & Record<string, unknown>) => readProjectFilters(raw),
  head: () => ({
    meta: [
      { title: "Projects — UAT Portal" },
      {
        name: "description",
        content: "All UAT projects with status, progress, testers and open defects.",
      },
      { property: "og:title", content: "Projects — UAT Portal" },
      {
        property: "og:description",
        content: "All UAT projects with status, progress, testers and open defects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { getClient, clients } = useBranding();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const update = (next: Partial<ProjectFilters>) =>
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, ...next }),
      replace: true,
      resetScroll: false,
    });
  const matches = filterProjects(projects, clients, filters);
  const associatedClients = clients.filter((c) => projects.some((p) => p.clientId === c.id));
  const hasFilters = Boolean(filters.q || filters.status || filters.client);
  const clear = () => update({ q: "", status: "", client: "" });
  return (
    <>
      <PageHeader
        title="Projects"
        description={`${projects.length} UAT projects across your clients.`}
        actions={
          <Button disabled title="Project creation comes in a later step">
            <Plus /> New project
          </Button>
        }
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-72">
          <Search aria-hidden className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            aria-label="Search projects or clients"
            placeholder="Search projects or clients"
            className="pl-9"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
          />
        </div>
        <Select
          value={filters.client || "all"}
          onValueChange={(v) => update({ client: v === "all" ? "" : v })}
        >
          <SelectTrigger aria-label="Filter by client" className="w-full sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All clients</SelectItem>
            {associatedClients.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-1 sm:ml-auto" role="group" aria-label="Project view">
          <Button
            variant={filters.view === "cards" ? "secondary" : "ghost"}
            size="icon"
            title="Card View"
            aria-label="Card View"
            aria-pressed={filters.view === "cards"}
            onClick={() => update({ view: "cards" })}
          >
            <LayoutGrid />
          </Button>
          <Button
            variant={filters.view === "table" ? "secondary" : "ghost"}
            size="icon"
            title="Table View"
            aria-label="Table View"
            aria-pressed={filters.view === "table"}
            onClick={() => update({ view: "table" })}
          >
            <List />
          </Button>
        </div>
      </div>
      <div
        className="mb-4 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Project status"
      >
        <Button
          size="sm"
          variant={!filters.status ? "secondary" : "ghost"}
          aria-pressed={!filters.status}
          onClick={() => update({ status: "" })}
        >
          All
        </Button>
        {projectStatuses.map((status) => (
          <Button
            key={status}
            size="sm"
            variant={filters.status === status ? "secondary" : "ghost"}
            aria-pressed={filters.status === status}
            onClick={() => update({ status: filters.status === status ? "" : status })}
          >
            {status}
          </Button>
        ))}
      </div>
      <div className="mb-4 flex items-center justify-between gap-2">
        <p role="status" className="text-sm text-muted-foreground">
          {matches.length} matching {matches.length === 1 ? "project" : "projects"}
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clear}>
            Clear Filters
          </Button>
        )}
      </div>
      {matches.length === 0 ? (
        <div className="py-16 text-center">
          <FolderSearch className="mx-auto mb-3 size-8 text-muted-foreground" />
          <h2 className="font-semibold">No projects match your filters</h2>
          <Button variant="link" className="mt-2" onClick={clear}>
            Clear Filters
          </Button>
        </div>
      ) : filters.view === "table" ? (
        <div
          role="region"
          aria-label="Project table"
          tabIndex={0}
          className="overflow-x-auto rounded-lg border bg-card"
        >
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs text-muted-foreground">
              <tr>
                {[
                  "Project",
                  "Client",
                  "Status",
                  "Progress",
                  "Testers",
                  "Open defects",
                  "End date",
                ].map((label) => (
                  <th key={label} scope="col" className="px-4 py-3 font-medium">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matches.map((p) => (
                <tr key={p.id} className="border-b last:border-b-0 hover:bg-muted/30">
                  <td className="max-w-64 px-4 py-4">
                    <Link
                      to="/projects/$projectId"
                      params={{ projectId: p.id }}
                      className="font-semibold hover:text-primary"
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <ClientLine
                      name={getClient(p.clientId)?.name ?? p.client}
                      client={getClient(p.clientId)}
                    />
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="min-w-32 px-4 py-4">
                    <span className="tabular-nums">
                      {pct(executed(p.counts), total(p.counts))}%
                    </span>
                    <ExecutionBar counts={p.counts} className="mt-2" />
                  </td>
                  <td className="px-4 py-4 tabular-nums">{p.testers}</td>
                  <td className="px-4 py-4 tabular-nums">{p.openDefects}</td>
                  <td className="whitespace-nowrap px-4 py-4">{formatDate(p.endDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {matches.map((p) => {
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
                    <ClientLine
                      name={getClient(p.clientId)?.name ?? p.client}
                      client={getClient(p.clientId)}
                    />
                    <h2 className="mt-1 text-base font-semibold leading-snug group-hover:text-primary">
                      {p.name}
                    </h2>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <div className="mt-5 flex items-baseline justify-between text-sm">
                  <span className="text-muted-foreground">Executed</span>
                  <span className="font-semibold tabular-nums">
                    {progress}%{" "}
                    <span className="font-normal text-muted-foreground">of {total(p.counts)}</span>
                  </span>
                </div>
                <ExecutionBar counts={p.counts} className="mt-2" />
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t pt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Users className="size-3.5" />
                    {p.testers} testers
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Bug className="size-3.5" />
                    {p.openDefects} open defects
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="size-3.5" />
                    Ends {formatDate(p.endDate)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}

function ClientLine({
  name,
  client,
}: {
  name: string;
  client: ReturnType<ReturnType<typeof useBranding>["getClient"]>;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      {client && (
        <BrandMark
          name={client.name}
          initials={client.initials}
          logoUrl={client.logoUrl}
          color={client.primary}
          size="sm"
        />
      )}
      <span className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {name}
      </span>
    </div>
  );
}
