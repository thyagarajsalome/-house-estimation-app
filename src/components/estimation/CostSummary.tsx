import React from 'react';
import { CostBreakdown } from '../../types';
import { formatCurrency, getCostBreakdownPercentage } from '../../lib/calculations/totalEstimator';
import { StatCard } from '../ui/Card';

interface CostSummaryProps {
  breakdown: CostBreakdown;
  builtUpArea: number;
}

export const CostSummary: React.FC<CostSummaryProps> = ({ breakdown, builtUpArea }) => {
  const percentages = getCostBreakdownPercentage(breakdown);
  const costPerSqFt = breakdown.total / builtUpArea;

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Cost Summary</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Material Cost"
          value={formatCurrency(breakdown.materials)}
          subtitle={`${percentages.materials.toFixed(1)}% of total`}
        />
        <StatCard
          title="Labor Cost"
          value={formatCurrency(breakdown.labor)}
          subtitle={`${percentages.labor.toFixed(1)}% of total`}
        />
        <StatCard
          title="Overhead (12%)"
          value={formatCurrency(breakdown.overhead)}
          subtitle={`${percentages.overhead.toFixed(1)}% of total`}
        />
        <StatCard
          title="Contingency (8%)"
          value={formatCurrency(breakdown.contingency)}
          subtitle={`${percentages.contingency.toFixed(1)}% of total`}
        />
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg p-4 md:p-6 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-purple-200 text-sm md:text-base">Subtotal</p>
            <p className="text-xl md:text-2xl font-bold">{formatCurrency(breakdown.subtotal)}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm md:text-base">GST (18%)</p>
            <p className="text-xl md:text-2xl font-bold">{formatCurrency(breakdown.gst)}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm md:text-base">Grand Total</p>
            <p className="text-2xl md:text-3xl font-bold">{formatCurrency(breakdown.total)}</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-gray-700">
          <strong>Cost per sq ft:</strong> {formatCurrency(costPerSqFt)}
        </p>
      </div>
    </div>
  );
};
