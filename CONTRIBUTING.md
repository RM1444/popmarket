# Contributing to PopMarket

## Branch Naming

Use hierarchical branch names:

- `feature/<scope>-<description>`
- `test/<scope>-<description>`
- `docs/<scope>-<description>`
- `chore/<scope>-<description>`
- `release/<milestone>`

Examples:

- `feature/order-export`
- `test/cart-regression`
- `docs/api-overview`
- `chore/dependency-cleanup`

## Commit Naming Culture

Follow Conventional Commits:

- `feat(scope): ...`
- `fix(scope): ...`
- `docs(scope): ...`
- `test(scope): ...`
- `chore(scope): ...`
- `refactor(scope): ...`

Rules:

1. Keep commits focused to one intent.
2. Use imperative phrasing (`add`, `update`, `remove`).
3. Mention the domain scope (`server`, `client`, `docs`, `github`, etc.).

## Pull Requests

1. Sync branch with `main`.
2. Run relevant validation commands.
3. Open a focused PR and fill the PR template.
4. Wait for required approvals/checks before merge.

## Protected Main

- No direct push to `main`.
- Merge through PRs only.
- Keep history clean with reviewable commit messages.
