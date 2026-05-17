# Deployment

This is a pure client-side SPA: `bun run build` produces `dist/`, a folder of static assets you can serve from any static host. The repo ships configs for **Vercel** and **Netlify** out of the box.

## Pre-deploy checklist

```bash
bun install --frozen-lockfile
bun run type-check
bun run lint
bun run test
bun run build
bun run security:scan
```

Set the production env vars in your host's dashboard:

| Variable         | Required | Notes                                                 |
| ---------------- | -------- | ----------------------------------------------------- |
| `VITE_APP_NAME`  | yes      | Public — appears in UI                                |
| `VITE_API_URL`   | yes      | Your backend URL (must be HTTPS in prod)              |
| `VITE_USE_MOCKS` | no       | Leave unset / `false` in production — MSW is dev-only |

> Never put a secret behind `VITE_*`. It will be in every visitor's browser bundle. The `pre:edit-write:vite-public-env-guard` hook blocks this at edit time.

## Vercel

1. `vercel.json` is already in the repo with SPA rewrites, security headers, and immutable cache for `/assets/*`.
2. Import the repo at https://vercel.com/new — leave framework as "Other" (the `framework: null` in `vercel.json` tells Vercel to use the explicit `buildCommand` + `outputDirectory`).
3. Set the env vars (`VITE_APP_NAME`, `VITE_API_URL`) in Project Settings → Environment Variables.
4. Deploy.

### Vercel preview deployments

PRs automatically get preview URLs. Use them to verify the change end-to-end before merging.

## Netlify

1. `netlify.toml` is already in the repo with the SPA `/* → /index.html 200` redirect, cache headers, and security headers.
2. Connect the repo at https://app.netlify.com/start.
3. Build command + publish dir are read from `netlify.toml` — don't override in the UI.
4. Set the env vars under Site settings → Environment variables.
5. Deploy.

## Cloudflare Pages

Not pre-configured but trivial — Cloudflare Pages reads `_redirects` and `_headers` files in `public/`. Add:

```
# public/_redirects
/*  /index.html  200
```

```
# public/_headers
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

/assets/*
  Cache-Control: public, max-age=31536000, immutable
```

Then point Cloudflare Pages at the repo with build command `bun run build` and output directory `dist`.

## Docker / self-host

For self-hosting behind your own nginx / Caddy / Traefik:

```bash
bun install --frozen-lockfile
bun run build
# serve dist/ with any static file server
```

A minimal nginx config:

```nginx
server {
  listen 80;
  root /var/www/react-ecc-starter;
  index index.html;

  # SPA fallback
  location / {
    try_files $uri $uri/ /index.html;
  }

  # Hashed assets — cache aggressively
  location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
  }

  add_header X-Content-Type-Options "nosniff";
  add_header X-Frame-Options "DENY";
  add_header Referrer-Policy "strict-origin-when-cross-origin";
}
```

## Post-deploy verification

After the first deploy, run a quick smoke pass:

- [ ] Home page renders, both light + dark themes work
- [ ] `/login` redirects authenticated users to `/dashboard`
- [ ] `/posts` lists data from your real backend (not MSW)
- [ ] `/contact` form submits and shows toast
- [ ] 404 page renders for unknown paths
- [ ] Lighthouse scores: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 90
- [ ] Security headers present (check via https://securityheaders.com)
- [ ] No `VITE_*` secrets in the bundle (`grep` your env values in `dist/assets/*.js` — should not appear)
