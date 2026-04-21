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
- `VITE_AWS_BACKUP_API_BASE_URL`

For production, the confirmation redirect should use your real Netlify site URL, for example:

```bash
VITE_SUPABASE_EMAIL_CONFIRM_REDIRECT_URL=https://your-site-name.netlify.app/account/confirmed
```

## Routes

Important browser routes:

- `/`
- `/account/login`
- `/account/reset-password`
- `/account/confirmed`
