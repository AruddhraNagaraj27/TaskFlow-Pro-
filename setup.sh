#!/bin/bash

# TaskFlow Pro - Unix Quick Start Script
# For macOS and Linux users

set -e

echo ""
echo "========================================"
echo "  TaskFlow Pro - Quick Setup"
echo "========================================"
echo ""

# Check Node.js
echo "Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Install from: https://nodejs.org"
    exit 1
fi
echo "✓ Node.js $(node --version)"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not installed!"
    exit 1
fi
echo "✓ npm $(npm --version)"

# Check PostgreSQL
echo ""
echo "Checking PostgreSQL installation..."
if ! command -v psql &> /dev/null; then
    echo "ERROR: PostgreSQL is not installed!"
    echo "Install with:"
    echo "  macOS: brew install postgresql@15"
    echo "  Linux: sudo apt install postgresql"
    exit 1
fi
echo "✓ PostgreSQL $(psql --version)"

# Check PostgreSQL service
echo ""
echo "Checking PostgreSQL service..."
if ! pg_isready &> /dev/null; then
    echo "ERROR: PostgreSQL service is not running!"
    echo "Start with:"
    echo "  macOS: brew services start postgresql@15"
    echo "  Linux: sudo systemctl start postgresql"
    exit 1
fi
echo "✓ PostgreSQL service is running"

# Setup Backend
echo ""
echo "========================================"
echo "Setting up Backend..."
echo "========================================"
echo ""

cd server

if [ -f ".env" ]; then
    echo "✓ .env file already exists"
else
    echo "Creating .env file..."
    cp .env.example .env
    echo "✓ .env created"
    echo ""
    echo "Please edit server/.env with your database password"
fi

echo ""
echo "Installing backend dependencies..."
npm install > /dev/null 2>&1
echo "✓ Dependencies installed"

echo ""
echo "Creating database..."
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'taskflow_db'" | grep -q 1 || createdb -U postgres taskflow_db
echo "✓ Database created/exists"

echo ""
echo "Running database migrations..."
npx prisma migrate dev --name init > /dev/null 2>&1
echo "✓ Migrations completed"

echo ""
echo "Seeding sample data..."
npm run seed > /dev/null 2>&1
echo "✓ Sample data seeded"

echo "✓ Backend setup complete!"

# Setup Frontend
echo ""
echo "========================================"
echo "Setting up Frontend..."
echo "========================================"
echo ""

cd ../client

echo "Installing frontend dependencies..."
npm install > /dev/null 2>&1
echo "✓ Dependencies installed"

echo "✓ Frontend setup complete!"

# Summary
echo ""
echo "========================================"
echo "   Setup Complete! ✓"
echo "========================================"
echo ""
echo "To start your application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd server"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd client"
echo "  npm run dev"
echo ""
echo "Then visit:"
echo "  Frontend: http://localhost:5173"
echo "  Backend API: http://localhost:5000/api/v1"
echo ""
echo "Demo Credentials:"
echo "  Email: demo@taskflow.com"
echo "  Password: Demo@123"
echo ""
echo "========================================"
echo ""
