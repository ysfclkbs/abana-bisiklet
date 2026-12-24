@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js bulunamadi. https://nodejs.org adresinden kur ve tekrar dene. & pause & exit /b 1)
node sunucu.cjs
pause
