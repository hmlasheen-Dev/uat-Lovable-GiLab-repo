import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  PageHeader,
  Panel,
  BrandMark,
  ColorField,
  PortalPreview,
  LogoPicker,
  TextField,
  brandingSourceLabel,
} from "@/components/app/ui-kit";
import { useBranding } from "@/lib/branding-store";
import { initialsOf, resolveBranding } from "@/lib/demo-data";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Organization Settings — UAT Portal" },
      { name: "description", content: "Manage your organization details and branding." },
      { property: "og:title", content: "Organization Settings — UAT Portal" },
      { property: "og:description", content: "Manage your organization details and branding." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { org, setOrg } = useBranding();
  const [draft, setDraft] = useState(org);
  const [notice, setNotice] = useState("");
  const dirty = JSON.stringify(draft) !== JSON.stringify(org);
  const brand = resolveBranding(undefined, draft);
  const upd = (p: Partial<typeof draft>) => {
    setDraft({ ...draft, ...p });
    setNotice("");
  };

  return (
    <>
      <PageHeader
        title="Organization Settings"
        description="Your consulting organization's details and default branding for client tester portals."
        actions={
          <>
            {notice && <span className="self-center text-sm text-pass">{notice}</span>}
            <Button variant="outline" disabled={!dirty} onClick={() => setDraft(org)}>
              Discard
            </Button>
            <Button
              disabled={!dirty || !draft.name.trim()}
              onClick={() => {
                setOrg(draft);
                setNotice("Saved for this session");
              }}
            >
              Save changes
            </Button>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Panel title="Organization branding">
          <div className="space-y-5">
            <TextField
              id="org-name"
              label="Organization name"
              value={draft.name}
              onChange={(v) => upd({ name: v, initials: initialsOf(v) })}
              required
            />
            <div className="flex items-center gap-3">
              <BrandMark
                name={draft.name}
                initials={draft.initials}
                logoUrl={draft.logoUrl}
                color={draft.primary}
                size="lg"
              />
              <LogoPicker
                hasLogo={!!draft.logoUrl}
                onPick={(u) => upd({ logoUrl: u })}
                onClear={() => {
                  const { logoUrl: _l, ...rest } = draft;
                  setDraft(rest);
                }}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <ColorField
                label="Primary colour"
                value={draft.primary}
                onChange={(v) => upd({ primary: v })}
                disabled={!draft.configured}
              />
              <ColorField
                label="Secondary colour"
                value={draft.secondary}
                onChange={(v) => upd({ secondary: v })}
                disabled={!draft.configured}
              />
            </div>
            <label className="flex items-start justify-between gap-4 border-t pt-4">
              <span className="min-w-0">
                <span className="block text-sm font-medium">
                  Use organization branding as the default
                </span>
                <span className="block text-xs text-muted-foreground">
                  Applies to clients without their own branding. When off, they see the UAT Portal
                  default.
                </span>
              </span>
              <Switch
                checked={draft.configured}
                onCheckedChange={(v) => upd({ configured: v })}
                aria-label="Use organization branding"
              />
            </label>
          </div>
        </Panel>
        <div className="space-y-3 lg:sticky lg:top-20 lg:self-start">
          <h2 className="text-sm font-semibold">Default tester portal preview</h2>
          <PortalPreview brand={brand} sourceLabel={brandingSourceLabel[brand.source]} />
          <p className="text-xs text-muted-foreground">
            Team members and permissions come in a later step. Changes here reset when the page is
            reloaded.
          </p>
        </div>
      </div>
    </>
  );
}
