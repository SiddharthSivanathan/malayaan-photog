@echo off
title Malayaan Photography - Dev Server
cd /d "%~dp0"
echo.
echo ========================================
echo   MALAYAAN PHOTOGRAPHY
echo   Starting local dev server...
echo ========================================
echo.
if not exist "node_modules" (
  echo Installing dependencies for the first time...
  call npm install
  if errorlevel 1 (
    echo.
    echo Install failed. Check npm is installed: npm -v
    pause
    exit /b 1
  )
)
echo Opening http://localhost:3000 in your browser...
start "" "http://localhost:3000"
call npm run dev
pause
