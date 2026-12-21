# Contributing to HemoCare AI

HemoCare is a Gemini API-backed healthcare web app (React + TypeScript + Vite, Supabase schema in `supabase_schema.sql`).

## Development setup

```bash
npm install
cp .env.example .env   # fill in your own values; never commit .env
npm run dev
npm run build          # production build
npm run preview        # preview the production build
```

## Database changes

- Schema changes belong in `supabase_schema.sql` / `supabase_security.sql`, with row-level-security policies updated in the same PR.
- Never commit real patient or user data, service-role keys, or production credentials.

## Healthcare safety

- This app is not a substitute for professional medical advice; keep disclaimers intact and do not add diagnostic claims without review.
- AI-generated content must be labelled as such in the UI.
- Handle health data as sensitive: minimum collection, no logging of personal health details.

## Pull requests

- One logical change per PR; note manual testing and any schema migration steps.
- Call out changes to prompts or Gemini model configuration explicitly.
