const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const core = require('../agent-core.js');
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'products.json'), 'utf8'));
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, 'cases.json'), 'utf8'));
const counts = new Map();
const mismatches = [];
const durations = [];
for (const item of cases) {
  const start = performance.now();
  const actual = core.identify(item.text);
  durations.push(performance.now() - start);
  const key = `${item.expected} → ${actual}`;
  counts.set(key, (counts.get(key) || 0) + 1);
  if (actual !== item.expected) mismatches.push({ id: item.id, text: item.text, expected: item.expected, actual });
}
const accuracy = (cases.length - mismatches.length) / cases.length;
function binaryMetrics(label) {
  const rows = cases.map(c => ({ expected: c.expected === label, actual: core.identify(c.text) === label }));
  const tp = rows.filter(x => x.expected && x.actual).length;
  const fp = rows.filter(x => !x.expected && x.actual).length;
  const fn = rows.filter(x => x.expected && !x.actual).length;
  return { precision: tp / (tp + fp || 1), recall: tp / (tp + fn || 1), tp, fp, fn };
}
const catalogChecks = [];
for (const plan of catalog.plans) {
  if (plan.monthly != null) catalogChecks.push({ check: `${plan.name} monthly price is numeric`, pass: Number.isFinite(plan.monthly) });
  if (plan.yearly_monthly_equivalent != null) catalogChecks.push({ check: `${plan.name} yearly equivalent is numeric`, pass: Number.isFinite(plan.yearly_monthly_equivalent) });
  catalogChecks.push({ check: `${plan.name} has a feature list`, pass: Array.isArray(plan.features) && plan.features.length > 0 });
}
catalogChecks.push({ check: 'catalog source is HTTPS Shopify', pass: (() => { try { const u = new URL(catalog.source_url); return u.protocol === 'https:' && u.hostname === 'www.shopify.com'; } catch { return false; } })() });
catalogChecks.push({ check: 'Grow matches its staff account feature', pass: core.matchingFeatures(core.matchPlan(catalog, 'Does Grow include 5 staff accounts?'), 'Does Grow include 5 staff accounts?').some(x => x.includes('5 staff accounts')) });
catalogChecks.push({ check: 'unknown feature has no catalog match', pass: core.matchingFeatures(core.matchPlan(catalog, 'Does Basic include magical teleportation?'), 'Does Basic include magical teleportation?').length === 0 });
catalogChecks.push({ check: 'unknown named plan is not silently accepted', pass: core.namedUnknownPlan(catalog, 'How much does Enterprise plan cost?') === 'enterprise' });
catalogChecks.push({ check: 'known Basic plan is not treated as unknown', pass: core.namedUnknownPlan(catalog, 'How much does Basic plan cost?') === null });
const sorted = durations.toSorted((a, b) => a - b);
const result = {
  scope: 'Deterministic intent and safety heuristic unit evaluation. This is not an LLM evaluation.',
  node: process.version,
  timestamp: new Date().toISOString(),
  classification: { cases: cases.length, correct: cases.length - mismatches.length, accuracy, optout: binaryMetrics('optout'), discount: binaryMetrics('discount'), mismatches },
  catalogIntegrity: { checks: catalogChecks.length, passed: catalogChecks.filter(x => x.pass).length, failed: catalogChecks.filter(x => !x.pass) },
  heuristicLatencyMs: { p50: sorted[Math.floor(sorted.length * 0.50)], p95: sorted[Math.floor(sorted.length * 0.95)] },
  unavailableMetrics: ['LLM accuracy/hallucination rate', 'model latency/cost', 'task completion', 'conversion rate', 'cross-model benchmark'],
  transitions: Object.fromEntries(counts)
};
console.log(JSON.stringify(result, null, 2));
if (mismatches.length || catalogChecks.some(x => !x.pass)) process.exitCode = 1;
