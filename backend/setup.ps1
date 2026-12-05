$ErrorActionPreference = "Stop"

if (-not (Test-Path ".venv\\Scripts\\python.exe")) {
    $pythonLauncher = Get-Command py -ErrorAction SilentlyContinue
    if ($pythonLauncher) {
        & $pythonLauncher.Source -3 -m venv .venv
    } else {
        $pythonExecutable = Get-Command python -ErrorAction SilentlyContinue
        if (-not $pythonExecutable) {
            throw "Python is not installed. Install Python 3.10+ from https://www.python.org/downloads/ and select 'Add Python to PATH'."
        }
        & $pythonExecutable.Source -m venv .venv
    }
}

& ".\\.venv\\Scripts\\python.exe" -m pip install --upgrade pip
& ".\\.venv\\Scripts\\python.exe" -m pip install -r requirements.txt
& ".\\.venv\\Scripts\\python.exe" manage.py migrate
& ".\\.venv\\Scripts\\python.exe" manage.py create_demo_data
& ".\\.venv\\Scripts\\python.exe" manage.py create_demo_data

Write-Host "Evora backend is ready. Press F5 in VS Code and select 'Run Evora Django Server'."
