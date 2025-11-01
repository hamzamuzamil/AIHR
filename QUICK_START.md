# 🚀 Quick Start Guide

## ✅ Issues Fixed

1. **PowerShell Execution Policy** - Fixed ✅
   - Execution policy set to `RemoteSigned` for your user
   - npm scripts now work properly

2. **Server Startup** - Fixed ✅
   - Created startup scripts for easy launch

## 🎯 Start the Application

### Easiest Method: Double-Click `start.bat`
- This opens two windows (backend and frontend)
- Wait ~10 seconds for servers to start
- Access at: http://localhost:3000

### PowerShell Method: Run `start-servers.ps1`
```powershell
.\start-servers.ps1
```

### Manual Method (If scripts don't work):

**Open 2 separate terminals:**

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\The Affinity Zone\Downloads\AIHR"
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\The Affinity Zone\Downloads\AIHR\frontend"
npm run dev
```

## 🔍 Verify Servers Are Running

After ~10 seconds, check:
- Backend: http://localhost:5000/api/health
- Frontend: http://localhost:3000

You should see:
- Backend: `{"status":"ok","message":"AIHR API is running"}`
- Frontend: The AIHR landing page

## ❌ Troubleshooting

### "npm is not recognized"
- Make sure Node.js is installed: https://nodejs.org/
- Restart PowerShell/CMD after installing

### "Port already in use"
- Close other programs using ports 3000 or 5000
- Or change ports in `vite.config.js` and `server.js`

### "Cannot connect to localhost:3000"
- Make sure both servers are running
- Wait a few more seconds for startup
- Check if any firewall is blocking

### PowerShell Still Blocking?
- Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force`
- Or use Command Prompt (CMD) instead

## 📝 What Was Fixed

1. **PowerShell Execution Policy**: Changed from `Undefined` to `RemoteSigned`
2. **Command Syntax**: Fixed `&&` operator issue (PowerShell uses `;` or separate commands)
3. **Startup Scripts**: Created easy-to-use startup files

## 🎉 You're Ready!

Once servers start:
- ✅ Register new accounts
- ✅ Login works after registration
- ✅ Beautiful 3D landing page
- ✅ Dark mode throughout
- ✅ All features working!

