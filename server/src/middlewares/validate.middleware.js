// src/middlewares/validate.middleware.js
import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => ({
      field: err.path || err.param,
      message: err.msg
    }));
    
    throw ApiError.badRequest('Validation failed', errorMessages);
  }
  
  next();
};
