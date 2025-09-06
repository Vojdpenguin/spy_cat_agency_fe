@echo off
echo Installing Spy Cat Agency Frontend Dependencies...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is available
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not available
    echo Please ensure Node.js is properly installed
    pause
    exit /b 1
)

echo Installing dependencies...
npm install

if %errorlevel% equ 0 (
    echo.
    echo ✅ Dependencies installed successfully!
    echo.
    echo To start the development server, run:
    echo npm run dev
    echo.
    echo The application will be available at http://localhost:3000
    echo Make sure your backend is running on http://localhost:8000
) else (
    echo.
    echo ❌ Failed to install dependencies
    echo Please check the error messages above
)

pause
