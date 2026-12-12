import { describe, expect, it } from "vitest";
import { formatTelegramText, parseContact } from "./contact";

const valid = { name: "Ada Lovelace", email: "ada@example.com", message: "I need an MVP built." };

describe("parseContact", () => {
  it("accepts a valid message and trims the fields", () => {
    const result = parseContact({ name: "  Ada  ", email: " ada@example.com ", message: "  Hello  " });
    expect(result).toEqual({ ok: true, value: { name: "Ada", email: "ada@example.com", message: "Hello" } });
  });

  it("rejects non-object input", () => {
    expect(parseContact(null).ok).toBe(false);
    expect(parseContact("text").ok).toBe(false);
    expect(parseContact(42).ok).toBe(false);
  });

  it("rejects missing or non-string fields", () => {
    expect(parseContact({}).ok).toBe(false);
    expect(parseContact({ ...valid, name: 5 }).ok).toBe(false);
    expect(parseContact({ ...valid, message: undefined }).ok).toBe(false);
  });

  it("rejects whitespace-only fields", () => {
    expect(parseContact({ ...valid, name: "   " }).ok).toBe(false);
    expect(parseContact({ ...valid, message: "\n\t " }).ok).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(parseContact({ ...valid, email: "not-an-email" }).ok).toBe(false);
    expect(parseContact({ ...valid, email: "a@b" }).ok).toBe(false);
  });

  it("enforces length limits", () => {
    expect(parseContact({ ...valid, name: "x".repeat(101) }).ok).toBe(false);
    expect(parseContact({ ...valid, message: "x".repeat(2001) }).ok).toBe(false);
    expect(parseContact({ ...valid, message: "x".repeat(2000) }).ok).toBe(true);
    expect(parseContact({ ...valid, email: `${"a".repeat(250)}@example.com` }).ok).toBe(false);
  });

  it("returns a generic error message that never echoes the input", () => {
    const result = parseContact({ ...valid, email: "<script>alert(1)</script>" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).not.toContain("script");
  });
});

describe("formatTelegramText", () => {
  it("contains the three fields and stays under Telegram's 4096 character limit", () => {
    const text = formatTelegramText({ name: "Ada", email: "ada@example.com", message: "x".repeat(2000) });
    expect(text).toContain("Ada");
    expect(text).toContain("ada@example.com");
    expect(text.length).toBeLessThanOrEqual(4096);
  });
});
