# Intent + Signal
One system, two applications. Intent captures why; Signal investigates what we know.

**Start here:** [Current state](docs/CONTEXT.json) · [Visual architecture](docs/ARCHITECTURE.md) · [Decision rationale](docs/DECISIONS.md) · [Evaluation](docs/EVALUATION.md)

```mermaid
flowchart LR
 Q[Question] --> S[Signal]
 K[(Knowledge)] --> S
 S --> H[Human judgment]
 H --> I[Intent]
 I --> K
```

## Workspace
| Folder | Responsibility |
|---|---|
| apps/intent | Capture and confirm knowledge |
| apps/signal | Retrieve and investigate |
| knowledge | Shared schema, store, retrieval, fixture and tests |
| docs | Current context, technical explanation, rationale and evidence |

## Run locally
From repository root: `python3 -m http.server 8000`. Open `http://localhost:8000/intent-signal/apps/intent/capture-lab.html` or `http://localhost:8000/intent-signal/apps/signal/retrieval-lab.html` on the same origin. Synthetic data only. Run `node intent-signal/knowledge/tests.js` and `node intent-signal/knowledge/retrieval-tests.js`.

Original public demos remain at /intent/ and /signal/ for resume and portfolio compatibility; redundant development copies removed. Develop only here. Browser-local LLM integration is implemented but real inference remains unverified. See [context](docs/CONTEXT.json) before making changes.

Run additional checks: `node intent-signal/knowledge/investigation-tests.js` and `node intent-signal/knowledge/capture-tests.mjs`. First model use needs internet and WebGPU-compatible desktop browser. No paid API keys required.

Canonical development location: `main/intent-signal/`. The combined public landing page is `/intent-signal/`; legacy demos remain unchanged pending release validation. Previous preview URLs redirect to the canonical pages.
