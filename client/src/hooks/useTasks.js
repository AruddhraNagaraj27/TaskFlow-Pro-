// src/hooks/useTasks.js
import { useState, useCallback } from 'react';
import api from '../api/axios';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ PENDING: 0, IN_PROGRESS: 0, COMPLETED: 0, total: 0 });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);
      if (filters.status) params.append('status', filters.status);
      if (filters.priority) params.append('priority', filters.priority);
      if (filters.search) params.append('search', filters.search);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);

      const response = await api.get(`/tasks?${params}`);
      setTasks(response.data.tasks);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const response = await api.get('/tasks/stats');
      setStats(response.data.data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    try {
      setError(null);
      const response = await api.post('/tasks', taskData);
      await fetchTasks({ page: 1, limit: pagination.limit });
      await fetchStats();
      return response.data.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      setError(message);
      throw err;
    }
  }, [fetchTasks, pagination.limit, fetchStats]);

  const updateTask = useCallback(async (taskId, updateData) => {
    try {
      setError(null);
      const response = await api.patch(`/tasks/${taskId}`, updateData);
      setTasks(tasks.map(t => t.id === taskId ? response.data.data : t));
      await fetchStats();
      return response.data.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update task';
      setError(message);
      throw err;
    }
  }, [tasks, fetchStats]);

  const deleteTask = useCallback(async (taskId) => {
    try {
      setError(null);
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter(t => t.id !== taskId));
      await fetchTasks({ page: pagination.page, limit: pagination.limit });
      await fetchStats();
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete task';
      setError(message);
      throw err;
    }
  }, [tasks, pagination, fetchTasks, fetchStats]);

  return {
    tasks,
    stats,
    pagination,
    loading,
    error,
    fetchTasks,
    fetchStats,
    createTask,
    updateTask,
    deleteTask
  };
};
