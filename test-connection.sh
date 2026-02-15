#!/bin/bash

# EcoTrack Dashboard - Connection Test Script
# Usage: ./test-connection.sh

echo "🧪 Testing EcoTrack Dashboard connection..."
echo ""

# Test if server is running
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "✅ Server is running on port 3000"

    # Test HTTP connection
    echo "🔍 Testing HTTP connection..."

    if curl -s http://localhost:3000 | grep -q "EcoTrack"; then
        echo "✅ HTTP connection successful!"
        echo "✅ Dashboard is responding correctly"
        echo ""
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
        echo "  🎉 EcoTrack Dashboard is working!"
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
        echo ""
        echo "📍 Open in your browser:"
        echo "   http://localhost:3000"
        echo ""

        # Try to open browser automatically
        if command -v xdg-open > /dev/null; then
            read -p "🌐 Open browser automatically? (y/n) " -n 1 -r
            echo
            if [[ $REPLY =~ ^[Yy]$ ]]; then
                xdg-open http://localhost:3000
            fi
        fi
    else
        echo "⚠️  Server is running but not responding correctly"
        echo "💡 Try restarting the server with: npm run dev"
    fi
else
    echo "❌ Server is not running on port 3000"
    echo ""
    echo "🔧 To start the server, run:"
    echo "   npm run dev"
    echo ""
    echo "Or use the helper script:"
    echo "   ./start.sh"
fi

echo ""
