@echo off
REM Setup and Run Guide for Segmentation Address Translation System - Windows

setlocal enabledelayedexpansion

cls
echo ╔════════════════════════════════════════════════════════════════╗
echo ║  Segmentation Address Translation System - Setup Guide        ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if not %errorlevel% equ 0 (
    echo ⚠ Node.js is not installed. Please install Node.js 14+ from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✓ Node.js version: %NODE_VERSION%
echo ✓ npm version: %NPM_VERSION%
echo.

REM Get current directory
set PROJECT_ROOT=%cd%
set FRONTEND_DIR=%PROJECT_ROOT%
set BACKEND_DIR=%PROJECT_ROOT%\backend

echo 📁 Project Structure:
echo   Frontend: %FRONTEND_DIR%
echo   Backend:  %BACKEND_DIR%
echo.

REM Install frontend dependencies
echo ═════════════════════════════════════════════════════════════════
echo │ Step 1: Installing Dependencies                               │
echo ═════════════════════════════════════════════════════════════════
echo.

if not exist "%FRONTEND_DIR%\node_modules" (
    echo 📦 Installing Frontend dependencies...
    cd /d "%FRONTEND_DIR%"
    call npm install
    if not %errorlevel% equ 0 (
        echo ✗ Failed to install frontend dependencies
        pause
        exit /b 1
    )
    echo ✓ Frontend dependencies installed
) else (
    echo ✓ Frontend dependencies already installed
)

REM Install backend dependencies
if not exist "%BACKEND_DIR%\node_modules" (
    echo.
    echo 📦 Installing Backend dependencies...
    cd /d "%BACKEND_DIR%"
    call npm install
    if not %errorlevel% equ 0 (
        echo ✗ Failed to install backend dependencies
        pause
        exit /b 1
    )
    echo ✓ Backend dependencies installed
) else (
    echo ✓ Backend dependencies already installed
)

cd /d "%FRONTEND_DIR%"
echo.

REM Display instructions
echo ═════════════════════════════════════════════════════════════════
echo │ Step 2: Running the Application                               │
echo ═════════════════════════════════════════════════════════════════
echo.

echo Options:
echo 1. Run frontend only:    npm start (from project root folder)
echo 2. Run backend only:     npm start (from backend folder)
echo 3. Run both:             Start in two separate terminal windows
echo.

echo Terminal 1 - Frontend:
echo   cd "%FRONTEND_DIR%"
echo   npm start
echo   Opens at: http://localhost:3000
echo.

echo Terminal 2 - Backend:
echo   cd "%BACKEND_DIR%"
echo   npm start
echo   Runs at: http://localhost:5000
echo.

echo ═════════════════════════════════════════════════════════════════
echo ✓ Setup Complete!                                               
echo ═════════════════════════════════════════════════════════════════
echo.

echo 📚 Documentation:
echo   • README.md - Project overview and features
echo   • INTERACTIVE_FEATURES.md - Guide to advanced features
echo   • backend\README.md - API documentation
echo.

echo 🎯 Quick Start:
echo 1. Run 'npm start' in this folder (frontend starts on port 3000)
echo 2. Open http://localhost:3000 in your browser
echo 3. Start adding segments and translating addresses!
echo.

echo 💡 Recommended Next Steps:
echo 1. Read README.md to understand the project
echo 2. Try the built-in examples in the application
echo 3. Review INTERACTIVE_FEATURES.md for enhancement ideas
echo 4. Start implementing feature #1: Drag-and-drop segments
echo.

echo ═════════════════════════════════════════════════════════════════
echo Happy Learning! 🚀
echo ═════════════════════════════════════════════════════════════════
echo.

REM Ask user what to do next
echo What would you like to do?
echo.
echo a) Start frontend (npm start)
echo b) Start backend (in backend folder)
echo c) Exit setup
echo.

set /p choice="Enter your choice (a/b/c): "

if "%choice%"=="a" (
    echo.
    echo Starting Frontend...
    call npm start
) else if "%choice%"=="b" (
    echo.
    echo Opening backend folder...
    cd /d "%BACKEND_DIR%"
    echo Please run: npm start
    pause
) else (
    echo.
    echo Setup complete. You can now run:
    echo   - npm start (for frontend)
    echo   - npm start (in backend folder, for backend)
    echo.
    pause
)

endlocal
