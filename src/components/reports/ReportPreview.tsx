import React from 'react';
import { Project } from '../../types';
import { formatCurrency } from '../../lib/calculations/totalEstimator';
import { Button } from '../ui/Button';

interface ReportPreviewProps {
  project: Project;
  onExport: () => void;
  onPrint: () => void;
}

export const ReportPreview: React.FC<ReportPreviewProps> = ({
  project,
  onExport,
  onPrint,
}) => {
  const costPerSqFt = project.costBreakdown.total / project.builtUpArea;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-xl md:text-2xl font-bold">Construction Cost Report</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="secondary" onClick={onPrint} className="flex-1 sm:flex-none">
            Print
          </Button>
          <Button variant="primary" onClick={onExport} className="flex-1 sm:flex-none">
            Export PDF
          </Button>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-200 p-4 md:p-8 space-y-6">
        {/* Header */}
        <div className="text-center border-b-2 border-gray-300 pb-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            House Construction Cost Estimate
          </h1>
          <p className="text-gray-600 mt-2">India</p>
        </div>

        {/* Project Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Project Name</p>
            <p className="font-semibold">{project.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Location</p>
            <p className="font-semibold">{project.location}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">House Type</p>
            <p className="font-semibold">{project.houseType}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Built-up Area</p>
            <p className="font-semibold">{project.builtUpArea} sq ft</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Region</p>
            <p className="font-semibold">{project.region}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Date</p>
            <p className="font-semibold">
              {new Date(project.createdAt).toLocaleDateString('en-IN')}
            </p>
          </div>
        </div>

        {/* Cost Summary */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Cost Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Material Cost</span>
              <span className="font-semibold">
                {formatCurrency(project.costBreakdown.materials)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Labor Cost</span>
              <span className="font-semibold">
                {formatCurrency(project.costBreakdown.labor)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Overhead (12%)</span>
              <span className="font-semibold">
                {formatCurrency(project.costBreakdown.overhead)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Contingency (8%)</span>
              <span className="font-semibold">
                {formatCurrency(project.costBreakdown.contingency)}
              </span>
            </div>
            <div className="border-t pt-2 flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">
                {formatCurrency(project.costBreakdown.subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>GST (18%)</span>
              <span className="font-semibold">
                {formatCurrency(project.costBreakdown.gst)}
              </span>
            </div>
            <div className="border-t-2 pt-2 flex justify-between text-lg">
              <span className="font-bold">Grand Total</span>
              <span className="font-bold text-purple-600">
                {formatCurrency(project.costBreakdown.total)}
              </span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-gray-600">
              Cost per sq ft: <strong>{formatCurrency(costPerSqFt)}</strong>
            </p>
          </div>
        </div>

        {/* Terms */}
        <div className="text-sm text-gray-600 space-y-1">
          <h4 className="font-semibold">Terms & Conditions:</h4>
          <ul className="list-disc list-inside space-y-1">
            <li>Estimates are based on current market rates</li>
            <li>Actual costs may vary based on site conditions</li>
            <li>GST included as per current rates (18%)</li>
            <li>Contingency allowance for unforeseen expenses</li>
            <li>Valid for 30 days from date of issue</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 pt-4 border-t">
          <p>Generated by House Construction Estimation App</p>
        </div>
      </div>
    </div>
  );
};
