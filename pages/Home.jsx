import ProductCard from "./ProductCard"
function Home({ products, addToCart }) {
  return (
    <>
      <section className="hero">
        <div>
          <span>NEW COLLECTION</span>
          <h1>Discover Your Everyday Luxury.</h1>
          <p>Explore Premium Affordale Shop Zone.</p>
        </div>
      </section>

      <section className="products-section">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;