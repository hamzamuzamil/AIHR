# AIHR Startup Script for PowerShell
# This script starts both backend and frontend servers

Write-Host "🚀 Starting AI-Driven Recruitment Assistant..." -ForegroundColor Green
Write-Host ""

# Check if execution policy allows scripts
$currentPolicy = Get-ExecutionPolicy -Scope CurrentUser
if ($currentPolicy -eq "Restricted" -or $currentPolicy -eq "Undefined") {
    Write-Host "⚠️  PowerShell execution policy needs to be set..." -ForegroundColor Yellow
    Write-Host "Setting execution policy to RemoteSigned for CurrentUser..." -ForegroundColor Yellow
    Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
    Write-Host "✅ Execution policy set!" -ForegroundColor Green
    Write-Host ""
}

# Get the script directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

# Start Backend Server
Write-Host "🔧 Starting Backend Server on port 5000..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptPath'; Write-Host '📊 Backend Server Running on http://localhost:5000' -ForegroundColor Green; npm start" -WindowStyle Normal

# Wait a moment for backend to start
Start-Sleep -Seconds 2

# Start Frontend Server
Write-Host "🎨 Starting Frontend Server on port 3000..." -ForegroundColor Cyan
$frontendPath = Join-Path $scriptPath "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; Write-Host '✨ Frontend Server Running on http://localhost:3000' -ForegroundColor Green; npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "✅ Both servers are starting in separate windows!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Backend: http://localhost:5000" -ForegroundColor Yellow
Write-Host "✨ Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "⏳ Please wait a few seconds for servers to fully start..." -ForegroundColor Cyan
Write-Host "Press any key to exit this window (servers will keep running)..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

