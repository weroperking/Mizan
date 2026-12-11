# Troubleshooting Cloudflare Pages: `ENOENT: package.json not found`

If Cloudflare Pages fails with:
```
npm error path /opt/buildhome/repo/package.json
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '/opt/buildhome/repo/package.json'
```

This error means **Cloudflare is looking for `package.json` at the root of your GitHub repository, but it cannot find it there.** This typically happens for two reasons:

### Cause 1: Files are nested inside a subfolder in your GitHub repository
When you pushed your project to GitHub, all files were placed inside a subfolder (e.g. `mizan` or `mizan-brief`) instead of being at the root of the git repository.

**How to fix:**
- **Option A (Recommended)**: Move `package.json`, `src/`, `vite.config.ts`, `index.html`, and other root files directly to the **root** of your GitHub repository.
- **Option B**: In your Cloudflare Pages dashboard, go to **Settings** → **Build configurations** → **Root directory**, and set it to the exact subfolder name where your files are nested (e.g. `mizan` or `mizan-brief`).

### Cause 2: Incorrect Build Settings
Ensure your Cloudflare Pages build settings are configured as:
- **Root directory**: Leave blank **` `** (or set to the subfolder where `package.json` lives)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
