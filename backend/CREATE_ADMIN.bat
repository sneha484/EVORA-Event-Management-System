@echo off
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo Run RUN_BACKEND.bat once before creating the admin account.
  pause
  exit /b 1
)
echo Create your Django admin account for http://127.0.0.1:8000/admin/
.venv\Scripts\python.exe manage.py createsuperuser
pause
