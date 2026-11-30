import { describe, expect, it } from "vitest";
import { clients, defaultBranding, organizationBranding, resolveBranding } from "@/lib/demo-data";

const base = clients[0]!;
describe("branding inheritance", () => {
  it("uses client branding when enabled", () => {
    const b = resolveBranding({ ...base, brandingEnabled: true }, organizationBranding);
    expect(b.source).toBe("client");
    expect(b.primary).toBe(base.primary);
  });
  it("inherits organization branding when client branding is off", () => {
    const b = resolveBranding({ ...base, brandingEnabled: false }, organizationBranding);
    expect(b.source).toBe("organization");
    expect(b.name).toBe(organizationBranding.name);
  });
  it("falls back to UAT Portal default when neither is set", () => {
    const b = resolveBranding(undefined, { ...organizationBranding, configured: false });
    expect(b.source).toBe("default");
    expect(b.primary).toBe(defaultBranding.primary);
  });
});
