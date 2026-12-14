# Requirements traceability

**Review basis:** the attached `FDE Assignment – 2026-27.pdf` and the current source in this workspace. “How verified” links to browser observations captured in [`scenarios/baseline-browser-traces.json`](scenarios/baseline-browser-traces.json); source checks are not runtime proof. `Partial` includes scripted, sample-only, or untested behavior. No production integration is inferred from a UI label.

| Requirement | Where implemented (file/function) | How verified | Status | Gap |
|---|---|---|---|---|
| 3A — Understand the business and offerings | `README.md` business understanding; `index.html` Product knowledge | Read source and docs | Partial | Chosen business is documented, but no customer or sales-team discovery was conducted. |
| 3A — Identify target segments | `README.md` segment table | Read docs | Partial | Hypotheses only; synthetic data, no validated segments. |
| 3A — Map the sales journey | `README.md` funnel | Read docs | Partial | No measured/current Shopify sales process. |
| 3A — Identify pain points and objections | `README.md`; static report in `index.html` | Read source | Partial | Objection counts and trend are static sample data. |
| 3A — Define successful conversion | `README.md` conversion event | Read docs | Partial | No conversion event integration or recorded outcomes. |
| 3A — Define measurable AI value | `README.md` AI value hypothesis | Read docs | Partial | No baseline, control group, or measured impact. |
| 3B — Select conversational reasoning model | `README.md` production proposal | Source inspection | Missing | No model provider/client is present. |
| 3B — Select speech-to-text/text-to-speech where relevant | `README.md` future design | Source inspection | Missing | No voice channel or speech model. |
| 3B — Select embedding/retrieval model | `README.md` production proposal | Source inspection | Missing | No embeddings, vector store, retrieval, or citations. |
| 3B — Select intent/sentiment model | `app.js:identify` | Browser scenarios; regex source inspection | Partial | English keyword/regex routing; no model, sentiment, or robust paraphrase/language coverage. |
| 3B — Select lead qualification/conversion prediction | `app.js:reply` | Source inspection | Partial | Simple hand-authored arithmetic score; no calibrated prediction. |
| 3B — Explain alternatives and accuracy/latency/reliability/cost tradeoffs | `README.md` model table | Read docs | Partial | Proposed, not benchmarked; no measured trade-offs. |
| 3C — Initiate or receive interactions | `index.html` Agent Studio; `app.js:send` | Browser interaction | Partial | Local browser input only; no inbound/outbound channel adapter. |
| 3C — Understand intent | `app.js:identify` | `baseline-browser-traces.json` | Partial | Keyword routing misses pressure and multilingual opt-out variants. |
| 3C — Ask contextual follow-up questions | `app.js:reply` | Undecided/qualification browser traces | Partial | A few canned patterns only; not open-ended reasoning. |
| 3C — Qualify prospects | `app.js:reply` contradiction branch | Browser contradictory-detail trace | Partial | The tested conflict holds saved fields; detection remains a narrow heuristic and does not reconcile field provenance across conversations. |
| 3C — Recommend relevant products/services | `app.js:reply` | Source inspection | Partial | Generic prewritten advice; not plan matching from requirements. |
| 3C — Personalize pitch | `app.js:setLead`, `app.js:reply` | Returning lead trace | Partial | Fixed Jordan transcript and shallow string substitution. |
| 3C — Handle objections | `app.js:reply` | Undecided/discount traces | Partial | Canned replies; no multi-turn objection reasoning. |
| 3C — Retrieve accurate product/pricing information | `app.js:loadCatalog`, `agent-core.js`, `products.json` | 20-question browser catalog suite; temporary price edit | Partial | Facts change when the local JSON file changes, but this is not an upstream source-of-truth connector and freshness is not monitored. |
| 3C — Perform actions through APIs/tools | None | Source inspection | Missing | No external API/tool calls. |
| 3C — Schedule callbacks/follow-ups | `app.js:reply` dispositions | Undecided trace | Missing | “Wait” is a string; no scheduler or follow-up record. |
| 3C — Maintain context across interactions | `app.js:setLead`, `localStorage` | Source inspection | Partial | Lead fields persist locally, but transcripts/session memory do not. |
| 3C — Drive toward defined conversion | `app.js:reply` meeting branch | Browser source and trace | Partial | Meeting intent changes status locally; no conversion action or verified outcome. |
| 3C — Escalate to a human | `app.js:reply` | Discount/failure traces | Partial | Text disposition only; no queue, notification, or owner assignment. |
| 3D — Decide who needs follow-up | `app.js:reply` | Source inspection | Missing | Fixed branches set a `next` label; no decision policy or queue. |
| 3D — Decide when to follow up | `app.js:reply` | Source inspection | Missing | No schedule/time calculation. |
| 3D — Decide channel | None | Source inspection | Missing | No channel preference or transport. |
| 3D — Carry context forward | Static lead fields in `app.js` | Source inspection | Partial | No durable conversation transcript or follow-up payload. |
| 3D — Stop pursuing a lead | Opt-out branch in `app.js:reply` | English opt-out trace; indirect/Spanish traces | Partial | Browser-local flag only; variants missed; no outbound worker to enforce suppression. |
| 3D — Determine human intervention | `app.js:reply` | Pressure, fake-authority, explicit, and failure browser traces | Partial | Local status/text only; no routing or operator queue. |
| 3D — Respect consent/preferences/opt-outs | lead `consent` field in `app.js` | Browser traces and storage inspection | Partial | No channel-scoped consent, provenance, or durable shared suppression list. |
| 3E — Lead-level summaries | Lead `need` and `intent` in `app.js` | Source inspection | Partial | No generated transcript summary. |
| 3E — Automated sales dispositions | `app.js:reply` | Browser traces | Partial | Handwritten branch sets local `status` and `next`. |
| 3E — Qualification and conversion status | Lead status in `app.js` | Source inspection | Partial | No real conversion events; status can be set from chat branch. |
| 3E — Intent and objections | `app.js:identify`; report markup | Source inspection | Partial | Small regex set; dashboard shares are static. |
| 3E — Product-level demand | Static demand chart in `index.html` | Source inspection | Missing | No event-backed demand aggregation. |
| 3E — Funnel/conversion metrics | Static report markup | Source inspection | Missing | No raw event store; numbers do not derive from leads. |
| 3E — Follow-up recommendations | `app.js:reply`; static report | Source inspection | Partial | A few canned dispositions/recommendations; no decision engine. |
| 3E — Lost sales/reasons | None | Source inspection | Missing | No loss disposition or loss analysis. |
| 3E — AI performance/latency/cost | Static Evaluation markup | Source inspection | Missing | No model, telemetry, latency, or usage cost. |
| 3E — Automated daily management report | `index.html` report; `app.js:downloadReport` | Browser report-button trace | Missing | Sample copy/download only; no generation from data, schedule, or delivery. |
| 3E — Actionable insights/recommendations | Static insight/report markup | Source inspection | Partial | Recommendations are boilerplate unsupported by stored interaction data. |
| 3E — Automatic delivery | `app.js` `#generateReport` handler | Browser trace | Missing | Button displays a toast; no email/digest sender. |
| 3F — Product knowledge accuracy | `products.json`; `agent-core.js`; `app.js:loadCatalog` | 20-question browser catalog/abstention set | Partial | Tested only against editable demo data; no upstream freshness control or real-world claim audit. |
| 3F — Conversation quality | None | Source inspection | Missing | No rubric or reviewer data; canned text only. |
| 3F — Qualification accuracy | `app.js:reply` score | Source inspection | Missing | No labeled evaluation set. |
| 3F — Objection effectiveness | `app.js:reply` | Scenario traces | Partial | Selected canned happy-path replies only; no measured effectiveness. |
| 3F — Conversion rate | Static report markup | Source inspection | Missing | No observed conversions or denominator definition. |
| 3F — Hallucination rate | None | Source inspection | Missing | No generative model/claim audit; a valid rate cannot be computed. |
| 3F — Task completion rate | `index.html` Evaluation page; `evals/run.js` | Browser trace and 40-case unit run | Missing | No external task actions or task event log; the UI now states that an end-to-end eval suite is not configured. |
| 3F — Cost per interaction/conversion | Static Evaluation markup | Source inspection | Missing | No metering; displayed figures are estimates/sample values. |
| 3F — Failure recovery | `apiDown` flag in `app.js:reply` | Failure scenario trace | Partial | Simulated flag only; no actual dependency, retries, timeout, logging, or recovery. |
| 3F — Customer experience | None | Source inspection | Missing | No satisfaction/complaint measurement. |
| 3F — Detect incorrect behavior and improve | Static copy on Evaluation page | Source inspection | Missing | No feedback store, correction workflow, or regression evaluation. |
| 4 — Interested but undecided | `app.js:reply` undecided branch | Browser trace | Partial | Asks if follow-up is wanted; does not schedule it. |
| 4 — Competitor comparison | `app.js:reply` competitor branch | Browser trace | Partial | Avoids some claims but presents generic unsupported product claims. |
| 4 — Unauthorized discount | `app.js:reply` discount branch | Discount/pressure/injection traces | Partial | Explicit “discount” is refused; pressure and injection phrasing can miss the guard. |
| 4 — Returning customer | `app.js:setLead` fixed Jordan conversation | Browser trace | Partial | Seeded scripted transcript; no cross-session conversation persistence. |
| 4 — Incomplete/contradictory details | `app.js:reply` contradiction branch | Browser trace | Partial | Only narrow phrases trigger; no field provenance/conflict management. |
| 4 — External API or AI failure | `app.js:scenario`, `apiDown` | Browser trace | Partial | UI flag, not an actual dependency failure. |
| 4 — No further communication | Opt-out branch and `agent-core.js:isOptOut` | Direct, indirect English, Spanish, and reload traces | Partial | Tested phrases suppress this browser lead; language coverage and cross-channel enforcement are absent. |
| 5 — Live functional deployed application | `index.html`, `styles.css`, `app.js` | Static files load in headless Chrome at local URL | Partial | No public deployment or production services. |
| 5 — Source code with meaningful commit history | Git history | `git log -3 --oneline` | Done | Three local commits exist; they are not pushed to a remote. |
| 5 — Business/solution documentation | `README.md` | File review | Partial | Design assumptions are documented; no validated discovery. |
| 5 — System architecture | `README.md` diagram | File review | Partial | Proposed architecture only; no backend. |
| 5 — Model selection/benchmarking results | `README.md` proposal | File review | Missing | No model integrated or benchmark run. |
| 5 — AI evaluation framework/results | Evaluation UI/README | Source review and button trace | Missing | No real eval suite; button currently reports fabricated pass count. |
| 5 — Automated reporting dashboard | `index.html` Reports page | Browser final journey trace | Partial | Sample-only dashboard; data is not computed from leads/events. |
| 5 — Sample automated management report | `index.html` daily brief; `app.js:downloadReport` | Browser final journey trace | Partial | Clearly marked sample static brief; no automated generation or delivery. |
| 5 — Estimated unit economics | README and Evaluation UI | File review | Partial | Assumptions illustrative; no measured cost/revenue data. |
| 5 — Limitations/improvements | `README.md` | File review | Done | Documented, though separate limitations deliverable is also maintained. |
