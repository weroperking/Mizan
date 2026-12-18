# Deploying Mizan to Cloudflare Pages

## Fixed Issues
1. **`npm error ERESOLVE` (`esbuild` conflict with `vite@8.4.4`)**:
   Updated `esbuild` in `package.json` from `^0.25.0` to `^0.28.0` so `npm install` on Cloudflare Pages resolves cleanly without `--legacy-peer-deps`.
2. **`wrangler.toml` for Cloudflare Pages**:
   Replaced `[assets]` (Workers syntax) with `pages_build_output_dir = "dist"` so Cloudflare Pages reads `wrangler.toml` cleanly.
3. **SPA Routing**:
   `public/_redirects` (`/* /index.html 200`) handles client-side routes automatically on Cloudflare Pages.

## Cloudflare Pages Dashboard Settings
- **Framework preset**: `Vite` (or `None`)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `/` (leave empty)

## Manual CLI Deploy (Alternative)
```bash
npm install
npm run deploy
```
