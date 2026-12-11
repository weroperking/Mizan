# Deploying Mizan to Cloudflare Workers

## Why Cloudflare keeps failing with `ENOENT: /opt/buildhome/repo/package.json`

Look at this line in your Cloudflare build log:
```
Detected the following tools from environment: 
Executing user build command: npm run build
npm error path /opt/buildhome/repo/package.json
```
Because `Detected the following tools from environment:` is **blank**, Cloudflare cloned your GitHub repository/branch into `/opt/buildhome/repo/` and found **no `package.json` there at all**.

Since this AI Studio workspace cannot push to your external GitHub repo or edit your Cloudflare dashboard, please check one of these two things on GitHub / Cloudflare:

### Fix 1: Make sure `package.json` is at the root of the GitHub branch Cloudflare builds
1. Open your GitHub repository in the browser and look at the **exact branch** configured in Cloudflare (**Worker → Settings → Builds → Production branch**).
2. Confirm whether:
   - Your latest AI Studio files haven't been exported/pushed to that GitHub branch yet, **OR**
   - Everything was uploaded inside a subfolder (for example `your-repo/mizan/package.json` instead of `your-repo/package.json`).
3. Either move `package.json`, `wrangler.toml`, `index.html`, `vite.config.ts`, and `src/` to the **top level** of that branch, **or** set Cloudflare's **Build configuration → Path / Root directory** to the subfolder name.
4. In Cloudflare Worker Build Settings, set:
   - **Build command**: `npm install && npm run build`
   - **Deploy command**: `npx wrangler deploy`

### Fix 2: Deploy directly in 30 seconds from your computer (bypasses Git issues)
Download/export the project from AI Studio, open a terminal inside the unzipped folder (where `package.json` and `wrangler.toml` are), and run:
```bash
npm install
npm run deploy
```
Wrangler will prompt you to log in to Cloudflare and publish `./dist` live to your `*.workers.dev` URL immediately.
