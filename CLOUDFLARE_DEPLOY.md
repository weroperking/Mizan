# Deploying Mizan to Cloudflare Workers (Static Assets)

## Why `ENOENT: /opt/buildhome/repo/package.json` occurs

When Cloudflare clones your Git repository into `/opt/buildhome/repo/` and fails immediately with:
- `Detected the following tools from environment:` (empty)
- `ENOENT: no such file or directory, open '/opt/buildhome/repo/package.json'`

it means **the GitHub repository/branch Cloudflare cloned does not have `package.json` at its root**:

1. **Code not pushed yet or wrong branch**: Confirm in GitHub that `package.json`, `wrangler.toml`, `index.html`, and `src/` actually exist on the exact branch configured in Cloudflare Workers (**Settings → Builds → Branch**). If you are editing in AI Studio, download/export the updated project and push it to that branch first.
2. **Files nested inside a subfolder in GitHub**: If your repo looks like `my-repo/mizan/package.json` instead of `my-repo/package.json`, either move all files up to the GitHub repository root, or set **Path / Root directory** in Cloudflare Worker Build Settings to that subfolder (e.g. `/mizan`).

## Cloudflare Worker Build Settings

- **Build command**: `npm run build` (or `npm ci && npm run build`)
- **Deploy command**: `npx wrangler deploy`
- **Root directory / Path**: `/` (unless your files live in a subfolder on GitHub)

`wrangler.toml` is preconfigured with `[assets]` (`directory = "./dist"` and `not_found_handling = "single-page-application"`).
