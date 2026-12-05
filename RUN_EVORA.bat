@echo off
title Evora - Start Backend and Frontend
cd /d "%~dp0"
echo Starting Evora. Two windows will open; keep both open.
start "Evora Backend" cmd /k "call backend\RUN_BACKEND.bat"
timeout /t 3 /nobreak >nul
start "Evora Frontend" cmd /k "call frontend\RUN_FRONTEND.bat"
echo.
echo When both windows show they are ready, open: http://127.0.0.1:5173
pause
