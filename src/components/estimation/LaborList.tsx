import React from 'react';
import { Labor } from '../../types';
import { formatCurrency } from '../../lib/calculations/totalEstimator';

interface LaborListProps {
  labor: Labor[];
}

export const LaborList: React.FC<LaborListProps> = ({ labor }) => {
  const totalCost = labor.reduce((sum, l) => sum + l.totalCost, 0);
  const totalManDays = labor.reduce((sum, l) => sum + l.workers * l.days, 0);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Labor Summary</h3>
      <div className="overflow-x-auto -mx-4 md:mx-0">
        <table className="w-full border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left border text-sm md:text-base">Category</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Workers</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Days</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Man-Days</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Daily Rate</th>
              <th className="px-4 py-2 text-right border text-sm md:text-base">Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {labor.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border text-sm md:text-base">{item.category}</td>
                <td className="px-4 py-2 text-right border text-sm md:text-base">{item.workers}</td>
                <td className="px-4 py-2 text-right border text-sm md:text-base">{item.days}</td>
                <td className="px-4 py-2 text-right border text-sm md:text-base">{item.workers * item.days}</td>
                <td className="px-4 py-2 text-right border text-sm md:text-base">{formatCurrency(item.dailyRate)}</td>
                <td className="px-4 py-2 text-right border font-semibold text-sm md:text-base">
                  {formatCurrency(item.totalCost)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-100 font-bold">
              <td colSpan={5} className="px-4 py-2 text-right border text-sm md:text-base">
                Total Labor Cost
              </td>
              <td className="px-4 py-2 text-right border text-sm md:text-base">
                {formatCurrency(totalCost)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm md:text-base text-blue-800">
          <strong>Total Man-Days:</strong> {totalManDays}
        </p>
      </div>
    </div>
  );
};
