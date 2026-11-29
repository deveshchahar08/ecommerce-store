import { useCart } from "../context/CartContext";

function Header({ searchText, setSearchText }) {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo">
          Shop<span className="logo-accent">Kart</span>
        </a>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <button className="cart-button" onClick={() => setIsCartOpen(true)}>
          Cart
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </button>
      </div>
    </header>
  );
}

export default Header;
