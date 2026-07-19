@echo off
setlocal

cd /d "%~dp0"
call "%~dp0node_modules\.bin\next.cmd" dev --webpack %*
