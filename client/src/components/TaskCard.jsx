// src/components/TaskCard.jsx
import React, { useState } from 'react';
import { Trash2, Edit, Calendar, Flag } from 'lucide-react';

export const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setIsDeleting(true);
      try {
        await onDelete(task.id);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const priorityColors = {
    LOW: 'bg-green-100 text-green-800 border-green-200',
    MEDIUM: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    HIGH: 'bg-red-100 text-red-800 border-red-200'
  };

  const statusColors = {
    PENDING: 'bg-slate-100 text-slate-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    COMPLETED: 'bg-green-100 text-green-800'
  };

  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < new Date() && task.status !== 'COMPLETED';

  return (
    <div className="bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all p-5 animate-slideIn">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold text-gray-900 flex-1 line-clamp-2">{task.title}</h3>
        <div className="flex gap-2 ml-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit task"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            title="Delete task"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
      )}

      {/* Meta Info */}
      <div className="flex flex-wrap gap-2 mb-4">
        {/* Priority */}
        <span className={`flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full border ${priorityColors[task.priority]}`}>
          <Flag className="w-3 h-3" />
          {task.priority}
        </span>

        {/* Due Date */}
        {dueDate && (
          <span className={`flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${
            isOverdue ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-gray-100 text-gray-800 border border-gray-200'
          }`}>
            <Calendar className="w-3 h-3" />
            {dueDate.toLocaleDateString()}
          </span>
        )}
      </div>

      {/* Status */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-2">Status</label>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className={`w-full px-3 py-2 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${statusColors[task.status]}`}
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>
    </div>
  );
};
