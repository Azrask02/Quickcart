import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header() {

  const { cart } = useCart();

  return (
    <header>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/category/Electronics">Electronics</Link>
        <Link to="/category/Fashion">Fashion</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </nav>

    </header>
  );
}

export default Header;