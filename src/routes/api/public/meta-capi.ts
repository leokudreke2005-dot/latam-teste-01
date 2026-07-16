import { createFileRoute } from "@tanstack/react-router";
import { createHash } from "crypto";

const PIXEL_ID = "1515878082939328";
const GRAPH_VERSION = "v21.0";

type CapiPayload = {
  event_name?: string;
  event_id?: string;
  event_source_url?: string;
  custom_data?: Record<string, unknown>;
};

function hash(value: string | undefined | null) {
  if (!value) return undefined;
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

function getClientIp(request: Request) {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    undefined
  );
}

function parseCookies(header: string | null) {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (!k) continue;
    out[k] = decodeURIComponent(rest.join("="));
  }
  return out;
}

export const Route = createFileRoute("/api/public/meta-capi")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const accessToken = process.env.META_PIXEL_ACCESS_TOKEN;
        if (!accessToken) {
          return new Response("Meta access token not configured", { status: 500 });
        }

        let body: CapiPayload;
        try {
          body = (await request.json()) as CapiPayload;
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }

        const eventName = body.event_name;
        if (!eventName || typeof eventName !== "string") {
          return new Response("Missing event_name", { status: 400 });
        }

        const cookies = parseCookies(request.headers.get("cookie"));
        const userAgent = request.headers.get("user-agent") ?? undefined;
        const clientIp = getClientIp(request);

        const userData: Record<string, unknown> = {};
        if (clientIp) userData.client_ip_address = clientIp;
        if (userAgent) userData.client_user_agent = userAgent;
        if (cookies._fbp) userData.fbp = cookies._fbp;
        if (cookies._fbc) userData.fbc = cookies._fbc;

        const event = {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: body.event_id,
          event_source_url: body.event_source_url,
          action_source: "website" as const,
          user_data: userData,
          custom_data: body.custom_data ?? {},
        };

        // Silence unused-import warning when hash isn't used above.
        void hash;

        const url = `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(accessToken)}`;

        try {
          const resp = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: [event] }),
          });
          const text = await resp.text();
          if (!resp.ok) {
            console.error("[meta-capi] Graph error", resp.status, text);
            return new Response("Upstream error", { status: 502 });
          }
          return new Response(text, {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (err) {
          console.error("[meta-capi] fetch failed", err);
          return new Response("Failed", { status: 500 });
        }
      },
    },
  },
});
