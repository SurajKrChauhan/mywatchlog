# MyWatchLog

A personal entertainment tracker for movies, anime, anime films, TV shows and web series.

## Features
- Discover trending titles and search the TMDB catalogue
- Save titles to your watchlist, mark them watched, and favourite them
- Personal library and simple viewing stats
- Browser-based persistence with localStorage
- Responsive cinematic dark interface
- Secure serverless TMDB API proxy for Vercel

## Run locally
This project uses a Vercel serverless function. Install the Vercel CLI, add a local `.env.local` file, then run `vercel dev`.

Set one of these environment variables:
- `TMDB_API_READ_ACCESS_TOKEN` (recommended: TMDB API Read Access Token)
- `TMDB_API_KEY` (v3 API key)

Never commit API credentials to GitHub.

## Deploy on Vercel
1. Import this repository into Vercel.
2. Add `TMDB_API_READ_ACCESS_TOKEN` in Project Settings → Environment Variables.
3. Redeploy the project.
4. Open the deployment URL.

## Data and privacy
Your personal library is stored in this browser using localStorage. Clearing browser site data will remove that local library, so an export/import backup feature is planned. Catalogue metadata and images are provided by TMDB.

This product uses the TMDB API but is not endorsed or certified by TMDB. See [TMDB](https://www.themoviedb.org/) and its [API documentation](https://developer.themoviedb.org/).