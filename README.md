# Shekelton Jean, portfolio

Personal portfolio and brand site for Shekelton Jean: full-stack developer with legal and business operations experience.

Built with Next.js (App Router), React, Tailwind CSS 4 and GSAP. Architectural Dark design: Concrete and Limestone palette, Archivo Expanded, Inter and JetBrains Mono, Blueprint grid layout, Crop marks SJ monogram.

## What still needs confirming

See `content/TO-CONFIRM.md`.

## Run it

```
npm install
npm run dev
```

## Content

All words live in `content/`, so pages never hold copy of their own:

- `content/resume.js, content/experience.js, content/projects.js, content/skills.js` is the approved resume (master version) and feeds the Experience, Resume and Skills pages.
- `content/resume-frontend.js` holds the front-end resume's differences.
- `content/projects.js` holds the four case studies. Add `image: '/img/work/<file>.webp'` to a project to replace its drawing-sheet graphic with a real screenshot.
- `content/approach.js` holds the Approach stages and working principles.

## Resume PDFs

`public/resume/` holds both PDFs. After changing `content/resume.js, content/experience.js, content/projects.js, content/skills.js`, rebuild them:

```
node scripts/export-resume.mjs /tmp/resume.json
python3 -m pip install reportlab
python3 scripts/make_resume_pdfs.py /tmp/resume.json public/resume
```

## Contact form

The form posts to `/api/contact`, which saves each message to a Supabase table.

1. In Supabase, run `supabase/migrations/001_contact_messages.sql`. It creates `contact_messages` with row-level security that lets the site add messages but never read them.
2. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in Vercel (Settings, Environment Variables).
3. For an email on each message, add a Supabase Database Webhook on inserts into `contact_messages`.

Until the keys are set, the form tells visitors it isn't connected yet and offers the email address instead.

## Motion

GSAP drives the grid lines, line-by-line headlines, staggered reveals, count-ups, the experience timeline and parallax. A short panel wipe plays between pages, a monogram loader plays once per visit, and a cursor ring follows the pointer. Everything falls back to no motion under `prefers-reduced-motion`, and cursor and parallax are off on touch screens.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the final address so page links, the sitemap and sharing previews use it. Vercel builds `main` to production and other branches to preview links.
