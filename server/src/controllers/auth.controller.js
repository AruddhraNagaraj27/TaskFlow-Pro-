// src/controllers/auth.controller.js
import { authService } from '../services/auth.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const authController = {
  async register(req, res, next) {
    try {
      const { email, name, password } = req.body;
      const result = await authService.register(email, name, password);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: result.user,
        token: result.token
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);

      res.json({
        success: true,
        message: 'Login successful',
        data: result.user,
        token: result.token
      });
    } catch (error) {
      next(error);
    }
  },

  async getProfile(req, res, next) {
    try {
      const user = await authService.getProfile(req.userId);

      res.json({
        success: true,
        message: 'Profile retrieved',
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
};
