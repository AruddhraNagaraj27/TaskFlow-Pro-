// prisma/seed.js
import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  // Create demo user
  const salt = await bcryptjs.genSalt(10);
  const passwordHash = await bcryptjs.hash('Demo@123', salt);

  const user = await prisma.user.create({
    data: {
      email: 'demo@taskflow.com',
      name: 'Demo User',
      passwordHash
    }
  });

  // Create sample tasks
  const tasks = [
    {
      title: 'Complete Project Documentation',
      description: 'Write comprehensive README and API documentation',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      userId: user.id,
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
    },
    {
      title: 'Setup Database',
      description: 'Configure PostgreSQL and Prisma migrations',
      status: 'COMPLETED',
      priority: 'HIGH',
      userId: user.id
    },
    {
      title: 'Design UI Components',
      description: 'Create Tailwind CSS styled components',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      userId: user.id,
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    },
    {
      title: 'Implement Authentication',
      description: 'Add JWT authentication and protected routes',
      status: 'COMPLETED',
      priority: 'HIGH',
      userId: user.id
    },
    {
      title: 'Add Unit Tests',
      description: 'Write tests for backend APIs',
      status: 'PENDING',
      priority: 'MEDIUM',
      userId: user.id,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
    },
    {
      title: 'Deploy to Production',
      description: 'Deploy frontend and backend to cloud',
      status: 'PENDING',
      priority: 'LOW',
      userId: user.id,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
  ];

  for (const task of tasks) {
    await prisma.task.create({
      data: task
    });
  }

  console.log('✅ Database seeded successfully!');
  console.log('📧 Demo email: demo@taskflow.com');
  console.log('🔐 Demo password: Demo@123');
}

main()
  .catch(e => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
