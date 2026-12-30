function Navbar({ openPage, page }) {
const pages = [
  "Home",
  "Fashion",
  "Dress",
  "Electronics",
  "Appliances",
  "Furniture",
  "Cart"
];
  return (
    <nav className="navbar">
      {pages.map((item) => (
        <button
          key={item}
          className={page === item ? "active" : ""}
          onClick={() => openPage(item)}
        >
          {item}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;