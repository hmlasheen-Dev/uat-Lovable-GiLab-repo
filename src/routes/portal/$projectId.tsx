import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check, X, Ban, ImagePlus, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/app/ui-kit";
import { useBranding } from "@/lib/branding-store";
import { getProject, getProjectTestCases, resolveBranding } from "@/lib/demo-data";

// Guest tester view: no sidebar, settings or branding controls are rendered here.
export const Route = createFileRoute("/portal/$projectId")({
  loader: ({ params }) => {
    const project = getProject(params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.project.name} — Testing` : "Tester portal";
    const d = "Run your assigned acceptance tests step by step.";
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { name: "robots", content: "noindex" },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="py-20 text-center text-sm text-muted-foreground">
      This testing link is not valid.
    </div>
  ),
  errorComponent: () => (
    <div className="py-20 text-center text-sm text-muted-foreground">
      This page couldn't be loaded.
    </div>
  ),
  component: TesterPortal,
});

function TesterPortal() {
  const { project } = Route.useLoaderData();
  const { getClient, org } = useBranding();
  const cases = getProjectTestCases(project.id);
  const brand = resolveBranding(getClient(project.clientId), org);

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: brand.secondary,
        ["--primary" as string]: brand.primary,
        ["--ring" as string]: brand.primary,
      }}
    >
      <header className="border-b bg-card">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4">
          <BrandMark
            name={brand.name}
            initials={brand.initials}
            logoUrl={brand.logoUrl}
            color={brand.primary}
          />
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{brand.name}</div>
            <div className="truncate text-xs text-muted-foreground">{project.name}</div>
          </div>
          <span className="ml-auto shrink-0 rounded-full border border-blocked/40 bg-blocked-soft px-2.5 py-0.5 text-xs font-medium text-blocked-foreground">
            Demo data
          </span>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-6">
        {cases.length === 0 ? (
          <div className="py-16 text-center">
            <ClipboardList className="mx-auto mb-4 size-8 text-muted-foreground" />
            <h1 className="text-xl font-semibold">{project.name}</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              No test cases have been added to this project yet.
            </p>
          </div>
        ) : (
          <>
            <div className="flex justify-between text-sm">
              <span className="font-medium">
                {cases.length} {cases.length === 1 ? "test case" : "test cases"}
              </span>
              <span className="text-muted-foreground">Not run</span>
            </div>
            {cases.map((testCase) => (
              <section key={testCase.id} className="rounded-xl border bg-card p-5 shadow-card">
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {testCase.code}
                </div>
                <h1 className="mt-1 text-xl font-semibold">{testCase.title}</h1>
                <h2 className="mt-5 text-sm font-semibold">What to do</h2>
                <ol className="mt-2 space-y-2 text-sm">
                  {testCase.steps.map((s, i) => (
                    <li key={s} className="flex gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{s}</span>
                    </li>
                  ))}
                </ol>
                <h2 className="mt-5 text-sm font-semibold">What should happen</h2>
                <p className="mt-1 text-sm text-muted-foreground">{testCase.expectedResult}</p>
                <div className="mt-5 rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                  <ImagePlus className="mx-auto size-5" />
                  <div className="mt-1">Screenshot upload comes in a later step</div>
                </div>
                <textarea
                  disabled
                  placeholder="Comments (coming in a later step)"
                  className="mt-3 h-20 w-full rounded-md border bg-muted/40 p-3 text-sm"
                />
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <Button
                    disabled
                    title="Recording results comes in a later step"
                    className="flex items-center justify-center gap-1.5 rounded-md bg-pass px-3 py-2.5 text-sm font-medium text-primary-foreground"
                  >
                    <Check className="size-4" />
                    Pass
                  </Button>
                  <Button
                    disabled
                    title="Recording results comes in a later step"
                    className="flex items-center justify-center gap-1.5 rounded-md bg-fail px-3 py-2.5 text-sm font-medium text-primary-foreground"
                  >
                    <X className="size-4" />
                    Fail
                  </Button>
                  <Button
                    disabled
                    title="Recording results comes in a later step"
                    className="flex items-center justify-center gap-1.5 rounded-md bg-blocked px-3 py-2.5 text-sm font-medium text-primary-foreground"
                  >
                    <Ban className="size-4" />
                    Blocked
                  </Button>
                </div>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Saving results is not available yet in this demo.
                </p>
              </section>
            ))}
          </>
        )}
      </main>
    </div>
  );
}
