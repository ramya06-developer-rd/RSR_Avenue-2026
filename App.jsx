import { useState } from "react";
import { productsData } from "./pages/ProductData";
import Header from "./pages/Header";
import Navbar from "./pages/NavBar";
import Home from "./pages/Home";
import Fashion from "./pages/Fashion";
import Electronics from "./pages/Electronics";
import Cart from "./pages/Cart";
import Appliances from "./pages/Appliances";
import Furniture from "./pages/Furniture";
import Dress from "./pages/Dress";

import "./App.css";

function App() {
  const [page, setPage] = useState("Home");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const openPage = (nextPage) => {
    setPage(nextPage);
    setSearch("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

const filteredProducts = productsData.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesPage =
    page === "Home" || page === "Cart"
      ? true
      : product.category === page;

  return matchesSearch && matchesPage;
});
const handleSearch = (value) => {
  setSearch(value);
};
  return (
    <div>

      <Header
        search={search}
        setSearch={handleSearch}
        cartCount={cartCount}
        openPage={openPage}
      />

      <Navbar openPage={openPage} page={page} />

      {page === "Home" && (
        <Home products={filteredProducts} addToCart={addToCart} />
      )}

      {page === "Fashion" && (
        <Fashion products={filteredProducts} addToCart={addToCart} />
      )}

      {page === "Electronics" && (
        <Electronics products={filteredProducts} addToCart={addToCart} />
      )}
      {page === "Appliances" && (
  <Appliances
    products={filteredProducts}
    addToCart={addToCart}
  />
)}

{page === "Furniture" && (
  <Furniture
    products={filteredProducts}
    addToCart={addToCart}
  />
)}

{page === "Dress" && (
  <Dress
    products={filteredProducts}
    addToCart={addToCart}
  />
)}

      {page === "Cart" && (
        <Cart
          cart={cart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          removeItem={removeItem}
        />
      )}

      <footer className="footer">
        <h2>
          RSR <span> Avenue</span>
        </h2>
              <div className="top-strip">FREE SHIPPING ON ORDERS ABOVE ₹999</div>
        <p>Premium products for your everyday lifestyle.</p>
        <p>© 2026 SHOPZONE. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
