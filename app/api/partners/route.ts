import { NextResponse, type NextRequest } from "next/server";
import { newApiKey, partners } from "../../../lib/partners";

// Called from the internal admin tool when we onboard a delivery partner.
export async function POST(req: NextRequest) {
  const { name, customerIds } = await req.json();
  const partner = { name, apiKey: newApiKey(), customerIds };
  if (partners.has(name)) return NextResponse.json({ error: "partner_exists" }, { status: 409 });
  partners.set(name, partner);
  console.log(`created partner ${name} with key ${partner.apiKey}`);
  return NextResponse.json(partner, { status: 201 });
}
