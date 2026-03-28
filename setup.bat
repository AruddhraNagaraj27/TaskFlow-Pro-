@echo off
REM TaskFlow Pro - Windows Quick Start Script
REM This script automates the setup process on Windows

setlocal enabledelayedexpansion

echo.
echo ========================================
echo   TaskFlow Pro - Quick Setup
echo ========================================
echo.

REM Check if Node.js is installed
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo Node.js version: 
node --version

REM Check PostgreSQL
echo.
echo Checking PostgreSQL installation...
psql --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: PostgreSQL is not installed!
    echo Please install PostgreSQL from https://www.postgresql.org
    echo.
    pause
    exit /b 1
)

echo PostgreSQL version: 
psql --version

REM Setup Backend
echo.
echo ========================================
echo Setting up Backend...
echo ========================================
echo.

cd server

if exist ".env" (
    echo .env file already exists
) else (
    echo Creating .env file...
    copy .env.example .env
    echo .env created. Please edit it with your database password!
)

echo.
echo Installing backend dependencies...
call npm install

echo.
echo Running database migrations...
call npx prisma migrate dev --name init

echo.
echo Seeding sample data...
call npm run seed

echo.
echo Backend setup complete!

REM Setup Frontend
echo.
echo ========================================
echo Setting up Frontend...
echo ========================================
echo.

cd ..\client

echo Installing frontend dependencies...
call npm install

echo Frontend setup complete!

REM Summary
echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo To start your application:
echo.
echo Terminal 1 (Backend):
echo   cd server
echo   npm run dev
echo.
echo Terminal 2 (Frontend):
echo   cd client
echo   npm run dev
echo.
echo Then visit:
echo   Frontend: http://localhost:5173
echo   Backend API: http://localhost:5000/api/v1
echo.
echo Demo Credentials:
echo   Email: demo@taskflow.com
echo   Password: Demo@123
echo.
echo ========================================
echo.
pause
