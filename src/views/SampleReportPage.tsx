"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { fetchRun } from '@/lib/api';
import { CanonicalReport } from '@/types/report';
import { FULL_AUDIT_SOURCES, type SampleReport } from '@/lib/sample-reports';
import { getRoute } from '@/lib/route-registry';
import ReportHeader from '@/components/report/ReportHeader';
import ReportContent from '@/components/report/ReportContent';

export default function SampleReportPage({ sample }: { sample: SampleReport }) {
  const [report, setReport] = useState<CanonicalReport | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchRun(sample.runId)
      .then((r: CanonicalReport) => {
        if (cancelled) return;
        if (r?.readiness?.is_ready_for_render) setReport(r);
        else setFailed(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => { cancelled = true; };
  }, [sample.runId]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <ReportHeader report={report} />

        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-foreground">
            <span className="font-semibold">Sample full audit.</span>{' '}
            Every buyer question was put to {FULL_AUDIT_SOURCES.join(', ')}, with web search on, and each
            answer lists the sources it cited.{' '}
            <Link href="/sample-reports/" className="font-medium text-primary hover:underline">
              More samples
            </Link>
          </p>
        </div>

        {!report && !failed && (
          <div className="flex items-center justify-center gap-2 py-24 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading sample report…
          </div>
        )}
        {failed && (
          <p className="py-24 text-center text-sm text-muted-foreground">
            This sample report could not be loaded right now.
          </p>
        )}
        {report && <ReportContent report={report} />}

        <div className="mt-10 rounded-2xl p-6 text-center sm:p-8" style={{ backgroundImage: 'var(--gradient-primary)' }}>
          <h3 className="text-xl font-bold text-primary-foreground">See how your brand shows up</h3>
          <p className="mt-2 text-primary-foreground/75">
            Run the free snapshot for your company in under a minute.
          </p>
          <Link
            href={getRoute('aiVisibility').path}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-md transition hover:opacity-90"
          >
            Run my free AI visibility snapshot <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
