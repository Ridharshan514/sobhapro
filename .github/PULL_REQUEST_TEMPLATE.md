## Summary

<!-- Briefly describe what this Pull Request changes and why. -->

## Linked Issue

Closes #

## Type of Change

- [ ] Bug fix (`fix/...`)
- [ ] New feature (`feat/...`)
- [ ] Performance improvement (`perf/...`)
- [ ] Tests (`test/...`)
- [ ] Documentation / workflow (`docs/...`, `chore/...`)

## Verification Performed

- [ ] `npx tsc --noEmit` passes with 0 errors
- [ ] `npm run lint` passes with 0 errors
- [ ] `npm run build` succeeds cleanly
- [ ] Relevant automated tests pass (`npm test`, if configured)

## Code Review Checklist

- [ ] **Type safety & code quality:** No unnecessary `any` types, dead code, or swallowed errors
- [ ] **Security:** No secrets, tokens, `.env` files, or production credentials introduced; inputs validated
- [ ] **Performance:** No unnecessary bundle bloat or missing React Hook dependencies/cleanup
- [ ] **Scope & maintainability:** Changes are focused on the linked issue and preserve existing behavior
- [ ] **Documentation:** `README.md` or `.env.example` updated if setup or behavior changed
