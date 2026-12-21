import { describe, expect, it } from 'vitest';
import { aggregateCitations, sameSite, sourceDomain } from '@/lib/citations';
import type { ModelAnswerGroup } from '@/types/report';

const answer = (sources: { url: string; title: string }[] | null) => ({
  question_id: 1,
  question: 'q',
  answer_text: 'a',
  status: 'completed',
  highlights: [],
  evidence: { search: sources !== null, sources },
});

describe('citations', () => {
  it('reads the real publisher out of Google redirect links', () => {
    expect(sourceDomain('https://www.google.com/url?url=https://www.g2.com/x')).toBe('g2.com');
    expect(sourceDomain('https://www.google.com/goto?abc', 'Chambers · Best firms')).toBe('Chambers');
    expect(sourceDomain('https://www.example.com/page')).toBe('example.com');
  });

  it('matches a site with or without scheme and www', () => {
    expect(sameSite('acme.com', 'https://www.acme.com/')).toBe(true);
    expect(sameSite('blog.acme.com', 'acme.com')).toBe(true);
    expect(sameSite('notacme.com', 'acme.com')).toBe(false);
  });

  it('counts each domain once per answer and records which assistants cited it', () => {
    const groups: ModelAnswerGroup[] = [
      {
        model_key: 'chatgpt', model: 'ChatGPT', status: 'completed', completed_count: 2,
        answers: [
          answer([
            { url: 'https://g2.com/a', title: 'A' },
            { url: 'https://g2.com/b', title: 'B' },
          ]),
          answer(null),
        ],
      },
      {
        model_key: 'google_ai_mode', model: 'Google AI Mode', status: 'completed', completed_count: 1,
        answers: [answer([{ url: 'https://g2.com/c', title: 'C' }, { url: 'https://acme.com', title: 'Acme' }])],
      },
    ];
    const { domains, citedAnswers, totalSources } = aggregateCitations(groups);
    expect(citedAnswers).toBe(2);
    expect(totalSources).toBe(4);
    expect(domains[0]).toMatchObject({ domain: 'g2.com', answers: 2, models: ['ChatGPT', 'Google AI Mode'] });
    expect(domains[1].domain).toBe('acme.com');
  });
});
