# Little Journal

A cozy, responsive React journal built with Vite. Notes autosave in the current browser using `localStorage`, so they remain available when you reopen the site in that browser. Notes are not synced between devices; use the download buttons to keep portable copies.

## Run locally

1. Install Node.js (18 or newer).
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local address Vite prints.

## Build for hosting

Run `npm run build`. Upload the generated `dist` folder to any static host (for example, Netlify, Vercel, or GitHub Pages). For local production preview, run `npm run preview` after building.

## Features

- Multiple notes with automatic browser saving
- Notebook-paper writing surface and five page colors
- Search, recent notes, pinning, and date-based browsing
- Download individual notes as `.txt` or `.md`
- Keyboard shortcuts: `Ctrl/⌘ + N` for a note, `Ctrl/⌘ + K` for search, and `Esc` to return to the list
