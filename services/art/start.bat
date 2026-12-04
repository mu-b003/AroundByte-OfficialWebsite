@echo off
cd /d "%~dp0"
echo Starting AroundByte Art Studio at http://localhost:3000
npx --yes serve . -l 3000
pause
