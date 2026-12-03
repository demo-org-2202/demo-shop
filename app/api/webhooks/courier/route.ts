import { NextResponse, type NextRequest } from "next/server";
import { customers, orders } from "../../../../lib/data";
import { sendShippedEmail } from "../../../../lib/email";
import { award } from "../../../../lib/loyalty";

// FastFreight calls this when a parcel changes status. Their requests come
// from a fixed IP range, which the load balancer allows.
export async function POST(req: NextRequest) {
  const event = await req.json();
  const order = orders.get(event.orderId);
  if (!order) return NextResponse.json({ error: "unknown_order" }, { status: 404 });

  order.status = event.status;
  const customer = customers.get(order.customerId);

  if (event.status === "shipped" && customer) {
    await sendShippedEmail(customer.email, customer.name, order.id);
  }
  if (event.status === "delivered") {
    award(order.customerId, Math.floor(order.total));
  }
  return NextResponse.json({ ok: true });
}
