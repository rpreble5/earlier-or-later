@echo off
rem Double-click to start the game.
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   This game needs Node.js, which is free. Opening the download page now.
  echo   Install it, then double-click this file again.
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)
node play.mjs --open
echo   The game has stopped.
pause
