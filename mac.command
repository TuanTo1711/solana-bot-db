#!/bin/bash

echo "Checking OS..."

if [[ "$OSTYPE" == "linux-gnu"* ]] || [[ "$OSTYPE" == "darwin"* ]]; then
    echo "Linux or MacOS detected. Running Unix script..."
else
    echo "This script is for Linux/MacOS only."
    read -p "Press Enter to exit..."
    exit 1
fi

echo "Checking Docker..."

if ! command -v docker &> /dev/null
then
    echo "Docker is not installed. Please install Docker first."
    read -p "Press Enter to exit..."
    exit 1
fi

if ! docker info > /dev/null 2>&1
then
    echo "Docker daemon is not running. Please start Docker."
    read -p "Press Enter to exit..."
    exit 1
fi

echo "Checking if docker-compose service is running..."

if ! docker ps --filter "name=solana_pg_db" --filter "status=running" --format "{{.Names}}" | grep -q solana_pg_db
then
    echo "Docker container not running. Starting docker-compose..."
    docker-compose up -d
else
    echo "Docker container already running."
fi

echo "Waiting for database to be ready..."
while ! docker exec solana_pg_db pg_isready -U solana > /dev/null 2>&1; do
    sleep 1
done

echo "Database is ready!"

echo "Installing dependencies..."
pnpm install

echo "Building app..."
pnpm run build

echo "Starting app..."
pnpm run start

echo
echo "App has exited. Press Enter to close this window."
read
