# BattleAssistant Web

BattleAssistant Web is a Vite + React site for BattleAssistant account flows and authenticated cloud backup access.

## Local development

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

## Environment variables

Create `.env.local` for local development. The frontend needs public Supabase values plus your backup API base URL:

```bash
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
VITE_SUPABASE_EMAIL_CONFIRM_REDIRECT_URL=https://YOUR_DOMAIN/account/confirmed
VITE_SUPABASE_OAUTH_REDIRECT_URL=https://YOUR_DOMAIN/account/login
VITE_AWS_BACKUP_API_BASE_URL=https://YOUR_API_ID.execute-api.YOUR_REGION.amazonaws.com
```

Do not put AWS access keys in the frontend. Keep those on the server side of your backup API.

## Netlify deployment

This repo includes [netlify.toml](/Users/james/Projects/battle-assistant-web/netlify.toml) with:

- build command: `npm run build`
- publish directory: `dist`
- SPA redirect: `/* -> /index.html`

Set these environment variables in Netlify:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_EMAIL_CONFIRM_REDIRECT_URL`
- `VITE_SUPABASE_OAUTH_REDIRECT_URL`
- `VITE_AWS_BACKUP_API_BASE_URL`

For production, the confirmation redirect should use your real Netlify site URL, for example:

```bash
VITE_SUPABASE_EMAIL_CONFIRM_REDIRECT_URL=https://your-site-name.netlify.app/account/confirmed
VITE_SUPABASE_OAUTH_REDIRECT_URL=https://your-site-name.netlify.app/account/login
```

## Supabase social auth

OAuth callback handling is wired in the website, but the Google and Apple buttons are currently hidden. When re-enabling them, turn on both providers in Supabase Auth:

- In Supabase, set the Site URL to your production website URL.
- In Supabase Auth URL Configuration, add redirect URLs for production and local development, for example `https://your-site-name.netlify.app/account/login` and `http://localhost:5173/account/login`.
- In Google Cloud, create an OAuth Client ID using application type `Web application`. Add your website origin as an Authorized JavaScript origin, and add your Supabase callback URL as an Authorized redirect URI: `https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback`.
- In Supabase Auth Providers, enable Google and paste the Google Client ID and Client Secret.
- In Apple Developer, create or use an App ID with Sign in with Apple enabled, create a Services ID for web login, configure its website domain as `YOUR_PROJECT_ID.supabase.co`, and set its return URL to `https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback`.
- In Supabase Auth Providers, enable Apple and add the Services ID plus the generated Apple secret.

## Routes

Important browser routes:

- `/`
- `/account/login`
- `/account/reset-password`
- `/account/confirmed`
