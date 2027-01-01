# Azkar

Morning, evening and namaz azkar, with reminders after Fajr and after Asr.

## Features

- Morning and evening azkar with counters
- Azkar after each prayer and Witr, counted separately for each prayer
- Azkar of the prayer itself, from wudu and the adhan to the salam, with qunoot and istikhara
- No account: counts stay on the device, and the azkar work offline
- Push reminders 30 minutes after Fajr and after Asr begin, based on location
- Feedback page for suggestions and comments, saved in the `feedback` MongoDB collection

## Quick start

```bash
pnpm install
cp .env.example .env.local
# Needed for reminders and feedback only: add your MongoDB URI and secrets to .env.local
pnpm dev
```

Runs on **http://localhost:3001** by default.

## Environment

Copy `.env.example` to `.env.local` and fill in your values.

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Reminders, feedback | Your MongoDB connection string |
| `MONGODB_DB_NAME` | No | Database name (default: `worklog`) |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Reminders | Web push keys and contact (`mailto:` or `https:`) |
| `CRON_SECRET` | Reminders | Secret the scheduler sends to `/api/reminders/send` |

## Azkar reminders setup

1. Run `npx web-push generate-vapid-keys` and set the `VAPID_*` variables. Keep the keys: changing them ends every existing subscription.
2. Set `CRON_SECRET` to a long random string.
3. Have a scheduler (for example cron-job.org, or Vercel Cron on a paid plan) call this every 5 minutes:

```
GET https://your-domain.com/api/reminders/send
Authorization: Bearer <CRON_SECRET>
```

Reminders need HTTPS and a production build; the service worker is off in `pnpm dev`. On iPhone, users must add the site to their Home Screen first.

## API routes

| Route | Description |
|-------|-------------|
| `GET/POST/DELETE /api/reminders` | Push key, save or remove a reminder |
| `GET /api/reminders/send` | Send due reminders (scheduler only) |
| `POST /api/feedback` | Save a suggestion or comment |

## Deploy

This app is independent — deploy it to its own host (Vercel, Railway, etc.) with its own MongoDB database.
