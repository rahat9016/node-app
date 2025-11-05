# ATI Limited Service — Backend

A maintainable Node.js + TypeScript backend for ATI Limited (Bangladesh International School). This repository contains an Express API with MongoDB (Mongoose), request validation, logging, and Swagger API documentation exposed at `/api-docs/`.

## Table of contents

- [Features](#features)
- [Status](#status)
- [Prerequisites](#prerequisites)
- [Environment variables](#environment-variables)
- [Install and run](#install-and-run)
- [Docker](#docker)
- [API documentation (Swagger)](#api-documentation-swagger)
- [Project structure](#project-structure)
- [Scripts](#scripts)
- [Testing & linting](#testing--linting)
- [Contributing](#contributing)
- [License & contact](#license--contact)

## Features

- TypeScript + Express server
- MongoDB via Mongoose models
- JWT-based authentication helpers
- Request validation (Zod) and centralized error handling
- File uploads (Multer) and EJS view(s)
- Swagger UI for interactive API docs
- Winston logging with daily rotate files

## Status

Active development. Core endpoints and modules live under `src/app/modules/`.

## Prerequisites

- Node.js >= 18
- npm or yarn
- MongoDB (local or remote)
- Docker & Docker Compose (optional, for containers)

## Environment variables

Create a `.env` file in the project root (or set env vars in your runtime). Typical variables used by the app:

- `PORT` — server port (default: 5000)
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — secret used to sign JWTs
- `NODE_ENV` — development | production

Adjust these for your environment. The app uses `dotenv` to load `.env` in development.

## Install and run

1. Install dependencies:

```bash
npm install
# or: yarn
```

2. Start in development (auto-reload with nodemon):

```bash
npm run dev:start
```

3. Start in production (ts-node):

```bash
npm start
```

By default the server listens on the value of `PORT` (commonly `5000`).

## Docker

This project includes a `Dockerfile` and `docker-compose.yml` for local containerized runs. To build and run with Docker Compose:

```bash
docker-compose up --build
```

This will build the image(s) and start services. The API will be reachable on the configured port.

## API documentation (Swagger)

The app exposes interactive Swagger UI to explore and test the API. When the server is running, open:

```
http://localhost:<PORT>/api-docs/
```

Replace `<PORT>` with your configured `PORT` (default `5000`).

Example:

```
http://localhost:5000/api-docs/
```

The Swagger UI lists available endpoints, request/response schemas, and lets you execute requests from the browser.

Note: If the docs or swagger configuration need adjustment the swagger setup is in `src/swagger/`.

## Project structure (important files)

- `src/server.ts` — application entry (starts Express)
- `src/app.ts` — app configuration (middleware, routes)
- `src/app/modules/` — domain modules (auth, blog, admissions, etc.)
- `src/app/middlewares/` — auth, validation, error handling
- `src/shared/` — helpers (asyncHandler, logger, sendResponse)
- `src/swagger/` — Swagger/OpenAPI setup
- `docker-compose.yml`, `Dockerfile` — containerization

Explore modules under `src/app/modules/` for controllers, services, routes and validations.

## Scripts

- `npm run dev:start` — Start dev server with nodemon
- `npm start` — Run server with ts-node
- `npm run lint:check` — Run ESLint checks
- `npm run lint:fix` — Auto-fix lint issues
- `npm run prettier:fix` — Format files with Prettier

Refer to `package.json` for the full list of scripts.

## Testing & linting

There are no automated tests in the repository yet. Use the lint scripts above to check formatting and code quality. Adding unit/integration tests (Jest, supertest) is recommended as a next step.

## Contributing

Contributions are welcome. Recommended workflow:

1. Fork the repository
2. Create a feature branch from `main`
3. Run linters and formatters before submitting a PR

Please open issues for bugs or feature requests.

## License & contact

Author: Minhazur Rahman
License: ISC

For questions or help, open an issue or contact the repository owner.

---

If you want, I can also:

- Add badges (build, lint)
- Add a short CONTRIBUTING.md and a minimal test scaffold
- Generate example `.env.example`

Would you like me to add any of those now?
# backend

