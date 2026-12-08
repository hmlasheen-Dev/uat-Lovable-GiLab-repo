import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ExternalLink } from "lucide-react";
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
  StatusBadge,
  ExecutionBar,
  brandingSourceLabel,
} from "@/components/app/ui-kit";
import { useBranding } from "@/lib/branding-store";
import { projects, resolveBranding, initialsOf, type Client } from "@/lib/demo-data";

export const Route = createFileRoute("/clients/$clientId")({
  head: () => ({
    meta: [
      { title: "Client — UAT Portal" },
      { name: "description", content: "Client details, contacts, branding and UAT projects." },
      { property: "og:title", content: "Client — UAT Portal" },
      {
        property: "og:description",
        content: "Client details, contacts, branding and UAT projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClientDetail,
});

function ClientDetail() {
  const { clientId } = Route.useParams();
  const { getClient, saveClient, org } = useBranding();
  const saved = getClient(clientId);
  const [draft, setDraft] = useState<Client | undefined>(saved);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    setDraft(saved);
  }, [saved]);

  if (!saved || !draft) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-xl font-semibold">Client not found</h1>
        <Link to="/clients" className="mt-3 inline-block text-sm text-primary hover:underline">
          Back to clients
        </Link>
      </div>
    );
  }
  const set = <K extends keyof Client>(k: K, v: Client[K]) => {
    setDraft({ ...draft, [k]: v });
    setNotice("");
  };
  const brand = resolveBranding(draft, org);
  const list = projects.filter((p) => p.clientId === draft.id);
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  return (
    <>
      <Link
        to="/clients"
        className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" /> Clients
      </Link>
      <PageHeader
        eyebrow={
          <span className="flex items-center gap-2">
            <BrandMark
              name={saved.name}
              initials={saved.initials}
              logoUrl={saved.logoUrl}
              color={saved.primary}
              size="sm"
            />
            {saved.industry || "Client"}
          </span>
        }
        title={saved.name}
        description={`${list.length} UAT ${list.length === 1 ? "project" : "projects"} · Contact: ${saved.contactName || "—"}`}
        actions={
          <>
            {notice && <span className="self-center text-sm text-pass">{notice}</span>}
            <Button
              variant="outline"
              disabled={!dirty}
              onClick={() => {
                setDraft(saved);
                setNotice("");
              }}
            >
              Discard
            </Button>
            <Button
              disabled={!dirty || !draft.name.trim()}
              onClick={() => {
                saveClient(draft);
                setNotice("Saved for this session");
              }}
            >
              Save changes
            </Button>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Panel title="Client details">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                id="name"
                label="Company name"
                value={draft.name}
                onChange={(v) => setDraft({ ...draft, name: v, initials: initialsOf(v) })}
                required
              />
              <TextField
                id="industry"
                label="Industry"
                value={draft.industry}
                onChange={(v) => set("industry", v)}
              />
              <TextField
                id="contact"
                label="Contact name"
                value={draft.contactName}
                onChange={(v) => set("contactName", v)}
              />
              <TextField
                id="email"
                label="Contact email"
                type="email"
                value={draft.contactEmail}
                onChange={(v) => set("contactEmail", v)}
              />
              <TextField
                id="phone"
                label="Contact phone"
                value={draft.contactPhone}
                onChange={(v) => set("contactPhone", v)}
              />
            </div>
          </Panel>

          <Panel title="Client branding">
            <label className="flex items-start justify-between gap-4">
              <span className="min-w-0">
                <span className="block text-sm font-medium">
                  Use client branding in the tester portal
                </span>
                <span className="block text-xs text-muted-foreground">
                  When off, testers see{" "}
                  {org.configured ? `${org.name}'s branding` : "the UAT Portal default"}.
                </span>
              </span>
              <Switch
                checked={draft.brandingEnabled}
                onCheckedChange={(v) => set("brandingEnabled", v)}
                aria-label="Use client branding"
              />
            </label>
            <div className="mt-5 space-y-4">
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
                  onPick={(u) => set("logoUrl", u)}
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
                  onChange={(v) => set("primary", v)}
                />
                <ColorField
                  label="Secondary colour"
                  value={draft.secondary}
                  onChange={(v) => set("secondary", v)}
                />
              </div>
            </div>
          </Panel>

          <Panel title="Projects">
            {list.length === 0 ? (
              <p className="text-sm text-muted-foreground">No projects for this client yet.</p>
            ) : (
              <ul className="divide-y">
                {list.map((p) => (
                  <li
                    key={p.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <Link
                        to="/projects/$projectId"
                        params={{ projectId: p.id }}
                        className="block truncate text-sm font-medium hover:text-primary"
                      >
                        {p.name}
                      </Link>
                      <ExecutionBar counts={p.counts} className="mt-2 max-w-xs" />
                    </div>
                    <StatusBadge status={p.status} />
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <div className="space-y-3 lg:sticky lg:top-20 lg:self-start">
          <h2 className="text-sm font-semibold">Tester portal preview</h2>
          <PortalPreview brand={brand} sourceLabel={brandingSourceLabel[brand.source]} />
          {list[0] && (
            <Link
              to="/portal/$projectId"
              params={{ projectId: list[0].id }}
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Open tester portal <ExternalLink className="size-3.5" />
            </Link>
          )}
          <p className="text-xs text-muted-foreground">
            Order: client branding when on, otherwise organization branding, otherwise UAT Portal
            default.
          </p>
        </div>
      </div>
    </>
  );
}
