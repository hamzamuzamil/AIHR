@echo off
REM Quick start script for AIHR (Windows)

echo 🚀 Starting AI-Driven Recruitment Assistant...

REM Check if node_modules exists for backend
if not exist "node_modules" (
    echo 📦 Installing backend dependencies...
    call npm install
)

REM Check if node_modules exists for frontend
if not exist "frontend\node_modules" (
    echo 📦 Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

REM Check if .env exists
if not exist ".env" (
    echo ⚙️  Creating .env file from template...
    copy .env.example .env
    echo ✅ Please edit .env file with your configuration
)

echo ✅ Dependencies installed!
echo.
echo 🚀 Starting servers...
echo.

REM Start Backend in new window
start "AIHR Backend Server" cmd /k "cd /d %~dp0 && echo 📊 Backend Server: http://localhost:5000 && npm start"

REM Wait a moment for backend to start
timeout /t 2 /nobreak >nul

REM Start Frontend in new window
start "AIHR Frontend Server" cmd /k "cd /d %~dp0frontend && echo ✨ Frontend Server: http://localhost:3000 && npm run dev"

echo.
echo ✅ Both servers are starting in separate windows!
echo.
echo 📊 Backend: http://localhost:5000
echo ✨ Frontend: http://localhost:3000
echo.
echo ⏳ Please wait a few seconds for servers to fully start...
echo.
pause

