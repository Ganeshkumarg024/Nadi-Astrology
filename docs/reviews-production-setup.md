# Production reviews setup

Reviews use a Postgres database connected to the Vercel project. They are stored centrally, validated by the API, limited to three submissions per IP hash per hour, and kept private in a moderation queue until approved.

## Configure storage

1. In Vercel, add a Postgres integration such as Neon to the project. Vercel Marketplace integrations can add the database connection environment variable to the project.
2. Confirm the project has `DATABASE_URL` set in Production, Preview, and Development.
3. In the database SQL editor, run [`database/reviews.sql`](../database/reviews.sql) once.
4. Redeploy after adding the database variable.

The API uses `REVIEW_IP_HASH_SECRET` for keyed hashes of request IPs. If it is unset, it uses the database URL as the HMAC secret; raw IP addresses are never stored.

## Review moderation

New submissions are pending and are not visible to visitors until approved. In the database SQL editor, inspect the queue with:

```sql
SELECT id, name, body, rating, created_at
FROM public_reviews
WHERE status = 'pending'
ORDER BY created_at;
```

Approve an individual review with:

```sql
UPDATE public_reviews
SET status = 'approved', approved_at = NOW()
WHERE id = 123;
```

Reject it with `UPDATE public_reviews SET status = 'rejected' WHERE id = 123;`.

The public API only returns approved reviews. Do not expose database credentials to client code. Reviewers are told their name and review may be shown publicly after approval.

## Local development

Set `DATABASE_URL` in an ignored `.env.local`, run the SQL migration against that development database, and use `vercel dev` to run the root `api/reviews.ts` function locally. A plain `npm run dev` serves the static Next.js app but does not run Vercel's root `api/` functions. Without the database configured, submissions are intentionally unavailable rather than being saved only to one visitor's device.

The GitHub Pages workflow builds a static site and does not host the review API. Shared review submissions are available on the Vercel deployment where the `api/` function and database variables are configured.
