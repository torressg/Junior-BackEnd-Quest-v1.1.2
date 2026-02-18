#!/bin/bash

# Run script for Web Crawler - Quest 4
# This script makes it easy to run the crawler with Docker

echo "Web Crawler - Quest 4"
echo "=========================="
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "Error: Docker is not running!"
    echo "Please start Docker Desktop and try again."
    exit 1
fi

echo "✓ Docker is running"
echo ""

# Build the image if it doesn't exist
if [[ "$(docker images -q web-crawler-quest4 2> /dev/null)" == "" ]]; then
    echo "Building Docker image..."
    docker-compose build
    echo ""
fi

echo "Starting crawler..."
echo ""
docker-compose up

echo ""
echo "Crawling completed!"
echo ""
echo "Results:"
echo "   - Data files: quest-4/data/"
echo "   - Log files: quest-4/logs/"
echo ""
