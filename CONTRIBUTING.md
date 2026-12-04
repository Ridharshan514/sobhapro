# Contributing

This repository is published primarily as a technical portfolio showcase of the SobhaPro frontend and system architecture.

## Reviewing and Running Locally

1. Clone this repository and copy `.env.example` to `.env.local`.
2. Connect only to an isolated development backend — never point a local checkout at production services.
3. Install dependencies and run the development server as described in `README.md`.
4. Run `npm run lint` and `npm run build` before proposing any changes.

## Guidelines for Pull Requests

- Keep changes focused and well-scoped.
- Preserve existing React, TypeScript, Tailwind CSS, and shadcn/ui patterns.
- Never commit `.env` files, API keys, personal data, or production identifiers.
- Report any security concerns privately by following `SECURITY.md`.
