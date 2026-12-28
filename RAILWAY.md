# Railway deployment

## Current production status

The production site is live on Railway at `https://premium-east8.com` with PostgreSQL, private S3 storage, and admin accounts already provisioned. DNS is managed through **Cloudflare Free DNS** (keeping registration at Hostico):
- `@` (`premium-east8.com`) `CNAME` → Railway target, set to **DNS only (grey cloud)** so Cloudflare flattens the root `CNAME`, Railway manages HTTPS directly, and `x-real-ip` rate limiting receives real visitor IPs.
- `www` (`www.premium-east8.com`) **Proxied (orange cloud)** with a 301 Redirect Rule forwarding to `https://premium-east8.com`, ensuring all form and upload requests match `SITE_URL=https://premium-east8.com`.

## Set up staging and production

Create separate Railway environments. In each, provision a Next.js web service from this repository, a PostgreSQL service, and a private Railway storage bucket. Start with one web replica per environment so the in-process published content cache is invalidated immediately across requests.

Railway stores these settings for each service. For a new service, enter them in the dashboard. The production values are also recorded in [`.railway/railway.ts`](./.railway/railway.ts); see [Change the deploy settings](#change-the-deploy-settings).

| Web service setting | Value |
|---|---|
| Builder | Railpack |
| Build Command | `npm run build` |
| Pre-deploy Command | `npm run db:migrate` |
| Start Command | `npm run start` |
| Healthcheck Path | `/api/health` |
| Healthcheck Timeout | 60 seconds |

The pre-deploy command runs migrations inside Railway's private network. Keep PostgreSQL private and reference its `DATABASE_URL` from the web service. App builds do not need a database, storage keys, or production records.

| Web service variable | Value |
|---|---|
| `RAILPACK_NODE_VERSION` | `24` |
| `DATABASE_URL` | Reference the environment’s Postgres service, e.g. `${{Postgres.DATABASE_URL}}` |
| `S3_ENDPOINT` | Reference `ENDPOINT` from the storage bucket |
| `S3_REGION` | Reference `REGION` from the storage bucket |
| `S3_BUCKET` | Reference `BUCKET` from the storage bucket |
| `S3_ACCESS_KEY_ID` | Reference `ACCESS_KEY_ID` from the storage bucket |
| `S3_SECRET_ACCESS_KEY` | Reference `SECRET_ACCESS_KEY` from the storage bucket |
| `S3_FORCE_PATH_STYLE` | Set `true` if the bucket’s Credentials tab specifies path-style requests |
| `SITE_URL` | Canonical HTTPS origin, with no trailing path. Railway's generated domain works for staging |
| `SITE_INDEXABLE` | Leave `false` on staging. Set `true` on production after the canonical domain is ready for indexing |
| `RESEND_API_KEY` | Resend sending key for the application's verified sender |
| `INQUIRY_FROM_EMAIL` | Sender address on the domain verified by Resend |
| `INQUIRY_TO_EMAIL` | Elena Miu’s private notification address |

Use the Railway dashboard's variable references and secret fields. If the bucket service is named `Photos`, for example, set `S3_BUCKET` to `${{Photos.BUCKET}}`. The consultation and viewing forms save to PostgreSQL independently of email configuration. The Inquiries tab shows delivery status and lets an admin retry an alert after configuration or delivery issues.

## Change the deploy settings

Railway does not read `.railway/railway.ts` during a deploy. Editing or pushing the file changes nothing until it is applied with the Railway CLI. The file replaced `railway.toml` on 2026-12-28, because Railway stops reading that format on 2027-01-01. [Railway migration documentation](https://docs.railway.com/infrastructure-as-code#migrating-from-config-as-code)

1. Sign in with `railway login`, then link the repository folder to the production environment with `railway link`.
2. Install the package the file needs, without adding it to the project: `npm install --no-save railway@3.26.0`.
3. Edit `.railway/railway.ts`, then preview the change with `railway config plan`. This command only reads from Railway.
4. If the preview lists only the intended changes, run `railway config apply`. Then commit the file.

The file covers the web service only. The database, its volume and the photo bucket are not declared in it, and service variables stay in the dashboard. After a change in the dashboard, update the file too: otherwise the next apply restores the old value.

## Create the first admin

Run the bootstrap in each environment after the first successful deployment. On the Railway project canvas, use **Copy SSH Command** on the web service and run it in a terminal with the Railway CLI installed and signed in. If the project is already linked locally, use `railway ssh --environment staging --service web` with the actual environment and service names. [Railway SSH documentation](https://docs.railway.com/cli/ssh)

Run this in the remote shell (prepends Railpack's `/mise/shims` to `PATH` since login SSH shells reset `PATH`), then enter the admin email and a unique password of at least 14 characters at the prompts. The password stays out of command history and is never stored in the repository or service variables.

```sh
export PATH="/mise/shims:/root/.local/share/mise/shims:$PATH"
command -v node >/dev/null || export PATH="$(dirname "$(find /mise /root /usr /opt -name node -type f -executable 2>/dev/null | head -n 1)"):$PATH"
(
  trap 'stty echo' EXIT
  printf 'Admin email: '
  IFS= read -r ADMIN_EMAIL
  printf 'Admin password: '
  stty -echo
  IFS= read -r ADMIN_PASSWORD
  stty echo
  printf '\n'
  export ADMIN_EMAIL ADMIN_PASSWORD
  node scripts/create-admin.mjs
)
```

To rotate an existing account's password and revoke its sessions, use the same procedure with `node scripts/create-admin.mjs --reset`. For local development, set these variables temporarily in your shell and run `npm run db:create-admin` after migrating the local database.

## Verify staging before connecting the production domain

1. Check that `/api/health` returns HTTP 200 and that the empty catalog, country pages, and Insights load.
2. Sign in to `/admin`. Upload a photo, save a draft, and open the detail URL in a signed-out window. The draft page and its photo should be unavailable. Publish the record and verify that the listing and photo appear, then switch it back to draft.
3. Use a staging notification inbox to test a consultation and a property viewing request. Verify the records appear under **Inquiries**, and check delivery to that inbox if Resend is configured.
4. In production, set Elena's approved public profile details under **Advisor profile**. Add real properties, photos, and Insights articles manually. Publish them once approved.
5. Connect the canonical domain in Railway, add the displayed DNS records, and verify HTTPS. Set `SITE_URL` to that origin. Enable `SITE_INDEXABLE` and redeploy when the public site is ready. Verify `/robots.txt` and `/sitemap.xml` on the canonical domain.

Uploaded images are served through the app and become public only when they are attached to a published record. Unpublished photos and removed attachments may still occupy bucket storage. Keep a backup before manually removing unused objects. Search Console metrics can be connected after the domain is live and indexed.

Railway references. [Pre-deploy commands](https://docs.railway.com/deployments/pre-deploy-command), [storage buckets](https://docs.railway.com/storage-buckets), and [custom domains](https://docs.railway.com/networking/domains/working-with-domains).
