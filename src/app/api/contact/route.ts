import { NextResponse } from "next/server";
import { formatTelegramText, parseContact } from "../../../lib/contact";

const GENERIC_FAILURE = "Could not send your message right now. Please email me instead.";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseContact(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("Contact API: missing Telegram environment variables.");
    return NextResponse.json({ error: GENERIC_FAILURE }, { status: 500 });
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: formatTelegramText(parsed.value) }),
    });
    if (!res.ok) {
      console.error(`Contact API: Telegram responded with status ${res.status}.`);
      return NextResponse.json({ error: GENERIC_FAILURE }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API: Telegram request failed.", error);
    return NextResponse.json({ error: GENERIC_FAILURE }, { status: 502 });
  }
}

export async function GET() {
  return NextResponse.json({ status: "Route Active" });
}
