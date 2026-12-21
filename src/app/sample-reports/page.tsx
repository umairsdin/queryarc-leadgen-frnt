import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { getRoute } from "@/lib/route-registry";
import { FULL_AUDIT_SOURCES, sampleReports } from "@/lib/sample-reports";
import QueryArcLogo from "@/components/shared/QueryArcLogo";

const route = getRoute("sampleReports");

export const metadata = buildMetadata(route);

export default function SampleReportsRoute() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Link href={getRoute("aiVisibility").path} className="mb-8 flex items-center gap-2.5">
          <QueryArcLogo />
          <span className="text-lg font-bold text-foreground">QueryArc</span>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{route.h1}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Real QueryArc audits across {FULL_AUDIT_SOURCES.join(", ")}. Each answer shows which brands it
          named and the sources it cited.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {sampleReports.map((s) => (
            <Link
              key={s.slug}
              href={`/sample-reports/${s.slug}/`}
              className="card-surface group p-6 transition hover:border-primary/30"
            >
              <p className="text-label">{s.category}</p>
              <h2 className="mt-2 text-xl font-bold text-foreground">{s.brand}</h2>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                View report <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
          {sampleReports.length === 0 && (
            <p className="text-sm text-muted-foreground">Sample reports are coming soon.</p>
          )}
        </div>

        <Link
          href={getRoute("aiVisibility").path}
          className="mt-10 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md transition hover:opacity-90"
        >
          Run my free AI visibility snapshot <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
