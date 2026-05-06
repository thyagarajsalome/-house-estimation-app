import { LaborRate, LaborCategory, Region } from '../../types';

export const laborRates: Record<LaborCategory, Record<Region, LaborRate>> = {
  Mason: {
    North: { category: 'Mason', region: 'North', rate: 750, lastUpdated: new Date().toISOString() },
    South: { category: 'Mason', region: 'South', rate: 700, lastUpdated: new Date().toISOString() },
    East: { category: 'Mason', region: 'East', rate: 680, lastUpdated: new Date().toISOString() },
    West: { category: 'Mason', region: 'West', rate: 800, lastUpdated: new Date().toISOString() },
    Central: { category: 'Mason', region: 'Central', rate: 720, lastUpdated: new Date().toISOString() },
  },
  Carpenter: {
    North: { category: 'Carpenter', region: 'North', rate: 800, lastUpdated: new Date().toISOString() },
    South: { category: 'Carpenter', region: 'South', rate: 750, lastUpdated: new Date().toISOString() },
    East: { category: 'Carpenter', region: 'East', rate: 720, lastUpdated: new Date().toISOString() },
    West: { category: 'Carpenter', region: 'West', rate: 850, lastUpdated: new Date().toISOString() },
    Central: { category: 'Carpenter', region: 'Central', rate: 780, lastUpdated: new Date().toISOString() },
  },
  Plumber: {
    North: { category: 'Plumber', region: 'North', rate: 750, lastUpdated: new Date().toISOString() },
    South: { category: 'Plumber', region: 'South', rate: 700, lastUpdated: new Date().toISOString() },
    East: { category: 'Plumber', region: 'East', rate: 680, lastUpdated: new Date().toISOString() },
    West: { category: 'Plumber', region: 'West', rate: 800, lastUpdated: new Date().toISOString() },
    Central: { category: 'Plumber', region: 'Central', rate: 720, lastUpdated: new Date().toISOString() },
  },
  Electrician: {
    North: { category: 'Electrician', region: 'North', rate: 800, lastUpdated: new Date().toISOString() },
    South: { category: 'Electrician', region: 'South', rate: 750, lastUpdated: new Date().toISOString() },
    East: { category: 'Electrician', region: 'East', rate: 720, lastUpdated: new Date().toISOString() },
    West: { category: 'Electrician', region: 'West', rate: 850, lastUpdated: new Date().toISOString() },
    Central: { category: 'Electrician', region: 'Central', rate: 780, lastUpdated: new Date().toISOString() },
  },
  Painter: {
    North: { category: 'Painter', region: 'North', rate: 700, lastUpdated: new Date().toISOString() },
    South: { category: 'Painter', region: 'South', rate: 650, lastUpdated: new Date().toISOString() },
    East: { category: 'Painter', region: 'East', rate: 630, lastUpdated: new Date().toISOString() },
    West: { category: 'Painter', region: 'West', rate: 750, lastUpdated: new Date().toISOString() },
    Central: { category: 'Painter', region: 'Central', rate: 680, lastUpdated: new Date().toISOString() },
  },
  Helper: {
    North: { category: 'Helper', region: 'North', rate: 450, lastUpdated: new Date().toISOString() },
    South: { category: 'Helper', region: 'South', rate: 400, lastUpdated: new Date().toISOString() },
    East: { category: 'Helper', region: 'East', rate: 380, lastUpdated: new Date().toISOString() },
    West: { category: 'Helper', region: 'West', rate: 500, lastUpdated: new Date().toISOString() },
    Central: { category: 'Helper', region: 'Central', rate: 420, lastUpdated: new Date().toISOString() },
  },
  Supervisor: {
    North: { category: 'Supervisor', region: 'North', rate: 1200, lastUpdated: new Date().toISOString() },
    South: { category: 'Supervisor', region: 'South', rate: 1100, lastUpdated: new Date().toISOString() },
    East: { category: 'Supervisor', region: 'East', rate: 1050, lastUpdated: new Date().toISOString() },
    West: { category: 'Supervisor', region: 'West', rate: 1300, lastUpdated: new Date().toISOString() },
    Central: { category: 'Supervisor', region: 'Central', rate: 1150, lastUpdated: new Date().toISOString() },
  },
  Custom: {
    North: { category: 'Custom', region: 'North', rate: 0, lastUpdated: new Date().toISOString() },
    South: { category: 'Custom', region: 'South', rate: 0, lastUpdated: new Date().toISOString() },
    East: { category: 'Custom', region: 'East', rate: 0, lastUpdated: new Date().toISOString() },
    West: { category: 'Custom', region: 'West', rate: 0, lastUpdated: new Date().toISOString() },
    Central: { category: 'Custom', region: 'Central', rate: 0, lastUpdated: new Date().toISOString() },
  },
};

export const getLaborRate = (category: LaborCategory, region: Region): LaborRate => {
  return laborRates[category]?.[region] || laborRates.Custom[region];
};

export const updateLaborRate = (category: LaborCategory, region: Region, rate: number): void => {
  if (laborRates[category] && laborRates[category][region]) {
    laborRates[category][region].rate = rate;
    laborRates[category][region].lastUpdated = new Date().toISOString();
  }
};

export const getAllLaborRates = (): LaborRate[] => {
  const rates: LaborRate[] = [];
  Object.values(laborRates).forEach(regionRates => {
    Object.values(regionRates).forEach(rate => {
      rates.push(rate);
    });
  });
  return rates;
};
