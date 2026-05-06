import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MaterialRate, MaterialType, LaborRate, LaborCategory, Region } from '../types';
import { materialRates as defaultMaterialRates } from '../lib/pricing/materialRates';
import { laborRates as defaultLaborRates } from '../lib/pricing/laborRates';

interface PricingStore {
  materialRates: Record<MaterialType, MaterialRate>;
  laborRates: Record<LaborCategory, Record<Region, LaborRate>>;
  updateMaterialRate: (type: MaterialType, rate: number) => void;
  updateLaborRate: (category: LaborCategory, region: Region, rate: number) => void;
  resetToDefaults: () => void;
  getMaterialRate: (type: MaterialType) => MaterialRate;
  getLaborRate: (category: LaborCategory, region: Region) => LaborRate;
}

export const usePricingStore = create<PricingStore>()(
  persist(
    (set, get) => ({
      materialRates: defaultMaterialRates,
      laborRates: defaultLaborRates,

      updateMaterialRate: (type, rate) => {
        set((state) => ({
          materialRates: {
            ...state.materialRates,
            [type]: {
              ...state.materialRates[type],
              rate,
              lastUpdated: new Date().toISOString(),
            },
          },
        }));
      },

      updateLaborRate: (category, region, rate) => {
        set((state) => ({
          laborRates: {
            ...state.laborRates,
            [category]: {
              ...state.laborRates[category],
              [region]: {
                ...state.laborRates[category][region],
                rate,
                lastUpdated: new Date().toISOString(),
              },
            },
          },
        }));
      },

      resetToDefaults: () => {
        set({
          materialRates: defaultMaterialRates,
          laborRates: defaultLaborRates,
        });
      },

      getMaterialRate: (type) => {
        return get().materialRates[type] || defaultMaterialRates[type];
      },

      getLaborRate: (category, region) => {
        return get().laborRates[category]?.[region] || defaultLaborRates[category]?.[region];
      },
    }),
    {
      name: 'pricing-storage',
    }
  )
);
