# Shape to Story

A beginner-friendly static PWA that teaches new artists how to create characters from simple shapes, guided prompts, rule-based design suggestions, and local progress tracking.

## Files

All app files are intentionally in the same root route:

- `index.html`
- `styles.css`
- `app.js`
- `manifest.webmanifest`
- `service-worker.js`
- `icon-192.png`
- `icon-512.png`

The manifest references the icons as root-level files:

```json
"src": "icon-192.png"
"src": "icon-512.png"
```

## Features

- Installable PWA
- Offline app shell
- Beginner character design lesson path
- Rule-based character prompt generator
- Personality-to-design suggestion system
- Local progress tracking
- Local saved character briefs
- Mobile-first responsive interface
- No backend, no API keys, no AI model, no build step

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files in this folder to the repository root.
3. Open the repository settings.
4. Go to **Pages**.
5. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. Save.
7. Open the GitHub Pages URL after deployment completes.

## Test PWA Installability

In Chrome or Edge:

1. Open the deployed site.
2. Open DevTools.
3. Go to **Application**.
4. Check:
   - Manifest loads successfully.
   - Service worker is registered.
   - Icons are detected.
5. Turn on offline mode and refresh the page.
6. The app should still load.

## Notes

Because this project uses only static files and browser APIs, it is suitable for GitHub Pages, Netlify, Cloudflare Pages, and other static hosts.
