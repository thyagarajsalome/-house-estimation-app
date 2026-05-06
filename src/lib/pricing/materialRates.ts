import { MaterialRate, MaterialType, MaterialUnit } from '../../types';

export const materialRates: Record<MaterialType, MaterialRate> = {
  Cement: {
    type: 'Cement',
    rate: 380, // per 50kg bag (approximate Indian market rate)
    unit: 'bag',
    lastUpdated: new Date().toISOString(),
  },
  Steel: {
    type: 'Steel',
    rate: 65000, // per ton (TMT bars)
    unit: 'ton',
    lastUpdated: new Date().toISOString(),
  },
  Sand: {
    type: 'Sand',
    rate: 55, // per cubic ft (river sand)
    unit: 'cubic_ft',
    lastUpdated: new Date().toISOString(),
  },
  Aggregate: {
    type: 'Aggregate',
    rate: 45, // per cubic ft (20mm aggregate)
    unit: 'cubic_ft',
    lastUpdated: new Date().toISOString(),
  },
  Bricks: {
    type: 'Bricks',
    rate: 8500, // per 1000 bricks (red clay bricks)
    unit: 'piece',
    lastUpdated: new Date().toISOString(),
  },
  Tiles: {
    type: 'Tiles',
    rate: 45, // per sq ft (vitrified tiles)
    unit: 'sq_ft',
    lastUpdated: new Date().toISOString(),
  },
  Paint: {
    type: 'Paint',
    rate: 450, // per litre (emulsion paint)
    unit: 'litre',
    lastUpdated: new Date().toISOString(),
  },
  Plumbing: {
    type: 'Plumbing',
    rate: 150, // per sq ft (complete plumbing work)
    unit: 'sq_ft',
    lastUpdated: new Date().toISOString(),
  },
  Electrical: {
    type: 'Electrical',
    rate: 120, // per sq ft (complete electrical work)
    unit: 'sq_ft',
    lastUpdated: new Date().toISOString(),
  },
  Wood: {
    type: 'Wood',
    rate: 800, // per sq ft (teak wood)
    unit: 'sq_ft',
    lastUpdated: new Date().toISOString(),
  },
  Glass: {
    type: 'Glass',
    rate: 250, // per sq ft (tempered glass)
    unit: 'sq_ft',
    lastUpdated: new Date().toISOString(),
  },
  Custom: {
    type: 'Custom',
    rate: 0,
    unit: 'piece',
    lastUpdated: new Date().toISOString(),
  },
};

export const getMaterialRate = (type: MaterialType): MaterialRate => {
  return materialRates[type] || materialRates.Custom;
};

export const updateMaterialRate = (type: MaterialType, rate: number): void => {
  if (materialRates[type]) {
    materialRates[type].rate = rate;
    materialRates[type].lastUpdated = new Date().toISOString();
  }
};

export const getAllMaterialRates = (): MaterialRate[] => {
  return Object.values(materialRates);
};
