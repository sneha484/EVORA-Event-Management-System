@echo off
title Evora Backend - Keep This Window Open
cd /d "%~dp0"
if not exist "manage.py" (
  echo ERROR: Open the extracted Evora folder first, then run this file again.
  pause
  exit /b 1
)

echo.
echo ============================================================
echo             EVORA BACKEND - STARTING
echo ============================================================
echo First run can take a few minutes. Please wait.
echo.
powershell -ExecutionPolicy Bypass -File "setup.ps1"
if errorlevel 1 (
  echo Setup failed. Read the error above.
  pause
  exit /b 1
)

echo.
echo Setup complete. Open this address after the next message:
echo http://127.0.0.1:8000/
echo.
.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
