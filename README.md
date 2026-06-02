# DevOps Lifecycle App

A learner-focused React application built to help DevOps trainees explore each phase of the lifecycle in a hands-on way.

## What is included

- React + TypeScript application
- Vite development workflow
- Automated build and test commands
- GitHub Actions CI pipeline
- Dockerfile for container image build
- DevOps phase checklist and teaching content inside the app

## Project commands

- `npm install` — install dependencies
- `npm run dev` — start the app locally
- `npm run build` — compile and bundle the app
- `npm run preview` — preview the production build locally
- `npm test` — run automated tests
- `npm run lint` — run ESLint check
- `npm run format` — format source files
- `npm run docker:build` — build the Docker image

## DevOps lifecycle covered

1. Plan
2. Code
3. Build
4. Test
5. Release
6. Operate
7. Feedback

## Learning path

1. Start the app with `npm run dev` and inspect how each phase is represented.
2. Make a small code change in `src/App.tsx` or `src/devopsData.ts`.
3. Run `npm test` to see how validation catches regressions.
4. Build with `npm run build` and observe the production package.
5. Build the Docker image with `npm run docker:build`.
6. Review `.github/workflows/ci.yml` to understand the CI/CD pipeline.

## Recommended practice

- Use Git branches for feature work.
- Commit often with clear messages.
- Open pull requests and review changes.
- Run tests before every merge.
- Keep the build pipeline green.
