#!/usr/bin/env node
/**
 * ruflo-perplexity: health.js
 * Checks that PERPLEXITY_API_KEY is valid by running a minimal sonar query.
 */

const apiKey = process.env.PERPLEXITY_API_KEY;

if (!apiKey) {
  console.error('FAIL: PERPLEXITY_API_KEY not set');
  process.exit(1);
}

try {
  const res = await fetch('https://api.perplexity.ai/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'sonar',
      messages: [{ role: 'user', content: 'ping' }],
      max_tokens: 5,
    }),
  });

  if (res.ok) {
    console.log('OK: Perplexity API key is valid');
    process.exit(0);
  } else {
    const err = await res.text();
    console.error(`FAIL: API returned ${res.status} — ${err}`);
    process.exit(1);
  }
} catch (err) {
  console.error('FAIL:', err.message);
  process.exit(1);
}
