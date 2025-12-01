# Deployment Guide

## Prerequisites

- VPS with Docker and Docker Compose installed
- GitHub repository with SSH key access
- Domain name pointed to your VPS

## VPS Setup Instructions

### 1. Install Docker and Docker Compose

```bash
# Update system
sudo apt-get update && sudo apt-get upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verify installation
docker --version
docker-compose --version
```

### 2. Create SSH Key for GitHub

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "github-deploy" -f ~/.ssh/github_deploy_key -N ""

# Copy public key to GitHub
cat ~/.ssh/github_deploy_key.pub
```

Add the public key to GitHub: Settings → Deploy Keys → Add deploy key

### 3. Clone Repository

```bash
# Create project directory
mkdir -p ~/projects
cd ~/projects

# Clone repository
git clone git@github.com:YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
```

### 4. Configure GitHub Secrets

Add these secrets to your GitHub repository (Settings → Secrets and variables → Actions):

- `VPS_HOST`: Your VPS IP or domain
- `VPS_USER`: SSH user (usually `ubuntu` or `root`)
- `VPS_SSH_KEY`: Content of `~/.ssh/github_deploy_key`
- `VPS_PROJECT_PATH`: Project path on VPS (e.g., `/root/projects/company-website`)

### 5. Environment Variables

Create `.env.local` on your VPS:

```bash
cd ~/projects/company-website
nano .env.local
```

Add required environment variables:

```
NODE_ENV=production
```

### 6. Initial Deployment

```bash
# Build and start containers
docker-compose up -d --build

# View logs
docker-compose logs -f app
```

## Monitoring

```bash
# Check container status
docker-compose ps

# View logs
docker-compose logs app

# Restart service
docker-compose restart app

# Stop service
docker-compose down

# Full restart
docker-compose down && docker-compose up -d --build
```

## Reverse Proxy Setup (Nginx)

Install Nginx and configure it as a reverse proxy:

```bash
sudo apt-get install nginx -y

# Create Nginx config
sudo nano /etc/nginx/sites-available/default
```

Add configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable SSL with Let's Encrypt:

```bash
sudo apt-get install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## Rollback

```bash
# Check available commits
git log --oneline -n 10

# Rollback to previous version
git checkout COMMIT_HASH
docker-compose up -d --build
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
sudo lsof -ti:3000 | xargs kill -9
```

### Docker Issues

```bash
# Remove all stopped containers
docker container prune -f

# Remove unused images
docker image prune -f

# Check disk space
docker system df
```

### Permission Issues

```bash
sudo usermod -aG docker $USER
newgrp docker
```

## Backup and Maintenance

```bash
# Backup database/data
docker-compose exec app tar czf - /app > backup.tar.gz

# Update dependencies
docker-compose exec app npm update
```
