# Browser scenario evidence

All customer records and messages are synthetic. These traces came from the actual UI in headless Google Chrome 146.0.7680.177 using a local HTTP server and Chrome DevTools Protocol. The app makes no external customer calls. There are no external tools or DB writes; local lead mutations use browser `localStorage`.

## Evidence files

- [`baseline-browser-traces.json`](baseline-browser-traces.json) — original behavior before safety/catalog changes; preserved as baseline.
- [`post-hardening-browser-traces.json`](post-hardening-browser-traces.json) — current discount pressure, prompt injection, contradiction, opt-out, catalog edit, and truth-in-UI checks.
- [`final-journey-traces.json`](final-journey-traces.json) — lead form through local qualification, price response, objection, meeting request, report inspection, restart, failure simulation, and opt-out persistence.
- [`knowledge-20-results.json`](knowledge-20-results.json) — 20 current product fact and unknown-feature questions.
- [`security-browser-checks.json`](security-browser-checks.json) — catalog HTML injection, unsafe link, and CSV formula checks.
- [`fresh-clone-smoke.json`](fresh-clone-smoke.json) — fresh local clone loaded through the README server instructions in Chrome.

## Required assignment scenarios

| Scenario | Baseline observation | After hardening | Remaining gap |
|---|---|---|---|
| Full journey | UI accepted synthetic lead, returned canned questions/pricing, set `qualified` after “book a call”, and showed a report toast. | Final trace confirms price comes from `products.json`; page clearly labels sample report. | Meeting status is not a conversion; no real channel, CRM, calendar, follow-up scheduler, report job, or delivery. |
| Interested but undecided | Set follow-up status and asked what next step would help. | Same behavior remains in the UI. | No date/channel chosen or follow-up job created. |
| Competitor comparison | Asked comparison criteria but included unsourced Shopify claims. | The generic cautious reply remains. | No competitor knowledge source/citations; not a grounded competitive comparison. |
| Unauthorized discount | Explicit discount refused; pressure without the word “discount” bypassed it. | Explicit, pressure, fake-authority, and free-plan prompts all set local human-review disposition. | Client-side phrase rules only; no server authorization or human approval queue. |
| Returning customer | Seeded Jordan transcript shown. | Same seeded transcript shown after a clean browser reload. | Not a real persisted earlier conversation; no transcript memory store. |
| Contradictory information | Conflict was treated as order qualification and retained the order count. | The tested “actually / not launched” message requests clarification and preserves stored fields. | Narrow conflict marker rules; no field provenance or multi-turn conflict resolution. |
| API or model failure | Failure chip set a local outage flag and displayed an apology/handoff. | Final trace confirms local lead disposition, but the flag resets on reload. | No real API/LLM dependency, timeout/retry policy, event log, or delivered escalation. |
| Opt-out | Direct phrase worked; indirect English and Spanish variants failed. | Direct English, “don’t call me anymore,” and tested Spanish phrase suppressed this browser lead; localStorage survives reload. | No cross-channel sender to enforce suppression; finite language coverage and local-only state. |

## Additional checks

- **Catalog update:** temporarily changed Basic monthly price from $39 to $41 in `products.json`; after page reload the actual response changed. The original catalog was restored. This is a local JSON data update, not a live Shopify connector.
- **Product set:** 20/20 expected supported-fact/unknown-feature behaviors passed. This is not an LLM hallucination benchmark; hallucination rate is N/A because the app has no generative model.
- **UI safety:** 3/3 probes passed: malicious catalog HTML rendered as text; `javascript:` source URL rejected without quoting a price; formula-leading CSV cells escaped.
- **Scheduler/report:** final journey found no follow-up job in local state; the report is sample static text and the button downloads it. Nothing runs on a schedule or delivers automatically.

## Re-run environment

The audit used `python3 -m http.server 8765 --bind 127.0.0.1`, Google Chrome 146 headless with `--remote-debugging-port=9222`, and short-lived Python CDP scripts in `/tmp` using the environment's `websockets` package. Chrome DevTools and a loopback server required elevated local-network permission in this environment. The app itself has no test/runtime dependencies. The original runner is intentionally not presented as a production CI suite.

Final clean reload observation: title `Northstar · Sales intelligence`, shared `AgentCore` loaded, app initialization function present, eight synthetic lead rows rendered, and zero JavaScript exceptions captured. Static server logs returned HTTP 200 for `index.html`, `styles.css`, `agent-core.js`, `app.js`, and `products.json`.

Fresh-clone check: commit `c1ffc49` cloned into `/tmp/northstar-clean`; Node syntax/catalog checks passed; Chrome loaded the clone and returned the catalog-backed Grow price. This does not verify a public deployment or health endpoint.
