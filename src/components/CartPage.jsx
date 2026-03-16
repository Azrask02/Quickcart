import { useCart } from "../context/CartContext";

function CartPage() {

  const { cart, removeFromCart } = useCart();

  return (
    <div>

      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id}>
          {item.name}

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

    </div>
  );
}

export default CartPage;