function Header({ search, setSearch, cartCount, openPage }) {
  return (
    <header className="header">
      <h2 onClick={() => openPage("Home")}>
        RSR <span> Avenue</span>
      </h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={() => openPage("Cart")}>
        Cart ({cartCount})
      </button>
    </header>
  );
}

export default Header;