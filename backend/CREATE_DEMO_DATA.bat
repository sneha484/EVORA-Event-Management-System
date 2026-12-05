@echo off
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo Run RUN_BACKEND.bat once before creating demo data.
  pause
  exit /b 1
)

.venv\Scripts\python.exe manage.py create_demo_data
pause
