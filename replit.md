# YMF Website

Youth Mentorship Foundation public website and admin panel built with React, Express, and PostgreSQL.

## Architecture

- **Frontend**: React + Vite, served via Express in production
- **Backend**: Express (Node/TypeScript) with Drizzle ORM
- **Database**: PostgreSQL (Replit managed)
- **Routing**: Wouter (client-side), Express (API)

## Running the project

The `Start application` workflow runs `npm run dev`, which starts both the Express backend and Vite frontend on the same port.

## Admin panel

The admin panel is accessible at `/admin`. It is protected by a password stored as a Replit Secret.

### Changing the admin password

1. Open the **Secrets** tab in the Replit sidebar (lock icon).
2. Find the secret named `ADMIN_PASSWORD`.
3. Update its value to a new strong password (16+ characters recommended, mix of letters, numbers, and symbols).
4. Restart the application for the change to take effect.
5. Share the new password securely with YMF staff only (e.g., via a password manager or encrypted message — never in email or chat).

### Who should have access

Only YMF staff who need to manage site content (programs, events, partners, team members, impact stats) should know the admin password. Do not share it publicly.

## Environment variables / secrets

| Secret | Purpose |
|--------|---------|
| `ADMIN_PASSWORD` | Password to access the `/admin` panel |
| `DATABASE_URL` | PostgreSQL connection string (managed by Replit) |

## User preferences

- Keep admin password management documented in this file
