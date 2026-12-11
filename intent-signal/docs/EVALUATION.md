# Evaluation
| Component | Evidence | Limitation |
|---|---|---|
| Shared store | 8 in-memory adapter checks passed | Browser persistence not tested |
| Retrieval | 4 mocked-vector checks passed | No live embedding benchmark |
| Capture lab | Implemented | Browser UI unverified; manual, not AI |
| Retrieval lab | Implemented | Browser/model loading unverified |
| RAG orchestration | 6 checks passed with mocked model and retrieval | No real LLM or handoff yet |

Commands: `node intent-signal/knowledge/tests.js`, `node intent-signal/knowledge/retrieval-tests.js`. Prior checks were executed against the same logic before relocation; relocated files have not been run.

Run `node intent-signal/knowledge/investigation-tests.js` for orchestration checks (query deduplication, follow-up, source aggregation, unresolved status, citation rejection, empty evidence). Next: verify model loading, browser persistence, new record discovery, paraphrases and irrelevant queries. Then evaluate actual RAG against labeled evidence: recall, valid citations, supported claims, meaningful gaps, latency and cost. Test external sharing; distinguish hypothetical email verification from approved decisions. Never claim measured improvement without results.
