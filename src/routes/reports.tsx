import { createFileRoute } from "@tanstack/react-router";
import { ComingNext } from "@/components/app/ui-kit";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — UAT Portal" },
      { name: "description", content: "Export UAT results for stakeholders." },
      { property: "og:title", content: "Reports — UAT Portal" },
      { property: "og:description", content: "Export UAT results for stakeholders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <ComingNext
      title="Reports"
      description="Export UAT results for stakeholders."
      points={["Execution summary by project and suite", "Defect report", "Sign-off report export"]}
    />
  ),
});
