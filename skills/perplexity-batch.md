---
name: perplexity-batch
description: Run parallel Perplexity searches across multiple agents in a Ruflo swarm, aggregating cited results into a unified knowledge bundle.
---

## Overview
Use when a coordinator agent needs to fan out multiple search queries across a swarm and merge the results. Each sub-agent invokes `perplexity-search`; the coordinator merges via AgentDB.

## Inputs
- `queries` (required): Array of query strings.
- `model` (optional, default `sonar`)
- `concurrency` (optional, default 3): Max parallel API calls.
- `merge_strategy` (optional, default `union`): `union` | `consensus` | `ranked`

## Outputs
- `results`: Array of per-query `{ query, answer, citations }` objects.
- `merged_summary`: Coordinator-synthesised summary across all results.
- `total_tokens_used`: Aggregated token count.

## Swarm wiring
```yaml
coordinator:
  skill: perplexity-batch
  inputs:
    queries:
      - "Ruflo agent orchestration best practices"
      - "Perplexity Sonar API rate limits 2025"
      - "Multi-agent RAG pipeline patterns"
    concurrency: 3
    merge_strategy: consensus
```

## Notes
- Each sub-query result is written to AgentDB `perplexity-cache` before merging.
- Deduplication is hash-based on the query string.
- Deep-research model (`sonar-deep-research`) is not recommended for batch due to latency.
