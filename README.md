# Company Website

A modern company website built with Next.js 15, React 19, TypeScript, and Tailwind CSS with automated CI/CD deployment to VPS via GitHub Actions.

## Features

- ⚡ Built with Next.js 15 and React 19
- 🎨 Tailwind CSS for styling
- 📝 TypeScript for type safety
- 🐳 Docker containerization
- 🚀 Automated CI/CD with GitHub Actions
- ✅ ESLint and Prettier for code quality
- 🔄 Automatic deployment to VPS
- 📱 Responsive design
- 🏥 Health checks and monitoring

## Getting Started

### Local Development with Docker

```bash
# Build and run locally
docker-compose up -d --build

# View logs
docker-compose logs -f app

# Stop containers
docker-compose down
```

The application will be available at `http://localhost:3000`

### Without Docker (Requires Node.js 18+)

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` with your browser to see the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checker
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/           # Reusable components
└── lib/                  # Utility functions
```

## CI/CD Workflows

### `.github/workflows/deploy.yml`

- Builds Docker image on every push to `main` and `develop`
- Pushes image to GitHub Container Registry
- Automatically deploys to VPS on main branch push
- Runs health checks after deployment

### `.github/workflows/quality.yml`

- Runs ESLint on pull requests
- Type checks with TypeScript
- Builds the application
- Checks code formatting

## Deployment

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

### Quick Deployment Setup

1. Set GitHub Secrets:
   - `VPS_HOST` - Your VPS IP or domain
   - `VPS_USER` - SSH user
   - `VPS_SSH_KEY` - Private SSH key
   - `VPS_PROJECT_PATH` - Project path on VPS

2. Push to main branch:
   ```bash
   git push origin main
   ```

3. Monitor deployment in GitHub Actions

## Environment Variables

Create `.env.local` for local development:

```
NODE_ENV=development
```

For production, set `NODE_ENV=production` in docker-compose.yml

## Technologies Used

- **Framework**: Next.js 15
- **UI Library**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Code Quality**: ESLint, Prettier
- **Runtime**: Node.js 18

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linting and type checks
4. Submit a pull request

## License

This project is private and proprietary.

## Support

For support, please contact the development team.
