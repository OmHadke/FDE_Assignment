# Security and privacy review

Scope: the static browser prototype in this workspace, not a production service. Findings below reflect code inspection plus the synthetic browser checks in [`scenarios/security-browser-checks.json`](scenarios/security-browser-checks.json).

## Findings

| Severity | Finding and evidence | Change / remaining risk |
|---|---|---|
| **Critical before production** | No authentication, session, tenant boundary, or RBAC exists. All lead records and the product catalog are delivered to every browser that can load the static site. `app.js:13-17, 22-23`; no server endpoints exist. | Do not load real customer data. Add server-side authentication, tenant scoping, and authorization before any real deployment. |
| **High before production** | Consent and opt-out state live in user-controlled browser `localStorage`, `app.js:13-17, 31`. It does not feed any outbound channel or shared suppression service. | Limited opt-out phrases now set the local lead's consent false; direct, indirect English, and selected Spanish variants passed browser traces. Durable cross-channel suppression remains missing. |
| **High before production** | No backend, message worker, tool API, CRM, calendar, webhook, scheduler, or audit log exists. The simulated outage and “human review” disposition in `app.js:32` do not invoke a dependency or handoff. | No tool-call authorization, server-side discount cap, rate limit, retry, or idempotency can be claimed. Add these server-side before enabling actions. |
| **High before production** | Customer text and catalog are browser supplied; app has no prompt/model integration, so prompt injection is not meaningfully evaluated. The deterministic discount classifier in `agent-core.js` is only a conservative heuristic. | Representative pressure, fake-authority, and “free plan” messages now route to a human-review status in the browser demo. Novel/multilingual policy phrasing can still evade it; the UI is not a production policy boundary. |
| **Medium** | Browser `localStorage` is writable by page scripts and users; data is not encrypted or access controlled (`app.js:13-17`). Current records are synthetic only. | Keep all production PII out of this prototype. Add retention/deletion and server-side storage/access controls in a real app. |
| **Medium** | `products.json` is a same-origin static file controlled by whoever can edit/deploy the site. It has no upstream signature, freshness monitor, cache publisher, or approval workflow (`app.js:30`, `products.json`). | Schema, bounds, URL host, and link protocol are checked; catalog text is escaped before HTML insertion. It remains an operator-edited demo source, not authenticated Shopify truth. |
| **Medium** | Dynamic HTML insertion occurs for lead rows, messages, lead detail, and catalog responses (`app.js:22-27, 39-40, 46`). Any raw HTML from a future model or external source would be unsafe. | Current customer fields and catalog text are escaped; catalog URL must be HTTPS on `www.shopify.com`. Browser checks confirmed an injected `<img>` stayed text and an unsafe URL did not produce a link or quoted price. Keep future model output text-only or sanitize with a vetted allowlist. |
| **Low / addressed** | CSV export could have produced spreadsheet formula execution from a lead name/company (`app.js:47`). | Formula-leading values are prefixed with an apostrophe. Browser check observed `"'=1+1"`, `"'@SUM(A1)"`, and similar escaped cells. Revisit if export fields change. |
| **Low** | Google Fonts are fetched from `fonts.googleapis.com`/`fonts.gstatic.com` by `index.html:9-11`, which discloses a browser network request to a third party. | No customer data is sent in that request, but self-host fonts or use system fonts for a privacy-minimized deployment. |
| **Low / not applicable to this codebase** | Dependency audit: no package manifest or lockfile is present. `npm audit --offline` returned `ENOLOCK: This command requires an existing lockfile`. | There are no npm runtime packages to audit. This is not evidence that the host, browser, font CDN, or deployment environment has no vulnerabilities. |
| **No match in basic scan** | Filename-only scan for common API-key patterns returned no matches in project files. Model credential environment check reported `[]` for OpenAI, Anthropic, Azure OpenAI, Google, Groq, and Gemini variables. | This scan does not inspect Git history (there is no repository), deployment secret stores, or arbitrary credential formats. |

## Requested audit areas

- **Secrets:** no matching key pattern found in current files; no model keys configured. No Git history is available to inspect.
- **Auth/RBAC/tenant isolation:** absent; static artifact only. Do not deploy with real data.
- **PII:** test data is synthetic. No phone/email fields are collected. `localStorage` and unbounded chat text are not suitable for sensitive data.
- **Prompt injection:** no model or tools exist; representative phrases are classified by heuristics, which is not a prompt-injection defense.
- **Tool safety:** no external tools. Discount refusal is local UI behavior and can be bypassed by modifying client code/state; it is not an authorization check.
- **Input validation:** basic lead form HTML validation; local JSON shape/range and source URL checks for product catalog. No server request parser exists to assess SQL injection, SSRF, or webhook signatures.
- **Resource limits:** no maximum message length/turn count or cost budget; the in-memory `chatMessages` list grows until reload. Browser storage can fill. There are no retry loops or network timeouts beyond browser fetch defaults.
- **Dependencies:** no npm/Python dependencies are vendored or declared by the application. Chrome/Python `websockets` were only used as audit tools in this environment.

## Production gate

Authentication/RBAC, server-side consent enforcement, persistent audit log, idempotent rate-limited outbound worker, validated provider adapters, strict request size/time/cost budgets, dependency/container scanning, and secret-management review are required before connecting customer data or real channels.
