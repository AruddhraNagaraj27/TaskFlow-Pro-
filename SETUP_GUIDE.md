# 📖 TaskFlow Pro - Complete Setup Guide

## 🎯 Table of Contents
- [System Requirements](#system-requirements)
- [Windows Setup](#-windows-setup)
- [macOS Setup](#-macos-setup)
- [Linux Setup](#-linux-setup)
- [Docker Setup](#-docker-setup)
- [Verification Steps](#-verification-steps)
- [Troubleshooting](#-troubleshooting)

---

## System Requirements

### Minimum Requirements
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (comes with Node.js)
- **PostgreSQL**: v12 or higher
- **RAM**: 2GB minimum, 4GB recommended
- **Disk Space**: 1GB minimum

### Recommended Setup
- Node.js 20+ LTS
- PostgreSQL 15
- 4GB+ RAM
- Git installed

---

## 🪟 Windows Setup

### Step 1: Install Prerequisites

#### Install Node.js
1. Go to https://nodejs.org
2. Download **LTS version** (18+ or 20+)
3. Run the installer
4. Follow the installation wizard (accept defaults)
5. Restart your computer

#### Verify Node.js Installation
```cmd
node --version
npm --version
```

#### Install PostgreSQL
1. Download from https://www.postgresql.org/download/windows/
2. Run the installer
3. **Important**: Remember the password you set for the `postgres` user
4. Keep default port as 5432
5. Continue with setup

#### Verify PostgreSQL Installation
```cmd
psql --version
```

### Step 2: Clone the Project

```cmd
# Navigate to where you want the project
cd Documents

# Clone the repository
git clone <your-repo-url>
cd TaskFlow-Pro
```

### Step 3: Configure Environment

#### Backend Configuration
```cmd
cd server

# Create .env file
copy .env.example .env
```

Edit `.env` with your favorite editor (Notepad, VS Code, etc.):
```
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/taskflow_db"
JWT_SECRET="your-secret-key-here"
CLIENT_URL="http://localhost:5173"
```

### Step 4: Setup Database

#### Create Database
```cmd
# Open PostgreSQL command line
psql -U postgres

# Run these commands:
CREATE DATABASE taskflow_db;
\q
```

Or use pgAdmin (GUI) if you prefer.

### Step 5: Install Dependencies & Start Backend

```cmd
cd server

# Install npm packages
npm install

# Run Prisma migrations
npx prisma migrate dev --name init

# Seed sample data
npm run seed

# Start backend
npm run dev
```

**Backend is ready when you see:**
```
🚀 TaskFlow Pro Server running on http://localhost:5000
```

### Step 6: Setup Frontend (New Terminal)

```cmd
cd client

# Install dependencies
npm install

# Start frontend
npm run dev
```

**Frontend is ready when you see:**
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 7: Access the Application

Open your browser:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api/v1

**Demo Credentials:**
- Email: `demo@taskflow.com`
- Password: `Demo@123`

---

## 🍎 macOS Setup

### Step 1: Install Prerequisites

#### Install Node.js (Using Homebrew - Recommended)
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Verify installation
node --version
npm --version
```

#### Install PostgreSQL (Using Homebrew)
```bash
# Install PostgreSQL
brew install postgresql@15

# Start PostgreSQL service
brew services start postgresql@15

# Verify installation
psql --version
```

#### Install Git (if not installed)
```bash
brew install git
```

### Step 2: Clone the Project

```bash
# Navigate to preferred directory
cd ~/Documents

# Clone repository
git clone <your-repo-url>
cd TaskFlow-Pro
```

### Step 3: Configure Environment

#### Backend Configuration
```bash
cd server

# Copy environment template
cp .env.example .env

# Edit .env
nano .env
```

Press `Ctrl+X` to save and exit nano. Edit to:
```
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres@localhost:5432/taskflow_db"
JWT_SECRET="your-secret-key-here"
CLIENT_URL="http://localhost:5173"
```

### Step 4: Setup Database

```bash
# Create database
createdb taskflow_db

# Verify database was created
psql taskflow_db -c "SELECT 1;"
```

### Step 5: Install Dependencies & Start Backend

```bash
cd server

# Install packages
npm install

# Run migrations
npx prisma migrate dev --name init

# Seed data
npm run seed

# Start backend
npm run dev
```

### Step 6: Setup Frontend (New Terminal)

```bash
cd client

npm install
npm run dev
```

### Step 7: Access Application

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000/api/v1

**Demo Credentials:**
- Email: `demo@taskflow.com`
- Password: `Demo@123`

---

## 🐧 Linux Setup (Ubuntu/Debian)

### Step 1: Install Prerequisites

#### Update Package Manager
```bash
sudo apt update && sudo apt upgrade -y
```

#### Install Node.js
```bash
# Install Node.js and npm
sudo apt install -y nodejs npm

# Verify
node --version
npm --version
```

#### Install PostgreSQL
```bash
# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Verify
psql --version
```

#### Install Git
```bash
sudo apt install -y git
```

### Step 2: Clone Project

```bash
cd ~/
git clone <your-repo-url>
cd TaskFlow-Pro
```

### Step 3: Configure Environment

```bash
cd server
cp .env.example .env
nano .env
```

Edit .env:
```
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres@localhost:5432/taskflow_db"
JWT_SECRET="your-secret-key-here"
CLIENT_URL="http://localhost:5173"
```

### Step 4: Setup Database

```bash
# Connect to PostgreSQL
sudo -u postgres psql

# Run in PostgreSQL:
CREATE DATABASE taskflow_db;
\q
```

### Step 5: Backend Setup

```bash
cd server

npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

### Step 6: Frontend Setup (New Terminal)

```bash
cd client
npm install
npm run dev
```

### Step 7: Access Application

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000/api/v1

---

## 🐳 Docker Setup (All Platforms)

### Prerequisites
- Install Docker: https://www.docker.com/products/docker-desktop
- Install Docker Compose (included with Docker Desktop)

### Quick Start

```bash
# From project root
docker-compose up --build

# Wait for services to start...
# Frontend: http://localhost:5173
# Backend: http://localhost:5000
# PostgreSQL: localhost:5432
```

### First Time Setup with Docker

```bash
# Build and start all services
docker-compose up -d

# Wait 30 seconds for PostgreSQL to be ready, then:
# Seed the database
docker exec taskflow_api npm run seed

# Everything is ready!
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

---

## ✅ Verification Steps

### Verify Backend
```bash
# Health check
curl http://localhost:5000/api/v1/health
```

Expected response:
```json
{ "status": "OK", "timestamp": "2024-03-27T10:30:00.000Z" }
```

### Verify Database Connection
```bash
psql taskflow_db -c "SELECT COUNT(*) FROM users;"
```

### Verify Frontend
Visit http://localhost:5173 in your browser. You should see the login page.

### Test Login
1. Enter demo credentials:
   - Email: `demo@taskflow.com`
   - Password: `Demo@123`
2. Click Login
3. You should see the dashboard with sample tasks

---

## 🚀 Common Tasks

### Reset Database (⚠️ Deletes all data)
```bash
cd server
npx prisma migrate reset
npm run seed
```

### Add New Dependencies
```bash
# Backend
cd server
npm install <package-name>

# Frontend
cd client
npm install <package-name>
```

### Build for Production
```bash
# Frontend
cd client
npm run build
# Creates dist/ folder with optimized build

# Backend
# Just push to production with:
# npm start
```

### Run Postman Collection
1. Open Postman
2. Click "Import"
3. Select `postman/TaskFlow.postman_collection.json`
4. Set `token` variable after login request
5. Run all endpoints

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux - Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### PostgreSQL Connection Failed
```bash
# Windows - Restart PostgreSQL service
net stop postgresql-x64-15
net start postgresql-x64-15

# macOS
brew services restart postgresql@15

# Linux
sudo systemctl restart postgresql
```

### npm install Fails
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Database Already Exists
```bash
# Drop and recreate
dropdb taskflow_db
createdb taskflow_db
npx prisma migrate dev --name init
npm run seed
```

### Module Not Found Errors
```bash
# Ensure you're in correct directory
pwd  # Should show .../TaskFlow-Pro/server or .../TaskFlow-Pro/client

# Reinstall dependencies
npm install

# Clear Prisma cache
npx prisma generate
```

### Vite Port 5173 in Use
```bash
# Use different port
npm run dev -- --port 3000
```

---

## 📞 Getting Help

### Check Logs
```bash
# Backend errors
tail -f server/logs/*.log

# Frontend errors
# Check browser console (F12)
```

### Verify Setup
```bash
# Check Node version
node --version  # Should be 18+

# Check npm version
npm --version   # Should be 9+

# Check PostgreSQL
psql --version

# Check database
psql taskflow_db -c "SELECT * FROM tasks LIMIT 1;"
```

### Common Error Messages

**Error: "connect ECONNREFUSED 127.0.0.1:5432"**
- PostgreSQL is not running
- Solution: Start PostgreSQL service

**Error: "relation \"users\" does not exist"**
- Database migrations haven't run
- Solution: Run `npx prisma migrate dev`

**Error: "Cannot find module 'express'"**
- Dependencies not installed
- Solution: Run `npm install`

**Error: "CORS error"**
- Frontend and backend not configured for each other
- Solution: Check frontend .env has correct API URL

---

## 🎉 You're Ready!

Once you see no errors:
- ✅ Frontend running on http://localhost:5173
- ✅ Backend running on http://localhost:5000
- ✅ Database connected
- ✅ Demo data seeded

You're ready to start using TaskFlow Pro!

**Next Steps:**
1. Login with demo credentials
2. Create your first task
3. Explore all features
4. Read the main README.md for API documentation

---

**Happy coding! 🚀**
