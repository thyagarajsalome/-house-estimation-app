import { CostBreakdown, HouseType } from '../../types';
import { calculateMaterialCost } from './materialCalculator';
import { calculateLaborCost } from './laborCalculator';

export const OVERHEAD_PERCENTAGE = 0.12; // 12% overhead
export const CONTINGENCY_PERCENTAGE = 0.08; // 8% contingency
export const GST_PERCENTAGE = 0.18; // 18% GST

export const calculateTotalEstimate = (
  houseType: HouseType,
  region: string,
  builtUpArea: number,
  customMaterials?: any[],
  customLabor?: any[]
): CostBreakdown => {
  const { materials, totalCost: materialCost } = calculateMaterialCost(
    houseType,
    builtUpArea,
    customMaterials
  );

  const { labor, totalCost: laborCost } = calculateLaborCost(
    houseType,
    region as any,
    builtUpArea,
    customLabor
  );

  const subtotal = materialCost + laborCost;
  const overhead = subtotal * OVERHEAD_PERCENTAGE;
  const contingency = subtotal * CONTINGENCY_PERCENTAGE;
  const preGstTotal = subtotal + overhead + contingency;
  const gst = preGstTotal * GST_PERCENTAGE;
  const total = preGstTotal + gst;

  return {
    materials: materialCost,
    labor: laborCost,
    overhead,
    contingency,
    subtotal,
    gst,
    total,
  };
};

export const calculateCostPerSqFt = (totalCost: number, builtUpArea: number): number => {
  return totalCost / builtUpArea;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getCostBreakdownPercentage = (breakdown: CostBreakdown): {
  materials: number;
  labor: number;
  overhead: number;
  contingency: number;
  gst: number;
} => {
  const total = breakdown.total;
  return {
    materials: (breakdown.materials / total) * 100,
    labor: (breakdown.labor / total) * 100,
    overhead: (breakdown.overhead / total) * 100,
    contingency: (breakdown.contingency / total) * 100,
    gst: (breakdown.gst / total) * 100,
  };
};
