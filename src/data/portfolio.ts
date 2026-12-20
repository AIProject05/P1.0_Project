import type { PortfolioData, ProjectItem } from '../types/portfolio';

/**
 * Single source of truth for Châu Minh Lộc's AI Engineer portfolio.
 *
 * Asset & optional link placeholders (safe to edit anytime):
 * - profile.avatarUrl: '/avatar.jpg' (drop image into public/avatar.jpg; falls back to "CL")
 * - profile.shortCvUrl: '/Chau_Minh_Loc_AI_Engineer_CV.pdf' (drop PDF into public/)
 * - profile.expandedCvUrl: '' -> set to '/Chau_Minh_Loc_Expanded_CV.pdf' after placing PDF in public/
 * - profile.linkedinUrl: '' -> set to 'https://www.linkedin.com/in/...' to show icon
 * - profile.availability: '' -> set to 'Available immediately' or notice period
 * - project.media: add entries like { type: 'video', src: '/projects/r1-demo.mp4', alt: '...' }
 *   after placing .mp4 / .gif / .png / .webp files in public/projects/.
 *   When empty (or if a file fails to load), each card & drawer renders an inline SVG workflow preview.
 */

export const PROJECTS: ProjectItem[] = [
  // ---------------------------------------------------------------------------
  // Group B: MiTek Vietnam — End-to-End Conversational AI / RAG Pipeline (01–07)
  // ---------------------------------------------------------------------------
  {
    id: '01',
    number: 1,
    slug: 'project-01',
    code: 'Part A',
    pipelinePart: 'A',
    title: 'Knowledge Engineering & Document Ingestion',
    shortTitle: 'Ingestion & Indexing',
    group: 'mitek',
    groupLabel: 'MiTek RAG Pipeline',
    company: 'MiTek Vietnam Company Limited',
    period: 'Mar – Sep 2026',
    ownership: 'AI Engineer — Pipeline Module',
    summary:
      'Incremental ETL, OCR, versioning, ACL-aware parent-child chunking, and multi-index preparation across PDF, DOCX, HTML, tables, images, and database records.',
    objective:
      'Convert documents (PDF, DOCX, HTML, tables, images) and structured database records into versioned, access-aware retrieval records preserving source identity, layout hierarchy, and parent context so downstream generation can cite usable evidence.',
    badges: ['Incremental ETL/OCR', 'ACL-Aware Chunks', 'Vector + BM25 + Graph'],
    topics: ['RAG', 'Search/Retrieval', 'OCR/Vision'],
    contributions: [
      {
        title: 'Source integration',
        detail:
          'Handled PDF, DOCX, HTML, tables, images, and database content while preserving source identifiers and document metadata for origin traceability.',
      },
      {
        title: 'Incremental ETL & OCR',
        detail:
          'Built parsing, text extraction, and OCR stages for new or changed sources, retaining layout, tables, and structure for later chunking and retrieval.',
      },
      {
        title: 'Normalization & lifecycle',
        detail:
          'Implemented normalization, deduplication, and document versioning while carrying ACL visibility metadata into downstream indexed records.',
      },
      {
        title: 'Structure-aware chunking',
        detail:
          'Developed parent-child chunking preserving headings, hierarchy, and source positions so smaller retrieval units stay linked to full parent context.',
      },
      {
        title: 'Representation & index preparation',
        detail:
          'Prepared dense, sparse/BM25, visual multi-vector, and entity/relation graph index structures linked to source metadata and content versions.',
      },
    ],
    tradeoffs: [
      'Incremental processing avoids full re-ingestion on every edit, while versioned records keep retrieval aligned with the active visible document state.',
      'Parent-child chunking balances high-precision retrieval on compact units against preserving surrounding context needed for faithful answers.',
    ],
    results:
      'Supplied structured, versioned, and access-aware content to the RAG layer with traceable source positions and parent context ready for evidence selection.',
    workflow: [
      {
        step: '01',
        title: 'Extract',
        flow: 'Docs, images & DB → incremental parsing/OCR → structured units',
      },
      {
        step: '02',
        title: 'Prepare',
        flow: 'Normalize, dedupe & version + ACL metadata → parent-child chunks',
      },
      {
        step: '03',
        title: 'Index',
        flow: 'Vector, lexical/BM25, visual & graph indexes → retrieval-ready',
      },
    ],
    tech: [
      'Incremental ETL',
      'Document Parsing',
      'OCR',
      'Normalization',
      'Deduplication',
      'Versioning',
      'ACL Metadata',
      'Parent-Child Chunking',
      'BM25',
      'Visual Multi-Vector',
      'Graph Indexing',
    ],
    media: [],
    repoStatus: 'Proprietary work — architecture walkthrough on request',
  },
  {
    id: '02',
    number: 2,
    slug: 'project-02',
    code: 'Part B',
    pipelinePart: 'B',
    title: 'Conversation Runtime & Response Orchestration',
    shortTitle: 'Conversation Runtime',
    group: 'mitek',
    groupLabel: 'MiTek RAG Pipeline',
    company: 'MiTek Vietnam Company Limited',
    period: 'Mar – Sep 2026',
    ownership: 'AI Engineer — Pipeline Module',
    summary:
      'Online turn lifecycle connecting gateway guardrails, branch state, intent routing, token-budgeted context assembly, citation validation, outbox commits, and SSE/WS delivery.',
    objective:
      'Coordinate the end-to-end online request lifecycle linking user messages, conversation state, memory, retrieval, tools, validated generation, persistence, and real-time response delivery.',
    badges: ['Intent Routing', 'Outbox Commits', 'SSE / WebSocket'],
    topics: ['RAG', 'Memory', 'Agents/MCP', 'Full-Stack'],
    contributions: [
      {
        title: 'Request intake & guardrails',
        detail:
          'Handled messages, conversation IDs, and attachments behind API gateway input checks, auth/authorization, and rate-limit controls.',
      },
      {
        title: 'Conversation & branch state',
        detail:
          'Resolved user identity and conversation branches, persisted incoming turns and run IDs, and maintained recoverable working state per attempt.',
      },
      {
        title: 'Context & intent routing',
        detail:
          'Routed normal chat, knowledge questions, and action requests—including hybrid turns combining retrieval and tool execution.',
      },
      {
        title: 'Final context assembly',
        detail:
          'Merged system policy, history, selected memory, evidence/citations, and normalized tool outputs under a shared token budget.',
      },
      {
        title: 'Validation & delivery',
        detail:
          'Added model routing, retries, fallbacks, schema/citation checks, bounded repair or abstention, transactional outbox commits, and SSE/WebSocket delivery.',
      },
    ],
    tradeoffs: [
      'Committing messages alongside an outbox event decouples fast turn delivery from background memory updates while preserving consistent run records.',
      'Bounded repair and explicit abstention prevent infinite retry loops and unsupported claims when evidence falls short.',
    ],
    results:
      'Unified turn processing across conversation, evidence, and tools with recoverable request state, pre-delivery validation, and traceable run records.',
    workflow: [
      {
        step: '01',
        title: 'Admit & Resolve',
        flow: 'Guardrails → identity, branch & persisted request state',
      },
      {
        step: '02',
        title: 'Assemble & Generate',
        flow: 'Memory & intent routing → retrieval/tools → model call',
      },
      {
        step: '03',
        title: 'Check & Deliver',
        flow: 'Validate/repair → commit + outbox event → SSE/WS',
      },
    ],
    tech: [
      'API Gateways',
      'Conversation State',
      'Intent Routing',
      'Context Engineering',
      'Model Routing',
      'Token Budgets',
      'Citation Validation',
      'Outbox Events',
      'SSE',
      'WebSockets',
    ],
    media: [],
    repoStatus: 'Proprietary work — architecture walkthrough on request',
  },
  {
    id: '03',
    number: 3,
    slug: 'project-03',
    code: 'Part C',
    pipelinePart: 'C',
    title: 'Scoped Memory Retrieval & Context Selection',
    shortTitle: 'Scoped Memory Read',
    group: 'mitek',
    groupLabel: 'MiTek RAG Pipeline',
    company: 'MiTek Vietnam Company Limited',
    period: 'Mar – Sep 2026',
    ownership: 'AI Engineer — Pipeline Module',
    summary:
      'Memory-read coordinator combining recent thread state, rolling summaries, explicit profiles, and semantic long-term facts with strict tenant/user/branch isolation.',
    objective:
      'Build the memory-read path that supplies working context, rolling summaries, user preferences, and semantic long-term memory while enforcing tenant, user, conversation, and branch scope.',
    badges: ['Tenant/Branch Scope', 'Freshness Checks', 'Cache Invalidation'],
    topics: ['Memory', 'Search/Retrieval'],
    contributions: [
      {
        title: 'Scope-aware coordinator',
        detail:
          'Resolved permitted memory sources for each active request and enforced scope, freshness, and relevance filters prior to prompt inclusion.',
      },
      {
        title: 'Working state continuity',
        detail:
          'Loaded original recent messages, thread state, and tool checkpoints tied to the active conversation branch and execution attempt.',
      },
      {
        title: 'Rolling summaries & profiles',
        detail:
          'Combined compact conversation summaries and explicit user preferences alongside recent turns to preserve long-horizon continuity.',
      },
      {
        title: 'Long-term semantic retrieval',
        detail:
          'Queried stored facts and episodes with metadata filtering—supporting cross-conversation user recall or strict thread scoping as required.',
      },
      {
        title: 'Selection & update sync',
        detail:
          'Filtered out stale or conflicting items inside the token budget and coordinated cache invalidation with background memory writes.',
      },
    ],
    tradeoffs: [
      'Separating explicit profiles, rolling summaries, and recent verbatim turns avoids context blowup without losing exact recent details.',
      'Conflict and freshness filtering before generation reduces stale memory overriding current user instructions.',
    ],
    results:
      'Delivered a scoped memory-read path blending short-term state, summarized history, and durable facts with deterministic token budgeting.',
    workflow: [
      {
        step: '01',
        title: 'Resolve Scope',
        flow: 'Tenant/user & conversation/branch → permitted memory sources',
      },
      {
        step: '02',
        title: 'Retrieve',
        flow: 'Recent state + summary/profile + semantic facts/episodes',
      },
      {
        step: '03',
        title: 'Select',
        flow: 'Relevance, freshness & conflict checks → budgeted context',
      },
    ],
    tech: [
      'Conversation Memory',
      'Semantic Retrieval',
      'Metadata Filtering',
      'User Profiles',
      'Rolling Summaries',
      'Thread Checkpoints',
      'Token Budgets',
      'Cache Invalidation',
    ],
    media: [],
    repoStatus: 'Proprietary work — architecture walkthrough on request',
  },
  {
    id: '04',
    number: 4,
    slug: 'project-04',
    code: 'Part D',
    pipelinePart: 'D',
    title: 'Adaptive RAG Retrieval & Evidence Validation',
    shortTitle: 'Adaptive RAG',
    group: 'mitek',
    groupLabel: 'MiTek RAG Pipeline',
    company: 'MiTek Vietnam Company Limited',
    period: 'Mar – Sep 2026',
    ownership: 'AI Engineer — Pipeline Module',
    summary:
      'Query rewriting, multi-hop planning, parallel ACL-filtered hybrid/visual/graph search, RRF fusion, cross-encoder reranking, and bounded evidence sufficiency loops.',
    objective:
      'Design the evidence-retrieval path that plans searches, fuses multi-representation candidates, reranks passages, and verifies evidence sufficiency before generation.',
    badges: ['Multi-Hop Planning', 'RRF + Reranking', 'Evidence Gate'],
    topics: ['RAG', 'Search/Retrieval'],
    contributions: [
      {
        title: 'Query rewriting & planning',
        detail:
          'Resolved conversation references and rewrote queries for single-pass lookups as well as subquery/multi-hop retrieval plans.',
      },
      {
        title: 'Parallel ACL-filtered retrieval',
        detail:
          'Executed hybrid, visual, and graph searches in parallel under tenant, user, and document access filters.',
      },
      {
        title: 'Candidate fusion',
        detail:
          'Deduplicated overlapping hits and merged heterogeneous ranked lists via reciprocal rank fusion (RRF).',
      },
      {
        title: 'Second-stage reranking',
        detail:
          'Integrated cross-encoder/late-interaction reranking to re-score candidate passages directly against the active query.',
      },
      {
        title: 'Packing & adaptive loop',
        detail:
          'Packed selected chunks with source IDs, citations, and parent context; ran bounded follow-up retrieval or returned an explicit insufficient-evidence status.',
      },
    ],
    tradeoffs: [
      'Reciprocal rank fusion merges incompatible lexical/dense/graph score scales cheaply before paying cross-encoder latency on top candidates.',
      'Bounded follow-up loops recover missed multi-hop evidence without allowing unbounded latency or cost spikes.',
    ],
    results:
      'Connected query planning, multi-source search, reranking, and coverage checks to deliver traceable evidence bundles or explicit insufficiency signals.',
    workflow: [
      {
        step: '01',
        title: 'Plan',
        flow: 'Query + references → rewritten queries / multi-hop subqueries',
      },
      {
        step: '02',
        title: 'Retrieve & Rank',
        flow: 'Parallel indexes → dedupe / RRF → rerank → pack context',
      },
      {
        step: '03',
        title: 'Assess',
        flow: 'Coverage checks → bounded retry or explicit status',
      },
    ],
    tech: [
      'Query Rewriting',
      'Multi-Hop Retrieval',
      'Hybrid Search',
      'Visual & Graph Search',
      'ACL Filters',
      'Reciprocal Rank Fusion',
      'Cross-Encoders',
      'Late Interaction',
      'Citations',
    ],
    media: [],
    repoStatus: 'Proprietary work — architecture walkthrough on request',
  },
  {
    id: '05',
    number: 5,
    slug: 'project-05',
    code: 'Part E',
    pipelinePart: 'E',
    title: 'Agent Orchestration & Controlled Tool Execution',
    shortTitle: 'Agent & Tools',
    group: 'mitek',
    groupLabel: 'MiTek RAG Pipeline',
    company: 'MiTek Vietnam Company Limited',
    period: 'Mar – Sep 2026',
    ownership: 'AI Engineer — Pipeline Module',
    summary:
      'Permissioned action and live-data execution path bridging conversational turns to scoped MCP tools and internal APIs with approval gates, idempotency, and tracing.',
    objective:
      'Provide a controlled action and live-data execution path for turns requiring tools beyond document retrieval, returning normalized outputs into the shared response context.',
    badges: ['Scoped MCP', 'Approval Gates', 'Idempotency'],
    topics: ['Agents/MCP', 'RAG'],
    contributions: [
      {
        title: 'Intent-driven routing',
        detail:
          'Connected action-oriented conversation routes to a bounded tool orchestrator linked to active request and working state.',
      },
      {
        title: 'Bounded tool planning',
        detail:
          'Implemented tool selection and loop caps so intermediate outputs stay traceable and terminate predictably.',
      },
      {
        title: 'Policy, approvals & idempotency',
        detail:
          'Validated arguments prior to execution, enforced permission/approval gates, and applied idempotency controls for retryable operations.',
      },
      {
        title: 'MCP & internal API integrations',
        detail:
          'Connected scoped MCP servers and internal APIs using request-bound tenant/user credentials.',
      },
      {
        title: 'Normalization & controls',
        detail:
          'Normalized tool outputs into a uniform context schema under shared timeouts, budgets, cancellation, and trace IDs.',
      },
    ],
    tradeoffs: [
      'Validating arguments and enforcing approval gates outside the LLM keeps destructive or sensitive operations strictly policy-controlled.',
      'Uniform tool response schemas let downstream validation and citations treat live data alongside retrieved documents.',
    ],
    results:
      'Bridged conversational requests to scoped internal APIs and MCP tools inside the same governed lifecycle used for RAG answers.',
    workflow: [
      {
        step: '01',
        title: 'Plan',
        flow: 'Action intent → select tool & arguments → bounded plan',
      },
      {
        step: '02',
        title: 'Authorize & Invoke',
        flow: 'Policy, approval & idempotency → scoped MCP/API call',
      },
      {
        step: '03',
        title: 'Return Context',
        flow: 'Normalize output & status → final context → response',
      },
    ],
    tech: [
      'Agent Orchestration',
      'MCP',
      'Internal APIs',
      'Argument Validation',
      'Approval Gates',
      'Idempotency',
      'Scoped Credentials',
      'Execution Tracing',
    ],
    media: [],
    repoStatus: 'Proprietary work — architecture walkthrough on request',
  },
  {
    id: '06',
    number: 6,
    slug: 'project-06',
    code: 'Part F',
    pipelinePart: 'F',
    title: 'Asynchronous Memory Updates & Fact Persistence',
    shortTitle: 'Async Memory Write',
    group: 'mitek',
    groupLabel: 'MiTek RAG Pipeline',
    company: 'MiTek Vietnam Company Limited',
    period: 'Mar – Sep 2026',
    ownership: 'AI Engineer — Pipeline Module',
    summary:
      'Outbox-driven background worker extracting provenance-linked durable facts and updating rolling summaries and user profiles with versioning and cache refresh.',
    objective:
      'Implement the asynchronous memory-write path triggered by committed conversation events to update rolling summaries and durable user facts under retention and provenance rules.',
    badges: ['Outbox → Worker', 'Source Provenance', 'Versioned Facts'],
    topics: ['Memory', 'Docker/Ops'],
    contributions: [
      {
        title: 'Outbox-driven handoff',
        detail:
          'Triggered background memory workers from committed conversation outbox events so extraction operates strictly on persisted turns.',
      },
      {
        title: 'Retention & update policy',
        detail:
          'Applied privacy and retention constraints determining what interaction data may persist in long-term storage.',
      },
      {
        title: 'Rolling summaries & profiles',
        detail:
          'Updated compact rolling summaries and explicit user preferences separately from verbatim short-term message state.',
      },
      {
        title: 'Durable fact extraction',
        detail:
          'Extracted long-term facts and episodes preserving source message IDs for downstream auditability and deletion.',
      },
      {
        title: 'Validation & cache refresh',
        detail:
          'Ran deduplication, conflict, and freshness checks before versioning writes and invalidating stale read caches.',
      },
    ],
    tradeoffs: [
      'Moving summarization and fact extraction off the critical response path keeps chat latency predictable while preserving durability via outbox replay.',
      'Storing source message provenance enables targeted retraction and edit/forget propagation later.',
    ],
    results:
      'Delivered an asynchronous memory-write lifecycle linking committed turns to validated, versioned summaries and facts with cache coordination.',
    workflow: [
      {
        step: '01',
        title: 'Trigger',
        flow: 'Committed turn + outbox event → queue → async worker',
      },
      {
        step: '02',
        title: 'Update & Check',
        flow: 'Retention policy → summary/facts → dedupe & validate',
      },
      {
        step: '03',
        title: 'Persist',
        flow: 'Versioned summary/facts + provenance → refresh cache',
      },
    ],
    tech: [
      'Outbox Events',
      'Queues & Workers',
      'Rolling Summaries',
      'Profile Updates',
      'Fact Extraction',
      'Source Provenance',
      'Conflict Checks',
      'Versioning',
      'Cache Invalidation',
    ],
    media: [],
    repoStatus: 'Proprietary work — architecture walkthrough on request',
  },
  {
    id: '07',
    number: 7,
    slug: 'project-07',
    code: 'Part G',
    pipelinePart: 'G',
    title: 'AI Runtime Reliability & Production Controls',
    shortTitle: 'Reliability & Controls',
    group: 'mitek',
    groupLabel: 'MiTek RAG Pipeline',
    company: 'MiTek Vietnam Company Limited',
    period: 'Mar – Sep 2026',
    ownership: 'AI Engineer — Pipeline Module',
    summary:
      'Cross-cutting security, tenant isolation, scope/version-aware caching, execution/token budgets, retries, end-to-end tracing, and data/memory lifecycle controls.',
    objective:
      'Enforce shared operational controls across ingestion, retrieval, runtime, memory, and tools so every stage obeys uniform access isolation, reliability, observability, and lifecycle policies.',
    badges: ['Tenant Isolation', 'Token Budgets', 'Trace IDs & Lifecycle'],
    topics: ['Docker/Ops', 'Memory', 'RAG'],
    contributions: [
      {
        title: 'Security & access isolation',
        detail:
          'Enforced auth/authorization, tenant/user scoping, ACL filters, and prompt/tool guardrails across retrieval, memory, and tool paths.',
      },
      {
        title: 'Scope/version-aware caching & budgets',
        detail:
          'Keyed caches by scope and data version to prevent cross-tenant leakage, paired with shared execution and token budgets.',
      },
      {
        title: 'Failure handling',
        detail:
          'Applied unified timeouts, retries, cancellation, and queue policies with persisted state for recovery and controlled fallback.',
      },
      {
        title: 'End-to-end observability',
        detail:
          'Propagated trace IDs across retrieval, models, and tools to inspect groundedness signals, latency, execution status, and cost.',
      },
      {
        title: 'Data & memory lifecycle',
        detail:
          'Coordinated versioning, deletion, reindexing, retention, and user edit/forget controls with downstream indexes and caches.',
      },
    ],
    tradeoffs: [
      'Version- and scope-keyed caches sacrifice a small hit-rate margin to guarantee permission changes and document updates never serve stale restricted data.',
      'Centralizing budgets and trace IDs adds upfront plumbing but makes cost regressions and groundedness failures directly diagnosable.',
    ],
    results:
      'Unified access boundaries, bounded execution, traceability, and retention/deletion controls across all seven modules of the RAG platform.',
    workflow: [
      {
        step: '01',
        title: 'Authorize & Bound',
        flow: 'Permissions → scope-aware cache → execution/token budgets',
      },
      {
        step: '02',
        title: 'Execute & Observe',
        flow: 'Timeouts, retries & cancellation → end-to-end traces',
      },
      {
        step: '03',
        title: 'Maintain Lifecycle',
        flow: 'Feedback signals → retention, deletion & reindexing',
      },
    ],
    tech: [
      'Tenant Isolation',
      'ACLs',
      'Guardrails',
      'Scope-Aware Caches',
      'Execution Budgets',
      'Retries & Timeouts',
      'Cancellation',
      'Trace IDs',
      'Cost/Latency Signals',
      'Data Lifecycle',
    ],
    media: [],
    repoStatus: 'Proprietary work — architecture walkthrough on request',
  },

  // ---------------------------------------------------------------------------
  // Group A: Flagship Independent Projects (08–11) — Featured 2×2
  // ---------------------------------------------------------------------------
  {
    id: '08',
    number: 8,
    slug: 'project-08',
    code: 'R1.0_Project',
    title: 'Evidence-based Telegram RAG Assistant',
    group: 'independent',
    groupLabel: 'Independent Flagship',
    company: 'Independent AI Application',
    period: 'Solo Production Build',
    ownership: 'Solo Builder',
    featured: true,
    summary:
      'English Telegram assistant for Yu-Gi-Oh! rules and documents using a LangGraph workflow, pgvector + FTS hybrid retrieval, citation auditing, and two-service Render cron sync.',
    objective:
      'Build an English-language Telegram assistant for Yu-Gi-Oh! rules, card interactions, and document questions combining a versioned knowledge corpus, scoped memory, and bounded public research—explicitly separating verified evidence from unverified model suggestions.',
    badges: ['Hybrid RAG', 'LangGraph', '2-Service Render Cron'],
    topics: ['RAG', 'Memory', 'Search/Retrieval', 'Docker/Ops'],
    contributions: [
      {
        title: 'LangGraph retrieval & orchestration',
        detail:
          'Implemented interpretation, retrieval, bounded public research, assessment, generation, validation, and repair nodes fusing exact-name/alias matching, structured records, PostgreSQL FTS, and pgvector (768d) candidates with RRF and reranking.',
      },
      {
        title: 'Staged Docling ingestion',
        detail:
          'Built PDF, DOCX, HTML, and tabular extraction pipelines (with Docling) preserving source/page/section locators and staging document versions so published snapshots remain live until replacement succeeds.',
      },
      {
        title: 'Grounded answers & audit fallbacks',
        detail:
          'Added citation/quotation checks, requested-part coverage checks, applicability filters, and explicit fallback routing (`gemini-4-hydrogen` → `gemini-3.5-flash-lite`) when evidence or provider quotas fall short.',
      },
      {
        title: 'Scoped memory isolation',
        detail:
          'Stored private facts, preferences, formats, and history by user/chat/topic scope with reset/forget controls—explicitly preventing memory or ratings from being treated as factual corpus evidence.',
      },
      {
        title: 'Durable execution & split hosting',
        detail:
          'Added durable admission, deduplication, renewable leases, cancellation, resumable multipart replies, answer/embedding caches, and a two-service Render topology separating the web webhook host from the twice-hourly (`17,47 * * * *`) ingestion cron.',
      },
    ],
    tradeoffs: [
      'Splitting web serving (free tier) from heavy Docling extraction (cron `2c-4g`, UTC minutes 17 & 47) isolates memory spikes and prevents ingestion from degrading live Q&A latency.',
      'Shared database quota reservations and strict embedding dimensions (768d) protect upstream API ceilings, requiring explicit migration/reindex plans before swapping embedding models.',
      'Alembic migrations (`rag_0001`–`rag_0004`) run explicitly rather than on startup to prevent accidental schema changes during restarts.',
    ],
    results:
      'Delivered an evidence-first RAG assistant with traceable citations, atomic corpus version swaps, scoped user memory, backup/restore utilities, and separated webhook/cron deployment configuration.',
    workflow: [
      {
        step: '01',
        title: 'Ingest',
        flow: 'Drive/local → Docling extraction → staged version activation',
      },
      {
        step: '02',
        title: 'Answer',
        flow: 'Scoped context → hybrid search/research → validate & repair',
      },
      {
        step: '03',
        title: 'Deliver',
        flow: 'Commit evidence → multipart reply → diagnostics & feedback',
      },
    ],
    tech: [
      'Python 3.12',
      'FastAPI',
      'LangGraph',
      'aiogram',
      'gemini-4-hydrogen',
      'gemini-3.5-flash-lite',
      'gemini-embedding-001 (768d)',
      'PostgreSQL',
      'pgvector',
      'SQLAlchemy / Psycopg',
      'Supabase',
      'Docling',
      'Google Drive',
      'Alembic',
      'Render',
    ],
    // Example when adding demo media:
    // media: [{ type: 'video', src: '/projects/r1-demo.mp4', alt: 'Evidence-based RAG assistant answering a rule question' }],
    media: [],
    repoStatus: 'Private repo — walkthrough on request',
  },
  {
    id: '09',
    number: 9,
    slug: 'project-09',
    code: 'Y1.0_Project',
    title: 'AI-assisted Inventory & Card Recognition Bot',
    group: 'independent',
    groupLabel: 'Independent Flagship',
    company: 'Independent Automation Application',
    period: 'Solo Production Build',
    ownership: 'Solo Builder',
    featured: true,
    summary:
      'Telegram operations bot for a Japanese OCG card shop pairing Gemini vision recognition with Yuyutei lookup, idempotent DB writes, 7×7 PNG grids (2240×3000), and daily backups.',
    objective:
      'Automate card-shop operations via Telegram—combining Gemini vision identification with exact catalogue verification, Yuyutei price references, owner-gated stock mutations, automated 7×7 inventory grids, valuation reports, and scheduled backups.',
    badges: ['Gemini Vision', '7×7 Auto Grids', 'Idempotent Writes'],
    topics: ['OCR/Vision', 'Agents/MCP', 'Docker/Ops'],
    contributions: [
      {
        title: 'Multimodal verification & review',
        detail:
          'Integrated Gemini image recognition preserving exact printings, variants, and original titles (Unicode/width/dash normalization) with owner review before committing mutations.',
      },
      {
        title: 'Separated stock & reference pricing',
        detail:
          'Kept reference-site (Yuyutei) retail availability strictly distinct from shop quantity, with owner-only authorization for imports, sales, reports, and photo operations.',
      },
      {
        title: 'Idempotent DB writes',
        detail:
          'Used stable operation keys, payload fingerprints, leases, and decoupled photo linkage so retries or duplicate Telegram webhook deliveries never replay an import.',
      },
      {
        title: 'Automated 7×7 grids & CSV uploads',
        detail:
          'Rendered 2240×3000 PNG grids at 49 cards/page (e.g., 958 rows → 20 PNGs, final page 27 cards) and parsed uploaded CSVs across UTF-8, UTF-16/32, Shift-JIS, and legacy encodings.',
      },
      {
        title: 'Resilient archival & backups',
        detail:
          'Ran a durable Drive attachment archival queue, daily complete CSV/SQL/JSON backups (500-row API batches merged per run), checkpointed grid publication, and throttled Render logging.',
      },
    ],
    tradeoffs: [
      'Separating photo linkage from stock transaction keys ensures Gemini or network retries cannot double-import inventory.',
      'Checkpointed grid publication overwrites owned files and deletes surplus pages only after the complete replacement set verifies—preventing half-updated Drive folders.',
      'Throttling repetitive worker warnings (5-minute window with `suppressed_repeats` counts) keeps Render logs readable without hiding actionable errors.',
    ],
    results:
      'Delivered an end-to-end shop automation bot unifying multimodal card identification, audited stock operations, dynamic 7×7 marketing grids, valuation reports, and complete multi-format backups.',
    workflow: [
      {
        step: '01',
        title: 'Identify & Verify',
        flow: 'Text/photo → Gemini/parser → catalogue match → owner review',
      },
      {
        step: '02',
        title: 'Apply Action',
        flow: 'Authorized request → idempotent DB write → stock / report',
      },
      {
        step: '03',
        title: 'Maintain Outputs',
        flow: 'Checkpointed grid/backup jobs → Google Drive publish',
      },
    ],
    tech: [
      'Python 3.12',
      'FastAPI',
      'aiogram',
      'Gemini Vision',
      'Supabase / PostgREST',
      'MCP',
      'BeautifulSoup4',
      'Pillow',
      'SQLite Usage Caches',
      'Google Drive OAuth',
      'Render',
      'GitHub CI',
    ],
    media: [],
    repoStatus: 'Private repo — walkthrough on request',
  },
  {
    id: '10',
    number: 10,
    slug: 'project-10',
    code: 'W1.0_Project',
    title: 'Chow05 Shop Website',
    group: 'independent',
    groupLabel: 'Independent Flagship',
    company: 'Customer-Facing Production Site',
    period: 'Live Production',
    ownership: 'Solo Builder',
    featured: true,
    summary:
      'Responsive live catalogue at chow05.click for JP, EN, and AE Yu-Gi-Oh! editions featuring Web Worker deterministic search, 5s ETag polling, and dynamic Drive photo lookup.',
    objective:
      'Deliver a fast, dark-themed customer storefront for JP, EN, and AE Yu-Gi-Oh! editions displaying actual shop quantities, deterministic search/filters, and eligible guide prices—bridging private Supabase and Google Drive sources safely to the browser.',
    badges: ['Live Production', '3 Editions (JP/EN/AE)', 'Web Worker Search'],
    topics: ['Full-Stack', 'Search/Retrieval'],
    contributions: [
      {
        title: 'Web Worker deterministic search',
        detail:
          'Implemented submitted-query matching (whole-word EN ignoring Unicode width, JP substring, exact/prefix card codes), filtering, sorting, and 40/page pagination inside a browser Web Worker with main-thread fallback.',
      },
      {
        title: 'Live multi-edition inventory polling',
        detail:
          'Connected three separate edition Supabase projects behind server APIs with 5-second background polling, conditional ETags, and last-known-state fallback during transient outages.',
      },
      {
        title: 'Dynamic Drive photo delivery',
        detail:
          'Resolved edition-specific Drive images via private lookup indexes, metadata revisions, versioned URLs, and 5s→60s retry backoff so new or replaced photos appear without rebuilds.',
      },
      {
        title: 'Strict server-side secret isolation',
        detail:
          'Kept all source credentials and lookup references server-side inside Vercel functions (`.runtime/`), isolating insert-only search analytics inside a separate Supabase project.',
      },
      {
        title: 'Accessible UX & release checks',
        detail:
          'Built accessible dialogs, keyboard focus handling, shareable query links, security/cache headers, staged builds, and public-output scanning deployed on Vercel.',
      },
    ],
    tradeoffs: [
      'Running search only on explicit submit (Search / Enter) keeps results predictable while typing and guarantees analytics only record intentional customer queries.',
      'Reusing static build photos while Drive metadata revisions match cuts serverless bandwidth, yet automatically upgrades to `/api/card-image` whenever photos change.',
    ],
    results:
      'Shipped live at chow05.click serving JP, EN, and AE editions with near-real-time quantity/image updates, deterministic client search, and strict credential isolation.',
    workflow: [
      {
        step: '01',
        title: 'Prepare',
        flow: 'Private inventory & Drive → validated records → image index',
      },
      {
        step: '02',
        title: 'Browse',
        flow: 'Search/filter → Web Worker → accessible catalogue UI',
      },
      {
        step: '03',
        title: 'Refresh',
        flow: '5s API polling + ETags → validated deltas → live UI',
      },
    ],
    tech: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS 4',
      'Web Workers',
      'Vercel Serverless Functions',
      'Supabase / PostgreSQL',
      'Google Drive OAuth',
    ],
    media: [],
    repoStatus: 'Private repo — walkthrough on request',
    links: {
      liveUrl: 'https://www.chow05.click/',
      liveLabel: 'chow05.click',
    },
  },
  {
    id: '11',
    number: 11,
    slug: 'project-11',
    code: 'V1.0_Project',
    title: 'AI-Powered Video Content Generation Platform',
    group: 'independent',
    groupLabel: 'Independent Flagship',
    company: 'Independent Platform Build',
    period: 'Solo Build',
    ownership: 'Solo Builder',
    featured: true,
    summary:
      'Dockerized FastAPI backend turning Vietnamese text and reference images into CapCut-ready ZIP asset packs with 5-stage DB checkpoints, SSE streaming, and 409 double-billing protection.',
    objective:
      'Turn Vietnamese text and optional character reference images into organized short-video asset packs—script, voice-over MP3, cleaned SRT subtitles, AI scenes, and ZIP with `manifest.json` ready for CapCut editing and publishing.',
    badges: ['5-Stage Checkpoints', '0 Duplicate TTS Billing (409)', 'SSE Live Stream'],
    topics: ['Full-Stack', 'Docker/Ops', 'OCR/Vision'],
    contributions: [
      {
        title: '5-stage FIFO queue & checkpointing',
        detail:
          'Built sequential `script` → `speech` → `image_prompts` → `images` → `package` execution committing DB checkpoints after every stage for exact crash/restart resume.',
      },
      {
        title: 'Real-time SSE + polling fallback',
        detail:
          'Streamed structured stage events (`snapshot`, `stage_started`, `voice_ready`, `job_waiting_tts`, `job_done`) over Server-Sent Events with graceful polling fallback.',
      },
      {
        title: 'Billing-safe & visual consistency rules',
        detail:
          'Blocked auto-retry on ambiguous TTS timeouts (`409`) to prevent double-billing, parked jobs in `waiting_tts` on credit exhaustion preserving scripts, and pinned one image provider per stage to avoid mixed visual styles.',
      },
      {
        title: 'Security & prompt-injection guard',
        detail:
          'Wrapped untrusted input inside `<<<USER_DATA>>>`, kept system prompts server-side, enforced fail-closed `X-API-Key` auth on provider/file endpoints, and cleaned expired artifacts via TTL jobs.',
      },
      {
        title: 'Docker & CI/CD packaging',
        detail:
          'Containerized as a non-root (`uid 1000`) Python 3.12 runtime with health checks, bounded log rotation, `stop_grace_period`, and GitHub Actions CI/CD (pytest, black, static deploy).',
      },
    ],
    tradeoffs: [
      'Running `--workers 1` intentionally keeps the in-process FIFO queue, semaphore, and SSE bus coherent without extra broker overhead; horizontal scaling is explicitly documented as requiring Redis-backed queues/pub-sub.',
      'Skipping automatic provider fallback on safety blocks or ambiguous TTS timeouts prioritizes user cost safety and predictable failure messages over blind retries.',
    ],
    results:
      'Delivered a containerized video-asset platform producing resumable CapCut-ready ZIP bundles (`images/`, `audio/`, `subtitles/`, `manifest.json`) supporting real short-form video output.',
    workflow: [
      {
        step: '01',
        title: 'Plan',
        flow: 'Text + ref image → Gemini script → scene prompts',
      },
      {
        step: '02',
        title: 'Generate',
        flow: 'Pinned images + ElevenLabs TTS → cleaned SRT',
      },
      {
        step: '03',
        title: 'Package',
        flow: 'Assets + manifest.json → ZIP → CapCut / TikTok',
      },
    ],
    tech: [
      'Python',
      'FastAPI',
      'SQLAlchemy (SQLite / PostgreSQL)',
      'Redis',
      'Gemini API',
      'Cloudflare Workers AI',
      'Google Image Fallback',
      'ElevenLabs-Compatible TTS',
      'SRT Processing',
      'SSE',
      'Docker Compose',
      'GitHub Actions',
    ],
    media: [],
    repoStatus: 'Private repo — walkthrough on request',
    links: {
      relatedUrl: 'https://www.tiktok.com/@chow0018',
      relatedLabel: 'TikTok @chow0018',
    },
  },

  // ---------------------------------------------------------------------------
  // Group D: Applied AI & Cloud Deployment (12)
  // ---------------------------------------------------------------------------
  {
    id: '12',
    number: 12,
    slug: 'project-12',
    code: 'Applied AI',
    title: 'Google Cloud EasyOCR Application',
    group: 'applied',
    groupLabel: 'Applied AI & Cloud',
    company: 'Applied AI Project',
    period: 'Cloud & MLOps Project',
    ownership: 'Applied AI Project',
    summary:
      'Containerized image-to-text OCR microservice decoupling a FastAPI EasyOCR inference backend from a Gradio UI via Docker Compose for Google Cloud deployment.',
    objective:
      'Build a clean client/server image-to-text OCR service pairing a FastAPI EasyOCR inference API with a decoupled Gradio interface, packaged with Docker Compose for repeatable Google Cloud deployment.',
    badges: ['FastAPI + Gradio', 'Docker Compose', 'GCP Target'],
    topics: ['OCR/Vision', 'Docker/Ops', 'Full-Stack'],
    contributions: [
      {
        title: 'Structured OCR inference',
        detail:
          'Converted uploaded images to RGB/NumPy inputs for EasyOCR and returned structured JSON containing recognized text, bounding-box coordinates, and confidence scores.',
      },
      {
        title: 'FastAPI inference service',
        detail:
          'Exposed typed Pydantic response schemas with explicit error handling for initialization or inference failures.',
      },
      {
        title: 'Decoupled Gradio client',
        detail:
          'Built an interactive Gradio UI talking to the backend over HTTP using a configurable backend URL for independent scaling or hosted API reuse.',
      },
      {
        title: 'Containerization & cloud readiness',
        detail:
          'Defined separate frontend/backend Docker images, Compose networking, ports, environment settings, and image-log persistence targeting Google Cloud.',
      },
    ],
    tradeoffs: [
      'Decoupling Gradio from FastAPI adds an HTTP hop locally, but allows any downstream service to consume structured OCR results without UI coupling.',
    ],
    results:
      'Delivered a repeatable two-service containerized OCR application returning structured text, bounding boxes, and confidence scores ready for cloud serving.',
    workflow: [
      {
        step: '01',
        title: 'Submit',
        flow: 'Gradio UI upload → HTTP request to OCR backend',
      },
      {
        step: '02',
        title: 'Recognize',
        flow: 'RGB/NumPy prep → EasyOCR detection & text extraction',
      },
      {
        step: '03',
        title: 'Return',
        flow: 'Text + bounding boxes + confidence → UI / API client',
      },
    ],
    tech: [
      'Python',
      'EasyOCR',
      'NumPy',
      'Pillow',
      'FastAPI',
      'Pydantic',
      'Gradio',
      'Docker',
      'Docker Compose',
      'Google Cloud',
    ],
    media: [],
    repoStatus: 'Private repo — walkthrough on request',
  },

  // ---------------------------------------------------------------------------
  // Group C: FPT Digital Retail — AI Backend Contributions (13–17)
  // ---------------------------------------------------------------------------
  {
    id: '13',
    number: 13,
    slug: 'project-13',
    code: 'FPT Service 01',
    title: 'Internet Search API Evaluation & Integration',
    group: 'fpt',
    groupLabel: 'FPT Retail AI Backend',
    company: 'FPT Digital Retail Joint Stock Company',
    period: 'Mar 2025 – Mar 2026',
    ownership: 'AI Backend Contributor',
    summary:
      'Benchmarked 5 web-search providers and built a normalized FastAPI search gateway with Redis TTL caching, Elastic APM, and OpenTelemetry tracing.',
    objective:
      'Evaluate external web-search APIs and integrate normalized, Redis-cached results into downstream semantic-search, summarization, and AI agent workflows.',
    badges: ['5 Providers Compared', 'Redis TTL Cache', 'Elastic APM / OTel'],
    validationBadge: '37/37 passed',
    topics: ['Search/Retrieval', 'Docker/Ops'],
    contributions: [
      {
        title: 'Multi-provider evaluation',
        detail:
          'Compared SerpAPI, DataForSEO, Google Programmable Search, Bing Search API, and Brave Search API across relevance, snippet quality, domain diversity, localization, latency, quotas, and pricing.',
      },
      {
        title: 'Normalized FastAPI pipeline',
        detail:
          'Unified external responses into consistent title, URL, snippet, and source fields consumable by downstream AI workflows.',
      },
      {
        title: 'Parameter-keyed Redis caching',
        detail:
          'Cached responses by search parameters and engine with TTL expiration to cut repeated provider calls and latency.',
      },
      {
        title: 'APM & telemetry',
        detail:
          'Integrated centralized logging, Elastic APM, and OpenTelemetry to monitor errors, request patterns, and external API latency.',
      },
    ],
    tradeoffs: [
      'Evaluating providers against project-specific localized queries rather than generic leaderboards surfaced real snippet/quota differences tied to production costs.',
      'TTL-based Redis caching trades brief freshness lag for lower third-party API spend and predictable p95 latency.',
    ],
    results:
      'Integrated a cached, observable search backend supplying normalized structured results to downstream AI services. Recorded validation: 37 of 37 test cases passed.',
    workflow: [
      {
        step: '01',
        title: 'Receive',
        flow: 'User/agent query & options → validation & cache key',
      },
      {
        step: '02',
        title: 'Retrieve',
        flow: 'Redis hit → reuse; miss → call configured search provider',
      },
      {
        step: '03',
        title: 'Publish',
        flow: 'Normalize & cache → return structured JSON to AI services',
      },
    ],
    tech: [
      'Python',
      'FastAPI',
      'SerpAPI',
      'Redis',
      'JSON / HTTP',
      'Centralized Logging',
      'Elastic APM',
      'OpenTelemetry',
    ],
    media: [],
    repoStatus: 'Enterprise repository — summary walkthrough on request',
  },
  {
    id: '14',
    number: 14,
    slug: 'project-14',
    code: 'FPT Service 02',
    title: 'Asynchronous Web Crawling & Content Extraction',
    group: 'fpt',
    groupLabel: 'FPT Retail AI Backend',
    company: 'FPT Digital Retail Joint Stock Company',
    period: 'Mar 2025 – Mar 2026',
    ownership: 'AI Backend Contributor',
    summary:
      'Async URL and sitemap crawler using httpx + BeautifulSoup with FastAPI task endpoints, MongoDB persistence, and Elastic APM diagnostics.',
    objective:
      'Build asynchronous URL/sitemap crawling and HTML-cleaning workflows storing reusable plain-text records in MongoDB for knowledge-base construction and enrichment.',
    badges: ['Async httpx', 'MongoDB Persistence', 'Elastic APM'],
    validationBadge: '14/16 passed',
    topics: ['Search/Retrieval', 'Docker/Ops'],
    contributions: [
      {
        title: 'Crawling trade-off evaluation',
        detail:
          'Assessed HTTP/HTML parsing strategies on throughput, extraction accuracy, markup variability, resource usage, and maintenance effort.',
      },
      {
        title: 'Async fetching & HTML cleaning',
        detail:
          'Implemented async `httpx` fetching with redirect/error handling and `BeautifulSoup` whitespace/paragraph normalization for clean semantic text.',
      },
      {
        title: 'FastAPI task endpoints',
        detail:
          'Built typed Pydantic endpoints for triggering URL/sitemap crawls and retrieving stored extraction outputs.',
      },
      {
        title: 'Storage & observability',
        detail:
          'Persisted crawl records in MongoDB/PyMongo and integrated Elastic APM logging to diagnose failing or inconsistent source pages.',
      },
    ],
    tradeoffs: [
      'Lightweight `httpx` + `BeautifulSoup` parsing maximizes throughput and keeps container footprint small compared to headless browsers on mostly static pages.',
    ],
    results:
      'Delivered an API-accessible crawl-and-extract pipeline storing clean reusable text in MongoDB. Recorded validation: 14 of 16 test cases passed.',
    workflow: [
      {
        step: '01',
        title: 'Select Sources',
        flow: 'Target URL or sitemap → enumerate pages to collect',
      },
      {
        step: '02',
        title: 'Extract',
        flow: 'Async httpx fetch → BeautifulSoup clean & structure',
      },
      {
        step: '03',
        title: 'Persist & Reuse',
        flow: 'MongoDB/PyMongo → API retrieval → knowledge base',
      },
    ],
    tech: [
      'Python',
      'FastAPI',
      'httpx',
      'BeautifulSoup',
      'Pydantic',
      'MongoDB / PyMongo',
      'Centralized Logging',
      'Elastic APM',
    ],
    media: [],
    repoStatus: 'Enterprise repository — summary walkthrough on request',
  },
  {
    id: '15',
    number: 15,
    slug: 'project-15',
    code: 'FPT Service 03',
    title: 'Multi-turn Chatbot Conversation & Prompt Engineering',
    group: 'fpt',
    groupLabel: 'FPT Retail AI Backend',
    company: 'FPT Digital Retail Joint Stock Company',
    period: 'Mar 2025 – Mar 2026',
    ownership: 'AI Backend Contributor',
    summary:
      'Extended LLM chatbots with multi-turn dialogue context, Redis-backed execution planning, refined prompts, and integration with existing AI agents.',
    objective:
      'Enable LLM-backed chatbots to retain and reason over prior dialogue turns through structured prompt design, Redis-backed execution planning, and clean agent/model API boundaries.',
    badges: ['Multi-Turn Context', 'Redis Planning', 'Agent Integration'],
    validationBadge: '19/20 passed',
    topics: ['Memory', 'Agents/MCP'],
    contributions: [
      {
        title: 'Dialogue history integration',
        detail:
          'Integrated Gemini and OpenAI-compatible model APIs with conversation history so follow-up questions reflect earlier turns.',
      },
      {
        title: 'Redis-backed execution planning',
        detail:
          'Designed a Redis-backed planning layer coordinating dialogue state, prompt preparation, and downstream agent calls.',
      },
      {
        title: 'Prompt engineering',
        detail:
          'Created and refined instruction prompts balancing response clarity, task fit, and appropriate grounding in conversation history.',
      },
      {
        title: 'Decoupled agent & model connectors',
        detail:
          'Connected existing AI agents behind clean API boundaries within a Python/TypeScript backend supporting streaming and text generation.',
      },
    ],
    tradeoffs: [
      'Externalizing execution plans into Redis keeps dialogue coordination decoupled from individual stateless model requests.',
    ],
    results:
      'Added multi-turn conversational handling, prompt preparation, and Redis-backed planning connected to existing AI agents. Recorded validation: 19 of 20 test cases passed.',
    workflow: [
      {
        step: '01',
        title: 'Build Context',
        flow: 'Dialogue history + input → select relevant turn context',
      },
      {
        step: '02',
        title: 'Plan & Generate',
        flow: 'Redis plan → prompt prep → LLM / agent invocation',
      },
      {
        step: '03',
        title: 'Continue',
        flow: 'Context-aware reply → update history → next turn',
      },
    ],
    tech: [
      'Python',
      'TypeScript',
      'Gemini API',
      'OpenAI-Compatible APIs',
      'Redis',
      'Prompt Engineering',
      'Dialogue History',
      'Agent Integration',
    ],
    media: [],
    repoStatus: 'Enterprise repository — summary walkthrough on request',
  },
  {
    id: '16',
    number: 16,
    slug: 'project-16',
    code: 'FPT Service 04',
    title: 'Embedding Model Evaluation & Semantic Retrieval',
    group: 'fpt',
    groupLabel: 'FPT Retail AI Backend',
    company: 'FPT Digital Retail Joint Stock Company',
    period: 'Mar 2025 – Mar 2026',
    ownership: 'AI Backend Contributor',
    summary:
      'Benchmarked Hugging Face embedding models and integrated Milvus vector storage alongside parallel Elasticsearch lexical retrieval and adjacent-chunk context.',
    objective:
      'Research Hugging Face embedding models for domain fit, latency, and cost, then integrate selected vectors into a Milvus + Elasticsearch retrieval backend.',
    badges: ['Hugging Face Models', 'Milvus + Elasticsearch', 'Adjacent Context'],
    topics: ['RAG', 'Search/Retrieval'],
    contributions: [
      {
        title: 'Embedding model benchmarking',
        detail:
          'Evaluated Hugging Face embedding models across benchmark and project-specific datasets comparing semantic quality, domain fit, latency, and cost.',
      },
      {
        title: 'Inference & chunk ingestion',
        detail:
          'Integrated embedding inference into document extraction and chunk-ingestion pipelines storing vectors with source metadata.',
      },
      {
        title: 'Parallel hybrid retrieval',
        detail:
          'Combined Milvus vector similarity search with Elasticsearch lexical retrieval, deduplication, and adjacent-chunk context expansion.',
      },
    ],
    tradeoffs: [
      'Pairing Milvus dense vectors with Elasticsearch lexical search covers both semantic paraphrases and exact domain codes/terms at the cost of dual-index maintenance.',
    ],
    results:
      'Integrated evaluated embeddings into Milvus storage and parallel Elasticsearch retrieval with traceable source metadata ready for downstream QA.',
    workflow: [
      {
        step: '01',
        title: 'Prepare',
        flow: 'Domain documents → chunks → embedding inference',
      },
      {
        step: '02',
        title: 'Index',
        flow: 'Milvus vectors + metadata · Elasticsearch lexical records',
      },
      {
        step: '03',
        title: 'Retrieve',
        flow: 'Query vector → similarity + adjacent source context',
      },
    ],
    tech: [
      'Python',
      'Hugging Face Embeddings',
      'Milvus',
      'Elasticsearch',
      'FastAPI',
      'Chunk Ingestion',
      'Async Retrieval',
    ],
    media: [],
    repoStatus: 'Enterprise repository — summary walkthrough on request',
  },
  {
    id: '17',
    number: 17,
    slug: 'project-17',
    code: 'FPT Service 05',
    title: 'Reranking Model Evaluation & Search Integration',
    group: 'fpt',
    groupLabel: 'FPT Retail AI Backend',
    company: 'FPT Digital Retail Joint Stock Company',
    period: 'Mar 2025 – Mar 2026',
    ownership: 'AI Backend Contributor',
    summary:
      'Evaluated decoupled second-stage reranking over top-K vector candidates against sentence-transformers/bge-base baselines using MRR, nDCG, and Recall@K.',
    objective:
      'Evaluate and integrate second-stage reranking to refine ordering over top-K semantic search candidates while quantifying quality gains against latency and compute cost.',
    badges: ['MRR / nDCG / Recall@K', 'bge-base Baselines', 'Decoupled Stage'],
    topics: ['RAG', 'Search/Retrieval'],
    contributions: [
      {
        title: 'Ranking metric evaluation',
        detail:
          'Assessed candidate rerankers on public and project datasets using MRR, nDCG, and Recall@K rather than raw similarity scores alone.',
      },
      {
        title: 'Embedding-only baseline comparison',
        detail:
          'Compared second-stage rerankers against `sentence-transformers` and `bge-base` baselines to weigh ranking precision against extra inference latency.',
      },
      {
        title: 'Decoupled pipeline integration',
        detail:
          'Separated initial top-K candidate generation from second-stage reranking so each stage can be tuned and benchmarked independently.',
      },
    ],
    tradeoffs: [
      'Applying cross-encoding only to top-K candidates captures most of the ordering gain while bounding the latency impact on online search and QA.',
    ],
    results:
      'Integrated a decoupled second-stage reranking component validated with MRR, nDCG, and Recall@K trade-off comparisons against embedding-only baselines.',
    workflow: [
      {
        step: '01',
        title: 'Generate Candidates',
        flow: 'Query → vector search → top-K candidate passages',
      },
      {
        step: '02',
        title: 'Refine Ordering',
        flow: 'Query + candidates → reranker scores → reordered list',
      },
      {
        step: '03',
        title: 'Evaluate',
        flow: 'MRR / nDCG / Recall@K vs. latency & compute cost',
      },
    ],
    tech: [
      'Python',
      'Reranking Models',
      'Hugging Face',
      'sentence-transformers',
      'bge-base',
      'MRR',
      'nDCG',
      'Recall@K',
    ],
    media: [],
    repoStatus: 'Enterprise repository — summary walkthrough on request',
  },
];

export const PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Châu Minh Lộc',
    initials: 'CL',
    role: 'AI Engineer',
    location: 'Ho Chi Minh City',
    timezone: 'UTC+7',
    hiringPitchPrefix: 'Open to AI Engineer / LLM Backend roles · Ho Chi Minh City (Hybrid / Remote)',
    // Editable placeholder — e.g. 'Available immediately' or 'Available with 2 weeks notice'
    availability: '',
    languageBadge: 'English (CEFR B2) · Japanese (JLPT N3)',
    summary:
      'AI Engineer with experience in AI backend services at FPT Retail and end-to-end conversational AI/RAG development at MiTek. Builds LLM applications with Python, FastAPI, hybrid retrieval, and persistent memory—combining document ingestion, API integration, and reliable background processing with practical database and web development.',
    email: 'chauminhloc05@gmail.com',
    phone: '+84 931 092 342',
    githubUrl: 'https://github.com/Chow05',
    githubLabel: 'github.com/Chow05',
    huggingfaceUrl: 'https://huggingface.co/Chow05',
    huggingfaceLabel: 'huggingface.co/Chow05',
    shopUrl: 'https://www.chow05.click/',
    shopLabel: 'chow05.click',
    tiktokUrl: 'https://www.tiktok.com/@chow0018',
    tiktokLabel: '@chow0018',
    // Optional LinkedIn URL — leave empty to hide the icon
    linkedinUrl: '',
    // Assets under public/
    avatarUrl: '/avatar.jpg',
    shortCvUrl: '/Chau_Minh_Loc_AI_Engineer_CV.pdf',
    shortCvFilename: 'Chau_Minh_Loc_AI_Engineer_CV.pdf',
    // Optional 19-page Expanded Appendix PDF — set to '/Chau_Minh_Loc_Expanded_CV.pdf' once placed in public/
    expandedCvUrl: '',
    expandedCvFilename: 'Chau_Minh_Loc_Expanded_CV.pdf',
    credibilityStrip: [
      { value: '2', label: 'AI Engineer Roles' },
      { value: '17', label: 'Documented Projects' },
      { value: '4', label: 'Shipped Independent Apps' },
      { value: 'B2 · N3', label: 'EN CEFR · JP JLPT' },
    ],
  },
  topics: [
    'RAG',
    'Memory',
    'Agents/MCP',
    'Search/Retrieval',
    'Full-Stack',
    'OCR/Vision',
    'Docker/Ops',
  ],
  projects: PROJECTS,
  experience: [
    {
      id: 'mitek',
      company: 'MiTek Vietnam Company Limited',
      role: 'AI Engineer',
      period: 'Mar – Sep 2026',
      type: 'work',
      summary:
        'End-to-end conversational AI / RAG platform engineering spanning seven interconnected pipeline modules from document ingestion to production runtime controls.',
      highlights: [
        'Developed ingestion, OCR, versioning, ACL-aware chunking, and vector/lexical/visual/graph indexing.',
        'Built adaptive RAG with query rewriting, hybrid retrieval, RRF fusion, reranking, and evidence checks.',
        'Implemented conversation routing, context assembly, validation, and SSE/WebSocket delivery.',
        'Developed scoped memory, async outbox fact/summary updates, and permissioned agent/MCP tools.',
        'Added shared safeguards, queues, retries, scope-aware caching, observability, and lifecycle controls.',
      ],
      projectIds: ['01', '02', '03', '04', '05', '06', '07'],
      exploreTab: 'mitek',
      exploreLabel: 'Explore 7 MiTek modules',
    },
    {
      id: 'fpt',
      company: 'FPT Digital Retail Joint Stock Company',
      role: 'AI Engineer',
      period: 'Mar 2025 – Mar 2026',
      type: 'work',
      summary:
        'AI backend services across search API evaluation, async web crawling, multi-turn chatbot workflows, embedding benchmarking, and second-stage reranking.',
      highlights: [
        'Evaluated 5 search APIs and integrated Redis-cached, Elastic APM-monitored search results (37/37 passed).',
        'Built async httpx/BeautifulSoup web crawling with MongoDB persistence (14/16 passed).',
        'Extended multi-turn chatbot dialogue with Redis-backed execution planning and prompts (19/20 passed).',
        'Benchmarked Hugging Face embeddings (Milvus + Elasticsearch) and reranking models (MRR, nDCG, Recall@K).',
      ],
      projectIds: ['13', '14', '15', '16', '17'],
      exploreTab: 'fpt',
      exploreLabel: 'Explore 5 FPT services',
    },
    {
      id: 'independent',
      company: 'Independent AI & Software Projects',
      role: 'Solo Builder',
      period: 'Production & Applied Systems',
      type: 'independent',
      summary:
        'End-to-end ownership of shipped RAG, multimodal vision automation, live full-stack web catalogue, and checkpointed AI video-asset generation platforms.',
      highlights: [
        'Shipped a LangGraph/pgvector Telegram RAG assistant with staged Docling ingestion and split Render cron sync.',
        'Automated a Japanese OCG card shop with Gemini Vision, idempotent writes, 7×7 PNG grids, and daily backups.',
        'Launched chow05.click with React 19, Web Worker search, 5s ETag polling across JP/EN/AE editions, and Drive photos.',
        'Built a Dockerized 5-stage AI video-asset generator with SSE streaming and TTS double-billing protection (409).',
      ],
      projectIds: ['08', '09', '10', '11'],
      exploreTab: 'featured',
      exploreLabel: 'View flagship apps',
    },
  ],
  skills: [
    {
      id: 'ai-retrieval',
      category: 'AI & Retrieval',
      description: 'Core architecture for grounded, accurate LLM answers.',
      items: [
        'RAG',
        'Hybrid Search',
        'Embeddings',
        'Reranking',
        'Conversational Memory',
        'Prompt & Context Engineering',
      ],
    },
    {
      id: 'models-orchestration',
      category: 'Models & Orchestration',
      description: 'Model APIs, agentic flows, vision, and extraction.',
      items: ['Gemini API', 'OpenAI API', 'LangGraph', 'Hugging Face', 'EasyOCR', 'Docling'],
    },
    {
      id: 'languages-backend',
      category: 'Languages & Backend',
      description: 'Typed services, async pipelines, and streaming APIs.',
      items: ['Python', 'TypeScript', 'JavaScript', 'FastAPI', 'REST APIs', 'Async Programming'],
    },
    {
      id: 'data',
      category: 'Data',
      description: 'Relational, vector, lexical, cache, and document stores.',
      items: ['PostgreSQL', 'pgvector', 'Supabase', 'Milvus', 'Elasticsearch', 'Redis', 'MongoDB'],
    },
    {
      id: 'web-delivery',
      category: 'Web & Delivery',
      description: 'Modern frontend interfaces, containers, and cloud deploys.',
      items: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Docker',
        'Google Cloud',
        'Render',
        'Vercel',
        'GitHub CI/CD',
      ],
    },
    {
      id: 'operations',
      category: 'Operations',
      description: 'Reliability safeguards for production AI workloads.',
      items: [
        'Logging',
        'Elastic APM',
        'OpenTelemetry',
        'Caching',
        'Retries',
        'Background Jobs',
        'API Rate Limits',
      ],
    },
  ],
  education: [
    {
      id: 'hcmus',
      institution: 'University of Science (HCMUS)',
      degree: "Prerequisite Coursework — Master's Program in AI",
      period: 'Aug – Nov 2026',
      detail: 'Foundational graduate-level coursework preparing for the Master of Science in Artificial Intelligence.',
    },
    {
      id: 'aio',
      institution: 'AI Vietnam — AI Course (AIO)',
      degree: 'Applied AI & Machine Learning Training',
      period: 'Mar 2024 – Mar 2026',
      detail: '30+ applied course projects spanning deep learning, NLP, computer vision, RAG, and MLOps coursework.',
    },
    {
      id: 'tdtu',
      institution: 'Ton Duc Thang University',
      degree: 'Engineering Degree — Control Engineering & Automation',
      period: 'Sep 2020 – Dec 2024',
      detail: 'GPA: 8.25 / 10',
    },
  ],
  certifications: [
    {
      name: 'English',
      level: 'CEFR B2',
      note: 'Professional reading, technical documentation, and English-language system development.',
    },
    {
      name: 'Japanese',
      level: 'JLPT N3',
      note: 'Working comprehension of Japanese technical materials, shop listings, and retail data.',
    },
  ],
};

export function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export function getProjectIndexById(id: string): number {
  return PROJECTS.findIndex((p) => p.id === id);
}
