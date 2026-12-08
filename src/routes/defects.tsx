import { createFileRoute } from "@tanstack/react-router";
import { ComingNext } from "@/components/app/ui-kit";

export const Route = createFileRoute("/defects")({
  head: () => ({
    meta: [
      { title: "Defects — UAT Portal" },
      { name: "description", content: "Review failures and track resolution." },
      { property: "og:title", content: "Defects — UAT Portal" },
      { property: "og:description", content: "Review failures and track resolution." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <ComingNext
      title="Defects"
      description="Review failures and track resolution."
      points={[
        "Failed executions with screenshot evidence",
        "Defect status workflow",
        "Resolution comments from the technical team",
      ]}
    />
  ),
});
