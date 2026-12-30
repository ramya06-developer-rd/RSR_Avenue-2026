import ProductCard from "./ProductCard";
function Electronics({ products, addToCart }) {
  return (
    <section className="products-section">
      <h2>Electronics Collection</h2>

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
  );
}

export default Electronics;