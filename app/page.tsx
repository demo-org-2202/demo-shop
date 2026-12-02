import { products } from "../lib/data";

export default function Home() {
  return (
    <>
      <section className="section" style={{ background: "var(--ink)", color: "#fff", borderRadius: 20, padding: "56px 40px", margin: "32px 0" }}>
        <p className="eyebrow" style={{ color: "#f6ae2d" }}>Winter sale · ends Sunday</p>
        <h1 style={{ fontSize: "clamp(36px, 7vw, 72px)", color: "#fff" }}>Up to 40% off everything warm.</h1>
        <p className="lead" style={{ color: "#c9d3db" }}>Jackets, boots and packs. Free shipping on orders over $100.</p>
        <a className="btn" href="#shop" style={{ background: "#f6ae2d", color: "var(--ink)" }}>Shop the sale</a>
      </section>
      <section id="shop" className="section" style={{ paddingTop: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {products.map((p) => (
            <article key={p.id} className="card">
              <div className="swatch" style={{ background: p.color }} />
              <span className="tag">-30%</span>
              <h3 style={{ margin: "4px 0", fontSize: 17 }}>{p.name}</h3>
              <p className="price" style={{ margin: 0 }}>
                <s className="muted" style={{ fontWeight: 400, marginRight: 8 }}>${p.price}</s>${Math.round(p.price * 0.7)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
