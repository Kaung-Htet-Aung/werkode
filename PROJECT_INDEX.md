# Project Files Index

## 📖 Documentation (Start Here!)

| File | Purpose |
|------|---------|
| **[QUICKSTART.md](./QUICKSTART.md)** | Quick setup guide - READ THIS FIRST |
| **[README.md](./README.md)** | Complete project documentation |
| **[SETUP.md](./SETUP.md)** | Detailed setup summary |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | VPS deployment instructions |
| **[CONTRIBUTING.md](./CONTRIBUTING.md)** | Team contribution guidelines |

## 🚀 Getting Started

### Step 1: Read Documentation
```
1. QUICKSTART.md     (5 min read)
2. SETUP.md          (10 min read)
3. DEPLOYMENT.md     (for production)
```

### Step 2: Run Locally
```bash
# Option A: With Docker (recommended)
docker-compose up -d --build

# Option B: Without Docker (requires Node.js 18+)
npm install
npm run dev
```

### Step 3: Deploy to VPS
Follow [DEPLOYMENT.md](./DEPLOYMENT.md) for complete instructions.

## 📦 Application Code

### Source Code Structure
```
src/
├── app/
│   ├── layout.tsx              # Root layout (metadata, fonts, styles)
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global Tailwind styles
│   ├── about/
│   │   └── page.tsx            # About company page
│   └── contact/
│       └── page.tsx            # Contact form page
└── components/                 # (Empty) Add your components here
```

### Key Application Files

| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout, metadata, global setup |
| `src/app/page.tsx` | Home page with hero and CTAs |
| `src/app/about/page.tsx` | Company information page |
| `src/app/contact/page.tsx` | Contact form with validation |
| `src/app/globals.css` | Global Tailwind CSS styles |
| `src/components/` | Location for reusable components |

## ⚙️ Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and NPM scripts |
| `tsconfig.json` | TypeScript configuration |
| `next.config.ts` | Next.js configuration |
| `tailwind.config.ts` | Tailwind CSS customization |
| `postcss.config.ts` | PostCSS plugins (Tailwind, Autoprefixer) |
| `.eslintrc.ts` | ESLint rules and configuration |
| `.prettierrc` | Code formatting rules |
| `.env.example` | Environment variables template |

## 🐳 Docker & Deployment

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage production image build |
| `docker-compose.yml` | Local development environment setup |
| `.dockerignore` | Files to exclude from Docker build |
| `docker-setup.sh` | Interactive Docker helper script |

## 🔄 CI/CD Pipelines

### GitHub Actions Workflows

| File | Triggers | Purpose |
|------|----------|---------|
| `.github/workflows/deploy.yml` | Push to main/develop, PRs | Build image, push to registry, deploy to VPS |
| `.github/workflows/quality.yml` | Pull requests | Run linting, type checks, build tests |

### GitHub Templates

| File | Purpose |
|------|---------|
| `.github/ISSUE_TEMPLATE/bug_report.yml` | Bug report template |
| `.github/ISSUE_TEMPLATE/feature_request.yml` | Feature request template |

## 📋 Git & Ignore Files

| File | Purpose |
|------|---------|
| `.gitignore` | Files to exclude from Git |
| `.dockerignore` | Files to exclude from Docker builds |

## 🔑 Required GitHub Secrets (for CI/CD)

Add these in: GitHub → Settings → Secrets and variables → Actions

```
VPS_HOST           = Your VPS IP or domain
VPS_USER           = SSH user (ubuntu, root, etc)
VPS_SSH_KEY        = Private SSH key content
VPS_PROJECT_PATH   = Project directory on VPS
```

## 📚 Quick Reference

### Available NPM Commands

```bash
npm run dev              # Start development server (http://localhost:3000)
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript type checker
npm run format           # Format code with Prettier
npm run format:check     # Check if code needs formatting
```

### Docker Commands

```bash
docker-compose up -d --build       # Start containers (background)
docker-compose down                # Stop containers
docker-compose logs -f app         # View live logs
docker-compose restart app         # Restart service
docker-compose exec app npm run build  # Run build in container
```

### Interactive Docker Setup

```bash
./docker-setup.sh                  # Run interactive setup wizard
```

## 🎯 Common Tasks

### Update Home Page
→ Edit: `src/app/page.tsx`

### Add New Page
```bash
mkdir src/app/services
# Create src/app/services/page.tsx
```

### Add Reusable Component
```bash
mkdir -p src/components
# Create src/components/Header.tsx
```

### Change Company Info
→ Edit: `src/app/layout.tsx` (metadata)
→ Edit: `src/app/about/page.tsx` (company details)
→ Edit: `src/app/contact/page.tsx` (contact info)

### Update Environment Variables
1. Copy: `cp .env.example .env.local`
2. Edit: `.env.local` with your values
3. On VPS: Create `.env` file with production values

### Deploy Changes
```bash
git add .
git commit -m "Your message"
git push origin main
# GitHub Actions will automatically deploy to VPS
```

## 📊 Project Statistics

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **Package Manager**: npm
- **Node.js Version**: 18+
- **Docker**: Multi-stage build optimization
- **CI/CD**: GitHub Actions
- **Pre-built Pages**: 3 (Home, About, Contact)
- **Configuration Files**: 8+
- **Documentation Files**: 5

## 🔐 Security Features

✅ SSH-based deployment (no passwords in code)
✅ GitHub Secrets for sensitive data
✅ Docker runs as non-root user
✅ Multi-stage Docker build (minimal attack surface)
✅ Health checks after deployment
✅ Type-safe TypeScript code
✅ ESLint for code quality
✅ No credentials in version control

## 🧠 Technology Stack Summary

### Frontend
- Next.js 15 with App Router
- React 19
- TypeScript 5
- Tailwind CSS 3

### DevOps
- Docker (containerization)
- Docker Compose (orchestration)
- GitHub Actions (CI/CD)
- GHCR (image registry)

### Development Tools
- ESLint (linting)
- Prettier (formatting)
- PostCSS (CSS processing)
- Autoprefixer (CSS compatibility)

## 📞 Getting Help

1. **Quick Questions?** → Check [QUICKSTART.md](./QUICKSTART.md)
2. **Setup Issues?** → Read [DEPLOYMENT.md](./DEPLOYMENT.md)
3. **Code Questions?** → See [CONTRIBUTING.md](./CONTRIBUTING.md)
4. **Full Reference?** → Read [README.md](./README.md)

## ✅ Pre-Deployment Checklist

- [ ] Read QUICKSTART.md
- [ ] Test locally with `docker-compose up`
- [ ] Update company information on pages
- [ ] Initialize Git repository
- [ ] Create GitHub repository
- [ ] Configure GitHub Secrets
- [ ] Set up VPS with Docker
- [ ] Follow DEPLOYMENT.md instructions
- [ ] Push to main branch to trigger deployment
- [ ] Verify deployment in GitHub Actions
- [ ] Test live application

## 🎉 You're All Set!

Your Next.js company website with CI/CD is ready to use!

**Start with [QUICKSTART.md](./QUICKSTART.md) →**
