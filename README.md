# MatchIT Frontend

The frontend application for **MatchIT**, connecting IT talent with the right opportunities.

This project is built with React, TypeScript and Vite. It provides the user interface for the MatchIT platform and communicates with the backend API.

## Technology stack

- React
- TypeScript
- Vite
- Oxlint

## Getting started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite will start the local development server and display the URL in your terminal.

### Production build

```bash
npm run build
```

## Environment configuration

The frontend uses environment variables to configure the API base URL.

### Local setup

1. Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

2. Set `VITE_API_BASE_URL` in `.env.local` to the base URL of your backend API. For example:

   ```dotenv
   VITE_API_BASE_URL=http://localhost:3000/api/v1
   ```

3. Start the frontend using the development command.

### Security notes

- Keep `.env.local` and other environment-specific files out of version control.
- `.env.example` is the tracked template for required environment variables.
- Variables prefixed with `VITE_` are exposed to client-side code and may be included in the production build.
- Never store secrets, API keys, passwords or private credentials in `VITE_` variables.
- Sensitive credentials must be stored and managed on the backend.

## Project structure

The source code is organized into application pages, features, shared components, services and localization resources.

- `src/features/` — application features and feature-specific logic
- `src/pages/` — application pages
- `src/services/` — API and service integrations
- `src/i18n/` — localization and translations
- `test/` — automated tests

## Related repositories and documentation

- [MatchIT Backend](https://github.com/Fehmi-Yildirim/matchit-backend)
- [Project documentation](https://github.com/Fehmi-Yildirim/matchit-docs)

## Development notes

This project uses Vite for development and production builds. Oxlint is used for code quality checks.

For additional information about the available scripts and configuration, refer to `package.json` and the project configuration files.
