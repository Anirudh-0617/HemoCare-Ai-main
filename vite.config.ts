import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
// Env vars are read via import.meta.env (VITE_SUPABASE_URL,
// VITE_SUPABASE_ANON_KEY, VITE_GEMINI_API_KEY — see .env.example).
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000
  }
});
