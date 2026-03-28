// src/controllers/task.controller.js
import { taskService } from '../services/task.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const taskController = {
  async createTask(req, res, next) {
    try {
      const { title, description, priority, dueDate } = req.body;

const parsedDueDate = dueDate ? new Date(dueDate) : null;

if (dueDate && isNaN(parsedDueDate.getTime())) {
  return res.status(400).json({
    success: false,
    message: 'Invalid due date format. Use YYYY-MM-DD.'
  });
}

const task = await taskService.createTask(req.userId, {
  title,
  description,
  priority,
  dueDate: parsedDueDate
});
      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task
      });
    } catch (error) {
      next(error);
    }
  },

  async getAllTasks(req, res, next) {
    try {
      const filters = {
        page: req.query.page ? parseInt(req.query.page) : 1,
        limit: req.query.limit ? parseInt(req.query.limit) : 10,
        status: req.query.status,
        priority: req.query.priority,
        search: req.query.search,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'desc'
      };

      const result = await taskService.getAllTasks(req.userId, filters);

      res.json({
        success: true,
        message: 'Tasks retrieved successfully',
        ...result
      });
    } catch (error) {
      next(error);
    }
  },

  async getTaskById(req, res, next) {
    try {
      const task = await taskService.getTaskById(req.params.id, req.userId);

      res.json({
        success: true,
        message: 'Task retrieved',
        data: task
      });
    } catch (error) {
      next(error);
    }
  },

  async updateTask(req, res, next) {
    try {
      const task = await taskService.updateTask(req.params.id, req.userId, req.body);

      res.json({
        success: true,
        message: 'Task updated successfully',
        data: task
      });
    } catch (error) {
      next(error);
    }
  },

  async deleteTask(req, res, next) {
    try {
      const result = await taskService.deleteTask(req.params.id, req.userId);

      res.json({
        success: true,
        message: result.message,
        data: null
      });
    } catch (error) {
      next(error);
    }
  },

  async getTaskStats(req, res, next) {
    try {
      const stats = await taskService.getTaskStats(req.userId);

      res.json({
        success: true,
        message: 'Task statistics retrieved',
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }
};
