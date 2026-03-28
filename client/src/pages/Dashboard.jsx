// src/pages/Dashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Loader } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { TaskForm } from '../components/TaskForm';
import { TaskCard } from '../components/TaskCard';
import { StatsCards } from '../components/StatsCards';
import { FilterBar } from '../components/FilterBar';
import { Pagination } from '../components/Pagination';
import { Toast } from '../components/Toast';
import { useTasks } from '../hooks/useTasks';

export const Dashboard = () => {
  const { tasks, stats, pagination, loading, error, fetchTasks, fetchStats, createTask, updateTask, deleteTask } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [toastType, setToastType] = useState('success');
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    status: '',
    priority: '',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });

  // Load initial data
  useEffect(() => {
    fetchTasks(filters);
    fetchStats();
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    fetchTasks(newFilters);
  }, [fetchTasks]);

  const handlePageChange = useCallback((newPage) => {
    const newFilters = { ...filters, page: newPage };
    setFilters(newFilters);
    fetchTasks(newFilters);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [filters, fetchTasks]);

  const handleCreateTask = async (taskData) => {
    setFormLoading(true);
    try {
      await createTask(taskData);
      showToast('Task created successfully!', 'success');
      setShowForm(false);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to create task', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateTask = async (taskData) => {
    setFormLoading(true);
    try {
      await updateTask(editingTask.id, taskData);
      showToast('Task updated successfully!', 'success');
      setEditingTask(null);
      setShowForm(false);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update task', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
      showToast('Task status updated!', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update status', 'error');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      showToast('Task deleted successfully!', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete task', 'error');
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />

      {/* Toast */}
      {toastMessage && <Toast type={toastType} message={toastMessage} />}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Task Manager</h1>
            <p className="text-gray-600">Organize and track your tasks efficiently</p>
          </div>
          <button
            onClick={() => {
              setEditingTask(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            Create Task
          </button>
        </div>

        {/* Stats */}
        <StatsCards stats={stats} />

        {/* Filter Bar */}
        <FilterBar filters={filters} onFilterChange={handleFilterChange} />

        {/* Tasks Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
        ) : (
          <>
            {/* Tasks Grid */}
            {tasks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <Plus className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No tasks found</h3>
                <p className="text-gray-600 mb-6">Create your first task to get started</p>
                <button
                  onClick={() => {
                    setEditingTask(null);
                    setShowForm(true);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Create Task
                </button>
              </div>
            )}

            {/* Pagination */}
            {tasks.length > 0 && <Pagination pagination={pagination} onPageChange={handlePageChange} />}
          </>
        )}
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onClose={handleCloseForm}
          initialTask={editingTask}
          loading={formLoading}
        />
      )}
    </div>
  );
};
