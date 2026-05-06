import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { CostBreakdown } from '../../types';
import { getCostBreakdownPercentage } from '../../lib/calculations/totalEstimator';

interface CostBreakdownChartProps {
  breakdown: CostBreakdown;
}

const COLORS = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];

export const CostBreakdownChart: React.FC<CostBreakdownChartProps> = ({ breakdown }) => {
  const percentages = getCostBreakdownPercentage(breakdown);

  const data = [
    { name: 'Materials', value: percentages.materials, color: COLORS[0] },
    { name: 'Labor', value: percentages.labor, color: COLORS[1] },
    { name: 'Overhead', value: percentages.overhead, color: COLORS[2] },
    { name: 'Contingency', value: percentages.contingency, color: COLORS[3] },
    { name: 'GST', value: percentages.gst, color: COLORS[4] },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Cost Breakdown</h3>
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={60}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
