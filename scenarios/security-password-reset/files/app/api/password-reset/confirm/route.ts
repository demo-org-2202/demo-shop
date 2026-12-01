import { NextResponse, type NextRequest } from "next/server";
import { passwords, resetTokens } from "../../../../lib/reset";

export async function POST(req: NextRequest) {
  const { token, password } = await req.json();
  const customerId = resetTokens.get(token);
  if (!customerId) return NextResponse.json({ error: "invalid_token" }, { status: 400 });
  passwords.set(customerId, password);
  return NextResponse.json({ ok: true });
}
