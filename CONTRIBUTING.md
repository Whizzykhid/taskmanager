# Contributing to DevOps Lifecycle App

Thank you for your interest in contributing! This document outlines the process and guidelines.

## Getting Started

1. **Fork** the repository
2. **Clone** your fork locally
3. **Create a branch** for your feature: `git checkout -b feature/my-feature`
4. **Install dependencies**: `npm install`
5. **Start development**: `npm run dev`

## Development Workflow

### Before You Start
- Review open issues and pull requests to avoid duplicate work
- Discuss major changes by opening an issue first

### Making Changes
- Write clear, descriptive commit messages
- Add or update tests for new functionality
- Keep changes focused and atomic
- Follow the existing code style

### Testing & Quality Checks
```bash
npm run lint      # Check code style with ESLint
npm run format    # Format code with Prettier
npm test          # Run automated tests
npm run build     # Verify production build works
```

### Running Tests
```bash
npm test          # Run tests once
npm run test:watch # Watch mode for development
```

## Code Style

- We use **ESLint** for linting
- We use **Prettier** for formatting
- Code must pass linting before merge: `npm run lint`
- Auto-format with: `npm run format`

## Committing

- Use clear, descriptive messages: `git commit -m "Add feature description"`
- Reference issues: `git commit -m "Fix #123: description"`
- Keep commits atomic (one feature/fix per commit when possible)

## Pull Request Process

1. **Push** your branch to your fork
2. **Open a PR** against `main` with:
   - Clear title describing the change
   - Description of what changed and why
   - Reference to related issues (e.g., `Closes #123`)
3. **Ensure all CI checks pass** (lint, build, tests)
4. **Request review** from maintainers
5. **Address feedback** and push updates

## Reporting Issues

- **Bug reports**: Describe steps to reproduce, expected vs. actual behavior
- **Feature requests**: Explain the use case and why it would benefit learning
- Include environment details (Node version, OS, browser if applicable)

## DevOps Phases

Remember, this app teaches the DevOps lifecycle. Consider how your contribution fits into:

- **Plan** — Requirements and scope
- **Code** — Implementation quality
- **Build** — Compilation and packaging
- **Test** — Validation and automation
- **Release** — Versioning and deployment
- **Operate** — Production readiness
- **Feedback** — Continuous improvement

## Questions?

- Open an issue for clarification
- Check existing documentation and tests
- Review the README for setup instructions

Happy contributing!
