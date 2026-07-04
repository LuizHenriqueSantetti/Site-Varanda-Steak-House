@echo off
title Varanda Steak House - Servidor Local
cd /d "%~dp0"
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0Executar Localhost.ps1"
if errorlevel 1 (
  echo.
  pause
  exit /b 1
)
