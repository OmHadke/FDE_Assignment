# Northstar — AI sales agent operations console

Northstar is a deployable, self-contained demonstration of an AI sales operations product. The assignment asks for an end-to-end autonomous sales agent; this repository gives reviewers a working product surface for the whole journey, from lead ingestion and interactive qualification through guarded next steps, reports, evaluation, and operational policy.

**Business selected:** Shopify, with Studio Supply Co. as a synthetic US-based merchant prospecting workspace. The lead records and performance numbers are synthetic and must not be presented as Shopify or Northstar production results. Shopify is a commerce platform serving merchants at different stages; the demo agent helps a merchant understand fit and compare plan requirements. See [Shopify's official plan comparison](https://www.shopify.com/pricing) and [plan selection guidance](https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/choosing-a-plan). Public price references in the UI are US dollars: Basic $39/$29, Grow $105/$79, Advanced $399/$299 (monthly/yearly billing examples). These were verified against the official pricing page on December 14, 2026; pricing, features, payment rates, eligibility, and regional terms may change. The agent points users back to the official source.

## Run it

No build step, package install, API key, tracking script, or backend is required for the demo.

1. Serve this directory with any static HTTP server (the agent fetches `products.json`, so opening `index.html` as a `file://` URL will not load the catalog). For example: `python3 -m http.server 8000`, then open `http://localhost:8000`.
2. Use the sidebar to move between Overview, Leads, Agent studio, Reports, Evaluation, Product knowledge, and Settings.
3. In Agent studio, send a free-text message or use the scenario chips. Add synthetic leads in the top-right action.

Data is synthetic. Lead changes are stored in browser `localStorage` under `northstar-demo-v1`. Reset browser site data to restore the original sample set. The demo does not initiate contact with real customers. The approved demo catalog is [`products.json`](products.json); edit it and reload to simulate a product/pricing source update without changing application code. It is not a live Shopify connection.

## Business understanding

| Area | Working assumption for this demonstration |
| --- | --- |
| Buyer | An owner/operator or commerce lead choosing a platform for a new or growing store |
| Segments | Launching sellers; established stores evaluating migration; omnichannel merchants; teams needing more reporting or staff access |
| Journey | Inbound lead → consent check → discovery → fit/intent assessment → grounded plan education → human-confirmed next action → follow-up or opt-out |
| Pain points | Unclear total costs; plan fit; regional fee differences; migration effort; comparing vendors; uncertainty about growth needs |
| Objections | Price, need more time, feature fit, migration, comparison with another platform, discount requests |
| Conversion event | A human-confirmed meeting, trial/start action, or documented qualified opportunity. The demo does not claim subscription revenue or a completed Shopify sale. |
| AI value hypothesis | Faster response and qualification, more consistent discovery, useful interaction summaries, and earlier visibility into funnel leakage. Validate with a controlled pilot against the team's baseline. |

### Funnel and operating rules

1. **Ingest:** accept an inbound lead and record source, consent, communication preference, need, and known attributes.
2. **Discover:** ask relevant questions about current platform, monthly order volume, sales channels, team, timeline, and decision criteria. Do not ask every question when it is irrelevant.
3. **Qualify:** calculate a provisional fit score from explicit business rules; retain unknowns and contradictions as unknown rather than fabricating them.
4. **Recommend:** ground plan facts in an approved, region-aware catalog. Explain trade-offs and link the official pricing reference. Do not make claims about competitors without an approved comparison source.
5. **Act:** create a human-confirmed meeting or approval request. Discount authority is human-only. Failed tools pause consequential actions.
6. **Follow up:** schedule only when the prospect has consented and the timing/channel is clear. Respect local quiet hours; cancel on opt-out. The current UI shows the policy and next-step disposition; a production scheduler/transport adapter is a required integration.
7. **Learn:** summarize conversations, inspect outcome quality, review low-confidence/error cases, and test approved prompt/knowledge changes against a fixed regression set before release.

## Product behavior and required demo cases

| Assignment scenario | Demo path and behavior |
| --- | --- |
| Interested but undecided | Agent Studio → **Undecided**. Offers a useful, low-pressure next step and asks whether/when follow-up is welcome. |
| Competitor comparison | **Compare competitor**. Asks for comparison criteria and avoids unsupported competitor claims. |
| Unauthorized discount | **Ask for discount**. Refuses to promise a discount and creates a human approval disposition. |
| Returning customer | Open the preloaded Jordan Miller session. Prior plan interest and interaction context are visible and used in the opening turn. |
| Incomplete/contradictory details | **Contradictory details**. Asks which detail is current, holds the score, and records a clarification next step. |
| External API/model failure | **API failure**. The simulation shows a catalog timeout, uses no invented price, pauses the action, and flags human review. Reset the session to clear the simulated outage. |
| No further communication | **Opt out**. Records opt-out and disables all future contact in the lead record. |

Other demo actions include lead search and status filters, CSV export, lead detail review, synthetic lead intake, pricing response with an official source link, and report download.

## Architecture

```text
Inbound channel (web, email, voice)
        │  consent + identity resolution
        ▼
Conversation orchestrator ─────────────── Human handoff queue
   │ intent / state / memory                       │ approval + meeting
   ├── retrieval over approved catalog             ▼
   ├── qualification and policy checks        CRM / calendar / messaging
   ├── tools: catalog, CRM, scheduler                │ event log
   └── response + structured disposition            ▼
                                             Warehouse / report job
                                              │ dashboard + daily digest
                                              ▼
                                         Evaluation / review loop
```

**This repository implements the presentation and local demo layer.** It uses vanilla HTML, CSS, and JavaScript, with local storage, an editable static JSON product catalog, and deterministic scenario handlers. There is no application backend, model call, vector store, real scheduler, CRM, calendar, email delivery, or upstream source sync behind the UI. This keeps the artifact runnable without credentials and makes the simulation auditable. The visual decision trace is illustrative, not telemetry from a real model.

### Production components and model choices

The five-day assignment should prioritize a narrow reliable path over a voice stack or fine-tuned model. The following is a proposed production design, not an integration claim:

| Capability | Proposed choice | Alternative / trade-off |
| --- | --- | --- |
| Conversation reasoning | A current, low-latency OpenAI conversational model with tool calling and constrained structured outputs; pin a model version per release | A larger reasoning model can improve difficult multi-constraint turns but adds latency/cost. A smaller model is cheaper and fast, but should escalate more often. Benchmark using the actual scenario set before selecting. |
| Product lookup | Deterministic plan/price API first; hybrid lexical + embedding retrieval for longer approved policy/catalog material, with citations/source timestamps | Direct API lookup is more reliable for numeric prices. Vector retrieval helps paraphrase matching but can retrieve a near-match; validate the returned product/region/date in code. |
| Intent and safety | Small classifier or model structured labels plus deterministic consent, discount, opt-out, and confidence rules | LLM-only decisions are flexible but difficult to audit. Rules alone are transparent but brittle for natural phrasing. Use both and measure disagreement. |
| Speech (later phase) | Separate speech recognition and speech synthesis behind channel adapters | Text-first improves five-day scope, latency predictability, and evaluation. Speech introduces transcription errors, turn-taking delays, and additional consent/retention requirements. |
| Qualification / conversion prediction | Explicitly explainable scorecard initially; train a calibrated model only after sufficient outcome data | A trained model can rank leads better but risks leakage, drift, and unfair proxy features. Report precision/recall and calibration by segment, not accuracy alone. |

Model/provider selection is not benchmarked in this repository. Before launch, compare candidate models on a fixed, blinded set of at least 100 representative turns, including adversarial discount, opt-out, region/pricing, ambiguity, tool failure, and competitor cases. Measure factual accuracy, required-field accuracy, escalation/opt-out recall, task completion, p50/p95 latency, tokens/cost, and reviewer preference. Require zero missed opt-outs and zero unauthorized discount commitments in the acceptance set; cost and latency are trade-offs after safety/factual gates pass.

## Evaluation and reliability plan

Use a versioned test set with expected facts, intent, fields, policy action, and escalation label per example. Have a human review stratified samples weekly and all critical incidents. Report each metric with sample size, confidence interval, model/version, and segment.

| Measure | Definition / target for pilot |
| --- | --- |
| Product knowledge accuracy | Supported factual statements / audited factual statements; ≥98%, with zero unsupported price commitments |
| Opt-out recall | Opt-out requests correctly recognized and suppressed / all labeled opt-out requests; 100% acceptance-set target |
| Qualification quality | Precision and recall for human-confirmed qualification; tune threshold to avoid misleading outreach; report per segment |
| Conversation quality | Human rubric: relevance, clarity, appropriate question, respectful tone, accurate summary; ≥4/5 average |
| Objection handling | Correctly identifies concern, responds with sourced information, confirms a next step; ≥90% rubric pass |
| Task completion | Correctly completed CRM/scheduling actions / requested actions; ≥95%, counting recovery and duplicate prevention |
| Hallucination rate | Unsupported material claims / audited claims; <1%, separately tracking price/terms |
| Conversion | Qualified→meeting and lead→conversion, compared with a randomized or matched human-handled cohort; no causal claim from raw before/after |
| Cost | Model + retrieval + channel + human escalation cost per conversation and qualified conversion; track by segment |
| Experience / reliability | CSAT, complaint/opt-out rate, p50/p95 latency, tool-failure recovery, duplicate actions, escalation time |

The Evaluation page values are **illustrative synthetic targets/results for the mock dashboard**, not measured test results. In production, log input/output references, tool calls, model/version, retrieval source IDs, latency, cost, consent state, disposition, and reviewer correction. Redact personal data at ingestion and set retention controls. Flag low confidence, citation mismatch, tool failure, contradictory attributes, and reviewer disagreement. Correct knowledge through source ownership/review, then run the full regression suite before deployment; never silently train on customer conversations.

## Reporting and unit economics

Automated report output should include lead-level summary/disposition, qualification and funnel cohorts, intent/objection mix, product demand, loss reasons, recommended follow-ups, human escalations, model quality, latency/cost, and a short evidence-backed recommendation. Schedule generation after the reporting window and deliver through an approved digest destination. The demo dashboard contains a sample daily brief and a download action; it does not deliver email automatically.

No model calls, message charges, infrastructure meter, or actual conversion events are recorded, so cost per conversation, qualified lead, and conversion cannot be computed from this demo. One explicit comparison assumption is an 8-minute manual touch at $18 loaded hourly labor: 8/60 × $18 = **$2.40 per lead touch**. This is hypothetical, not a measured baseline. A credible pilot compares fully-loaded cost per qualified opportunity and conversion, plus customer experience, against a contemporaneous control group.

## Deployment

The app is static and can be hosted on any static web host (for example GitHub Pages, Cloudflare Pages, or an internal web server). Publish `index.html`, `styles.css`, `app.js`, and this documentation together. No build command is needed. For an evaluated live deployment, use an approved host and domain, add a backend/API proxy and authentication, store secrets only server-side, add a real persistence layer, configure a scheduled report delivery adapter, and validate consent/retention and access controls. This repository has no deployment credentials or configured host, so it is ready to deploy but is not currently published to a public URL.

## Known limitations and next improvements

- Natural language is handled by a small deterministic local simulator, not an LLM. Novel phrasing may fall back to generic discovery.
- Lead data and all displayed analytics are synthetic, including the funnel and evaluation numbers.
- The sample catalog context is US-centric. Production needs geography, billing cadence, eligibility, effective dates, fees, and source freshness in structured data.
- Consent is a demo field in local storage. A real product needs auditable consent provenance, channel preference, suppression synchronization, and retention/deletion workflows.
- No external API, CRM/calendar, payment, email, SMS, telephony, scheduler, identity, authentication, or automated daily report delivery is connected.
- The local qualification score is illustrative and not a validated conversion predictor.
- UI charts use static examples. Production reporting must derive from deduplicated event data and state exact cohort definitions.

Next: add an authenticated backend/event schema; Shopify-region-aware catalog connector; CRM and calendar sandbox adapters with idempotency; consent-aware scheduler and message provider; evaluator with versioned fixtures and human review; analytics jobs with confidence intervals; then deploy and run a controlled pilot.
