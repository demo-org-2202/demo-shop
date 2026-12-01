export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo">North<span>peak</span></a>
        <nav className="nav">
          <a href="/">Shop</a>
          <a href="/pricing">Northpeak+</a>
          <a href="/checkout">Cart (2)</a>
        </nav>
      </div>
    </header>
  );
}
