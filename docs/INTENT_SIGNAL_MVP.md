# Intent + Signal — MVP
2026-12-11 · Development branch · Synthetic data only

**Hypothesis:** Capture knowledge for humans and AI from day one, rather than retrofit fragmented documentation.

```mermaid
flowchart TD
 Q[Product question] --> S[Signal: investigate]
 K[(Shared knowledge)] --> S
 S --> E[Evidence, relationships, gaps]
 E --> H[Human decision]
 H --> I[Intent: conversational capture]
 I --> K
```

## Knowledge model
```mermaid
flowchart TD
 D[Decision + why] --> A[Customer evidence]
 D --> B[PM interpretation]
 D --> C[Engineering or product constraint]
 B --> A
```

[Machine-readable record schema](../knowledge/schema.json) · [External sharing example](../knowledge/external-sharing.json)

| Principle | Behavior |
|---|---|
| Simple input | AI extracts structure; human confirms |
| Preserve why | Link decisions to supporting context |
| Flexible investigation | Decompose automatically; adapt to evidence; allow redirection |
| Grounded results | Cite sources, distinguish inference, expose gaps |
| Human authority | Signal informs; humans decide |

## MVP walkthrough
External lawyers need document review and commenting with low friction. Access is restricted to authorized recipients. No manual account creation is a PM judgment; email verification is an option, not a decision.

1. Capture context in Intent.
2. Ask Signal how to enable secure external sharing.
3. Inspect findings, constraints and unknowns.
4. Confirm a new decision in Intent.
5. Retrieve it in the next investigation.

## Delivery
- [x] Candidate schema and synthetic fixture committed; fixture passes store validation.
- [x] Shared browser-local persistence and record validation (8 in-memory adapter checks passed; browser not tested).
- [ ] Intent conversational extraction and confirmation (manual confirmation lab implemented; no AI yet).
- [ ] Signal embeddings, bounded LLM investigation, citation checks (retrieval lab and model adapter implemented; four mocked-vector checks passed; real model and browser unverified).
- [ ] Handoff and retrieval of newly captured decisions.
- [ ] Evaluate recall, citations, unsupported claims, latency and cost.

## Architecture decisions
| Decision | Why / trade-off |
|---|---|
| Shared store | Both products consume the same knowledge; browser localStorage for synthetic lab; backend TBD |
| Versioned references | Avoid duplicate context and preserve historical rationale; retrieval must resolve links |
| Separate record types | Preserve evidence vs interpretation vs constraint vs decision without exposing a form |
| Semantic search baseline | Find paraphrases; compare against existing lexical retrieval |
| Bounded follow-up retrieval | Adapt without unbounded agents |

## Boundaries
Existing demos remain unchanged: Intent uses localStorage and predefined questions; Signal uses lexical retrieval and scripted findings. No live LLM yet. Separate capture lab implements shared browser-local persistence; shared with the new Signal retrieval lab. Reuse UI where practical; code migration not decided. Employee suggestions, integrations, production auth and autonomous agents deferred. Never expose credentials in browser code or use confidential data. Before real data: authorization, tenancy, privacy, retention and audit.

## Development lab
[Capture lab](../intent/capture-lab.html) · [Store](../knowledge/store.js) · Run `node knowledge/tests.js`. Serve repository root over HTTP. Browser storage is origin-local, not multi-user or safe for confidential data. Manual capture is a temporary test harness; replace with conversational extraction. Eight storage checks executed against an in-memory adapter; browser UI not verified.

## Retrieval experiment
[Signal retrieval lab](../signal/retrieval-lab.html) uses Transformers.js 3.8.1 and Xenova/all-MiniLM-L6-v2 with browser WASM, mean pooling and normalized embeddings. First run downloads dependencies and weights; no paid API key. Direct matches use cosine similarity; linked records resolve exact historical revisions. Scores are not confidence. Keyword mode provides a baseline. Top 3 semantic matches are candidates even for unrelated queries; no calibrated relevance threshold yet. Four checks executed with mocked vectors: rank, link traversal, lexical miss and new record discovery. Actual model loading, browser integration and retrieval quality remain unverified. No LLM planning or synthesis yet. Run `node knowledge/retrieval-tests.js`.

## Acceptance
Use labeled fictional records. Test paraphrases, missing facts, conflicts, invalid citations, persistence and the full loop. No superiority claims until measured. Model/provider and budget remain open.
