# Seth Conner — Personal Website

Personal portfolio built as a Bun workspace monorepo with a Next.js App Router and MUI frontend, a C# ASP.NET Core API, Better Auth, and PostgreSQL.

## Applications

- `apps/web` — public portfolio and writing pages, admin sign-in, and Better Auth routes.
- `apps/api` — read-only project and writing endpoints, using entities, DTOs, services, and controllers.

The current public pages are `/`, `/author`, `/about`, and `/now`. Public content remains static during this phase. `/admin` is a private placeholder for later site tools; public registration is disabled.

## Local development

Install Bun 1.4+, the .NET 10 SDK, and Docker Compose. Copy `.env.example` to `.env`, replace the sample secrets, then install the frontend dependencies and start PostgreSQL:

```sh
bun install
docker compose up -d database
```

Run the frontend from the repository root with `bun run dev` (http://localhost:3000). Open `PersonalWebsite.sln` in Rider and run the `PersonalWebsite.Api` profile (http://localhost:8080). Connect DataGrip to PostgreSQL at `localhost:5432`.

The API can also be started from a terminal with `bun api`. Use `docker compose up --build` when you want to run all three services in containers.

## Authentication setup

Better Auth stores accounts and sessions in PostgreSQL. Start the stack, load the local environment into your shell, then apply the Better Auth schema and create the initial administrator. Keep the password in `DATABASE_URL` in sync with `POSTGRES_PASSWORD`.

```sh
set -a; source .env; set +a
bun run auth:migrate
bun run auth:create-admin --email admin@example.com --name "Site Admin"
```

The CLI prompts for the initial password. There is no public sign-up page or endpoint.

Set `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET` (at least 32 random characters), and `BETTER_AUTH_TRUSTED_ORIGINS` for the deployed origin. Do not use the development defaults in a deployed environment.

## API

- `GET /health` — service health.
- `GET /api/projects` — project DTOs.
- `GET /api/writing` — writing DTOs.

These read endpoints use in-memory seed data and are not yet the source of the public page content.

## Deployment direction

The web and API services build as Docker images and can be deployed to AWS container hosting. PostgreSQL is externalized through `DATABASE_URL`, and the Next.js app uses standalone output. Configure a custom domain, TLS, production secrets, database backups, and API CORS origins in the AWS environment. Infrastructure-as-code and the production launch workflow are future work.
