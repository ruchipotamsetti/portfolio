/**
 * Click tracking with Umami (https://umami.is), which is free for one site,
 * cookieless, and reads UTM tags on incoming links.
 *
 * The script is only added when NEXT_PUBLIC_UMAMI_WEBSITE_ID is set (see
 * src/app/layout.tsx). Without it, the attributes below are inert.
 */

export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

/**
 * Returns the data attributes that make Umami count a click on an element as
 * a named event, with optional details. Spread them onto a link or button:
 * `<a {...trackClick("Resume download", { location: "hero" })}>`
 */
export function trackClick(event: string, data: Readonly<Record<string, string>> = {}): Record<string, string> {
  const attributes: Record<string, string> = { "data-umami-event": event };
  for (const [key, value] of Object.entries(data)) {
    attributes[`data-umami-event-${key}`] = value;
  }
  return attributes;
}
