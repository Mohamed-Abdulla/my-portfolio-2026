import { resumeInfo } from "../data/portfolioData";

export const DEFAULT_BOOKING_URL = "https://cal.com/mohamed-abdulla-9c1fkg/15min";

/**
 * Accepts a booking link only when it is an https cal.com URL; anything else
 * (missing, malformed, http, look-alike host) falls back to the default so a
 * bad environment variable can never render a broken or unsafe link.
 */
export function resolveBookingUrl(raw: string | undefined): string {
  if (!raw) return DEFAULT_BOOKING_URL;
  try {
    const url = new URL(raw);
    if (url.protocol === "https:" && url.hostname === "cal.com") return url.toString();
  } catch {
    // fall through to the default
  }
  return DEFAULT_BOOKING_URL;
}

export const BOOKING_URL = resolveBookingUrl(process.env.NEXT_PUBLIC_BOOKING_URL);
export const CONTACT_EMAIL = resumeInfo.email;
