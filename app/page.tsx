import { products } from "../lib/data";

export default function Home() {
  return (
    <>
      <section className="section">
        <p className="eyebrow">Winter collection</p>
        <h1>Gear for the cold months.</h1>
        <p className="lead">Warm, light and built to last. Free shipping on orders over $100.</p>
        <a className="btn" href="#shop">Shop the collection</a>
      </section>
      <section id="shop" className="section" style={{ paddingTop: 0 }}>
        <div className="grid">
          {products.map((p) => (
            <article key={p.id} className="card">
              <div className="swatch" style={{ background: p.color }} />
              {p.tag && <span className="tag">{p.tag}</span>}
              <h3 style={{ margin: "4px 0", fontSize: 17 }}>{p.name}</h3>
              <p className="price" style={{ margin: 0 }}>${p.price}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
