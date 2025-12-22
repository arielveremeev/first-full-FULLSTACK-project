#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   Full-Stack Application Startup${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Get the script's directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Check if node_modules exist, if not, install dependencies
echo -e "${YELLOW}Checking dependencies...${NC}"

# Backend dependencies
if [ ! -d "$SCRIPT_DIR/back/node_modules" ]; then
    echo -e "${YELLOW}Installing backend dependencies...${NC}"
    cd "$SCRIPT_DIR/back"
    npm install
fi

# Frontend dependencies
if [ ! -d "$SCRIPT_DIR/front/frontend/node_modules" ]; then
    echo -e "${YELLOW}Installing frontend dependencies...${NC}"
    cd "$SCRIPT_DIR/front/frontend"
    npm install
fi

echo -e "${GREEN}Dependencies ready!${NC}"
echo ""

# Start backend server
echo -e "${BLUE}Starting Backend Server...${NC}"
cd "$SCRIPT_DIR/back"
npm run dev &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

# Start frontend server
echo -e "${BLUE}Starting Frontend Server...${NC}"
cd "$SCRIPT_DIR/front/frontend"
npm start -- --open &
FRONTEND_PID=$!

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}   Both servers are starting!${NC}"
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}Backend:  ${NC}http://localhost:3000"
echo -e "${GREEN}Frontend: ${NC}http://localhost:4200"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop both servers${NC}"
echo ""

# Function to kill both processes on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}Shutting down servers...${NC}"
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo -e "${GREEN}Servers stopped. Goodbye!${NC}"
    exit 0
}

# Trap Ctrl+C and call cleanup
trap cleanup INT

# Wait for both processes
wait
