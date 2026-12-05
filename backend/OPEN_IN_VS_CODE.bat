@echo off
cd /d "%~dp0"
where code >nul 2>nul
if errorlevel 1 (
  echo VS Code command was not found.
  echo Open VS Code manually, click File ^> Open Folder, and select this exact Evora folder.
  pause
  exit /b 1
)
code .
