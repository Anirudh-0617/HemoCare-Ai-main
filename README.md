# HemoCare AI

A comprehensive hemophilia management platform featuring smart bleed tracking, AI-powered triage, medication intelligence, and predictive joint health analytics.

## Features

- **Bleed tracking** with dashboard, analytics, and genetic/joint-health views
- **AI assistant** (Google Gemini) for triage guidance and medication questions
- **Care team, insurance, and hemophilia treatment center (HTC) finder**
- **Community resources, education, and settings** for patients and caregivers
- **Supabase-backed** auth and data storage

## Run locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```sh
   npm install
   ```
2. Create your env file from the example and fill in your own values:
   ```sh
   cp .env.example .env.local
   ```
   The app reads these variables (see `.env.example`):
   - `VITE_SUPABASE_URL` — your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` — your Supabase anon/public key
   - `VITE_GEMINI_API_KEY` — your Google Gemini API key

   Note: `VITE_*` variables are embedded in the client bundle at build time, so restrict the Gemini key by HTTP referrer in Google Cloud before deploying publicly.
3. Run the app:
   ```sh
   npm run dev
   ```
