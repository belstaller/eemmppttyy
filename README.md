# testing boilerplate creation no errors

Production-ready boilerplate for a Next.js, React, and TypeScript application using Clean Architecture.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Scripts

- `npm run dev` — run the app in development mode
- `npm run build` — create a production build
- `npm run start` — run the production server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript type checking
- `npm run format` — format the codebase with Prettier

## Clean Architecture Layers

### `src/domain/`
Contains the core business rules: entities, value objects, repository interfaces, domain services, and exceptions. This layer has no knowledge of frameworks or infrastructure.

### `src/application/`
Contains use cases and DTOs. It orchestrates the domain to fulfill application workflows while staying independent from delivery and persistence details.

### `src/infrastructure/`
Contains implementations for external systems such as repositories, APIs, and clients. It adapts concrete technologies to the contracts defined by domain/application.

### `src/interfaces/`
Contains entry points such as route handlers and controllers. It validates input, calls use cases, and serializes responses for the outside world.
