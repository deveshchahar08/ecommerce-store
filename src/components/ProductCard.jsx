import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

function ProductCard({ product, onSelect }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-image" onClick={() => onSelect(product)}>
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title" onClick={() => onSelect(product)}>
          {product.title}
        </h3>
        <p className="product-rating">
          ★ {product.rating.rate} ({product.rating.count} reviews)
        </p>
        <div className="product-bottom">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button
            className="btn btn-small"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
