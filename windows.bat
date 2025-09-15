@echo off
setlocal

echo Checking OS...

ver | findstr /i "Windows" >nul
if %errorlevel% == 0 (
    echo Windows detected. Running Windows script...
    call :start_windows
    goto end
)

echo This script is for Windows only.
pause
exit /b

:start_windows
echo Checking Docker...

docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Docker is not installed. Please install Docker first.
    pause
    exit /b
)

docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo Docker daemon is not running. Please start Docker.
    pause
    exit /b
)

echo Checking if docker-compose service is running...

docker ps --filter "name=solana_pg_db" --filter "status=running" --format "{{.Names}}" | findstr solana_pg_db >nul
if %errorlevel% neq 0 (
    echo Docker container not running. Starting docker-compose...
    docker-compose up -d
) else (
    echo Docker container already running.
)

echo Waiting for database to be ready...
:wait_for_db
docker exec solana_pg_db pg_isready -U solana >nul 2>&1
if %errorlevel% neq 0 (
    timeout /t 1 >nul
    goto wait_for_db
)

echo Database is ready!

echo Installing dependencies...
call pnpm install

echo Building app...
call pnpm run build

echo Starting app...
call pnpm run start

echo.
echo App has exited. Press any key to close this window.
pause >nul

:end
exit /b
