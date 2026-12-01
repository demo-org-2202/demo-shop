import { NextResponse, type NextRequest } from "next/server";
import { currentCustomer } from "../../../lib/auth";
import { orders } from "../../../lib/data";

/** The signed-in customer's own orders. */
export async function GET(req: NextRequest) {
  const customer = currentCustomer(req);
  if (!customer) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const mine = [...orders.values()].filter((o) => o.customerId === customer.id);
  return NextResponse.json({ orders: mine });
}
