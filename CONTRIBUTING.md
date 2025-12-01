# Contributing to Company Website

Thank you for considering contributing to our project! Here's how you can help.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Commit your changes: `git commit -am 'Add some feature'`
6. Push to the branch: `git push origin feature/your-feature-name`
7. Submit a pull request

## Development Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run linting
npm run lint

# Run type check
npm run type-check

# Build for production
npm run build
```

## Coding Standards

- Use TypeScript for all new code
- Follow the existing code style (ESLint will help)
- Write meaningful commit messages
- Add comments for complex logic
- Keep components small and focused
- Use React hooks instead of class components

## Commit Message Guidelines

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types: feat, fix, docs, style, refactor, test, chore

Example:
```
feat(contact): add form validation

Add client-side validation for contact form fields
Validation includes email format and required fields

Closes #123
```

## Pull Request Process

1. Ensure all tests pass and linting is clean
2. Update README.md if needed
3. Write a clear description of your changes
4. Reference any related issues
5. Wait for code review approval
6. Ensure CI/CD workflows pass

## Reporting Bugs

Use the Bug Report template and provide:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details

## Feature Requests

Use the Feature Request template and provide:
- Clear description of the feature
- Problem it solves
- Proposed solution
- Alternative solutions

## Questions?

Feel free to open an issue with the "question" label or contact the development team.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Report harassment or inappropriate behavior

Thank you for contributing!
