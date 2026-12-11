# Deploying Mizan to Cloudflare

Your build has progressed! Cloudflare now successfully finds `package.json` and installs all 179 dependencies (`bun install` succeeded).

The error you are seeing now:
```
[plugin vite:build-html] /opt/buildhome/repo/index.html
Error: Failed to resolve /src/main.tsx from /opt/buildhome/repo/index.html
```

---

## Why this happens
1. **`src/` folder is missing from your GitHub repository branch**:
   `src/` has 128 files. If you uploaded files using GitHub's web interface (browser drag-and-drop), GitHub has a hard limit of 100 files and often skips folders.
2. **`index.html` had an absolute path `/src/main.tsx`**:
   We have updated `index.html` to `./src/main.tsx` and anchored `root: __dirname` in `vite.config.ts`.

---

## Solution 1: Push the full project including `src/` to GitHub (for Git CI)

If you use Git in your terminal:
```bash
# In your local project folder:
git add .
git status
# Verify that src/main.tsx and the src/ folder are listed in green (staged)
git commit -m "Add full project source and Cloudflare config"
git push origin main
```

Cloudflare will automatically detect the push and run `npm run build`, which will finish in ~1.3 seconds.

---

## Solution 2: Instant 30-Second Deploy with Wrangler (Fastest & Guaranteed)

You don't need GitHub or Cloudflare Git CI to go live. You can deploy directly to Cloudflare edge in 30 seconds:

1. Download / export your project files.
2. In your terminal in that folder, run:
   ```bash
   npm run deploy
   ```
3. Wrangler will open your browser to authorize your Cloudflare account (if not already logged in), upload `./dist`, and print your live `https://mizan.<your-subdomain>.workers.dev` URL.

---

## Cloudflare Dashboard Settings Reference
If configuring in **Cloudflare Dashboard → Workers & Pages → Builds**:
- **Build command**: `npm run build`
- **Deploy command**: `npx wrangler deploy`
- **Root directory**: `/` (or leave empty)
