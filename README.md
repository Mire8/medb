# medb — Ethiopian Sports & Casino UI

A frontend concept for an Ethiopian sports-betting and casino experience, built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui, and Supabase.

> Portfolio/demo project. The interface contains sample and placeholder data. It is not a live betting service; no real bets or payments are processed.

## What’s in the interface

- Sports event cards with fixtures, status, and displayed odds
- Casino game catalogue and promotional offer layouts
- Sign-in flow, dashboard concept, and bet-slip interactions
- Live-score and account dashboard mock data
- Responsive layout, theme toggle, and language selector

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS and shadcn/ui (Radix UI)
- Supabase client integration

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Useful scripts: `npm run build`, `npm run lint`, and `npm run preview`.

## Configuration

The client expects Supabase configuration through environment variables. Create a local `.env` file using the variable names referenced in `src/integrations/supabase/client.ts`. Do not commit credentials or production secrets. Without a configured backend, data-backed areas may not load; any hard-coded display values are illustrative only.

## Project status and limitations

This repository is a UI prototype. Some buttons and flows are demonstrative, and the dashboard includes static sample values. Authentication or data connectivity does not make the displayed balance, bets, scores, odds, or promotions real. Do not use this project for wagering or financial decisions.

## Author

Mihretab Melak · [GitHub](https://github.com/Mire8) · [Portfolio](https://mire8.github.io/)