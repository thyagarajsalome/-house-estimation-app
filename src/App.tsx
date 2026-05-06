import React, { useState, useEffect } from 'react';
import { Project, HouseType, Region } from './types';
import { useProjectStore } from './store/projectStore';
import { calculateTotalEstimate } from './lib/calculations/totalEstimator';
import { calculateMaterialCost } from './lib/calculations/materialCalculator';
import { calculateLaborCost } from './lib/calculations/laborCalculator';
import { ProjectList } from './components/project/ProjectList';
import { ProjectForm } from './components/project/ProjectForm';
import { MaterialList } from './components/estimation/MaterialList';
import { LaborList } from './components/estimation/LaborList';
import { CostSummary } from './components/estimation/CostSummary';
import { CostBreakdownChart } from './components/estimation/CostBreakdownChart';
import { ReportPreview } from './components/reports/ReportPreview';
import { ReportExport } from './components/reports/ReportExport';
import { Button } from './components/ui/Button';
import { usePricingStore } from './store/pricingStore';

type View = 'list' | 'new' | 'edit' | 'view' | 'report' | 'settings';

function App() {
  const { projects, currentProject, addProject, updateProject, setCurrentProject, updateProjectStatus } =
    useProjectStore();
  const { materialRates, laborRates, updateMaterialRate, updateLaborRate, resetToDefaults } =
    usePricingStore();
  const [view, setView] = useState<View>('list');
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  useEffect(() => {
    if (currentProject) {
      setEditingProject(currentProject);
    }
  }, [currentProject]);

  const handleNewProject = () => {
    setView('new');
  };

  const handleCreateProject = (data: {
    name: string;
    location: string;
    houseType: HouseType;
    builtUpArea: number;
    region: Region;
  }) => {
    const { materials, totalCost: materialCost } = calculateMaterialCost(
      data.houseType,
      data.builtUpArea
    );

    const { labor, totalCost: laborCost } = calculateLaborCost(
      data.houseType,
      data.region,
      data.builtUpArea
    );

    const costBreakdown = calculateTotalEstimate(
      data.houseType,
      data.region,
      data.builtUpArea
    );

    addProject({
      ...data,
      status: 'planning',
      materials,
      labor,
      costBreakdown,
    });

    setView('list');
  };

  const handleUpdateProject = (data: {
    name: string;
    location: string;
    houseType: HouseType;
    builtUpArea: number;
    region: Region;
  }) => {
    if (!editingProject) return;

    const { materials, totalCost: materialCost } = calculateMaterialCost(
      data.houseType,
      data.builtUpArea
    );

    const { labor, totalCost: laborCost } = calculateLaborCost(
      data.houseType,
      data.region,
      data.builtUpArea
    );

    const costBreakdown = calculateTotalEstimate(
      data.houseType,
      data.region,
      data.builtUpArea
    );

    updateProject(editingProject.id, {
      ...data,
      materials,
      labor,
      costBreakdown,
    });

    setView('list');
  };

  const handleSelectProject = (project: Project) => {
    setCurrentProject(project);
    setEditingProject(project);
    setView('view');
  };

  const handleEditProject = (project: Project) => {
    setCurrentProject(project);
    setEditingProject(project);
    setView('edit');
  };

  const handleViewReport = () => {
    setView('report');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    setView('list');
  };

  const handleUpdateMaterialRate = (type: string, rate: number) => {
    updateMaterialRate(type as any, rate);
  };

  const handleUpdateLaborRate = (category: string, region: string, rate: number) => {
    updateLaborRate(category as any, region as any, rate);
  };

  const handleResetRates = () => {
    if (window.confirm('Are you sure you want to reset all rates to defaults?')) {
      resetToDefaults();
    }
  };

  const handleStatusChange = (status: string) => {
    if (editingProject) {
      updateProjectStatus(editingProject.id, status as any);
      setEditingProject({ ...editingProject, status: status as any });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h1 className="text-xl md:text-2xl font-bold text-purple-600">
              House Construction Estimator
            </h1>
            <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
              <p className="text-sm text-gray-600">India</p>
              <Button variant="ghost" size="sm" onClick={() => setView('settings')}>
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {view === 'list' && (
          <ProjectList
            onSelectProject={handleSelectProject}
            onEditProject={handleEditProject}
            onNewProject={handleNewProject}
          />
        )}

        {(view === 'new' || view === 'edit') && (
          <div className="max-w-2xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" onClick={handleBack}>
                ← Back to Projects
              </Button>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
              <h2 className="text-xl md:text-2xl font-bold mb-6">
                {view === 'new' ? 'Create New Project' : 'Edit Project'}
              </h2>
              <ProjectForm
                onSubmit={
                  view === 'new' ? handleCreateProject : handleUpdateProject
                }
                initialData={
                  editingProject
                    ? {
                        name: editingProject.name,
                        location: editingProject.location,
                        houseType: editingProject.houseType,
                        builtUpArea: editingProject.builtUpArea,
                        region: editingProject.region,
                      }
                    : undefined
                }
              />
            </div>
          </div>
        )}

        {view === 'view' && editingProject && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <Button variant="ghost" onClick={handleBack}>
                ← Back to Projects
              </Button>
              <Button onClick={handleViewReport} className="w-full sm:w-auto">View Report</Button>
            </div>

            <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold mb-2">{editingProject.name}</h2>
                  <p className="text-gray-600 text-sm md:text-base">{editingProject.location}</p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <label className="text-sm text-gray-600">Status:</label>
                  <select
                    value={editingProject.status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full sm:w-auto"
                  >
                    <option value="planning">Planning</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Type:</span>{' '}
                  <span className="font-medium">{editingProject.houseType}</span>
                </div>
                <div>
                  <span className="text-gray-600">Area:</span>{' '}
                  <span className="font-medium">
                    {editingProject.builtUpArea} sq ft
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Region:</span>{' '}
                  <span className="font-medium">{editingProject.region}</span>
                </div>
                <div>
                  <span className="text-gray-600">Status:</span>{' '}
                  <span className="font-medium capitalize">
                    {editingProject.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
                <MaterialList materials={editingProject.materials} />
              </div>
              <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
                <LaborList labor={editingProject.labor} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
                <CostSummary
                  breakdown={editingProject.costBreakdown}
                  builtUpArea={editingProject.builtUpArea}
                />
              </div>
              <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
                <CostBreakdownChart breakdown={editingProject.costBreakdown} />
              </div>
            </div>
          </div>
        )}

        {view === 'report' && editingProject && (
          <div>
            <div className="mb-6">
              <Button variant="ghost" onClick={() => setView('view')}>
                ← Back to Project
              </Button>
            </div>
            <ReportPreview
              project={editingProject}
              onExport={() => {}}
              onPrint={handlePrint}
            />
          </div>
        )}

        {view === 'settings' && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" onClick={handleBack}>
                ← Back to Projects
              </Button>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-xl md:text-2xl font-bold">Pricing Settings</h2>
                <Button variant="danger" onClick={handleResetRates} className="w-full sm:w-auto">
                  Reset to Defaults
                </Button>
              </div>

              <div className="space-y-8">
                {/* Material Rates */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Material Rates</h3>
                  <div className="overflow-x-auto -mx-4 md:mx-0">
                    <table className="w-full border-collapse min-w-[500px]">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="px-4 py-2 text-left border text-sm md:text-base">Material</th>
                          <th className="px-4 py-2 text-left border text-sm md:text-base">Unit</th>
                          <th className="px-4 py-2 text-right border text-sm md:text-base">Rate (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(materialRates).map(([type, rate]) => (
                          <tr key={type} className="hover:bg-gray-50">
                            <td className="px-4 py-2 border text-sm md:text-base">{type}</td>
                            <td className="px-4 py-2 border text-sm md:text-base">{rate.unit}</td>
                            <td className="px-4 py-2 border">
                              <input
                                type="number"
                                value={rate.rate}
                                onChange={(e) =>
                                  handleUpdateMaterialRate(type, Number(e.target.value))
                                }
                                className="w-24 md:w-32 px-2 py-1 border rounded text-right text-sm"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Labor Rates */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Labor Rates (per day)</h3>
                  <div className="overflow-x-auto -mx-4 md:mx-0">
                    <table className="w-full border-collapse min-w-[600px]">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="px-4 py-2 text-left border text-sm md:text-base">Category</th>
                          <th className="px-4 py-2 text-left border text-sm md:text-base">North</th>
                          <th className="px-4 py-2 text-left border text-sm md:text-base">South</th>
                          <th className="px-4 py-2 text-left border text-sm md:text-base">East</th>
                          <th className="px-4 py-2 text-left border text-sm md:text-base">West</th>
                          <th className="px-4 py-2 text-left border text-sm md:text-base">Central</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(laborRates).map(([category, regionRates]) => (
                          <tr key={category} className="hover:bg-gray-50">
                            <td className="px-4 py-2 border font-medium text-sm md:text-base">{category}</td>
                            {(['North', 'South', 'East', 'West', 'Central'] as Region[]).map(
                              (region) => (
                                <td key={region} className="px-4 py-2 border">
                                  <input
                                    type="number"
                                    value={regionRates[region]?.rate || 0}
                                    onChange={(e) =>
                                      handleUpdateLaborRate(category, region, Number(e.target.value))
                                    }
                                    className="w-20 md:w-24 px-2 py-1 border rounded text-right text-sm"
                                  />
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-8 md:mt-12">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6 text-center text-xs md:text-sm text-gray-600">
          <p>House Construction Estimation App - India</p>
          <p className="mt-1">
            Estimates are based on current market rates and may vary
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
