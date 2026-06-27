@echo off
cd /d "%~dp0"
where code >nul 2>&1
if errorlevel 1 (
  echo VS Code 'code' command not found.
  echo Open VS Code, press Ctrl+Shift+P, run "Shell Command: Install 'code' command in PATH"
  pause
  exit /b 1
)
code .
