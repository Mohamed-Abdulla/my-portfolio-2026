export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export type ParseResult = { ok: true; value: ContactMessage } | { ok: false; error: string };

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INVALID: ParseResult = { ok: false, error: "Please check your name, email and message and try again." };

/** Validates untrusted contact-form input. The error text is generic on purpose: it never echoes the input. */
export function parseContact(input: unknown): ParseResult {
  if (typeof input !== "object" || input === null) return INVALID;
  const { name, email, message } = input as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") return INVALID;

  const value = { name: name.trim(), email: email.trim(), message: message.trim() };
  if (!value.name || value.name.length > MAX_NAME) return INVALID;
  if (!value.email || value.email.length > MAX_EMAIL || !EMAIL_PATTERN.test(value.email)) return INVALID;
  if (!value.message || value.message.length > MAX_MESSAGE) return INVALID;
  return { ok: true, value };
}

/** Plain text only (no Telegram parse mode), so visitor text cannot inject formatting. */
export function formatTelegramText({ name, email, message }: ContactMessage): string {
  return `New portfolio message\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`.slice(0, 4096);
}
