import type { CitationSource, ModelAnswerGroup } from '@/types/report';

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return '';
  }
}

/**
 * The publisher's domain for a cited source. Google AI Overview references
 * arrive as google.com redirect links, so look inside the redirect for the
 * real target and fall back to the publisher name in the title.
 */
export function sourceDomain(url: string, title = ''): string {
  const host = hostOf(url);
  if (host === 'google.com') {
    try {
      const params = new URL(url).searchParams;
      const target = params.get('url') || params.get('q');
      const inner = target ? hostOf(target) : '';
      if (inner) return inner;
    } catch {
      /* fall through */
    }
    const publisher = title.split(' · ')[0]?.trim();
    if (publisher) return publisher;
  }
  return host || url;
}

export function sameSite(a: string, b: string): boolean {
  const norm = (v: string) => (hostOf(v.includes('://') ? v : `https://${v}`) || v).toLowerCase();
  const x = norm(a);
  const y = norm(b);
  return !!x && !!y && (x === y || x.endsWith(`.${y}`) || y.endsWith(`.${x}`));
}

export interface CitedDomain {
  domain: string;
  /** Answers that cited this domain at least once. */
  answers: number;
  /** Assistants (display labels) that cited it. */
  models: string[];
  example: CitationSource;
}

export function aggregateCitations(groups: ModelAnswerGroup[] | undefined): {
  domains: CitedDomain[];
  citedAnswers: number;
  totalSources: number;
} {
  const byDomain = new Map<string, CitedDomain>();
  let citedAnswers = 0;
  let totalSources = 0;
  for (const group of groups ?? []) {
    for (const answer of group.answers) {
      const sources = answer.evidence?.sources ?? [];
      if (sources.length === 0) continue;
      citedAnswers += 1;
      totalSources += sources.length;
      const seen = new Set<string>();
      for (const src of sources) {
        const domain = sourceDomain(src.url, src.title);
        if (seen.has(domain)) continue;
        seen.add(domain);
        const entry = byDomain.get(domain) ?? { domain, answers: 0, models: [], example: src };
        entry.answers += 1;
        if (!entry.models.includes(group.model)) entry.models.push(group.model);
        byDomain.set(domain, entry);
      }
    }
  }
  const domains = [...byDomain.values()].sort(
    (a, b) => b.answers - a.answers || b.models.length - a.models.length || a.domain.localeCompare(b.domain),
  );
  return { domains, citedAnswers, totalSources };
}
