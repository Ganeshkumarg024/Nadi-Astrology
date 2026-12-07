import { createHmac } from "node:crypto";
import { neon } from "@neondatabase/serverless";

// Export the explicit Web Handler shape used by Vercel's root /api functions.
// The Next.js site is statically exported, so this endpoint is deployed as a
// separate Vercel Function rather than an app/api route.
const reviewsHandler = {
  async fetch(request: Request): Promise<Response> {
    if (request.method === "GET") return listApprovedReviews();
    if (request.method === "POST") return submitReview(request);
    return json({ error: "Method not allowed." }, 405, { Allow: "GET, POST" });
  },
};

export default reviewsHandler;

function getDatabase() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is not configured");
  return neon(databaseUrl);
}

function json(data: unknown, status = 200, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      ...extraHeaders,
    },
  });
}

async function listApprovedReviews() {
  try {
    const sql = getDatabase();
    const reviews = await sql`
      SELECT id, name, body, rating, created_at
      FROM public_reviews
      WHERE status = 'approved'
      ORDER BY approved_at DESC, id DESC
      LIMIT 30
    `;
    return json({ reviews });
  } catch (error) {
    console.error("Unable to load approved reviews", error);
    return json({ error: "Reviews are temporarily unavailable." }, 503);
  }
}

async function submitReview(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 4096) return json({ error: "Review is too large." }, 413);

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return json({ error: "Invalid request origin." }, 403);
      }
    } catch {
      return json({ error: "Invalid request origin." }, 403);
    }
  }

  let payload: unknown;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 4096) {
      return json({ error: "Review is too large." }, 413);
    }
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "Please send a valid review." }, 400);
  }

  if (!payload || typeof payload !== "object") {
    return json({ error: "Please send a valid review." }, 400);
  }

  const data = payload as Record<string, unknown>;
  // Honeypot: quietly accept bot submissions without storing them.
  if (typeof data.website === "string" && data.website.trim()) {
    return json({ ok: true, pending: true }, 202);
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const body = typeof data.body === "string" ? data.body.trim() : "";
  const rating = data.rating;
  if (
    name.length < 2 || name.length > 60 || /[\u0000-\u001f\u007f]/.test(name) ||
    body.length < 8 || body.length > 500 ||
    typeof rating !== "number" || !Number.isInteger(rating) || rating < 1 || rating > 5 ||
    data.publicConsent !== true
  ) {
    return json({ error: "Enter a name, an 8–500 character review, a 1–5 star rating, and confirm the publication consent." }, 400);
  }

  try {
    const sql = getDatabase();
    const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const clientIp = forwardedFor || request.headers.get("x-real-ip") || "unknown";
    const hashSecret = process.env.REVIEW_IP_HASH_SECRET || process.env.DATABASE_URL;
    if (!hashSecret) throw new Error("Review rate-limit secret is not configured");
    const ipHash = createHmac("sha256", hashSecret).update(clientIp).digest("hex");

    const [limit] = await sql`
      INSERT INTO review_submission_limits (ip_hash, window_started_at, request_count)
      VALUES (${ipHash}, NOW(), 1)
      ON CONFLICT (ip_hash) DO UPDATE SET
        request_count = CASE
          WHEN review_submission_limits.window_started_at < NOW() - INTERVAL '1 hour' THEN 1
          ELSE review_submission_limits.request_count + 1
        END,
        window_started_at = CASE
          WHEN review_submission_limits.window_started_at < NOW() - INTERVAL '1 hour' THEN NOW()
          ELSE review_submission_limits.window_started_at
        END
      RETURNING request_count
    `;

    if (limit.request_count > 3) {
      return json({ error: "You have reached the review limit. Please try again later." }, 429);
    }

    await sql`
      INSERT INTO public_reviews (name, body, rating, status, approved_at)
      VALUES (${name}, ${body}, ${rating}, 'approved', NOW())
    `;

    return json({ ok: true, pending: false }, 201);
  } catch (error) {
    console.error("Unable to save submitted review", error);
    return json({ error: "We could not submit your review right now. Please try again later." }, 503);
  }
}
