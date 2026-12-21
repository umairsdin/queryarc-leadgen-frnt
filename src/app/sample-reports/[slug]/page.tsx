import { notFound } from "next/navigation";
import SampleReportPage from "@/views/SampleReportPage";
import { buildMetadata } from "@/lib/metadata";
import { getRoute } from "@/lib/route-registry";
import { getSampleReport, sampleReports } from "@/lib/sample-reports";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sampleReports.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const sample = getSampleReport(slug);
  const route = getRoute("sampleReport");
  return buildMetadata(
    sample
      ? {
          ...route,
          index: true,
          title: `${sample.brand} AI Visibility Report (Sample) | QueryArc`,
          description: `Sample QueryArc audit for ${sample.brand}: answers from ChatGPT, Claude, Gemini, Perplexity, Grok, Google AI Overviews and Google AI Mode, with every cited source.`,
        }
      : route,
    `/sample-reports/${slug}/`,
  );
}

export default async function SampleReportRoute({ params }: Props) {
  const { slug } = await params;
  const sample = getSampleReport(slug);
  if (!sample) notFound();
  return <SampleReportPage sample={sample} />;
}
