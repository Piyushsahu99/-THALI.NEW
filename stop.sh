#!/bin/bash

# AITD.Events - Stop Script
# This script stops the frontend and backend services

echo "🛑 Stopping AITD.Events Platform..."
echo ""

# Stop backend
if [ -f ".backend.pid" ]; then
    BACKEND_PID=$(cat .backend.pid)
    if ps -p $BACKEND_PID > /dev/null; then
        echo "Stopping backend (PID: $BACKEND_PID)..."
        kill $BACKEND_PID
        echo "✓ Backend stopped"
    else
        echo "Backend is not running"
    fi
    rm .backend.pid
fi

# Stop frontend
if [ -f ".frontend.pid" ]; then
    FRONTEND_PID=$(cat .frontend.pid)
    if ps -p $FRONTEND_PID > /dev/null; then
        echo "Stopping frontend (PID: $FRONTEND_PID)..."
        kill $FRONTEND_PID
        echo "✓ Frontend stopped"
    else
        echo "Frontend is not running"
    fi
    rm .frontend.pid
fi

# Kill any remaining processes on ports 3000 and 8000
echo ""
echo "Cleaning up ports..."
lsof -ti:3000 | xargs kill -9 2>/dev/null && echo "✓ Cleaned port 3000" || echo "Port 3000 already free"
lsof -ti:8000 | xargs kill -9 2>/dev/null && echo "✓ Cleaned port 8000" || echo "Port 8000 already free"

echo ""
echo "✅ All services stopped"
