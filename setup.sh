#!/bin/bash

# FIC-APP Local Setup Script
# This script automates the setup process

echo "================================================"
echo "FIC-APP - Local Development Setup"
echo "================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please download from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js installed: $(node -v)"
echo "✓ npm installed: $(npm -v)"

# Backend Setup
echo ""
echo "================================================"
echo "Setting up Backend..."
echo "================================================"

cd backend

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
else
    echo "✓ Backend dependencies already installed"
fi

if [ ! -f ".env" ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo "✓ .env file created"
else
    echo "✓ .env file already exists"
fi

cd ..

# Frontend Setup
echo ""
echo "================================================"
echo "Setting up Frontend..."
echo "================================================"

cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
else
    echo "✓ Frontend dependencies already installed"
fi

if [ ! -f ".env" ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo "✓ .env file created"
else
    echo "✓ .env file already exists"
fi

cd ..

echo ""
echo "================================================"
echo "Setup Complete! ✓"
echo "================================================"
echo ""
echo "To run the app:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
