@echo off
setlocal
echo Marvel Tracker - Dong bo Desktop voi ban web
echo Cai dat cho D:\MarvelTracker va sao luu launcher hien tai.
node "%~dp0install-sync.mjs"
if errorlevel 1 (
  echo Khong the hoan tat. Vui long giu lai thong bao loi.
  pause
  exit /b 1
)
echo Mo Marvel Tracker tu shortcut cu de su dung.
pause
