@echo off
echo Searching for Node.js installation...

REM Common Node.js installation paths
set NODE_PATHS=^
"C:\Program Files\nodejs\node.exe" ^
"C:\Program Files (x86)\nodejs\node.exe" ^
"%USERPROFILE%\AppData\Roaming\npm\node.exe" ^
"%USERPROFILE%\AppData\Local\Programs\nodejs\node.exe" ^
"%LOCALAPPDATA%\Programs\nodejs\node.exe"

set NODE_EXE=
for %%p in (%NODE_PATHS%) do (
    if exist %%p (
        set NODE_EXE=%%p
        goto :found
    )
)

echo Node.js not found in common locations.
echo Please check your Node.js installation.
echo.
echo If you installed Node.js through PyCharm, try:
echo 1. File ^> Settings ^> Languages ^& Frameworks ^> Node.js and NPM
echo 2. Check the Node interpreter path
echo.
pause
exit /b 1

:found
echo Found Node.js at: %NODE_EXE%
echo.

REM Get the directory containing node.exe
for %%i in (%NODE_EXE%) do set NODE_DIR=%%~dpi

REM Add Node.js to PATH for this session
set PATH=%NODE_DIR%;%PATH%

echo Node.js version:
node --version
echo.
echo NPM version:
npm --version
echo.

if "%1"=="install" (
    echo Installing dependencies...
    npm install
    if %errorlevel% equ 0 (
        echo.
        echo ✅ Dependencies installed successfully!
        echo Now you can run: npm run dev
    ) else (
        echo ❌ Failed to install dependencies
    )
) else if "%1"=="dev" (
    echo Starting development server...
    npm run dev
) else (
    echo Available commands:
    echo   run-with-node.bat install  - Install dependencies
    echo   run-with-node.bat dev      - Start development server
    echo.
    echo You can also run npm commands directly now:
    echo   npm install
    echo   npm run dev
)

pause
