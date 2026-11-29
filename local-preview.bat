@echo off
setlocal
chcp 65001 >nul
title SnipArc - Local Preview
cd /d "%~dp0"
if errorlevel 1 goto failed

echo ============================================================
echo   Local live preview (Astro dev server, hot reload)
echo   Chinese: http://127.0.0.1:4325/zh-cn/
echo   English: http://127.0.0.1:4325/
echo   Open these links after Astro reports ready.
echo   Stop: close this window or press Ctrl+C
echo ============================================================
echo.

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm not found in PATH. Please install Node.js first.
  pause
  exit /b 1
)

if not exist "node_modules\.bin\astro.cmd" goto install
if not exist "node_modules\astro\package.json" goto install
goto preview

:install
echo Astro is missing. Installing dependencies, please wait...
call npm ci --prefer-offline --no-audit --no-fund
if errorlevel 1 goto install_failed
if not exist "node_modules\.bin\astro.cmd" goto install_failed
if not exist "node_modules\astro\package.json" goto install_failed

:preview
echo Starting dev server...
echo.
call npm run dev -- --host 127.0.0.1 --port 4325 --strictPort
if errorlevel 1 goto failed

echo.
echo Dev server stopped.
pause
exit /b 0

:install_failed
echo [ERROR] Dependency installation did not complete. See the npm output above.
pause
exit /b 1

:failed
echo [ERROR] Preview failed to start or stopped with an error. See the output above.
pause
exit /b 1
