import { MaterialRate, MaterialType } from '../../types';
import { materialRates } from './materialRates';
import { laborRates, LaborCategory, Region } from './laborRates';

export interface RateUpdate {
  type: 'material' | 'labor';
  category?: MaterialType | LaborCategory;
  region?: Region;
  oldRate: number;
  newRate: number;
  timestamp: string;
}

export class RateUpdater {
  private updateHistory: RateUpdate[] = [];

  updateMaterialRate(type: MaterialType, newRate: number): RateUpdate {
    const oldRate = materialRates[type]?.rate || 0;
    materialRates[type].rate = newRate;
    materialRates[type].lastUpdated = new Date().toISOString();

    const update: RateUpdate = {
      type: 'material',
      category: type,
      oldRate,
      newRate,
      timestamp: new Date().toISOString(),
    };

    this.updateHistory.push(update);
    this.saveToStorage();
    return update;
  }

  updateLaborRate(category: LaborCategory, region: Region, newRate: number): RateUpdate {
    const oldRate = laborRates[category]?.[region]?.rate || 0;
    laborRates[category][region].rate = newRate;
    laborRates[category][region].lastUpdated = new Date().toISOString();

    const update: RateUpdate = {
      type: 'labor',
      category,
      region,
      oldRate,
      newRate,
      timestamp: new Date().toISOString(),
    };

    this.updateHistory.push(update);
    this.saveToStorage();
    return update;
  }

  getUpdateHistory(): RateUpdate[] {
    return this.updateHistory;
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem('rateUpdateHistory', JSON.stringify(this.updateHistory));
    } catch (error) {
      console.error('Failed to save rate update history:', error);
    }
  }

  loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('rateUpdateHistory');
      if (stored) {
        this.updateHistory = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load rate update history:', error);
    }
  }

  clearHistory(): void {
    this.updateHistory = [];
    localStorage.removeItem('rateUpdateHistory');
  }
}

export const rateUpdater = new RateUpdater();
rateUpdater.loadFromStorage();
