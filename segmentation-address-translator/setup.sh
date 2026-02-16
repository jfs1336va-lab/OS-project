#!/usr/bin/env bash
# Setup and Run Guide for Segmentation Address Translation System

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  Segmentation Address Translation System - Setup Guide        ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "${YELLOW}⚠ Node.js is not installed. Please install Node.js 14+ from https://nodejs.org/${NC}"
    exit 1
fi

echo "${GREEN}✓${NC} Node.js version: $(node --version)"
echo "${GREEN}✓${NC} npm version: $(npm --version)"
echo ""

# Function to install dependencies
install_dependencies() {
    local dir=$1
    local name=$2
    
    if [ ! -d "$dir/node_modules" ]; then
        echo "${BLUE}📦 Installing $name dependencies...${NC}"
        cd "$dir"
        npm install
        cd - > /dev/null
        echo "${GREEN}✓${NC} $name dependencies installed"
    else
        echo "${GREEN}✓${NC} $name dependencies already installed"
    fi
}

# Get the project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$PROJECT_ROOT"
BACKEND_DIR="$PROJECT_ROOT/backend"

echo "${BLUE}📁 Project Structure:${NC}"
echo "  Frontend: $FRONTEND_DIR"
echo "  Backend:  $BACKEND_DIR"
echo ""

# Install dependencies
echo "${BLUE}═════════════════════════════════════════════════════════════╗${NC}"
echo "${BLUE}│ Step 1: Installing Dependencies${NC}"
echo "${BLUE}═════════════════════════════════════════════════════════════╝${NC}"
echo ""

install_dependencies "$FRONTEND_DIR" "Frontend (React)"
install_dependencies "$BACKEND_DIR" "Backend (Express)"

echo ""
echo "${BLUE}═════════════════════════════════════════════════════════════╗${NC}"
echo "${BLUE}│ Step 2: Running the Application${NC}"
echo "${BLUE}═════════════════════════════════════════════════════════════╝${NC}"
echo ""

echo "${YELLOW}Options:${NC}"
echo "1. Run frontend only:    ${GREEN}npm start${NC} (from project root)"
echo "2. Run backend only:     ${GREEN}npm run dev${NC} (from backend folder)"
echo "3. Run both:             Start terminal 1 and 2"
echo ""

echo "${BLUE}Terminal 1 - Frontend:${NC}"
echo "  cd \"$FRONTEND_DIR\""
echo "  npm start"
echo "  Opens at: ${GREEN}http://localhost:3000${NC}"
echo ""

echo "${BLUE}Terminal 2 - Backend:${NC}"
echo "  cd \"$BACKEND_DIR\""
echo "  npm start"
echo "  Runs at: ${GREEN}http://localhost:5000${NC}"
echo ""

echo "${GREEN}═════════════════════════════════════════════════════════════${NC}"
echo "${GREEN}✓ Setup Complete!${NC}"
echo "${GREEN}═════════════════════════════════════════════════════════════${NC}"
echo ""

echo "${BLUE}📚 Documentation:${NC}"
echo "  • README.md - Project overview and features"
echo "  • INTERACTIVE_FEATURES.md - Guide to advanced features"
echo "  • backend/README.md - API documentation"
echo ""

echo "${YELLOW}🎯 Quick Start:${NC}"
echo "1. Run 'npm start' in project root (frontend starts on port 3000)"
echo "2. Open http://localhost:3000 in your browser"
echo "3. Start adding segments and translating addresses!"
echo ""

echo "${YELLOW}💡 Recommended Next Steps:${NC}"
echo "1. Read README.md to understand the project"
echo "2. Try the built-in examples"
echo "3. Review INTERACTIVE_FEATURES.md for enhancement ideas"
echo "4. Start implementing feature #1: Drag-and-drop segments"
echo ""

echo "${GREEN}Happy Learning! 🚀${NC}"
