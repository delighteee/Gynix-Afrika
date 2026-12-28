# Gynix Afrika website

The scaffold combines the public Next.js App Router site and Payload CMS. It starts with SQLite and local uploads. PostgreSQL migrations and the S3 adapter are included for hosted environments.

## Run locally

Use Node 22.24.0 as specified in `.nvmrc`.

```sh
nvm use
npm ci
cp -n .env.example .env.local
```

Set `PAYLOAD_SECRET` in `.env.local` to a random value, for example one created with `openssl rand -hex 32`.

```sh
npm run cms:migrate
npm run dev
```

Open [the site](http://localhost:3000/) and [staff admin](http://localhost:3000/admin). Use the first-user screen to create the administrator on a private instance. The administrator can create individual editor accounts. Use `npm run typecheck` and `npm run build` to verify changes. For a fresh production-mode local database, run `npm run cms:migrate` before `npm start`.

## Editorial workflow

1. Create an Article, Story or Interview in **Posts**. Add a lowercase URL slug, excerpt and body. Add an approved cover in **Media** with descriptive alt text.
2. Save a draft and use **Preview** while signed in. The blog and anonymous REST requests serve the published revision.
3. Publish. To correct or roll back a post, select **Restore as draft** for the chosen version, review it in preview and publish it. Unpublishing removes the post from the blog. Redirects for published slug changes and references to media scheduled for removal need editorial review.

## Legacy editorial archive

The import reads published Dorik entries from the source sitemaps and public page data. It checks the converted article text and inline image count before saving each record. Original image files, source snapshots and the per-entry migration report live under `.data/legacy`. The working SQLite database and CMS media live under `.data`.

To repeat the migration against a local SQLite database, run the schema migrations first, then use the importer. The importer skips previously imported records and existing slug collisions.

```sh
npm run cms:migrate
npm run cms:import-legacy -- --capture --inventory
npm run cms:import-legacy -- --apply --limit=3
npm run cms:import-legacy -- --apply
```

Dorik Projects appear under Stories, matching the legacy blog. Original mixed-case blog, interview and project links redirect to the corresponding published article. The two category landing URLs redirect to filtered views of their original categories. Private drafts, user accounts, revision history and any unlisted records require an authorized Dorik export.

## Content and hosting setup

- The public pages use the original Gynix Afrika logos, photographs, social previews, and selected page copy. Original files are kept in [public/images/legacy](public/images/legacy). The About figures and Wundia broadcast time are attributed to the original site. Update verified broadcast details and episode links before launch.
- The Support page restores the published FCMB details and Squad checkout. Confirm both with the organization before launch. Set `DONATION_URL` to replace the checkout or `VOLUNTEER_URL` to link an approved application. Volunteer inquiries use the contact form or public inbox when an application link is unavailable. Set the Wundia schedule and listening URL in the environment. The inquiry form enables when a verified Resend sender, API key and recipient are supplied. The confirmation reflects email provider acceptance. Confirm receipt in the inbox before launch.
- Set `DATABASE_URL` to use PostgreSQL and run `npm run cms:migrate` before starting the deployed app. Set `S3_BUCKET`, `S3_REGION` and the runtime AWS credentials for durable uploads. Run the same migration workflow locally and against staging databases when adding schema changes.
- Set `SITE_URL` to the public HTTPS origin. Enable `ALLOW_INDEXING` only after sign-off. Keep staging private, and restrict access while creating the first admin. Configure CMS password recovery email, shared rate limiting at ingress for inquiries, backups, uptime monitoring and aggregate analytics before public launch.
- Confirm image permissions, mailbox ownership, inquiry retention, the content migration and clinical review. Complete the staging and accessibility checks in the PRD before cutover.

The homepage takes cues from Verified’s scroll-led opening and shortcut to the page content. Gynix Afrika uses a short, optional scroll effect. The menu and FAQ support keyboard navigation and honor reduced-motion preferences.
