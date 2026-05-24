# Admin auth & settings

## Environment

- `DATABASE_URL`: Postgres connection string (required for admin login and saving settings).
- `ADMIN_PASSWORD`: used **once** to bootstrap the initial admin user if no user exists yet.
- `NEXTAUTH_SECRET`: long random string used to sign admin sessions/JWT.

Make sure `DATABASE_URL` is a real hostname (not the placeholder `...@host:5432/...` from `.env.example`).

## Loan settings persistence

Loan settings are stored in Postgres (`loan_settings` table). Run `npm run db:migrate` to create
tables and seed initial values from `data/loan-settings.json`.

## Troubleshooting login

- If you see “Password incorrect”, but you recently changed `ADMIN_PASSWORD`, run `npm run admin:set-password`
  and try again.
- If you see “Database not migrated”, run `npm run db:migrate`.
