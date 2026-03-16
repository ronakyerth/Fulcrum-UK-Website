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

## Development

- **Dev server**: `npm run dev` — runs on port 5000, host 0.0.0.0
- **Build**: `npm run build`
- **Lint**: `npm run lint`

## Deployment

Configured as a static site deployment:
- Build command: `npm run build`
- Public directory: `dist`
