function Cart({ cart, increaseQty, decreaseQty, removeItem }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-page">
      <h2>My Shopping Cart</h2>

      {cart.length === 0 ? (
        <h3>Your Cart is Empty</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString("en-IN")}</p>

                <button onClick={() => decreaseQty(item.id)}>−</button>
                <span className="qty">{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>

                <button onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>
          <button onClick={() => alert("Checkout coming soon!")}>
            Checkout
          </button>
        </>
      )}
    </section>
  );
}

export default Cart;