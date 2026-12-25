@echo off
chcp 65001 >nul
cd /d "%~dp0"
node araclar\girisler.mjs %1
pause
