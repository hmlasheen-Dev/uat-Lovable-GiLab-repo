import { describe, it, expect } from "vitest";
import { getProjectTestCases, projects, testCases } from "@/lib/demo-data";

describe("project-specific test cases", () => {
  it("returns only cases belonging to the requested project", () => {
    for (const p of projects)
      for (const t of getProjectTestCases(p.id)) expect(t.projectId).toBe(p.id);
  });
  it("keeps the SAP invoice test on the SAP project only", () => {
    expect(getProjectTestCases("sap-finance-acme").map((t) => t.code)).toContain("P2P-012");
    expect(getProjectTestCases("hr-portal-meridian").map((t) => t.code)).not.toContain("P2P-012");
  });
  it("returns nothing (no fallback) for a project without cases", () => {
    expect(getProjectTestCases("wms-northstar")).toEqual([]);
  });
  it("every case points at an existing project", () => {
    for (const t of testCases) expect(projects.some((p) => p.id === t.projectId)).toBe(true);
  });
});
