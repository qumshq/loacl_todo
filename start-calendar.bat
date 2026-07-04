@echo off
setlocal
title Todo Calendar App
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0backend\local-calendar-server.ps1"
