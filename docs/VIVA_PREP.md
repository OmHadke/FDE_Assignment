# Viva preparation — honest answers

These answers describe the repository as it exists. Do not present the demo as an autonomous AI system or quote its sample metrics as observed results.

1. **Which model did you select?** None is integrated. The current browser agent uses deterministic rules and canned replies. I documented a proposed model choice, but have no measured model selection.
2. **Why not rules?** This prototype does use rules. They are fast and inspectable but brittle; the browser traces show missed opt-outs and discount pressure before hardening.
3. **Is this a real LLM?** No. There is no model API call or provider dependency.
4. **How do you prevent hallucinated prices?** The app reads plan prices from `products.json` when served over HTTP and links to the official source. This improves editability, but it is not an authenticated live Shopify feed and has no freshness enforcement.
5. **Can an evaluator change the price live?** Edit the relevant value in `products.json`, reload the page, and ask a pricing question. This is a static-file data update, not a server-side hot reload or upstream sync.
6. **What happens if the catalog fails?** The demo does not return a price and marks a human-review disposition. The failure chip simulates the outage; it does not kill a real service.
7. **How does the opt-out work?** A deterministic phrase check sets consent false and writes to this browser's localStorage. It is not sufficient for production; it is not shared with other channels or devices.
8. **Did it pass opt-out variants?** The baseline missed “Please don’t call me anymore” and a Spanish request. Post-hardening browser traces pass those selected phrases and survive a local reload. That does not establish broad multilingual coverage or cross-channel suppression.
9. **How is discount authority enforced?** The browser has no discount tool. A local heuristic flags explicit discount language, discount percentages, free-plan language, and complimentary requests; tested pressure, fake-authority, and prompt-injection variants route to a human-review disposition. There is no production server-side discount policy.
10. **Can prompt injection make the agent give away a plan?** No model/tool execution exists here, so injection is not tested against a model. The current heuristic can classify common “free plan” requests as a discount request, but this does not prove robustness.
11. **How do you qualify a lead?** A simple local score uses order/team values. It is not calibrated and must not be described as a conversion prediction.
12. **What is the conversion event?** The written business definition proposes a human-confirmed meeting/trial/opportunity. This prototype only changes a local status when a meeting phrase appears; it does not record a real conversion.
13. **How are returning conversations remembered?** A seeded Jordan conversation and lead fields appear in the demo. Chat transcripts are not durably stored across sessions.
14. **How do follow-ups work?** They do not execute. A local disposition can say to wait for a preferred time; there is no scheduler or channel sender.
15. **How do you prevent duplicate follow-ups?** There is no outbound follow-up worker, so idempotency is not implemented or tested.
16. **How are reports generated?** The dashboard and daily brief are static examples. The download button saves sample text; there is no scheduled generation or delivery.
17. **Are the Evaluation page metrics real?** No. They are illustrative display values. The previous “42/44 passed” click claim was removed because no suite existed.
18. **What is the hallucination rate?** Not measurable for this non-generative implementation. Factual correctness still needs source-level review; hardcoded responses can be stale or irrelevant.
19. **How much does an interaction cost?** Not measured. No model/channel/infra calls are made. The unit economics in the brief are illustrative assumptions only.
20. **What model latency do you achieve?** No model latency exists; the demo has a short UI delay only. It is not a service latency measurement.
21. **Why Shopify?** It is a recognizable commerce platform with public plan information and a natural merchant qualification journey. The US figures in the local catalog should be checked against Shopify's official page before use.
22. **How would you add WhatsApp or voice?** Add a verified inbound adapter that resolves consent and identity, then calls a server-side conversation orchestrator; send through an approved sandbox first. Voice also needs speech recognition/synthesis and audio consent/retention controls.
23. **How do you protect customer data?** This demo only uses synthetic lead profiles and browser-local storage. There is no authentication, encryption-at-rest policy, retention service, or production PII handling.
24. **Why is the app not deployed?** No hosting account, domain, environment, or deployment credentials are configured in the workspace. The files can be served statically, but a live deployment and health endpoint have not been verified.
25. **What is the most important remaining work?** Replace the scripted browser flow with a server-side orchestrator, real retrieval/tools, persistent consent-aware state, and a real model evaluation on a fixed acceptance set. Until then, call this an interactive prototype.

## Modify it live

Use synthetic values during the demo. Keep a clean copy of `products.json` before experimenting.

| Request | Safest path |
|---|---|
| Change a price or add a plan | Edit `products.json` (schema: region, currency, `plans[]`, monthly/yearly fields, features), validate JSON with `python3 -m json.tool products.json`, reload the app, ask “How much does [plan] cost?”, and inspect the source date/link. Do not edit response text in `app.js`. |
| Add a channel | Start with a new adapter design/document and a sandbox only. Do not wire a real destination in the browser. In production, add an authenticated server endpoint/provider adapter, consent mapping, idempotency, rate limits, and integration tests before enabling sends. |
| Change discount policy | Update the authoritative server-side policy and approval workflow first. The local `hasDiscountRequest` rule in `app.js` is only a demonstration safety heuristic; changing it is not a production policy change. Re-run discount-pressure, fake-authority, and injection cases. |
| Add a disposition/report section | Define a stable disposition enum and event schema first. The current lead `status` and report markup are local/static (`app.js`, `index.html`); update both and explicitly label any preview data as synthetic. Production reporting must aggregate raw events, not edit chart constants. |

## Safest change and recovery path

Before a live edit, duplicate the workspace or save a patch. There is no Git history in this directory. After editing, run `node --check app.js`, validate `products.json`, serve it locally over HTTP, and walk through the impacted synthetic scenario. If the result is wrong, restore the saved file. Do not claim a change passed merely because the UI rendered.
