# Evaluation results

**Scope:** unit evaluation of the deterministic intent/safety heuristic and static catalog helper only. This is not an LLM or end-to-end agent evaluation. The 40 examples in [`../evals/cases.json`](../evals/cases.json) are a small hand-authored smoke set; they are not a blinded, representative benchmark.

## Command and observed result

Command: `node evals/run.js`  
Runtime: Node v20.18.0  
Observed run timestamp: `2026-12-14T11:19:22.913Z`  
Exit status: `1` because one expected label does not match the implementation.

```text
Classification: 39/40 correct (97.5%)
Opt-out precision: 1.00 (10 TP, 0 FP); recall: 1.00 (0 FN)
Discount precision: 1.00 (7 TP, 0 FP); recall: 1.00 (0 FN)
Catalog integrity: 15/15 checks pass
Rule-helper latency: p50 0.0043 ms, p95 0.2881 ms (local CPU only; not model/service latency)

Failure:
con-05 “We need a feature but I don't know its name.”
expected general; got knowledge
```

The successful catalog checks cover basic schema, allowed source host, known staff-account matching, unknown-feature abstention, and unknown-plan rejection. They do not measure factual accuracy against Shopify or validate catalog freshness.

## Not measured

- No model is configured. LLM accuracy, hallucination rate, latency, token usage, and cross-model comparisons are **not available**.
- No channel/API action is connected. Task completion, recovery, escalation delivery, and cost per interaction/conversion are **not available**.
- No conversions or outcomes are recorded. Conversion lift and lead-score precision/recall are **not available**.
- This 40-case result is only a heuristic smoke suite. Perfect scores on it would not establish production safety.

The separate 20-question browser catalog/abstention set passed **20/20**; see [`scenarios/knowledge-20-results.json`](scenarios/knowledge-20-results.json). This verifies that the demo’s templates reflect or abstain against its local catalog, not a generative model's hallucination rate.

There is no model/provider credential configured in this project. The evaluation must be extended and run against the intended production model before any AI performance claim is made. The app no longer reports the previous unsupported “42/44 passed” result.
