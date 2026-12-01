import { products } from "../../lib/data";

const cart = [
  { product: products[0], qty: 1 },
  { product: products[2], qty: 2 },
];

export default function Checkout() {
  const total = cart.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  return (
    <section className="section" style={{ maxWidth: 560 }}>
      <p className="eyebrow">Checkout</p>
      <h1>Your cart</h1>
      <div className="card">
        {cart.map(({ product, qty }) => (
          <div key={product.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
            <span>{product.name} × {qty}</span>
            <span className="price">${product.price * qty}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", fontSize: 18 }}>
          <strong>Total</strong>
          <strong>${total}</strong>
        </div>
        <button className="btn" style={{ width: "100%" }}>Pay ${total}</button>
      </div>
    </section>
  );
}
