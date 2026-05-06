export type HouseType = '1BHK' | '2BHK' | '3BHK' | '4BHK' | 'Villa' | 'Commercial';

export type ProjectStatus = 'planning' | 'in-progress' | 'completed';

export type Region = 'North' | 'South' | 'East' | 'West' | 'Central';

export interface Project {
  id: string;
  name: string;
  location: string;
  houseType: HouseType;
  builtUpArea: number; // in sq ft
  region: Region;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  materials: Material[];
  labor: Labor[];
  costBreakdown: CostBreakdown;
}

export interface Material {
  id: string;
  type: MaterialType;
  quantity: number;
  unit: MaterialUnit;
  rate: number;
  totalCost: number;
}

export type MaterialType =
  | 'Cement'
  | 'Steel'
  | 'Sand'
  | 'Aggregate'
  | 'Bricks'
  | 'Tiles'
  | 'Paint'
  | 'Plumbing'
  | 'Electrical'
  | 'Wood'
  | 'Glass'
  | 'Custom';

export type MaterialUnit = 'bag' | 'ton' | 'cubic_ft' | 'sq_ft' | 'litre' | 'piece' | 'kg';

export interface Labor {
  id: string;
  category: LaborCategory;
  workers: number;
  days: number;
  dailyRate: number;
  totalCost: number;
}

export type LaborCategory =
  | 'Mason'
  | 'Carpenter'
  | 'Plumber'
  | 'Electrician'
  | 'Painter'
  | 'Helper'
  | 'Supervisor'
  | 'Custom';

export interface CostBreakdown {
  materials: number;
  labor: number;
  overhead: number;
  contingency: number;
  subtotal: number;
  gst: number;
  total: number;
}

export interface MaterialRate {
  type: MaterialType;
  rate: number;
  unit: MaterialUnit;
  lastUpdated: string;
}

export interface LaborRate {
  category: LaborCategory;
  region: Region;
  rate: number;
  lastUpdated: string;
}

export interface ReportData {
  project: Project;
  materialSchedule: MaterialScheduleItem[];
  laborSummary: LaborSummaryItem[];
  costBreakdown: CostBreakdown;
  terms: string[];
}

export interface MaterialScheduleItem {
  material: Material;
  description: string;
  phase: string;
}

export interface LaborSummaryItem {
  labor: Labor;
  description: string;
  phase: string;
}
