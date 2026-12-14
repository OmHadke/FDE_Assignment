# Limitations and remaining work

## Current artifact

- The browser UI uses deterministic intent rules and fixed response templates. It is not a language model and cannot reliably handle novel phrasing, nuanced multi-turn context, multilingual requests, or adversarial prompting.
- Lead profiles are synthetic. Local `localStorage` is not a database, shared record, consent ledger, or durable system of record.
- No authentication, authorization, backend, CRM, calendar, payment, email, SMS, WhatsApp, voice, or live customer channel is implemented.
- Product facts have been moved to a local JSON catalog for edit-and-reload demonstration. This file is not an upstream Shopify connector and has no automated freshness check or signature.
- Follow-up dispositions do not create or send a scheduled message. There is no channel choice, time-zone calculation, quiet-hour scheduler, retry, idempotency key, maximum attempt policy, or crash recovery.
- The failure scenario is a local flag, not an injected failure against a real dependency. No retry policy or operational event log exists.
- Report and evaluation pages remain sample dashboards. The app now labels the evaluation figures as illustrative and does not claim a passing suite, but the sample numerical values remain in the preview. The downloadable brief is a static example; no scheduled report or delivery exists.
- The interaction itself still uses keyword rules and canned content. The opt-out and discount checks try to fail safe for recognized phrases, but are limited heuristics, not a semantic safety classifier. They are not adequate for production without server-side enforcement, human review, and broad tested language coverage.
- No production model is configured, so no model-specific hallucination rate, cost, latency, or cross-model benchmark can be reported.
- No public deployment URL, health check, or persistence service exists. The workspace now has three local audit commits, but no remote is configured.

## Before a real evaluation deployment

1. Configure an approved model provider using server-side secrets; keep safety policy and tools server-side. Build a 30+ case evaluation against that live model and retain provider/version/cost/latency evidence.
2. Add authentication/RBAC and persistent database storage with consent provenance, channel-level preferences, suppression checks, and retention/deletion controls.
3. Integrate an authoritative catalog/service with update timestamps and valid region/billing data. Enforce tool input validation and discount caps on the server, independent of model output.
4. Add an idempotent follow-up queue and sandbox channel provider; test quiet hours/time zones, opt-outs, conversions, retries, duplicate delivery, and restarts.
5. Derive analytics from an event log and schedule report generation/delivery from a worker. Reconcile metrics against raw rows.
6. Add a deployment pipeline, monitored health endpoint, secret management, dependency scanning, and a reproducible fresh-clone path.
