# Quick Start Guide

## Project Overview

This is a professional Next.js company website with fully automated CI/CD deployment to a VPS via GitHub Actions.

## ✅ What's Included

### Frontend & Core
- ✅ Next.js 15 with App Router
- ✅ React 19 with TypeScript
- ✅ Tailwind CSS for styling
- ✅ Pre-built pages (Home, About, Contact)
- ✅ Responsive design

### Development Tools
- ✅ ESLint for code linting
- ✅ Prettier for code formatting
- ✅ TypeScript for type safety
- ✅ Tailwind CSS configuration

### Docker & Deployment
- ✅ Dockerfile with multi-stage build
- ✅ Docker Compose for local development
- ✅ Optimized for production

### CI/CD Pipelines
- ✅ GitHub Actions for automated testing
- ✅ Docker image building and registry push
- ✅ Automatic VPS deployment
- ✅ Health checks after deployment

### Documentation
- ✅ README.md with full documentation
- ✅ DEPLOYMENT.md with detailed setup instructions
- ✅ CONTRIBUTING.md for team collaboration
- ✅ Issue templates (bug report, feature request)

## 🚀 First Steps

### 1. Initialize Git Repository

```bash
cd /home/monetine/Workspace/Kode/werkode
git init
git add .
git commit -m "Initial commit: Next.js company website with CI/CD"
```

### 2. Push to GitHub

```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### 3. Local Development (with Docker)

```bash
# Build and run containers
docker-compose up -d --build

# View logs
docker-compose logs -f app
```

Visit `http://localhost:3000` in your browser.

### 4. Local Development (without Docker - requires Node.js 18+)

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# In another terminal, type checking:
npm run type-check

# Code linting:
npm run lint
```

Visit `http://localhost:3000` in your browser.

### 5. Configure GitHub Secrets for Deployment

Go to your GitHub repository → Settings → Secrets and variables → Actions

Add these secrets:

| Secret Name | Description | Example |
|------------|-------------|---------|
| `VPS_HOST` | Your VPS IP or domain | `123.45.67.89` |
| `VPS_USER` | SSH user on VPS | `ubuntu` |
| `VPS_SSH_KEY` | Private SSH key content | (copy content of ~/.ssh/id_rsa) |
| `VPS_PROJECT_PATH` | Project directory on VPS | `/root/projects/company-website` |

### 6. Deploy to VPS

Follow the detailed setup in [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📁 Project Structure

```
werkode/
├── .github/
│   ├── workflows/
│   │   ├── deploy.yml          # Main deployment pipeline
│   │   └── quality.yml         # Code quality checks
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.yml
│       └── feature_request.yml
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── globals.css         # Global styles
│   │   ├── page.tsx            # Home page
│   │   ├── about/page.tsx       # About page
│   │   └── contact/page.tsx     # Contact page
│   └── components/             # Reusable components (empty, add your own)
├── Dockerfile                  # Multi-stage production build
├── docker-compose.yml          # Local development setup
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.ts          # Tailwind CSS config
├── next.config.ts              # Next.js config
├── .eslintrc.ts                # ESLint config
├── .prettierrc                 # Prettier config
├── README.md                   # Full documentation
├── DEPLOYMENT.md               # Deployment guide
├── CONTRIBUTING.md             # Contributing guidelines
└── .gitignore                  # Git ignore rules
```

## 📝 Available Commands

```bash
# Development
npm run dev              # Start dev server with hot reload
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run format:check     # Check formatting
npm run type-check       # TypeScript type checking

# Docker
docker-compose up        # Start containers
docker-compose down      # Stop containers
docker-compose logs -f   # View logs
```

## 🔄 GitHub Actions Workflows

### `deploy.yml` (on push to main)
1. Builds Docker image
2. Pushes to GitHub Container Registry
3. Deploys to VPS via SSH
4. Runs health checks

### `quality.yml` (on pull requests)
1. Runs ESLint
2. Type checks with TypeScript
3. Builds the application
4. Checks code formatting

## 🌍 Customization

### Update Company Information

1. **Home page** - Edit `src/app/page.tsx`
2. **About page** - Edit `src/app/about/page.tsx`
3. **Contact page** - Edit `src/app/contact/page.tsx`
4. **Metadata** - Update `src/app/layout.tsx`

### Add New Pages

```bash
# Create new page directory
mkdir src/app/services

# Create page file
echo 'export default function Services() { return <div>Services</div> }' > src/app/services/page.tsx
```

### Add Components

Create reusable components in `src/components/`:

```bash
mkdir src/components
# Create your components here
```

### Environment Variables

1. Copy `.env.example` to `.env.local`
2. Add your variables
3. Use them in your code with `process.env.VARIABLE_NAME`

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Docker Documentation](https://docs.docker.com)

## 🔐 Security Checklist

- ✅ Secrets are stored in GitHub, not in code
- ✅ SSH key for deployment is private
- ✅ Environment variables are properly managed
- ✅ Docker runs as non-root user
- ✅ Sensitive data is never logged

## 🆘 Troubleshooting

### Docker build fails
```bash
# Clean up Docker resources
docker system prune -a
# Try building again
docker-compose up -d --build
```

### Port 3000 already in use
```bash
# On Linux/Mac
sudo lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Node modules issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📧 Next Steps

1. Initialize Git: `git init && git add . && git commit -m "Initial commit"`
2. Push to GitHub
3. Configure GitHub Secrets
4. Set up VPS according to DEPLOYMENT.md
5. Push to main branch to trigger deployment
6. Monitor deployment in GitHub Actions tab

## 📞 Support

For questions or issues:
1. Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment issues
2. Read [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines
3. Review the [README.md](./README.md) for general information
4. Open an issue on GitHub

---

**Happy coding! 🚀**
