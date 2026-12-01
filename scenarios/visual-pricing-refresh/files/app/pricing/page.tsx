const plans = [
  { name: "Basic", price: "Free", annual: "Free", perks: ["Order tracking", "30-day returns"] },
  { name: "Plus", price: "$5/mo", annual: "$48/yr", perks: ["Free 2-day shipping", "Members-only drops", "60-day returns"], featured: true },
  { name: "Pro", price: "$12/mo", annual: "$115/yr", perks: ["Everything in Plus", "Free repairs", "Gear rental credits"] },
];

export default function Pricing() {
  return (
    <section className="section">
      <p className="eyebrow">Northpeak+</p>
      <h1>Membership that pays for itself.</h1>
      <p className="lead">Free shipping, early access and repairs. Cancel any time.</p>
      <div style={{ display: "inline-flex", gap: 4, padding: 4, background: "#ebe8e0", borderRadius: 999, marginBottom: 28 }}>
        <span style={{ padding: "8px 18px", background: "#fff", borderRadius: 999, fontWeight: 600 }}>Monthly</span>
        <span style={{ padding: "8px 18px", color: "var(--muted)" }}>Annual · save 20%</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 360px)", gap: 24 }}>
        {plans.map((plan) => (
          <div key={plan.name} className="card" style={{ padding: 28, position: "relative", ...(plan.featured ? { borderColor: "var(--brand)", borderWidth: 2 } : {}) }}>
            {plan.featured && (
              <span style={{ position: "absolute", top: -14, right: 20, background: "var(--accent)", color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 999 }}>
                MOST POPULAR
              </span>
            )}
            <h2 style={{ marginBottom: 4 }}>{plan.name}</h2>
            <p className="price" style={{ fontSize: 30, margin: "0 0 4px" }}>{plan.price}</p>
            <p className="muted" style={{ margin: "0 0 16px", fontSize: 14 }}>or {plan.annual}</p>
            <ul className="muted" style={{ paddingLeft: 18, lineHeight: 1.8 }}>
              {plan.perks.map((perk) => <li key={perk}>{perk}</li>)}
            </ul>
            <a className="btn" href="/checkout" style={{ display: "block", textAlign: "center" }}>Choose {plan.name}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
