import { motion } from 'framer-motion';
import { Link2 } from 'lucide-react';
import type { ModelAnswerGroup } from '@/types/report';
import { aggregateCitations, sameSite } from '@/lib/citations';

interface Props {
  modelAnswers?: ModelAnswerGroup[];
  brandName: string;
  website?: string;
  limit?: number;
}

/** The domains AI answers leaned on, across every assistant that cited sources. */
export default function CitationsSection({ modelAnswers, brandName, website, limit = 8 }: Props) {
  const { domains, citedAnswers, totalSources } = aggregateCitations(modelAnswers);
  if (domains.length === 0) return null;

  const shown = domains.slice(0, limit);
  const max = shown[0]?.answers || 1;
  const own = website ? domains.find(d => sameSite(d.domain, website)) : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.4 }}
      className="card-surface mt-8 overflow-hidden"
    >
      <div className="border-b border-border px-6 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-metric-amber/10">
            <Link2 className="h-4.5 w-4.5 text-metric-amber" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Where AI answers get their information</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              {totalSources} cited sources across {citedAnswers} answers. These are the pages shaping what buyers are told.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <ul className="space-y-3.5">
          {shown.map(d => {
            const isOwn = !!website && sameSite(d.domain, website);
            return (
              <li key={d.domain}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate font-semibold text-foreground">
                    {d.domain}
                    {isOwn && (
                      <span className="ml-2 rounded bg-metric-green/15 px-1.5 py-0.5 text-[11px] font-medium text-metric-green">
                        your site
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {d.answers} answer{d.answers !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.round((d.answers / max) * 100)}%` }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className={`h-full rounded-full ${isOwn ? 'bg-metric-green' : 'bg-metric-amber'}`}
                  />
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground/80">Cited by {d.models.join(', ')}</p>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 rounded-xl bg-secondary border border-border px-4 py-3 text-sm text-muted-foreground">
          {own
            ? `${brandName}'s own site was cited in ${own.answers} answer${own.answers !== 1 ? 's' : ''}. The rest of the evidence comes from third-party pages, which is where competitors win or lose the recommendation.`
            : `None of these answers cited ${brandName}'s own site. AI assistants are building their recommendation from third-party pages instead.`}
        </p>
      </div>
    </motion.div>
  );
}
