import { NextResponse, type NextRequest } from "next/server";
import { customers } from "../../../lib/data";
import { sendResetEmail } from "../../../lib/email";
import { newResetToken, resetTokens } from "../../../lib/reset";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  const customer = [...customers.values()].find((c) => c.email === email);
  if (!customer) return NextResponse.json({ error: "No account with that email" }, { status: 404 });

  const token = newResetToken();
  resetTokens.set(token, customer.id);
  await sendResetEmail(customer.email, customer.name, `https://northpeak.shop/reset?token=${token}`);
  return NextResponse.json({ ok: true });
}
