import { NextResponse, type NextRequest } from "next/server";
import { orders } from "../../../../lib/data";
import { partnerByKey } from "../../../../lib/partners";

/** Orders for a partner's customers. */
export async function GET(req: NextRequest) {
  const partner = partnerByKey(req.headers.get("x-api-key"));
  if (!partner) return NextResponse.json({ error: "invalid_api_key" }, { status: 401 });
  const customerId = req.nextUrl.searchParams.get("customerId");
  if (customerId && !partner.customerIds.includes(customerId)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const list = [...orders.values()].filter((o) => customerId ? o.customerId === customerId : partner.customerIds.includes(o.customerId));
  return NextResponse.json({ orders: list });
}
