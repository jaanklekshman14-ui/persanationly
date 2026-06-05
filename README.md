# PersonalityVerse

Modern no-login personality testing website built with React, TypeScript, Tailwind CSS, Next.js, Supabase, and Vercel.

## Features

- Public home page with hero, search, trending tests, popular tests, categories, daily featured test, most shared tests, and random test access.
- Category browsing for Personality, Career, Entrepreneur, Leadership, Relationships, Creativity, Productivity, and Fun & Entertainment.
- One-question-at-a-time test runner with progress, animations, and mobile responsive controls.
- Results page with personality type, description, strengths, weaknesses, careers, famous people, recommendations, related tests, social sharing, result-card image generation, download, and copy-link.
- Optional AI report endpoint with detailed analysis, growth recommendations, and career suggestions.
- Password-protected admin dashboard for creating, editing, deleting tests, managing categories, and viewing analytics.
- Dark mode, light mode, SEO metadata, Open Graph metadata, and Vercel configuration.
- Supabase schema in `supabase/schema.sql`.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
ADMIN_PASSWORD=change-this-password
AI_REPORT_API_KEY=optional-provider-key
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

The app ships with seeded local tests so it works immediately. Add Supabase values when you are ready to persist tests, questions, answers, results, and analytics in production.

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Add the Supabase URL and anon key to `.env.local` and Vercel.
5. For production admin writes, add server-side routes that use the Supabase service role key. Keep the service role key out of client code.

## Vercel Deployment

1. Push the `personalityverse` folder to GitHub.
2. Import the project in Vercel.
3. Set the Root Directory to `personalityverse`.
4. Add the environment variables above.
5. Deploy.

## Admin

Visit `/admin` and unlock with `ADMIN_PASSWORD`. The included dashboard stores custom test drafts in browser storage for local development. The database schema is ready for persistence, and the admin UI is structured so API-backed persistence can replace local storage cleanly.
# persanationly
