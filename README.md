# ruflo-perplexity

> Ground your Ruflo multi-agent swarms in real-time, citation-backed web knowledge via [Perplexity AI](https://perplexity.ai).

## What it does

This plugin integrates the **Perplexity Sonar API** into [Ruflo](https://github.com/ruvnet/ruflo), enabling any agent in a swarm to perform live web searches and return answers with verified source citations. It prevents hallucinated URLs and gives agents access to information beyond their training cutoff.

## Installation

```bash
# From your Ruflo project root
npx -y @claude-flow/cli@latest plugin install https://github.com/ninadacads/ruflo-perplexity
```

Or clone directly:
```bash
git clone https://github.com/ninadacads/ruflo-perplexity plugins/ruflo-perplexity
```

## Setup

```bash
export PERPLEXITY_API_KEY=pplx-your-key-here
```

Get your API key at [perplexity.ai/settings/api](https://perplexity.ai/settings/api).

## Usage

### Slash command (in Claude / Ruflo)

```
/ruflo-perplexity search "Latest Ruflo release notes"
/ruflo-perplexity deep "Impact of LLM agents on software engineering 2025"
/ruflo-perplexity news "AI regulation" --recency week
/ruflo-perplexity academic "protein folding methods"
/ruflo-perplexity status
/ruflo-perplexity doctor
```

### As a skill in a Ruflo agent YAML

```yaml
skill: perplexity-search
inputs:
  query: "What changed in Claude 4?"
  model: sonar-pro
  focus: web
```

### CLI

```bash
node scripts/search.js --query "What is Ruflo?" --model sonar --citations
node scripts/health.js
bash scripts/smoke.sh
```

## Plugin structure

```
ruflo-perplexity/
├── .claude-plugin/
│   └── plugin.json          # Plugin manifest
├── agents/
│   └── perplexity-researcher.md  # Autonomous research sub-agent
├── commands/
│   └── ruflo-perplexity.md  # /ruflo-perplexity slash command
├── docs/
│   └── adr-0001-perplexity-integration.md
├── scripts/
│   ├── search.js            # Core Sonar API wrapper
│   ├── health.js            # API key validator
│   └── smoke.sh             # End-to-end smoke test
├── skills/
│   ├── perplexity-search.md # Single-query skill
│   └── perplexity-batch.md  # Swarm batch skill
└── README.md
```

## Available models

| Model | Best for |
|---|---|
| `sonar` | Fast general search, news |
| `sonar-pro` | Accurate research, academic |
| `sonar-deep-research` | Multi-step autonomous deep dives |

## License

MIT
