@echo off
title GYO Masasi - Yerel Sunucu
cd /d "%~dp0"
echo GYO Masasi baslatiliyor: http://127.0.0.1:8765/
start "" http://127.0.0.1:8765/
node server.js
pause
