import "../styles/CartSidebar.css";

function CartSidebar({
  isOpen,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem
}) {

  const total = cart.reduce(
    (sum, item) =>
      sum + parseFloat(item.price.replace("$","")) * item.quantity,
    0
  );

  return (
    <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
      
      <button onClick={onClose}>Close</button>

      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">

          <img src={item.image} alt={item.name} />

          <div>
            <h4>{item.name}</h4>
            <p>{item.price}</p>

            <div className="cart-controls">
              <button onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
              <button onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
              <button onClick={() => onRemoveItem(item.id)}>Remove</button>
            </div>

            <p>
              Subtotal: $
              {(
                parseFloat(item.price.replace("$","")) * item.quantity
              ).toFixed(2)}
            </p>
          </div>

        </div>
      ))}

      <div className="cart-total">
        Total: ${total.toFixed(2)}
      </div>

    </div>
  );
}

export default CartSidebar;