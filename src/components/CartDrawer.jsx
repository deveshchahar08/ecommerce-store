import { useState } from "react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

// Slide-in cart drawer shown from the right side of the screen.
function CartDrawer() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isCartOpen) return null;

  function handleCheckout() {
    setOrderPlaced(true);
    clearCart();
  }

  function handleClose() {
    setIsCartOpen(false);
    setOrderPlaced(false);
  }

  return (
    <div className="drawer-overlay" onClick={handleClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Cart</h2>
          <button className="drawer-close" onClick={handleClose}>
            ×
          </button>
        </div>

        {orderPlaced ? (
          <div className="empty-state">
            <h3>Thank you for your order!</h3>
            <p>
              Your order has been placed successfully. This is a demo
              checkout, so no real payment was taken.
            </p>
            <button className="btn" onClick={handleClose}>
              Continue Shopping
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-state">
            <h3>Cart is empty</h3>
            <p>Add some products to your cart to see them here.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-info">
                    <p className="cart-item-title">{item.title}</p>
                    <p className="cart-item-price">
                      {formatPrice(item.price)} × {item.qty} ={" "}
                      {formatPrice(item.price * item.qty)}
                    </p>
                    <div className="qty-controls">
                      <button onClick={() => decreaseQty(item.id)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>
                  </div>
                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="total-row">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <button className="btn btn-full" onClick={handleCheckout}>
                Checkout (Demo)
              </button>
              <p className="demo-note">
                Demo checkout only — no real payment is taken.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;
