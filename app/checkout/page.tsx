import { products } from "../../lib/data";

const cart = [
  { product: products[0], qty: 1 },
  { product: products[2], qty: 2 },
];

export default function Checkout() {
  const total = cart.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  return (
    <section className="section">
      <p className="eyebrow">Checkout</p>
      <h1>Your cart</h1>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(420px, 1fr) 340px", gap: 32, alignItems: "start" }}>
        <div className="card">
          {cart.map(({ product, qty }) => (
            <div key={product.id} style={{ display: "flex", gap: 16, alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
              <div style={{ width: 64, height: 64, borderRadius: 8, background: product.color, flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{product.name} × {qty}</span>
              <span className="price">${product.price * qty}</span>
            </div>
          ))}
        </div>
        <aside className="card" style={{ position: "sticky", top: 24 }}>
          <h2 style={{ fontSize: 20 }}>Order summary</h2>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}><span className="muted">Subtotal</span><span>${total}</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}><span className="muted">Shipping</span><span>Free</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", fontSize: 18 }}><strong>Total</strong><strong>${total}</strong></div>
          <button className="btn" style={{ width: "100%", background: "#dfe7e4", color: "#ffffff" }}>Pay ${total}</button>
        </aside>
      </div>
    </section>
  );
}
