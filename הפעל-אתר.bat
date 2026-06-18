@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo ========================================
echo   BOOZT - הפעלת האתר
echo ========================================
echo.

echo סוגר שרתים ישנים...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":5173" ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1

echo.
echo מפעיל שרת...
echo.
echo מהמחשב:     http://localhost:5173
echo.

for /f "tokens=2 delims=:" %%i in ('ipconfig ^| findstr /c:"IPv4"') do (
  set "IP=%%i"
  goto :foundip
)
:foundip
for /f "tokens=* delims= " %%a in ("%IP%") do set "IP=%%a"
if defined IP echo מהטלפון:   http://%IP%:5173  ^(אותו WiFi^)
echo.
echo *** אל תסגור את החלון הזה - האתר יפסיק לעבוד ***
echo *** אל תפתח את index.html ישירות - רק דרך הקישור למעלה ***
echo.

start http://localhost:5173
call npm.cmd run start

pause
