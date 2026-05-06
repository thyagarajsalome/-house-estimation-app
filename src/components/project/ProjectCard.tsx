import React from 'react';
import { Project } from '../../types';
import { formatCurrency } from '../../lib/calculations/totalEstimator';
import { Button } from '../ui/Button';

interface ProjectCardProps {
  project: Project;
  onView: (project: Project) => void;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onClone: (id: string) => void;
  onStatusChange?: (id: string, status: ProjectStatus) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onView,
  onEdit,
  onDelete,
  onClone,
  onStatusChange,
}) => {
  const statusColors = {
    planning: 'bg-yellow-100 text-yellow-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
          <p className="text-sm text-gray-600">{project.location}</p>
        </div>
        {onStatusChange ? (
          <select
            value={project.status}
            onChange={(e) => onStatusChange(project.id, e.target.value as ProjectStatus)}
            className={`px-2 py-1 rounded-full text-xs font-medium border-2 ${
              project.status === 'planning'
                ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
                : project.status === 'in-progress'
                ? 'bg-blue-100 text-blue-800 border-blue-300'
                : 'bg-green-100 text-green-800 border-green-300'
            }`}
          >
            <option value="planning">Planning</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        ) : (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              statusColors[project.status]
            }`}
          >
            {project.status}
          </span>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Type:</span>
          <span className="font-medium">{project.houseType}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Area:</span>
          <span className="font-medium">{project.builtUpArea} sq ft</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Region:</span>
          <span className="font-medium">{project.region}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total Cost:</span>
          <span className="font-bold text-purple-600">
            {formatCurrency(project.costBreakdown.total)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="primary" onClick={() => onView(project)} className="flex-1 min-w-[60px]">
          View
        </Button>
        <Button size="sm" variant="secondary" onClick={() => onEdit(project)} className="flex-1 min-w-[60px]">
          Edit
        </Button>
        <Button size="sm" variant="ghost" onClick={() => onClone(project.id)} className="flex-1 min-w-[60px]">
          Clone
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={() => onDelete(project.id)}
          className="flex-1 min-w-[60px]"
        >
          Delete
        </Button>
      </div>
    </div>
  );
};
