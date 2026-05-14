# ADR-0001: Perplexity AI Integration Architecture

**Status:** Accepted  
**Date:** 2026-05-14

## Context
Ruflo multi-agent swarms operate primarily on Claude's parametric knowledge. For tasks requiring current events, real-time data, or source-cited research, agents need a live search capability without hallucinating URLs or facts.

## Decision
Integrate Perplexity Sonar API as a first-class Ruflo plugin (`ruflo-perplexity`). Agents invoke it via the `perplexity-search` skill. Results are cached in AgentDB under the `perplexity-cache` namespace to prevent duplicate API calls across swarm agents.

## Models
| Model | Use Case | RPM (base) |
|---|---|---|
| `sonar` | General search, news | 50 |
| `sonar-pro` | Deep research, academic | 20 |
| `sonar-deep-research` | Multi-step autonomous research | 5 |

## Consequences
- Adds a hard dependency on `PERPLEXITY_API_KEY`.
- Introduces network latency per query (~500ms–3s depending on model).
- Cache TTL of 1 hour reduces redundant calls in long-running swarms.
- Citation URLs are passed through verbatim from Perplexity — agents must not modify them.

## Verification
1. `bash scripts/smoke.sh` — passes without error
2. `node scripts/health.js` — returns `OK`
3. `/ruflo-perplexity search "test"` — returns cited answer
4. `/ruflo-perplexity status` — confirms API key valid
