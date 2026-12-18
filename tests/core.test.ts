import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demo, demoText, graficoSvg, FIELDS } from "../src/core.ts";
const good = {"connectionMin": 82.5, "bufferMin": 90, "lockerHours": 4.0, "luggageKg": 10, "walkMeters": 200};
const bad = {"connectionMin": 300, "bufferMin": 0, "lockerHours": 48, "luggageKg": 60, "walkMeters": 3000};
test("ideal values score high", () => { const r = analyze(good); assert.ok(r.score >= 95, String(r.score)); assert.equal(r.band, "excellent"); });
test("poor values score low with recommendations", () => { const r = analyze(bad); assert.ok(r.score < 50); assert.ok(r.recommendations.length >= 3); });
test("derived numbers are finite", () => { const r = analyze(good); assert.equal(r.derived.length, 2); assert.ok(r.derived.every(Number.isFinite)); });
test("validation rejects missing and out-of-range", () => {
  assert.throws(() => analyze({}), /missing_or_invalid/);
  const over = { ...good }; over[FIELDS[0].key] = FIELDS[0].max + 1;
  assert.throws(() => analyze(over), /out_of_range/);
});
test("demo is deterministic with summary", () => {
  const d = demo(); assert.equal(d.items.length, 6); assert.ok(d.summary.average > 0);
  assert.equal(demoText(), demoText()); assert.ok(demoText().includes("ARA 1869"));
});
test("grafico svg has accent and items", () => {
  const svg = graficoSvg(); assert.ok(svg.includes("#facc15")); assert.ok(svg.includes(demo().items[0].name));
  assert.equal(svg, graficoSvg());
});
