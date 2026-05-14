---
name: perplexity-search
description: Ground agent responses in real-time web knowledge using Perplexity Sonar API. Returns cited, fact-checked answers for any natural-language query.
---

## Overview
Use this skill whenever an agent needs current, factual, or web-sourced information that may be beyond its training cutoff or requires source citations.

## Inputs
- `query` (required): Natural language question or search query.
- `model` (optional, default `sonar`): `sonar` | `sonar-pro` | `sonar-deep-research`
- `max_tokens` (optional, default 1024)
- `focus` (optional): `web` | `academic` | `news` | `writing`
- `recency_filter` (optional): `day` | `week` | `month` | `year`

## Outputs
- `answer`: Full text answer from Perplexity.
- `citations`: Array of `{ url, title, snippet }` objects.
- `model_used`: Which Sonar model was used.
- `tokens_used`: Input + output token count.

## Usage in an Agent
```yaml
skill: perplexity-search
inputs:
  query: "Latest advances in protein folding 2025"
  model: sonar-pro
  focus: academic
```

## CLI equivalent
```bash
node plugins/ruflo-perplexity/scripts/search.js \
  --query "Latest advances in protein folding 2025" \
  --model sonar-pro \
  --focus academic
```

## Notes
- API key must be in `PERPLEXITY_API_KEY` env var.
- Rate limits: Sonar = 50 RPM, Sonar-Pro = 20 RPM on base tier.
- Cache TTL in AgentDB is 1 hour by default to avoid redundant API calls across swarm agents.
