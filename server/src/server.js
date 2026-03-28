import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

// Import routes
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/task.routes.js';

// Import middleware
import { errorHandler } from './middlewares/error.middleware.js';

dotenv.config();
const app = express();
const prisma = new PrismaClient();

// Global middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Health check
app.get('/api/v1/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'TaskFlow Pro API is running ',
    version: 'v1'
  });
});

app.get('/api/v1', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to TaskFlow Pro API',
    endpoints: {
      health: '/api/v1/health',
      auth: '/api/v1/auth',
      tasks: '/api/v1/tasks'
    }
  });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Server startup
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 TaskFlow Pro Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api/v1`);
  console.log(`✅ Health Check: http://localhost:${PORT}/api/v1/health\n`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});

export default app;
