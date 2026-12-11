# Deploying Mizan to Cloudflare Pages

To successfully deploy Mizan to Cloudflare Pages and prevent `ENOENT: package.json not found` errors, ensure your Cloudflare Pages project settings are configured as follows:

## Cloudflare Pages Dashboard Settings

When connecting your Git repository in Cloudflare Pages:

1. **Project Name**: `mizan` (or your preferred name)
2. **Production branch**: `main` (or `master`)
3. **Build settings**:
   - **Framework preset**: `Vite` (or leave as None / Custom)
   - **Root directory**: **` ` (Leave blank / Root of repository `.` )**
     > ⚠️ **Important**: Do **not** set the root directory to `mizan-brief` or any subfolder. `package.json` is located at the root of the repository.
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

## Included Configuration Files

- `wrangler.toml`: Configures Cloudflare Pages build commands and output directory.
- `public/_redirects`: Ensures SPA client-side routing (`/* /index.html 200`) works correctly on Cloudflare Pages.
