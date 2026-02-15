#!/bin/bash

# EcoTrack Dashboard - Startup Script
# Usage: ./start.sh

echo "🌍 Starting EcoTrack Dashboard..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if port 3000 is already in use
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "⚠️  Port 3000 is already in use!"
    echo "🔧 Killing existing process..."
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    sleep 1
fi

# Get local IP
LOCAL_IP=$(hostname -I | awk '{print $1}')

echo "🚀 Starting development server..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  EcoTrack Dashboard is starting..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📍 Access the dashboard at:"
echo ""
echo "   🌐 Local:    http://localhost:3000"
echo "   🌐 Network:  http://$LOCAL_IP:3000"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "💡 Press Ctrl+C to stop the server"
echo ""

# Start the development server
npm run dev
