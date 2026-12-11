# Intent + Signal — joint MVP architecture
Date: 2026-12-11 | Status: proposed architecture; not implemented or validated.

## Problem and hypothesis
Product teams struggle to make sense of scattered context when designing new capabilities. Instead of retrofitting fragmented documentation, explore how a greenfield team could capture knowledge for humans and AI from day one. Intent creates durable knowledge; Signal investigates it; new decisions enrich the same knowledge store.

## Agreed product principles
- Capture the why behind product and engineering decisions, with supporting context.
- Structured knowledge must not require structured human input. Conversational capture; ask only material follow-ups; human verifies extracted meaning.
- One natural question starts a Signal investigation. Query decomposition is automatic; evidence can change the plan; users can redirect without restarting.
- Show source provenance, distinguish evidence from inference, and disclose meaningful gaps and uncertainty. Do not imply completeness or invent confidence percentages.
- Keep one end-to-end workflow; complexity must earn its place.

## MVP scenario
Fictional product: customers want external lawyers to review and comment on shared documents with minimal friction. Access must be permissioned. Avoid manual account creation as a PM design judgment, not an explicit customer demand. Email verification is an option, not an approved decision.
1. Capture product and engineering context in Intent through conversation.
2. Ask Signal: Given our existing architecture, how could we enable secure external sharing with minimal friction?
3. Signal finds relevant knowledge, connects constraints and rationale, identifies conflicts and unknowns, and cites original records.
4. Return the investigation to Intent and capture a new human-approved decision with links to the evidence. A subsequent investigation can retrieve it.

## Proposed technical slice
One shared knowledge store with stable record identifiers. Retain original human input and source references. Proposed minimum record fields: id, type (evidence/interpretation/decision), text, source references, related record IDs, status, created/updated timestamps and revision. Decision records include rationale, or link to it. This is a candidate contract, not a mandatory user form; simplify after testing. Preserve distinctions between customer statements, PM judgments, engineering constraints and unapproved options.
Intent: conversational extraction into validated structured records; preview/confirm before saving. Do not invent missing facts.
Signal: LLM decomposes natural question into search queries; retrieve records via semantic embeddings; optionally expand explicit linked records; assemble bounded evidence context; LLM produces findings with record IDs, conflicts and unresolved questions. Permit a bounded follow-up retrieval if evidence reveals a gap. Validate cited IDs against retrieved sources. Expose original text. No automatic approval.
Start with one local durable store and one model adapter; specific database, embedding model and LLM provider remain open pending code review and cost/privacy constraints. Compare against existing keyword retrieval before adding hybrid ranking. No separate vector service or graph database required initially.

## Existing baseline
Intent is a static guided prototype with predefined questions and localStorage. Signal has real weighted keyword retrieval over fictional data and scripted analysis; it passes a versioned report to an isolated Intent view using same-origin localStorage. Neither has a live model, shared knowledge store, or tested enterprise access control. Existing layouts, source inspection, report handoff and tests are candidates for reuse. This baseline is based on repository documentation, not a fresh runtime audit.

## Build sequence and acceptance
1. Inspect existing code and tests; preserve current public demos while developing on a branch.
2. Define and validate a minimal shared record contract and synthetic external-sharing corpus with known supporting evidence, historical constraints and deliberately missing information.
3. Implement shared persistence and Intent conversational capture with human confirmation.
4. Implement actual embedding retrieval and a bounded LLM investigation with source validation; compare to lexical baseline.
5. Implement investigation-to-decision handoff and verify the newly saved decision is discoverable in Signal.
6. Test known questions, paraphrases, missing facts, conflicting evidence, invalid citations and reload persistence. Record retrieval recall against labeled evidence, citation accuracy, unsupported claims, latency and cost. No superiority claims without measured results.

## Deferred
Employee recommendations, live enterprise connectors, elaborate autonomous agents, automatic impact analysis, production auth/tenancy and deployment. Employee suggestions are a valuable future gap-resolution mechanism; a directory alone does not prove expertise. Use synthetic data only; do not expose model credentials in browser code. Before real data, implement authorization, privacy, retention and audit controls.

## Open decisions
Storage/runtime choice, model provider and cost budget; exact schema after sample records; how much prior context to retrieve for Intent follow-ups; UI migration strategy. No complete overhaul is approved or assumed necessary.
