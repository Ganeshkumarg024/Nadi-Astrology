import { neon } from "@neondatabase/serverless";

// Private report in the Neon SQL editor:
// SELECT day_ist, channel, clicks FROM contact_clicks ORDER BY day_ist DESC, channel;
const site = "https://vaitheeswarankoilsivanadijothidam.com";
let initialized: Promise<unknown> | undefined;

export default {
  async fetch(request: Request): Promise<Response> {
    const reply = (status: number) => new Response(null, {
      status, headers: { "Cache-Control": "no-store", Allow: "GET, POST" },
    });
    const check = request.method === "GET";
    if (!check && request.method !== "POST") return reply(405);
    const channel = request.headers.get("X-Contact-Click");
    if (!check) {
      if (request.headers.get("origin") !== site || new URL(request.url).origin !== site) return reply(403);
      if (channel !== "call" && channel !== "whatsapp") return reply(400);
    }
    try {
      if (!process.env.DATABASE_URL) return reply(503);
      const sql = neon(process.env.DATABASE_URL);
      initialized ??= Promise.resolve(sql`
        CREATE TABLE IF NOT EXISTS contact_clicks (
          day_ist date NOT NULL,
          channel text NOT NULL CHECK (channel IN ('call','whatsapp')),
          clicks bigint NOT NULL DEFAULT 0,
          PRIMARY KEY (day_ist, channel)
        )`);
      await initialized;
      // Public readiness check never discloses totals or adds a click.
      if (check) return Response.json({ready:true}, {headers:{"Cache-Control":"no-store"}});
      await sql`
        INSERT INTO contact_clicks (day_ist,channel,clicks)
        VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata')::date,${channel},1)
        ON CONFLICT (day_ist,channel) DO UPDATE SET clicks = contact_clicks.clicks + 1`;
      return reply(204);
    } catch {
      initialized = undefined;
      return reply(503);
    }
  },
};
