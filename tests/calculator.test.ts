import assert from 'node:assert/strict';
import { calculateRebarRow, calculateRebarSummary } from '../src/lib/calculator.ts';

// 12mm nominal 0.888 kg/m * 12m * 10 bars = 106.56 kg
const row12 = calculateRebarRow({
  id: 'r1',
  diameterMm: 12,
  lengthMeters: 12,
  barCount: 10,
});
assert.equal(row12.nominalWeightKgPerM, 0.888);
assert.equal(row12.weightPerBarKg, 10.656);
assert.equal(row12.totalWeightKg, 106.56);
assert.equal(row12.totalWeightTonnes, 0.1066);

// 16mm nominal 1.580 kg/m * 12m * 5 bars = 94.80 kg
const row16 = calculateRebarRow({
  id: 'r2',
  diameterMm: 16,
  lengthMeters: 12,
  barCount: 5,
});
assert.equal(row16.totalWeightKg, 94.8);

const summary = calculateRebarSummary([
  { id: 'r1', diameterMm: 12, lengthMeters: 12, barCount: 10 },
  { id: 'r2', diameterMm: 16, lengthMeters: 12, barCount: 5 },
]);
assert.equal(summary.totalBars, 15);
assert.equal(summary.totalLengthMeters, 180);
assert.equal(summary.totalWeightKg, 201.36);
assert.equal(summary.totalWeightTonnes, 0.201);

// Negative/zero guard
const zeroRow = calculateRebarRow({
  id: 'r3',
  diameterMm: 8,
  lengthMeters: -5,
  barCount: 10,
});
assert.equal(zeroRow.totalWeightKg, 0);

console.log('ALL CALCULATOR TESTS PASSED');
