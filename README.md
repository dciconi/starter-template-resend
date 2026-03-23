# Next.js Starter Template (with Email)

A minimal Next.js 15 starter template with authentication (GitHub, Google, email magic link via Resend), Neon Postgres database with Drizzle ORM, transactional email support via Resend + React Email, Tailwind CSS 4 with shadcn/ui components, and dark mode. Meant to be used as a GitHub Template Repository.

## Getting started

1. **Clone and install**

   ```bash
   npx degit your-org/starter-template-resend my-app
   cd my-app
   npm install
   ```

2. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Fill in each variable — see sections below for provider-specific setup.

3. **Set up Resend**

   - Create an account at [resend.com](https://resend.com)
   - Add and verify your domain (Settings > Domains)
   - Create an API key (Settings > API Keys)
   - Set `RESEND_API_KEY` and `EMAIL_FROM` (e.g. `notifications@yourdomain.com`) in `.env`

4. **Set up GitHub OAuth**

   - Go to GitHub > Settings > Developer Settings > OAuth Apps > New OAuth App
   - Set the callback URL to `http://localhost:3000/api/auth/callback/github`
   - Copy the Client ID and Client Secret to `.env`

5. **Set up the database**

   - Create a Neon project at [neon.tech](https://neon.tech)
   - Copy the pooled connection string to `DATABASE_URL` in `.env`
   - Push the schema:

   ```bash
   npm run db:push
   ```

6. **Run the dev server**

   ```bash
   npm run dev
   ```

## Email templates

Email templates live in `src/emails/` and are built with [React Email](https://react.email) components. Each template is a React component that uses inline styles (not Tailwind).

- **Preview templates** in the browser: `npm run email:dev`
- **Send an email** from server code using the helper in `src/lib/email.ts`:

  ```ts
  import { sendEmail } from "@/lib/email";
  import WelcomeEmail from "@/emails/welcome";

  await sendEmail({
    to: "user@example.com",
    subject: "Welcome!",
    react: WelcomeEmail({ name: "Alice" }),
  });
  ```

- To add a new template, create a file in `src/emails/`, use the `BaseLayout` wrapper from `_base-layout.tsx` for consistent branding, and preview it with `npm run email:dev`.

> **Resend free tier**: 3,000 emails/month, 1 custom domain, shared across all projects using the same Resend account.

## Google OAuth setup

Google OAuth requires additional setup:

1. Go to [Google Cloud Console](https://console.cloud.google.com) > APIs & Services > Credentials
2. Create an OAuth 2.0 Client ID (Web application)
3. Add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI
4. Copy the Client ID and Client Secret to `.env`

> **Note**: For production / public access, you must submit your app for Google verification. During development, you can add test users in the OAuth consent screen settings.

## Scripts

| Script          | Description                            |
| --------------- | -------------------------------------- |
| `npm run dev`   | Start the dev server                   |
| `npm run build` | Production build                       |
| `db:generate`   | Generate Drizzle migration SQL         |
| `db:migrate`    | Run migrations                         |
| `db:push`       | Push schema directly (quick prototype) |
| `db:studio`     | Open Drizzle Studio                    |
| `email:dev`     | Preview email templates in browser     |

## Deploy to Vercel

Set these environment variables in your Vercel project settings:

- `DATABASE_URL`
- `AUTH_SECRET`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET`
- `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`

Update your OAuth callback URLs to use your production domain.

## Docs

- [Next.js](https://nextjs.org/docs)
- [Neon](https://neon.tech/docs)
- [Drizzle ORM](https://orm.drizzle.team/docs/overview)
- [Auth.js](https://authjs.dev)
- [shadcn/ui](https://ui.shadcn.com)
- [Resend](https://resend.com/docs)
- [React Email](https://react.email/docs)
