// Meta Pixel client helper + Conversions API bridge.
// The Pixel script itself is injected in src/routes/__root.tsx.

export const META_PIXEL_ID = "1515878082939328";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown };
    _fbq?: unknown;
  }
}

function generateEventId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export type MetaEventOptions = {
  eventId?: string;
  customData?: Record<string, unknown>;
};

/**
 * Fire a Meta event through the browser Pixel and mirror it to the
 * Conversions API using the same event_id for deduplication.
 */
export function trackMetaEvent(eventName: string, options: MetaEventOptions = {}) {
  if (typeof window === "undefined") return;

  const eventId = options.eventId ?? generateEventId();
  const customData = options.customData ?? {};

  try {
    window.fbq?.("track", eventName, customData, { eventID: eventId });
  } catch (err) {
    console.warn("[meta-pixel] fbq track failed", err);
  }

  // Fire-and-forget server-side event via Conversions API.
  try {
    void fetch("/api/public/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        event_name: eventName,
        event_id: eventId,
        event_source_url: window.location.href,
        custom_data: customData,
      }),
    }).catch(() => {});
  } catch {
    // ignore
  }
}
