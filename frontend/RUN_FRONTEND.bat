@echo off
title Evora Frontend - Keep This Window Open
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js LTS is required. Install it, then run this file again.
  pause
  exit /b 1
)
if not exist "node_modules" call npm install
call npm run dev -- --host 127.0.0.1
