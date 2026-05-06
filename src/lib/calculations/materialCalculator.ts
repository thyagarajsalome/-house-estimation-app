import { Material, MaterialType, HouseType } from '../../types';
import { getMaterialRate } from '../pricing/materialRates';

export const materialQuantitiesByHouseType: Record<HouseType, Record<MaterialType, number>> = {
  '1BHK': {
    Cement: 80,
    Steel: 2,
    Sand: 500,
    Aggregate: 500,
    Bricks: 8000,
    Tiles: 400,
    Paint: 40,
    Plumbing: 0,
    Electrical: 0,
    Wood: 50,
    Glass: 20,
    Custom: 0,
  },
  '2BHK': {
    Cement: 120,
    Steel: 3,
    Sand: 750,
    Aggregate: 750,
    Bricks: 12000,
    Tiles: 600,
    Paint: 60,
    Plumbing: 0,
    Electrical: 0,
    Wood: 80,
    Glass: 30,
    Custom: 0,
  },
  '3BHK': {
    Cement: 180,
    Steel: 4.5,
    Sand: 1100,
    Aggregate: 1100,
    Bricks: 18000,
    Tiles: 900,
    Paint: 90,
    Plumbing: 0,
    Electrical: 0,
    Wood: 120,
    Glass: 45,
    Custom: 0,
  },
  '4BHK': {
    Cement: 240,
    Steel: 6,
    Sand: 1500,
    Aggregate: 1500,
    Bricks: 24000,
    Tiles: 1200,
    Paint: 120,
    Plumbing: 0,
    Electrical: 0,
    Wood: 160,
    Glass: 60,
    Custom: 0,
  },
  Villa: {
    Cement: 350,
    Steel: 9,
    Sand: 2200,
    Aggregate: 2200,
    Bricks: 35000,
    Tiles: 1800,
    Paint: 180,
    Plumbing: 0,
    Electrical: 0,
    Wood: 250,
    Glass: 100,
    Custom: 0,
  },
  Commercial: {
    Cement: 500,
    Steel: 15,
    Sand: 3500,
    Aggregate: 3500,
    Bricks: 50000,
    Tiles: 2500,
    Paint: 250,
    Plumbing: 0,
    Electrical: 0,
    Wood: 200,
    Glass: 200,
    Custom: 0,
  },
};

export const calculateMaterialCost = (
  houseType: HouseType,
  builtUpArea: number,
  customMaterials?: Material[]
): { materials: Material[]; totalCost: number } => {
  const baseQuantities = materialQuantitiesByHouseType[houseType];
  const areaMultiplier = builtUpArea / 1000; // Normalize to 1000 sq ft

  const materials: Material[] = [];

  Object.entries(baseQuantities).forEach(([type, baseQuantity]) => {
    if (type === 'Custom') return;

    const materialType = type as MaterialType;
    const rate = getMaterialRate(materialType);
    const quantity = Math.round(baseQuantity * areaMultiplier);
    const totalCost = quantity * rate.rate;

    materials.push({
      id: `${materialType}-${Date.now()}-${Math.random()}`,
      type: materialType,
      quantity,
      unit: rate.unit,
      rate: rate.rate,
      totalCost,
    });
  });

  // Add custom materials if provided
  if (customMaterials) {
    materials.push(...customMaterials);
  }

  const totalCost = materials.reduce((sum, material) => sum + material.totalCost, 0);

  return { materials, totalCost };
};

export const calculateMaterialCostForArea = (
  materialType: MaterialType,
  builtUpArea: number
): number => {
  const rate = getMaterialRate(materialType);
  const baseQuantity = 100; // Base quantity per 1000 sq ft
  const areaMultiplier = builtUpArea / 1000;
  const quantity = Math.round(baseQuantity * areaMultiplier);
  return quantity * rate.rate;
};
