@echo off
title Varanda Steak House - Encerrar Servidor
cd /d "%~dp0"
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0Encerrar Site.ps1"
if errorlevel 1 (
  echo.
  pause
  exit /b 1
)
