@echo off
title A25 Hub Web Push Demo
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Chua tim thay Node.js.
  echo Hay cai Node.js LTS tu trang chinh thuc, sau do chay lai file nay.
  echo.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Dang cai thu vien lan dau...
  call npm install
  if errorlevel 1 (
    echo Cai thu vien that bai.
    pause
    exit /b 1
  )
)

start "" http://localhost:8080
call npm start
pause
