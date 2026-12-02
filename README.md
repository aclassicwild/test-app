# Ritual

A polished, responsive habit tracker for small, meaningful daily rituals.

**Live:** https://aclassicwild.github.io/test-app/

## Features

- Add and edit daily habits, intentions, categories, and colors.
- Check in today or on past eligible days; undo any check-in.
- Explore weekly history and 30-day completion rates.
- View current streaks (an unfinished today does not break yesterday's streak).
- Archive and restore habits without losing history.
- Light/dark mode, keyboard-friendly dialogs, reduced-motion support, and responsive layouts.
- Bookmarkable navigation, category filters, and week selection.
- Browser-local persistence and JSON backup export.

Data stays in localStorage for the current browser and origin. It does not sync between devices. Clearing browser data removes it; export a backup first. There is no account, analytics, backend, or fabricated history. Backups are JSON for manual recovery; this version has no import UI. Restoring an archived habit keeps its original creation date, so eligible days include the archived period.

## Run locally

Requires Python 3 for serving and Node.js 18+ for tests. No dependency installation or build step.

```sh
python3 -m http.server 4173
# Open http://localhost:4173
node --test tests/*.test.js
```

## Deploy

GitHub Pages serves the root of the `main` branch. Push changes to `main` to trigger deployment. Asset URLs are relative so the app works under `/test-app/`.

Google Fonts provides DM Sans and Manrope, with local fallback fonts if unavailable. Inline SVG icon paths derive from Lucide (ISC license, see THIRD_PARTY_NOTICES.md).
