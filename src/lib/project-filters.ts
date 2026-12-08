import type { Client, Project } from "@/lib/demo-data";

export const projectStatuses = ["Planning", "In progress", "Sign-off", "Closed"] as const;
export interface ProjectFilters {
  q: string;
  status: string;
  client: string;
  view: "cards" | "table";
}
export function readProjectFilters(raw: Record<string, unknown>): ProjectFilters {
  return {
    q: typeof raw["q"] === "string" ? raw["q"] : "",
    status:
      typeof raw["status"] === "string" && projectStatuses.some((s) => s === raw["status"])
        ? raw["status"]
        : "",
    client: typeof raw["client"] === "string" ? raw["client"] : "",
    view: raw["view"] === "table" ? "table" : "cards",
  };
}
export function filterProjects(projects: Project[], clients: Client[], filters: ProjectFilters) {
  const query = filters.q.trim().toLocaleLowerCase();
  return projects.filter((p) => {
    const client = clients.find((c) => c.id === p.clientId);
    return (
      (!filters.status || p.status === filters.status) &&
      (!filters.client || p.clientId === filters.client) &&
      (!query ||
        p.name.toLocaleLowerCase().includes(query) ||
        (client?.name ?? "").toLocaleLowerCase().includes(query))
    );
  });
}
