import { createFileRoute } from "@tanstack/react-router";
import { ComingNext } from "@/components/app/ui-kit";

export const Route = createFileRoute("/test-cases")({
  head: () => ({
    meta: [
      { title: "Test Cases — UAT Portal" },
      { name: "description", content: "Build test suites and business-friendly test cases." },
      { property: "og:title", content: "Test Cases — UAT Portal" },
      {
        property: "og:description",
        content: "Build test suites and business-friendly test cases.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <ComingNext
      title="Test Cases"
      description="Build test suites and business-friendly test cases."
      points={[
        "Test suites and cases with plain-language steps and expected results",
        "Excel template import",
        "Assign cases to testers",
      ]}
    />
  ),
});
