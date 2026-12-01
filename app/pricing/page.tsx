const plans = [
  { name: "Basic", price: "Free", perks: ["Order tracking", "30-day returns"] },
  { name: "Plus", price: "$5/mo", perks: ["Free 2-day shipping", "Members-only drops", "60-day returns"], featured: true },
  { name: "Pro", price: "$12/mo", perks: ["Everything in Plus", "Free repairs", "Gear rental credits"] },
];

export default function Pricing() {
  return (
    <section className="section">
      <p className="eyebrow">Northpeak+</p>
      <h1>Membership that pays for itself.</h1>
      <p className="lead">Free shipping, early access and repairs. Cancel any time.</p>
      <div className="grid">
        {plans.map((plan) => (
          <div key={plan.name} className="card" style={plan.featured ? { borderColor: "var(--brand)", borderWidth: 2 } : undefined}>
            <h2 style={{ marginBottom: 4 }}>{plan.name}</h2>
            <p className="price" style={{ fontSize: 24, margin: "0 0 12px" }}>{plan.price}</p>
            <ul className="muted" style={{ paddingLeft: 18, lineHeight: 1.7 }}>
              {plan.perks.map((perk) => <li key={perk}>{perk}</li>)}
            </ul>
            <a className="btn" href="/checkout">Choose {plan.name}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
