// src/routes/auth.routes.js
import express from 'express';
import { authController } from '../controllers/auth.controller.js';
import { registerValidator, loginValidator } from '../validators/auth.validator.js';
import { handleValidationErrors } from '../middlewares/validate.middleware.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Public routes
router.post(
  '/register',
  registerValidator,
  handleValidationErrors,
  authController.register
);

router.post(
  '/login',
  loginValidator,
  handleValidationErrors,
  authController.login
);

// Protected routes
router.get('/me', verifyToken, authController.getProfile);

export default router;
