# Deploying Whodunit for Two

The game is a fully static site (no backend, no API keys). Any static host works. No host CLI was authenticated on the build machine, so nothing has been deployed yet.

## Option A: Netlify Drop (no account setup beyond signing in, about 1 minute)

1. `npm ci && npm run build` (or use the ready-made `dist.zip`; unzip it first).
2. Open https://app.netlify.com/drop in a browser.
3. Drag the **`dist` folder** onto the page.
4. Netlify gives you a public URL. Open it on your phone and use "Add to Home Screen" to install the game.

## Option B: any static host

Upload the contents of `dist/` to GitHub Pages, Cloudflare Pages, Vercel, Surge or a plain web server. The build uses relative paths (`base: './'`), so it works from a subfolder too. Serve over HTTPS so the offline service worker can install.

### GitHub Pages (automatic)

The repo includes `.github/workflows/pages.yml`. Every push to `main` checks the cases, runs the unit tests, builds and publishes the site.

1. Push the repo to GitHub. On a free account the repo must be public for Pages.
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions** (one time only).
3. Open the **Actions** tab and re-run the "Deploy to GitHub Pages" workflow, or just push again.
4. The game is live at `https://<your-user>.github.io/<repo-name>/`.

## Option C: your own Wi-Fi, no internet needed

```
npm run play
```

This builds, serves on your local network and prints the URLs to open on your phones.

## Notes

- After the first load, the game works offline (service worker precaches everything).
- Saves live in each browser's localStorage. They are not synced between devices.
