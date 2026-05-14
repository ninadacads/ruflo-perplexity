---
name: ruflo-perplexity
description: Perplexity AI search dispatcher -- search/deep/news/academic/status verbs backed by Perplexity Sonar API for grounded multi-agent retrieval
---

$ARGUMENTS
Perplexity AI search via Sonar API. Parse the verb from $ARGUMENTS.

Usage: /ruflo-perplexity <verb> [args]

Verbs:

1. **search `<query>` [--model sonar|sonar-pro] [--max-tokens <n>] [--citations]**
   Run a general web search using Perplexity Sonar.
   ```bash
   node plugins/ruflo-perplexity/scripts/search.js --query "QUERY" --model sonar
   ```
   Returns answer with inline citations. Store result in AgentDB `perplexity-cache` namespace.

2. **deep `<query>` [--focus web|academic|news]**
   Run a deep-research query using `sonar-deep-research` model for multi-step reasoning.
   ```bash
   node plugins/ruflo-perplexity/scripts/search.js --query "QUERY" --model sonar-deep-research --focus FOCUS
   ```
   Results are streamed; final answer is stored as an RVF knowledge container.

3. **news `<topic>` [--recency day|week|month]**
   Search recent news on a topic.
   ```bash
   node plugins/ruflo-perplexity/scripts/search.js --query "TOPIC" --model sonar --recency RECENCY
   ```

4. **academic `<query>`**
   Search academic / scholarly sources.
   ```bash
   node plugins/ruflo-perplexity/scripts/search.js --query "QUERY" --model sonar-pro --focus academic
   ```

5. **status**
   Check Perplexity API key validity and quota.
   ```bash
   node plugins/ruflo-perplexity/scripts/health.js
   ```

6. **doctor**
   Run the full plugin health check:
   ```bash
   bash plugins/ruflo-perplexity/scripts/smoke.sh
   ```

Notes:
- Requires `PERPLEXITY_API_KEY` set in environment or `.env`.
- Citation extraction is automatic; use `--citations` flag to print them separately.
- Results are persisted to AgentDB `perplexity-cache` namespace for deduplication across swarm agents.
- For bulk / batch queries across a swarm, use the `perplexity-batch` skill instead.
