import { useState } from "react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

// Modal that shows the full details of one product.
function ProductDetail({ product, onClose }) {
  const { addToCart, setIsCartOpen } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  function handleAddToCart() {
    addToCart(product, qty);
    onClose();
    setIsCartOpen(true);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="modal-info">
          <span className="product-category">{product.category}</span>
          <h2>{product.title}</h2>
          <p className="product-rating">
            ★ {product.rating.rate} ({product.rating.count} reviews)
          </p>
          <p className="modal-description">{product.description}</p>
          <p className="modal-price">{formatPrice(product.price)}</p>

          <div className="qty-row">
            <span>Quantity:</span>
            <div className="qty-controls">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          <button className="btn btn-full" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
