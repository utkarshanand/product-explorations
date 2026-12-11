# Architecture — from question to decision

## 1. Intent creates knowledge
```mermaid
flowchart LR
 H[Human explains decision] --> C[Capture and confirm]
 C --> D[Decision + why]
 D --> K[(Shared store)]
```
Today: manual decision and rationale inputs with optional links. Target: conversational AI extraction and human confirmation; no mandatory schema-shaped form.

## 2. Knowledge is connected
```mermaid
flowchart TD
 D[No manual account creation] --> E[Customer need]
 D --> J[PM judgment]
 D --> C[Authorized recipients only]
 J --> E
```
[Schema](../knowledge/schema.json) · [Fictional example](../knowledge/external-sharing.json) · [Store](../knowledge/store.js)

Each reference identifies an exact revision. Reuse context without duplicating it or rewriting history. Storage is browser localStorage; not a production database.

## 3. Signal retrieves knowledge
```mermaid
flowchart TD
 Q[Outside counsel reviewing files without signing up] --> M[Embedding model]
 M --> V[Query vector]
 K[Knowledge records] --> N[Record vectors]
 V --> R[Cosine similarity ranking]
 N --> R
 R --> L[Resolve linked context]
 L --> E[Inspectable evidence]
 E -. Next .-> G[LLM synthesis]
```
An embedding is a list of numbers representing aspects of meaning. Semantic search compares those lists, so different words can match similar ideas. Cosine similarity measures directional alignment, not truth or confidence. The model is MiniLM via Transformers.js, intended to run in browser WASM; first use downloads weights. Keyword mode is the comparison baseline. Top three semantic candidates are returned even when weak; threshold calibration is pending. Record text and rationale are embedded; explicit links expand supporting context. [Retrieval code](../knowledge/retrieval.js).

## 4. RAG — orchestration implemented
```mermaid
flowchart LR
 Q[Question] --> P[Plan queries]
 P --> R[Retrieve]
 R --> A[Augment model input with evidence]
 A --> G[Generate grounded findings]
 G --> V[Validate citations and disclose gaps]
 V --> H[Human decision]
```
Retrieval finds information; augmentation supplies it to the model; generation interprets it. Implemented provider-independent orchestration: model proposes queries, original question always searched, up to four initial searches and one follow-up, deduplicated records, source-ID validation and unresolved status. A real model adapter and UI integration remain pending. Citation existence does not establish factual support. [Investigation engine](../knowledge/investigation.js). Provider and runtime remain open. Never put secret API keys in browser code. Actual live embeddings and LLM integration are not verified.
