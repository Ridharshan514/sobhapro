# Contributing

This repository is published as a technical portfolio showcase of the SobhaPro frontend and system architecture.

## Branch & Pull Request Workflow

1. Start from an up-to-date `main` branch and create a descriptive branch:
   - `feat/<short-name>` for new capabilities
   - `fix/<short-name>` for bug or type-safety fixes
   - `perf/<short-name>` for performance optimizations
   - `test/<short-name>` for test coverage
   - `docs/<short-name>` or `chore/<short-name>` for documentation and tooling
2. Keep commits atomic, descriptive, and scoped to a single GitHub Issue.
3. Open a Pull Request against `main`, link the issue (`Closes #<id>`), and complete the checklist in `.github/PULL_REQUEST_TEMPLATE.md`.

## Local Setup

1. Clone this repository and copy `.env.example` to `.env.local`.
2. Connect only to an isolated development backend — never point a local checkout at production services.
3. Install dependencies with `npm install` and start the dev server with `npm run dev`.
4. Before opening a PR, verify locally:
   ```sh
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

## Security & Code Review Standards

- Never commit `.env` files, API keys, personal data, or production identifiers.
- Avoid `any` types, swallowed errors, and missing React Hook dependencies.
- Report security concerns privately by following [SECURITY.md](SECURITY.md).
