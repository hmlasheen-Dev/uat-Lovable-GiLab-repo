import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Plus, FolderKanban, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  PageHeader,
  BrandMark,
  brandingSourceLabel,
  TextField as Field,
} from "@/components/app/ui-kit";
import { useBranding } from "@/lib/branding-store";
import { projects, initialsOf, resolveBranding } from "@/lib/demo-data";

export const Route = createFileRoute("/clients/")({
  head: () => ({
    meta: [
      { title: "Clients — UAT Portal" },
      {
        name: "description",
        content: "Client companies, their contacts, branding and UAT projects.",
      },
      { property: "og:title", content: "Clients — UAT Portal" },
      {
        property: "og:description",
        content: "Client companies, their contacts, branding and UAT projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClientsPage,
});

function ClientsPage() {
  const { clients, org } = useBranding();
  return (
    <>
      <PageHeader
        title="Clients"
        description={`${clients.length} client companies managed by ${org.name}.`}
        actions={<NewClientDialog />}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((c) => {
          const list = projects.filter((p) => p.clientId === c.id);
          const brand = resolveBranding(c, org);
          return (
            <Link
              key={c.id}
              to="/clients/$clientId"
              params={{ clientId: c.id }}
              className="group rounded-xl border bg-card p-5 shadow-card transition hover:border-primary/40"
            >
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                <BrandMark
                  name={c.name}
                  initials={c.initials}
                  logoUrl={c.logoUrl}
                  color={c.primary}
                />
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold group-hover:text-primary">
                    {c.name}
                  </h2>
                  <div className="truncate text-xs text-muted-foreground">{c.industry}</div>
                </div>
              </div>
              <div className="mt-4 space-y-1.5 text-sm">
                <div className="truncate">{c.contactName}</div>
                <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                  <Mail className="size-3.5 shrink-0" />
                  <span className="truncate">{c.contactEmail}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <FolderKanban className="size-3.5" />
                  {list.length} {list.length === 1 ? "project" : "projects"}
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: brand.primary }}
                  />
                  {brandingSourceLabel[brand.source]}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

function NewClientDialog() {
  const { saveClient, clients } = useBranding();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const base =
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "client";
    let id = base;
    let n = 2;
    while (clients.some((c) => c.id === id)) id = `${base}-${n++}`;
    saveClient({
      id,
      name: name.trim(),
      initials: initialsOf(name),
      industry: industry.trim(),
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      brandingEnabled: false,
      primary: "#3b3fb4",
      secondary: "#eef0fb",
    });
    setOpen(false);
    navigate({ to: "/clients/$clientId", params: { clientId: id } });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus /> New client
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New client</DialogTitle>
          <DialogDescription>
            Demo only: the client is kept until you reload the page.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <Field id="c-name" label="Company name" value={name} onChange={setName} required />
          <Field id="c-ind" label="Industry" value={industry} onChange={setIndustry} />
          <Field
            id="c-contact"
            label="Contact name"
            value={contactName}
            onChange={setContactName}
          />
          <Field
            id="c-email"
            label="Contact email"
            type="email"
            value={contactEmail}
            onChange={setContactEmail}
          />
          <Field
            id="c-phone"
            label="Contact phone"
            value={contactPhone}
            onChange={setContactPhone}
          />
          <DialogFooter>
            <Button type="submit" disabled={!name.trim()}>
              Create client
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
