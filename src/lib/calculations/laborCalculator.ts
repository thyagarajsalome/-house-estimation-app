import { Labor, LaborCategory, HouseType, Region } from '../../types';
import { getLaborRate } from '../pricing/laborRates';

export const laborRequirementsByHouseType: Record<HouseType, Record<LaborCategory, { workers: number; days: number }>> = {
  '1BHK': {
    Mason: { workers: 4, days: 60 },
    Carpenter: { workers: 2, days: 30 },
    Plumber: { workers: 2, days: 20 },
    Electrician: { workers: 2, days: 20 },
    Painter: { workers: 3, days: 25 },
    Helper: { workers: 6, days: 60 },
    Supervisor: { workers: 1, days: 90 },
    Custom: { workers: 0, days: 0 },
  },
  '2BHK': {
    Mason: { workers: 6, days: 75 },
    Carpenter: { workers: 3, days: 40 },
    Plumber: { workers: 3, days: 25 },
    Electrician: { workers: 3, days: 25 },
    Painter: { workers: 4, days: 35 },
    Helper: { workers: 8, days: 75 },
    Supervisor: { workers: 1, days: 110 },
    Custom: { workers: 0, days: 0 },
  },
  '3BHK': {
    Mason: { workers: 8, days: 90 },
    Carpenter: { workers: 4, days: 50 },
    Plumber: { workers: 4, days: 30 },
    Electrician: { workers: 4, days: 30 },
    Painter: { workers: 5, days: 45 },
    Helper: { workers: 10, days: 90 },
    Supervisor: { workers: 2, days: 130 },
    Custom: { workers: 0, days: 0 },
  },
  '4BHK': {
    Mason: { workers: 10, days: 105 },
    Carpenter: { workers: 5, days: 60 },
    Plumber: { workers: 5, days: 35 },
    Electrician: { workers: 5, days: 35 },
    Painter: { workers: 6, days: 55 },
    Helper: { workers: 12, days: 105 },
    Supervisor: { workers: 2, days: 150 },
    Custom: { workers: 0, days: 0 },
  },
  Villa: {
    Mason: { workers: 15, days: 120 },
    Carpenter: { workers: 8, days: 80 },
    Plumber: { workers: 6, days: 45 },
    Electrician: { workers: 6, days: 45 },
    Painter: { workers: 8, days: 70 },
    Helper: { workers: 18, days: 120 },
    Supervisor: { workers: 3, days: 180 },
    Custom: { workers: 0, days: 0 },
  },
  Commercial: {
    Mason: { workers: 20, days: 150 },
    Carpenter: { workers: 10, days: 100 },
    Plumber: { workers: 8, days: 60 },
    Electrician: { workers: 8, days: 60 },
    Painter: { workers: 10, days: 90 },
    Helper: { workers: 25, days: 150 },
    Supervisor: { workers: 4, days: 220 },
    Custom: { workers: 0, days: 0 },
  },
};

export const calculateLaborCost = (
  houseType: HouseType,
  region: Region,
  builtUpArea: number,
  customLabor?: Labor[]
): { labor: Labor[]; totalCost: number } => {
  const baseRequirements = laborRequirementsByHouseType[houseType];
  const areaMultiplier = builtUpArea / 1000;

  const labor: Labor[] = [];

  Object.entries(baseRequirements).forEach(([category, requirement]) => {
    if (category === 'Custom') return;

    const laborCategory = category as LaborCategory;
    const rate = getLaborRate(laborCategory, region);
    const workers = Math.ceil(requirement.workers * areaMultiplier);
    const days = Math.ceil(requirement.days * areaMultiplier);
    const totalCost = workers * days * rate.rate;

    labor.push({
      id: `${laborCategory}-${Date.now()}-${Math.random()}`,
      category: laborCategory,
      workers,
      days,
      dailyRate: rate.rate,
      totalCost,
    });
  });

  // Add custom labor if provided
  if (customLabor) {
    labor.push(...customLabor);
  }

  const totalCost = labor.reduce((sum, l) => sum + l.totalCost, 0);

  return { labor, totalCost };
};

export const calculateLaborCostForCategory = (
  category: LaborCategory,
  region: Region,
  workers: number,
  days: number
): number => {
  const rate = getLaborRate(category, region);
  return workers * days * rate.rate;
};
