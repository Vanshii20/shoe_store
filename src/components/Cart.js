import CartItem from "./CartItem";

function Cart({ cart, increaseQty, decreaseQty }) {

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
  });

  return (
    <div className="cart">

      <h3>Your Cart</h3>

      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
          />
        ))
      )}

      <h4>Total: ₹{total}</h4>

    </div>
  );
}

export default Cart;