/**
 * Full citation audits shown on the website as sample reports. Each one is a
 * real run with citations, Google AI Overviews and Google AI Mode turned on
 * (backend meta tier "full"), loaded live from GET /api/run/{run_id}.
 */
export type SampleReport = {
  slug: string;
  runId: string;
  brand: string;
  category: string;
};

export const sampleReports: SampleReport[] = [];

export const getSampleReport = (slug: string) => sampleReports.find((s) => s.slug === slug);

/** What a full audit covers, for the sample page intro. */
export const FULL_AUDIT_SOURCES = [
  'ChatGPT',
  'Claude',
  'Gemini',
  'Perplexity',
  'Grok',
  'Google AI Overviews',
  'Google AI Mode',
];
