import { DIAMETER_SPECS } from '@/data/company';

export interface CalculatorRowInput {
  id: string;
  diameterMm: number;
  lengthMeters: number;
  barCount: number;
}

export interface CalculatorRowResult extends CalculatorRowInput {
  nominalWeightKgPerM: number;
  theoreticalD2Over162KgPerM: number;
  weightPerBarKg: number;
  totalWeightKg: number;
  totalWeightTonnes: number;
  theoreticalTotalKg: number;
  minToleranceTotalKg: number;
  maxToleranceTotalKg: number;
}

export interface CalculatorSummary {
  rows: CalculatorRowResult[];
  totalBars: number;
  totalLengthMeters: number;
  totalWeightKg: number;
  totalWeightTonnes: number;
  theoreticalTotalKg: number;
  minToleranceTotalKg: number;
  maxToleranceTotalKg: number;
}

export function getDiameterSpec(diameterMm: number) {
  const spec = DIAMETER_SPECS.find((d) => d.mm === diameterMm);
  if (!spec) {
    throw new Error(`Unsupported bar diameter: ${diameterMm} mm`);
  }
  return spec;
}

export function calculateRebarRow(input: CalculatorRowInput): CalculatorRowResult {
  const spec = getDiameterSpec(input.diameterMm);
  const safeLength = Number.isFinite(input.lengthMeters) && input.lengthMeters > 0 ? input.lengthMeters : 0;
  const safeCount = Number.isFinite(input.barCount) && input.barCount > 0 ? Math.floor(input.barCount) : 0;

  const nominal = spec.nominalWeightKgPerM;
  const theoreticalPerM = (input.diameterMm * input.diameterMm) / 162;

  const weightPerBarKg = nominal * safeLength;
  const totalWeightKg = weightPerBarKg * safeCount;
  const theoreticalTotalKg = theoreticalPerM * safeLength * safeCount;

  return {
    ...input,
    lengthMeters: safeLength,
    barCount: safeCount,
    nominalWeightKgPerM: nominal,
    theoreticalD2Over162KgPerM: Number(theoreticalPerM.toFixed(4)),
    weightPerBarKg: Number(weightPerBarKg.toFixed(3)),
    totalWeightKg: Number(totalWeightKg.toFixed(2)),
    totalWeightTonnes: Number((totalWeightKg / 1000).toFixed(4)),
    theoreticalTotalKg: Number(theoreticalTotalKg.toFixed(2)),
    minToleranceTotalKg: Number((spec.minToleranceKgPerM * safeLength * safeCount).toFixed(2)),
    maxToleranceTotalKg: Number((spec.maxToleranceKgPerM * safeLength * safeCount).toFixed(2)),
  };
}

export function calculateRebarSummary(inputs: CalculatorRowInput[]): CalculatorSummary {
  const rows = inputs.map(calculateRebarRow);
  const totalBars = rows.reduce((sum, r) => sum + r.barCount, 0);
  const totalLengthMeters = rows.reduce((sum, r) => sum + r.lengthMeters * r.barCount, 0);
  const totalWeightKg = rows.reduce((sum, r) => sum + r.totalWeightKg, 0);
  const theoreticalTotalKg = rows.reduce((sum, r) => sum + r.theoreticalTotalKg, 0);
  const minToleranceTotalKg = rows.reduce((sum, r) => sum + r.minToleranceTotalKg, 0);
  const maxToleranceTotalKg = rows.reduce((sum, r) => sum + r.maxToleranceTotalKg, 0);

  return {
    rows,
    totalBars,
    totalLengthMeters: Number(totalLengthMeters.toFixed(2)),
    totalWeightKg: Number(totalWeightKg.toFixed(2)),
    totalWeightTonnes: Number((totalWeightKg / 1000).toFixed(3)),
    theoreticalTotalKg: Number(theoreticalTotalKg.toFixed(2)),
    minToleranceTotalKg: Number(minToleranceTotalKg.toFixed(2)),
    maxToleranceTotalKg: Number(maxToleranceTotalKg.toFixed(2)),
  };
}
