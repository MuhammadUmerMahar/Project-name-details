
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();

  // Get cart items from Redux store
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Calculate total price of one item
  const calculateTotalCost = (item) => {
    return item.quantity * item.cost;
  };

  // Calculate total amount of the entire cart
  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) =>
        total + item.quantity * item.cost,
      0
    );
  };

  // Increase quantity
  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1
      })
    );
  };

  // Decrease quantity or remove item
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1
        })
      );
    } else {
      dispatch(removeItem(item.id));
    }
  };

  // Delete an item completely
  const handleRemove = (item) => {
    dispatch(removeItem(item.id));
  };

  // Checkout message
  const handleCheckoutShopping = () => {
    alert("Thank you for shopping at Paradise Nursery! Checkout functionality coming soon.");
  };

  // Return to product listing
  const handleContinueShopping = () => {
    if (onContinueShopping) {
      onContinueShopping();
    }
  };

  return (
    <div className="cart-container">

      <h1>Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some beautiful plants to your cart.</p>

          <button
            className="get-started-button"
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">

            {cartItems.map((item) => (
              <div
                className="cart-item"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">

                  <h3 className="cart-item-name">
                    {item.name}
                  </h3>

                  <p className="cart-item-cost">
                    Unit Price: ${item.cost}
                  </p>

                  <div className="quantity-controls">

                    <button
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>

                  </div>

                  <p className="item-total">
                    Total: ${calculateTotalCost(item).toFixed(2)}
                  </p>

                  <button
                    className="cart-item-delete"
                    onClick={() => handleRemove(item)}
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))}

          </div>

          <div className="cart-total">

            <h2>
              Total Cart Amount: $
              {calculateTotalAmount().toFixed(2)}
            </h2>

          </div>

          <div className="cart-actions">

            <button
              className="get-started-button1"
              onClick={handleCheckoutShopping}
            >
              Checkout
            </button>

            <button
              className="get-started-button"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default CartItem;
