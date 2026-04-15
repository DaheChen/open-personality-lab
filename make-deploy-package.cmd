@echo off
setlocal

set ROOT=%~dp0
set OUTDIR=%ROOT%deploy
set ZIPFILE=%OUTDIR%\mbti-plus-amplify.zip

if not exist "%OUTDIR%" mkdir "%OUTDIR%"
if exist "%ZIPFILE%" del "%ZIPFILE%"

powershell -NoProfile -Command ^
  "Compress-Archive -Path '%ROOT%index.html','%ROOT%styles.css','%ROOT%script.js','%ROOT%docs' -DestinationPath '%ZIPFILE%' -Force"

echo.
echo Deploy package created:
echo %ZIPFILE%

endlocal
