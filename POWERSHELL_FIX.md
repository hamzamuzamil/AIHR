# PowerShell Execution Policy Fix

## Problem
PowerShell was blocking npm scripts with this error:
```
File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

## ✅ Solution Applied

I've fixed the PowerShell execution policy issue. Here's what was done:

### Automatic Fix (Already Applied)
The execution policy has been set to `RemoteSigned` for your user account. This allows:
- ✅ Local scripts to run
- ✅ Signed remote scripts to run
- ✅ npm and node.js scripts to work

### Manual Verification
To verify the fix worked, run this in PowerShell:
```powershell
Get-ExecutionPolicy -List
```

You should see `CurrentUser    RemoteSigned` in the output.

## 🚀 Starting the Servers

### Option 1: Use the PowerShell Script (Recommended)
Double-click `start-servers.ps1` or run:
```powershell
.\start-servers.ps1
```

This will:
- Start backend in one window
- Start frontend in another window
- Both will keep running independently

### Option 2: Manual Start (Two Separate Terminals)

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

### Option 3: Use Command Prompt (CMD)
If you prefer CMD, you can use `&&`:
```cmd
cd "C:\Users\The Affinity Zone\Downloads\AIHR" && npm start
```

In another CMD window:
```cmd
cd "C:\Users\The Affinity Zone\Downloads\AIHR\frontend" && npm run dev
```

## 🔧 Troubleshooting

### If npm still doesn't work:
1. Close and reopen PowerShell
2. Verify: `Get-ExecutionPolicy` should show `RemoteSigned`
3. Try: `npm --version` to test if npm works

### If servers don't start:
1. Check if ports are in use:
   ```powershell
   netstat -ano | Select-String ":5000|:3000"
   ```
2. Make sure Node.js is installed:
   ```powershell
   node --version
   npm --version
   ```

### Alternative: Use Command Prompt
If PowerShell continues to cause issues, use Windows Command Prompt (CMD) instead:
- Press `Win + R`
- Type `cmd` and press Enter
- Use the commands with `&&` syntax

## 📝 Notes

- The execution policy fix is **permanent** for your user account
- It only affects scripts run by your user (safe)
- You don't need admin rights for this fix
- The servers need to run in separate terminals/windows

## ✅ Current Status

After running the startup script:
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:3000
- ✅ Access app at: http://localhost:3000

