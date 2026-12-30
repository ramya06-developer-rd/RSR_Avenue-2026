import ProductData from "./ProductData"
function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {/* <span className="sale-tag">SALE</span> */}
      </div>

      <div className="product-info">
        <span>{product.category}</span>

        <h3>{product.name}</h3>

        <h4>₹{product.price.toLocaleString("en-IN")}</h4>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;
