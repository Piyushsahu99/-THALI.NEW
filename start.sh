#!/bin/bash

# AITD.Events - Quick Start Script
# This script helps you start the frontend and backend services

echo "🚀 Starting AITD.Events Platform..."
echo ""

# Check if .env exists in backend
if [ ! -f "backend/.env" ]; then
    echo "⚠️  Warning: backend/.env not found!"
    echo "Creating from .env.example..."
    cp backend/.env.example backend/.env
    echo "✓ Created backend/.env - Please edit it with your API keys"
    echo ""
fi

# Function to check if port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        echo "⚠️  Port $1 is already in use"
        return 1
    fi
    return 0
}

# Check ports
echo "Checking ports..."
check_port 3000 || echo "  Frontend port 3000 is busy"
check_port 8000 || echo "  Backend port 8000 is busy"
echo ""

# Start backend
echo "📦 Starting Backend (FastAPI)..."
cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies if needed
if [ ! -f "venv/installed" ]; then
    echo "Installing Python dependencies..."
    pip install -r requirements.txt
    touch venv/installed
fi

# Start backend in background
echo "Starting backend server on port 8000..."
python main.py > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "✓ Backend started (PID: $BACKEND_PID)"
echo ""

cd ..

# Start frontend
echo "🎨 Starting Frontend (Next.js)..."
cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    pnpm install
fi

# Start frontend in background
echo "Starting frontend server on port 3000..."
pnpm dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo "✓ Frontend started (PID: $FRONTEND_PID)"
echo ""

cd ..

# Save PIDs
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

echo "✅ AITD.Events is starting up!"
echo ""
echo "📍 Services:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "📝 Logs:"
echo "   Frontend: tail -f frontend.log"
echo "   Backend:  tail -f backend.log"
echo ""
echo "🛑 To stop services, run: ./stop.sh"
echo ""
echo "⏳ Waiting for services to start (this may take 30-60 seconds)..."
sleep 5

# Check if services are running
if ps -p $BACKEND_PID > /dev/null; then
    echo "✓ Backend is running"
else
    echo "✗ Backend failed to start - check backend.log"
fi

if ps -p $FRONTEND_PID > /dev/null; then
    echo "✓ Frontend is running"
else
    echo "✗ Frontend failed to start - check frontend.log"
fi

echo ""
echo "🎉 Setup complete! Open http://localhost:3000 in your browser"
