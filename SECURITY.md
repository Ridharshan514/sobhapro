# Security Policy

## Scope

This repository is a public portfolio showcase of the SobhaPro frontend application and system architecture. The live production backend, database migrations, serverless functions, and environment configurations are maintained separately in a private repository.

## Reporting a Vulnerability

If you discover a security issue related to this codebase or the published website, please do not disclose it in a public GitHub issue.

- Use GitHub Private Vulnerability Reporting under the repository's **Security** tab (if enabled), or contact the repository owner privately via their GitHub profile.
- Include clear reproduction steps using synthetic data only.
- Do not run automated scanners, load tests, privilege escalation attempts, or live form submissions against the production website without explicit written authorization.

## Credential and Environment Boundaries

- Only public browser variables (`VITE_*`) belong in frontend configuration, and `.env.local` must remain gitignored.
- Privileged backend keys (such as service-role keys, email API tokens, and database credentials) are never committed to source control or exposed to the browser.
- Authentication and data access in the production system are enforced server-side through database Row-Level Security (RLS) and verified serverless endpoints.
