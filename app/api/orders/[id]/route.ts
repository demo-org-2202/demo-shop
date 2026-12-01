import { NextResponse, type NextRequest } from "next/server";
import { currentCustomer } from "../../../../lib/auth";
import { orders } from "../../../../lib/data";

/** One order, only if it belongs to the signed-in customer. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const customer = currentCustomer(req);
  if (!customer) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const order = orders.get(id);
  // Someone else's order answers like a missing one, so ids can't be probed.
  if (!order || order.customerId !== customer.id) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ order });
}
