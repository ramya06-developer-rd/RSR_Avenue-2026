import ProductCard from "./ProductCard";
function Dress({ products, addToCart }) {
  return (
    <section className="products-section">
      <h2>Dress Collection</h2>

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

export default Dress;
