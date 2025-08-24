@echo off
echo =============================================
echo   Starting Marathi Government Dashboard
echo =============================================

REM --------- Check Python ---------
for /f "tokens=2 delims= " %%a in ('python --version 2^>nul') do set PYVER=%%a
if "%PYVER%"=="" (
    echo Python is not installed. Please install Python 3.11+ and restart this script.
    pause
    exit /b
)
for /f "tokens=1,2 delims=." %%i in ("%PYVER%") do (
    if %%i LSS 3 (
        echo Python version too old. Install Python 3.11+.
        pause
        exit /b
    )
    if %%i==3 if %%j LSS 11 (
        echo Python version too old. Install Python 3.11+.
        pause
        exit /b
    )
)
echo Python version %PYVER% OK.

REM --------- Check Node.js ---------
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed. Please install Node.js 18+ and restart this script.
    pause
    exit /b
)

REM --------- Set project root ---------
set STARTDIR=%~dp0
if "%STARTDIR:~-1%"=="\" set STARTDIR=%STARTDIR:~0,-1%

REM ---------- Backend ----------
if not exist "%STARTDIR%\backend\venv\Scripts\activate.bat" (
    echo Creating Python virtual environment...
    python -m venv "%STARTDIR%\backend\venv"
)

call "%STARTDIR%\backend\venv\Scripts\activate.bat"

echo Installing backend dependencies...
pip install --upgrade pip setuptools wheel

REM --------- Fix Pandas/Numpy binary incompatibility ---------
echo Installing compatible numpy and pandas...
pip uninstall -y numpy pandas
pip install numpy==1.26.1 pandas==2.1.1

REM Install rest of dependencies
pip install -r "%STARTDIR%\backend\requirements.txt"

echo Running Django migrations...
cd "%STARTDIR%\backend"
python manage.py migrate

echo Starting Django server...
start "" cmd /k "cd /d %STARTDIR%\backend && call %STARTDIR%\backend\venv\Scripts\activate.bat && python manage.py runserver 0.0.0.0:8000"

REM ---------- Frontend ----------
cd "%STARTDIR%\frontend"

echo Installing frontend dependencies...
npm install

REM Install MUI dependencies
echo Installing MUI dependencies...
npm install @mui/material @emotion/react @emotion/styled

REM Install Recharts
echo Installing Recharts...
npm install recharts

echo Starting React dev server...
start "" cmd /k "cd /d %STARTDIR%\frontend && npm start"

cd "%STARTDIR%"

echo =============================================
echo Backend : http://127.0.0.1:8000
echo Frontend : http://localhost:3000
echo =============================================
pause
