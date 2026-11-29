@echo off
title GuruStudy Desktop Launcher (Windows)
set "APP_URL=https://study.webguruji.online/app/"

where msedge >nul 2>nul
if %errorlevel%==0 (
  start "" msedge --app="%APP_URL%"
  exit /b 0
)

where chrome >nul 2>nul
if %errorlevel%==0 (
  start "" chrome --app="%APP_URL%"
  exit /b 0
)

if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app="%APP_URL%"
  exit /b 0
)

if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app="%APP_URL%"
  exit /b 0
)

start "" "%APP_URL%"
