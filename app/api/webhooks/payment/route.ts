import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { orders } from "../../../../lib/data";

const TOLERANCE_SECONDS = 5 * 60;
const seenEvents = new Set<string>();

function validSignature(body: string, timestamp: string, signature: string): boolean {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Payment provider webhook: signed, recent, and processed once per event. */
export async function POST(req: NextRequest) {
  const body = await req.text();
  const timestamp = req.headers.get("x-payment-timestamp") ?? "";
  const signature = req.headers.get("x-payment-signature") ?? "";
  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!timestamp || !(age <= TOLERANCE_SECONDS) || !validSignature(body, timestamp, signature)) {
    return NextResponse.json({ error: "invalid_signature" }, { status: 401 });
  }
  const event = JSON.parse(body) as { id: string; type: string; orderId: string };
  if (seenEvents.has(event.id)) return NextResponse.json({ ok: true, duplicate: true });
  seenEvents.add(event.id);
  const order = orders.get(event.orderId);
  if (event.type === "payment.succeeded" && order) order.status = "paid";
  return NextResponse.json({ ok: true });
}
