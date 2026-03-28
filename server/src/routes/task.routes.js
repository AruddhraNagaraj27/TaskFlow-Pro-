// src/routes/task.routes.js
import express from 'express';
import { taskController } from '../controllers/task.controller.js';
import {
  createTaskValidator,
  updateTaskValidator,
  listTasksValidator
} from '../validators/task.validator.js';
import { handleValidationErrors } from '../middlewares/validate.middleware.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

// All task routes require authentication
router.use(verifyToken);

// Task CRUD operations
router.post(
  '/',
  createTaskValidator,
  handleValidationErrors,
  taskController.createTask
);

router.get(
  '/',
  listTasksValidator,
  handleValidationErrors,
  taskController.getAllTasks
);

router.get('/stats', taskController.getTaskStats);

router.get('/:id', taskController.getTaskById);

router.patch(
  '/:id',
  updateTaskValidator,
  handleValidationErrors,
  taskController.updateTask
);

router.delete('/:id', taskController.deleteTask);

export default router;
