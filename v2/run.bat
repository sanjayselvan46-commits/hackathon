@echo off
REM Room Design AI - Startup Script

echo.
echo ========================================
echo   Room Design AI Assistant
echo   Powered by Google Gemini
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from python.org
    pause
    exit /b 1
)

echo [1/4] Checking Python installation...
python --version
echo OK

echo.
echo [2/4] Creating virtual environment (if needed)...
if not exist venv (
    python -m venv venv
    echo Virtual environment created
) else (
    echo Virtual environment already exists
)

echo.
echo [3/4] Installing dependencies...
call venv\Scripts\activate.bat
pip install -r requirements.txt

echo.
echo [4/4] Starting Flask application...
echo.
echo ========================================
echo Starting server on http://localhost:5000
echo Press CTRL+C to stop the server
echo ========================================
echo.

python app.py

pause
