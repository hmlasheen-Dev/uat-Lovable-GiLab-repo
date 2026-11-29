import { createFileRoute } from "@tanstack/react-router";
import { ComingNext } from "@/components/app/ui-kit";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Organization Settings — UAT Portal" },
      { name: "description", content: "Manage your organization, team and branding." },
      { property: "og:title", content: "Organization Settings — UAT Portal" },
      { property: "og:description", content: "Manage your organization, team and branding." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingNext title="Organization Settings" description="Manage your organization, team and branding." points={["Organization details", "Team members and permissions", "Logo and brand colours"]} />,
});
