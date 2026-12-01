// In-memory store for the demo. A real shop would use a database.

export type Product = { id: string; name: string; price: number; color: string; tag?: string };
export type Customer = { id: string; email: string; name: string };
export type Order = {
  id: string;
  customerId: string;
  items: { productId: string; qty: number }[];
  total: number;
  status: "paid" | "shipped" | "delivered";
};

export const products: Product[] = [
  { id: "p_jacket", name: "Ridgeline Down Jacket", price: 249, color: "#2F4858", tag: "Bestseller" },
  { id: "p_boots", name: "Summit Winter Boots", price: 189, color: "#86BBD8" },
  { id: "p_beanie", name: "Merino Beanie", price: 29, color: "#F6AE2D", tag: "New" },
  { id: "p_gloves", name: "Trail Gloves", price: 45, color: "#F26419" },
  { id: "p_pack", name: "Alpine 28L Pack", price: 139, color: "#33658A" },
  { id: "p_flask", name: "Insulated Flask", price: 35, color: "#55DDE0" },
];

export const customers = new Map<string, Customer>([
  ["c_1001", { id: "c_1001", email: "maya@example.com", name: "Maya Chen" }],
  ["c_1002", { id: "c_1002", email: "luis@example.com", name: "Luis Romero" }],
  ["c_1003", { id: "c_1003", email: "aisha@example.com", name: "Aisha Khan" }],
]);

export const orders = new Map<string, Order>([
  ["o_5001", { id: "o_5001", customerId: "c_1001", items: [{ productId: "p_jacket", qty: 1 }], total: 249, status: "shipped" }],
  ["o_5002", { id: "o_5002", customerId: "c_1002", items: [{ productId: "p_boots", qty: 1 }, { productId: "p_beanie", qty: 2 }], total: 247, status: "paid" }],
  ["o_5003", { id: "o_5003", customerId: "c_1003", items: [{ productId: "p_pack", qty: 1 }], total: 139, status: "delivered" }],
]);

/** Session token -> customer id. */
export const sessions = new Map<string, string>([
  ["sess_maya", "c_1001"],
  ["sess_luis", "c_1002"],
]);
