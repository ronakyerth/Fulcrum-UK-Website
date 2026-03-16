# Fulcrum Mobility V2

Premium website for Fulcrum Mobility, a UK-based electric 2-wheeler company.

## Project Overview

A React + Vite single-page application with Tailwind CSS styling. Uses the Gemini AI API for any AI-powered features.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin)
- **Animation**: Motion (Framer Motion)
- **Icons**: Lucide React
- **AI**: Google Gemini AI (@google/genai)
- **Package Manager**: npm

## Project Structure

```
/
├── index.html          # HTML entry point
├── src/
│   ├── main.tsx        # React entry point
│   ├── App.tsx         # Root component
│   ├── index.css       # Global styles
│   └── components/     # React components
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript config
└── package.json
```

## Environment Variables

- `GEMINI_API_KEY` — Required for Gemini AI API calls. Set in Secrets panel.
- `APP_URL` — The URL where this app is hosted (optional).

## Backend

- **Server**: Express + PostgreSQL (pg) running on port 3001 in dev, port 5000 in production (`npx tsx server.ts`)
- **Database**: Neon PostgreSQL via `DATABASE_URL` — shared between dev and production
- **API routes**:
  - `POST /api/contact` — submit contact form
  - `POST /api/admin/login` — admin authentication
  - `POST /api/admin/logout` — invalidate session
  - `GET /api/admin/submissions` — list all submissions (requires token)
  - `GET /api/admin/submissions/csv` — download CSV (requires token)

## Admin Access

- **Login**: Available at the bottom of the page footer (subtle "Admin" link)
- **Email**: `ronak.desai@yerthmotors.com`
- **Password**: `Yerth123#`
- **Features**: View all form submissions, download as CSV

## Development

- **Frontend dev server**: `npm run dev` — runs on port 5000, host 0.0.0.0
- **Backend API server**: `npx tsx server.ts` — runs on port 3001, localhost
- **Vite proxy**: `/api/*` requests are proxied to `http://localhost:3001`
- **Build**: `npm run build`
- **Lint**: `npm run lint`

## Deployment

Configured as a static site deployment:
- Build command: `npm run build`
- Public directory: `dist`
