# PopMarket

PopMarket is a full-stack e-commerce application with a React client and an Express/MongoDB API, including authentication, cart/checkout flow, admin product management, and Stripe payment support.

## Architecture

```text
client/ (React + styled-components)
  -> calls API on server/ via Axios

server/ (Express + MongoDB + Mongoose)
  -> exposes REST endpoints for products, users, orders, stripe

docker-compose.yml
  -> orchestrates client + server + MongoDB
```

## Core Features

- Product catalog browsing and product details
- Cart management and checkout flow
- User registration/login with JWT-based auth
- User profile + order history
- Admin routes for product CRUD and order management
- Stripe payment intent integration
- MongoDB seed/import support

## Tech Stack

- Frontend: React, React Router, styled-components, Axios, Stripe.js
- Backend: Node.js, Express, Mongoose, JWT, bcryptjs, Stripe
- Database: MongoDB
- Local orchestration: Docker Compose

## Project Structure

```text
popmarket/
  client/
    src/
      components/
      context/
      pages/
      styles/
      utils/
  server/
    config/
    controllers/
    data/
    middleware/
    models/
    routes/
  docker-compose.yml
```

## Local Development

### 1) Install dependencies

```bash
cd client && npm install
cd ../server && npm install
```

### 2) Configure environment

Create root `.env` (used by Docker Compose/server runtime). Typical variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/popmarket
JWT_SECRET=replace_with_strong_secret
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

### 3) Run services

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm start
```

### 4) Optional: run with Docker

```bash
docker compose up --build
```

## API Surface (high level)

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `POST /api/products/import` (admin)
- `POST /api/users` (register)
- `POST /api/users/login`
- `GET /api/users/profile`
- `PUT /api/users/profile`
- `POST /api/orders`
- `GET /api/orders/myorders`
- `GET /api/orders/:id`
- `GET /api/orders` (admin)
- `PUT /api/orders/:id/deliver` (admin)
- `GET /api/stripe/config`
- `POST /api/stripe/create-payment-intent`

## Git Workflow (hierarchical model)

Default branch:

- `main` (protected, merge-only)

Working branches:

- `feature/<scope>-<short-description>`
- `test/<scope>-<short-description>`
- `docs/<scope>-<short-description>`
- `chore/<scope>-<short-description>`
- `release/<version-or-milestone>`

Examples:

- `feature/catalog-filtering`
- `test/checkout-regression`
- `docs/readme-hardening`
- `chore/ci-cleanup`

## Commit Message Culture

Use Conventional Commits:

- `feat(scope): add ...`
- `fix(scope): resolve ...`
- `docs(scope): update ...`
- `test(scope): add ...`
- `chore(scope): adjust ...`
- `refactor(scope): simplify ...`

Examples:

- `feat(readme): add architecture and setup guide`
- `chore(gitignore): add root-level artifact exclusions`
- `docs(workflow): document branching and PR standards`

## Pull Request Standards

- Keep PR scope focused and branch-specific
- Rebase or merge from `main` before opening PR
- Ensure lint/tests/build pass for impacted areas
- Prefer squash merge with a clean final title

## Branch Protection Policy for `main`

Recommended:

- Require pull request before merge
- Require at least 1 approval
- Dismiss stale approvals on new commits
- Require status checks to pass
- Require conversation resolution before merge
- Restrict direct pushes to `main`

If using GitHub CLI/API, apply those rules directly after repo publish.

## Security & Hygiene

- `.gitignore` excludes dependencies, env files, logs, and build artifacts
- Never commit secrets or real API keys
- Use per-environment secrets management in CI/CD

---

If you want, this repo can be expanded next with:

- CI workflows (lint/test/build)
- automated release tags
- full PR templates and CODEOWNERS rules
