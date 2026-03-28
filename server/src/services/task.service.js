// src/services/task.service.js
import { PrismaClient } from '@prisma/client';
import { ApiError } from '../utils/ApiError.js';

const prisma = new PrismaClient();

export const taskService = {
  async createTask(userId, taskData) {
  const task = await prisma.task.create({
    data: {
      ...taskData,
      dueDate: taskData.dueDate ? new Date(taskData.dueDate) : null,
      userId
    }
  });

  return task;
},

  async getAllTasks(userId, filters = {}) {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = filters;

    const skip = (page - 1) * limit;

    // Build where clause
    const where = { userId };
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Fetch tasks
    const tasks = await prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder }
    });

    // Get total count
    const total = await prisma.task.count({ where });

    return {
      tasks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  },

  async getTaskById(taskId, userId) {
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      }
    });

    if (!task) {
      throw ApiError.notFound('Task not found');
    }

    return task;
  },

  async updateTask(taskId, userId, updateData) {
  const task = await this.getTaskById(taskId, userId);

  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      ...updateData,
      dueDate: updateData.dueDate ? new Date(updateData.dueDate) : updateData.dueDate,
      updatedAt: new Date()
    }
  });

  return updatedTask;
},

  async deleteTask(taskId, userId) {
    const task = await this.getTaskById(taskId, userId);

    await prisma.task.delete({
      where: { id: taskId }
    });

    return { message: 'Task deleted successfully' };
  },

  async getTaskStats(userId) {
    const stats = await prisma.task.groupBy({
      by: ['status'],
      where: { userId },
      _count: true
    });

    const formattedStats = {
      PENDING: 0,
      IN_PROGRESS: 0,
      COMPLETED: 0
    };

    stats.forEach(stat => {
      formattedStats[stat.status] = stat._count;
    });

    return {
      ...formattedStats,
      total: Object.values(formattedStats).reduce((a, b) => a + b, 0)
    };
  }
};
