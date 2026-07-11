@echo off
REM FIC-APP Local Setup Script for Windows
REM This script automates the setup process

echo ================================================
echo FIC-APP - Local Development Setup
echo ================================================

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please download from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i

echo + Node.js installed: %NODE_VERSION%
echo + npm installed: %NPM_VERSION%

REM Backend Setup
echo.
echo ================================================
echo Setting up Backend...
echo ================================================

cd backend

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
) else (
    echo + Backend dependencies already installed
)

if not exist ".env" (
    echo Creating .env file from template...
    copy .env.example .env
    echo + .env file created
) else (
    echo + .env file already exists
)

cd ..

REM Frontend Setup
echo.
echo ================================================
echo Setting up Frontend...
echo ================================================

cd frontend

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
) else (
    echo + Frontend dependencies already installed
)

if not exist ".env" (
    echo Creating .env file from template...
    copy .env.example .env
    echo + .env file created
) else (
    echo + .env file already exists
)

cd ..

echo.
echo ================================================
echo Setup Complete!
echo ================================================
echo.
echo To run the app:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   npm run dev
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo Then open http://localhost:3000 in your browser
echo.
pause
