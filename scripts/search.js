#!/usr/bin/env node
/**
 * ruflo-perplexity: search.js
 * CLI wrapper for Perplexity Sonar API queries.
 * Usage: node search.js --query "..." [--model sonar] [--focus web] [--recency month] [--max-tokens 1024]
 */

import { parseArgs } from 'node:util';

const { values } = parseArgs({
  options: {
    query:      { type: 'string' },
    model:      { type: 'string', default: 'sonar' },
    focus:      { type: 'string', default: 'web' },
    recency:    { type: 'string' },
    'max-tokens': { type: 'string', default: '1024' },
    citations:  { type: 'boolean', default: false },
  },
});

if (!values.query) {
  console.error('Error: --query is required');
  process.exit(1);
}

const apiKey = process.env.PERPLEXITY_API_KEY;
if (!apiKey) {
  console.error('Error: PERPLEXITY_API_KEY environment variable not set');
  process.exit(1);
}

const body = {
  model: values.model,
  messages: [
    { role: 'system', content: 'Be precise and concise. Always cite sources.' },
    { role: 'user',   content: values.query },
  ],
  max_tokens: parseInt(values['max-tokens'], 10),
  search_recency_filter: values.recency ?? undefined,
  return_citations: true,
};

if (values.focus && values.focus !== 'web') {
  body.search_domain_filter = values.focus === 'academic'
    ? ['scholar.google.com', 'arxiv.org', 'pubmed.ncbi.nlm.nih.gov']
    : undefined;
}

try {
  const res = await fetch('https://api.perplexity.ai/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error(`Perplexity API error ${res.status}:`, err);
    process.exit(1);
  }

  const data = await res.json();
  const answer = data.choices?.[0]?.message?.content ?? '';
  const citations = data.citations ?? [];

  console.log('\n=== ANSWER ===\n');
  console.log(answer);

  if (values.citations && citations.length > 0) {
    console.log('\n=== CITATIONS ===');
    citations.forEach((c, i) => console.log(`[${i + 1}] ${c}`));
  }

  // Structured output for agent consumption
  process.stdout.write('\n__RESULT_JSON__\n');
  console.log(JSON.stringify({ answer, citations, model: values.model, tokens: data.usage }));
} catch (err) {
  console.error('Fatal:', err.message);
  process.exit(1);
}
