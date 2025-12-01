#!/bin/bash

# Company Website - Docker Setup Script
# This script helps you get started with Docker

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================================${NC}"
echo -e "${BLUE}  Company Website - Docker Quick Setup${NC}"
echo -e "${BLUE}================================================${NC}"

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}Docker is not installed. Please install Docker first.${NC}"
    echo "Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo -e "${YELLOW}Docker Compose is not installed. Please install Docker Compose first.${NC}"
    echo "Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

echo -e "${GREEN}✓ Docker and Docker Compose are installed${NC}"
echo ""

# Ask user what they want to do
echo "What would you like to do?"
echo "1) Build and start containers"
echo "2) Stop containers"
echo "3) View logs"
echo "4) Restart containers"
echo "5) Clean up (remove containers)"
echo ""
read -p "Enter choice (1-5): " choice

case $choice in
    1)
        echo -e "${BLUE}Building and starting containers...${NC}"
        docker-compose up -d --build
        echo -e "${GREEN}✓ Containers are running!${NC}"
        echo ""
        echo "Your application is available at: http://localhost:3000"
        ;;
    2)
        echo -e "${BLUE}Stopping containers...${NC}"
        docker-compose down
        echo -e "${GREEN}✓ Containers stopped${NC}"
        ;;
    3)
        echo -e "${BLUE}Viewing logs (Ctrl+C to exit)...${NC}"
        docker-compose logs -f app
        ;;
    4)
        echo -e "${BLUE}Restarting containers...${NC}"
        docker-compose restart
        echo -e "${GREEN}✓ Containers restarted${NC}"
        ;;
    5)
        echo -e "${YELLOW}Warning: This will remove all containers and volumes${NC}"
        read -p "Are you sure? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            docker-compose down -v
            echo -e "${GREEN}✓ Cleanup complete${NC}"
        else
            echo "Cancelled"
        fi
        ;;
    *)
        echo "Invalid choice"
        exit 1
        ;;
esac

echo ""
echo -e "${BLUE}================================================${NC}"
echo -e "${GREEN}For more information, see QUICKSTART.md${NC}"
echo -e "${BLUE}================================================${NC}"
