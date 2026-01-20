#!/usr/bin/env bash
set -e

echo "=========================================="
echo "3D Word Cloud - Setup & Run Script"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

# Detect OS python command
if [[ "$OSTYPE" == "darwin"* ]]; then
    PYTHON_CMD="python3"
else
    PYTHON_CMD="python"
fi

echo -e "${BLUE}Step 1: Setting up Python backend...${NC}"

# Create venv if not exists
if [ ! -d ".venv" ]; then
    echo "Creating Python virtual environment..."
    $PYTHON_CMD -m venv .venv
fi

echo "Activating virtual environment..."
source .venv/bin/activate

echo "Installing Python dependencies..."
$PYTHON_CMD -m pip install --upgrade pip
$PYTHON_CMD -m pip install -r backend/requirements.txt

echo -e "${GREEN}Backend setup complete${NC}"
echo ""

echo -e "${BLUE}Step 2: Setting up Node frontend...${NC}"
echo "Installing Node dependencies..."
npm --prefix frontend install
echo -e "${GREEN}Frontend setup complete${NC}"
echo ""

echo "=========================================="
echo -e "${GREEN}Setup Complete!${NC}"
echo "=========================================="
echo ""
echo "Starting servers..."
echo ""
echo -e "${BLUE}Backend: http://localhost:8000${NC}"
echo -e "${BLUE}Frontend: http://localhost:5173${NC}"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start backend
echo "Starting FastAPI backend..."
cd backend
$PYTHON_CMD -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

# Wait a moment for backend
sleep 2

# Start frontend
echo "Starting Vite frontend..."
npm --prefix frontend run dev &
FRONTEND_PID=$!

# Cleanup on exit
cleanup() {
    echo ""
    echo "Shutting down servers..."
    kill $BACKEND_PID 2>/dev/null || true
    kill $FRONTEND_PID 2>/dev/null || true
    wait $BACKEND_PID 2>/dev/null || true
    wait $FRONTEND_PID 2>/dev/null || true
    echo "Servers stopped."
}

trap cleanup EXIT INT TERM

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
