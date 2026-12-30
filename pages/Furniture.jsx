
import ProductCard from "./ProductCard";

function Furniture({ products, addToCart }) {
  return (
    <section className="products-section">
      <h2>Furniture Collection</h2>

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

export default Furniture;
