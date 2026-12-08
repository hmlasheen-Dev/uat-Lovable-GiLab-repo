import { describe, expect, it } from "vitest";
import { clients, projects } from "@/lib/demo-data";
import { filterProjects, readProjectFilters } from "@/lib/project-filters";
const find = (raw: Record<string, unknown>) =>
  filterProjects(projects, clients, readProjectFilters(raw)).map((p) => p.id);
describe("project filters", () => {
  it("searches project names while typing, ignoring case and surrounding spaces", () =>
    expect(find({ q: " SAP " })).toEqual(["sap-finance-acme"]));
  it("searches the associated client name", () =>
    expect(find({ q: "brightway" })).toEqual(["salesforce-cpq-brightway"]));
  it.each([
    ["Planning", ["wms-northstar"]],
    ["In progress", ["sap-finance-acme", "hr-portal-meridian"]],
    ["Sign-off", ["salesforce-cpq-brightway"]],
    ["Closed", ["dynamics-crm-orion"]],
  ])("filters %s", (status, ids) => expect(find({ status })).toEqual(ids));
  it("filters by client identifier", () =>
    expect(find({ client: "meridian" })).toEqual(["hr-portal-meridian"]));
  it("combines all filters", () =>
    expect(find({ q: "finance", status: "In progress", client: "acme" })).toEqual([
      "sap-finance-acme",
    ]));
  it("returns no matches for conflicting filters", () =>
    expect(find({ q: "finance", client: "meridian" })).toEqual([]));
  it("clears filters to restore all five projects", () => expect(find({})).toHaveLength(5));
  it("uses identical results in both views", () =>
    expect(find({ q: "sap", view: "table" })).toEqual(find({ q: "sap", view: "cards" })));
  it("uses current client names, not legacy project text", () => {
    const renamed = clients.map((c) => (c.id === "acme" ? { ...c, name: "Renamed company" } : c));
    expect(
      filterProjects(projects, renamed, readProjectFilters({ q: "Renamed company" })).map(
        (p) => p.id,
      ),
    ).toEqual(["sap-finance-acme"]);
    expect(filterProjects(projects, renamed, readProjectFilters({ q: "Acme Logistics" }))).toEqual(
      [],
    );
  });
});
