import "../styles/ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <p className="product-price">{product.price}</p>

      <span className="product-category">{product.category}</span>

      <button
        className="add-cart-btn"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;