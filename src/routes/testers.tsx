import { createFileRoute } from "@tanstack/react-router";
import { ComingNext } from "@/components/app/ui-kit";

export const Route = createFileRoute("/testers")({
  head: () => ({
    meta: [
      { title: "Testers — UAT Portal" },
      { name: "description", content: "Invite and track business testers." },
      { property: "og:title", content: "Testers — UAT Portal" },
      { property: "og:description", content: "Invite and track business testers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <ComingNext
      title="Testers"
      description="Invite and track business testers."
      points={[
        "Invite testers by secure link or account",
        "Simple one-test-at-a-time tester view",
        "Workload and activity per tester",
      ]}
    />
  ),
});
