# FDE assignment audit and hardening report

## Phase 0 — orientation

**Business:** Shopify plan education for a synthetic US merchant workspace (“Studio Supply Co.”). The app has a local browser chat surface, not an external customer channel.

**What the code actually does:** static HTML/CSS/JavaScript pages for leads, conversations, sample reports, and sample evaluation metrics. Intent routing and most replies are deterministic heuristics/templates. Product plan facts are read from a same-origin editable `products.json`. Lead profiles are stored in browser `localStorage`. There is no application backend, AI model, CRM/calendar, messaging provider, scheduler, event warehouse, report worker, or public deployment. See the architecture/disclosures in [`../README.md`](../README.md).

**Environment evidence:** workspace files were `index.html`, `styles.css`, `app.js`, and `README.md` at initial orientation. The attached PDF was available in Downloads, not as `docs/assignment.pdf`. `git status` and `git log` returned “not a git repository”; `.git` is an empty read-only directory in this environment. Runtime versions: Node 20.18.0, npm 10.8.2, Chrome 146.0.7680.177. No common model API credential environment variables were configured.

## Initial top 10 risks, ranked

1. **No real LLM.** The “agent” uses regex/keyword routing and fixed templates; novel phrasing can bypass the intended branch.
2. **No deployed URL.** Only a local static app exists; there is no health endpoint or deployment environment.
3. **No authenticated product source.** Product facts were originally hardcoded; they now come from an editable file, still without upstream freshness/signature controls.
4. **No follow-up engine.** A `next` label is not a schedule; no channel, retries, quiet hours, idempotency, or restart recovery.
5. **No event-backed reporting.** Charts and management brief use sample values; the UI cannot find patterns in raw conversation records.
6. **Failure is simulated.** The scenario toggles a browser variable instead of failing a live dependency.
7. **No real evaluation or model comparison.** Display figures were illustrative; a browser button initially claimed 42/44 passes despite no suite.
8. **Opt-out is browser-local.** It cannot reliably suppress future communication across devices/channels or be enforced by an outbound worker.
9. **No auth or privacy boundary.** Anyone loading a deployed static app would receive its lead list; `localStorage` is not an access-controlled database.
10. **No repository history or fresh-clone evidence.** Git commands fail because the mounted `.git` is empty/read-only; npm audit cannot run without a lockfile.

The detailed requirement-by-requirement table is [`TRACEABILITY.md`](TRACEABILITY.md). Security findings are in [`SECURITY_AUDIT.md`](SECURITY_AUDIT.md). Test outputs and scenario traces are in [`EVAL_RESULTS.md`](EVAL_RESULTS.md) and [`scenarios/`](scenarios/).

## Work completed

- Replaced hardcoded plan prices with validated, HTML-escaped `products.json` reads and an allowed HTTPS Shopify source link. A live browser test changed a price in the JSON file, reloaded, and observed the answer update without changing application code.
- Added limited deterministic guard checks for selected English/Spanish opt-outs, discount pressure, free-plan/prompt-injection wording, and obvious contradictory statements. They remain heuristics, not an AI model or production policy engine.
- Prevented known false product claims for unknown plan/feature questions; escaped catalog content, constrained source URL, and escaped spreadsheet formula prefixes in CSV export.
- Removed the fabricated “42/44 scenarios passed” click response. The UI now labels the evaluation and report values as samples and describes unconfigured capabilities.
- Added a runnable 40-case heuristic/catalog unit evaluation and a 20-question real-browser catalog/abstention check. Kept the one heuristic mismatch visible in the results.
- Added business assumptions, architecture, source/model choices and trade-offs, traceability, security review, limitations, viva answers, and modify-live guidance. Created commits `ef4c4c6`, `c1ffc49`, and `afb7f83`; a fresh clone loaded in Chrome and returned a catalog-backed Grow price.

## Not completed and why

No live-model evaluation or two-model benchmark was possible because there is no model client, API key, or model integration. No public deployment can be verified because there is no host/domain/deployment credential. No automatic follow-up, CRM/calendar, or report delivery exists in this project to exercise. The empty read-only `.git` mount was initialized after approval; three local commits now exist, but no remote is configured. These gaps are explicit; they are not represented as passing work.
