import type { NextRequest } from "next/server";
import { customers, sessions, type Customer } from "./data";

/** The signed-in customer, from the `Authorization: Bearer <session>` header. */
export function currentCustomer(req: NextRequest): Customer | null {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const id = token ? sessions.get(token) : undefined;
  return id ? customers.get(id) ?? null : null;
}
