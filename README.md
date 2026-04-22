# Online Bingo Game (Next.js + Supabase)

A full-stack online Bingo game built with Next.js (App Router), Supabase, and Tailwind CSS.

## Features
- 5×5 Bingo grid (manual/shuffle)
- Marking cells, BINGO progress system
- Multiplayer: create/join rooms, realtime sync (Supabase)
- Responsive, modern UI (Tailwind CSS)
- Extras: reset, confetti, timer, host controls

## Getting Started

1. **Install dependencies:**
	```bash
	npm install
	```

2. **Set up Supabase:**
   - Create a free account and project at [supabase.com](https://supabase.com)
   - In your Supabase dashboard, go to **Settings > API**
   - Copy your **Project URL** and **anon public key**
   - Create a `.env.local` file in the project root (or copy from `.env.local.example`):
     ```env
     NEXT_PUBLIC_SUPABASE_URL=your_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
     ```
   - Run the SQL in `supabase/schema.sql` in your Supabase SQL editor to create tables

3. **Run the app:**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to play.

**Note:** If you skip Supabase setup, you can still test the UI locally (multiplayer features won't work).
## License
MIT
