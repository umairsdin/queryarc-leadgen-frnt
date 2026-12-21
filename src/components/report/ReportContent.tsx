import { CanonicalReport } from '@/types/report';
import MetricCardSection from '@/components/report/MetricCardSection';
import WhatThisMeansSection from '@/components/report/WhatThisMeansSection';
import ActionSectionBlock from '@/components/report/ActionSectionBlock';
import CitationsSection from '@/components/report/CitationsSection';
import ProofSection from '@/components/report/ProofSection';

interface Props {
  report: CanonicalReport;
  /** Link cited sources to their pages. Off for illustrative sample reports. */
  linkSources?: boolean;
}

/** The body of a finished report, shared by live reports and the website samples. */
export default function ReportContent({ report, linkSources = true }: Props) {
  const sec = report.sections;
  return (
    <>
      <MetricCardSection report={report} />

      {sec?.what_this_means !== false && report.narratives?.what_this_means && (
        <WhatThisMeansSection data={report.narratives.what_this_means} />
      )}

      {(sec?.primary_cta !== false || sec?.final_cta !== false) && report.narratives?.action_oriented && (
        <ActionSectionBlock action={report.narratives.action_oriented} />
      )}

      {sec?.proof_from_snapshot !== false && (
        <CitationsSection
          modelAnswers={report.data?.model_answers}
          brandName={report.input.brand_name}
          website={report.input.website}
        />
      )}

      {sec?.proof_from_snapshot !== false && (report.data?.questions || report.data?.model_answers) && (
        <ProofSection
          questions={report.data.questions}
          modelAnswers={report.data.model_answers}
          brandName={report.input.brand_name}
          linkSources={linkSources}
        />
      )}
    </>
  );
}
