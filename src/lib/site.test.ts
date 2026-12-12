import { describe, expect, it } from "vitest";
import { DEFAULT_BOOKING_URL, resolveBookingUrl } from "./site";

describe("resolveBookingUrl", () => {
  it("uses the default when the value is missing or empty", () => {
    expect(resolveBookingUrl(undefined)).toBe(DEFAULT_BOOKING_URL);
    expect(resolveBookingUrl("")).toBe(DEFAULT_BOOKING_URL);
  });

  it("rejects non-https links", () => {
    expect(resolveBookingUrl("http://cal.com/x")).toBe(DEFAULT_BOOKING_URL);
  });

  it("rejects hosts other than cal.com, including look-alikes", () => {
    expect(resolveBookingUrl("https://evil.example/x")).toBe(DEFAULT_BOOKING_URL);
    expect(resolveBookingUrl("https://cal.com.evil.example/x")).toBe(DEFAULT_BOOKING_URL);
  });

  it("rejects malformed values", () => {
    expect(resolveBookingUrl("not a url")).toBe(DEFAULT_BOOKING_URL);
  });

  it("accepts another cal.com https link", () => {
    expect(resolveBookingUrl("https://cal.com/other/30min")).toBe("https://cal.com/other/30min");
  });

  it("defaults to Mohamed's 15 minute event", () => {
    expect(DEFAULT_BOOKING_URL).toBe("https://cal.com/mohamed-abdulla-9c1fkg/15min");
  });
});
