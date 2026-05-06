import React from 'react';
import { Material } from '../../types';
import { formatCurrency } from '../../lib/calculations/totalEstimator';

interface MaterialListProps {
  materials: Material[];
}

export const MaterialList: React.FC<MaterialListProps> = ({ materials }) => {
  const totalCost = materials.reduce((sum, m) => sum + m.totalCost, 0);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Material Schedule</h3>
      <div className="overflow-x-auto -mx-4 md:mx-0">
        <table className="w-full border-collapse min-w-[500px]">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left border text-sm md:text-base">Material</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Quantity</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Unit</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Rate</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((material) => (
              <tr key={material.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border text-sm md:text-base">{material.type}</td>
                <td className="px-4 py-2 text-right border text-sm md:text-base">{material.quantity}</td>
                <td className="px-4 py-2 text-right border text-sm md:text-base">{material.unit}</td>
                <td className="px-4 py-2 text-right border text-sm md:text-base">{formatCurrency(material.rate)}</td>
                <td className="px-4 py-2 text-right border font-semibold text-sm md:text-base">
                  {formatCurrency(material.totalCost)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-100 font-bold">
              <td colSpan={4} className="px-4 py-2 text-right border text-sm md:text-base">
                Total Material Cost
              </td>
              <td className="px-4 py-2 text-right border text-sm md:text-base">
                {formatCurrency(totalCost)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
