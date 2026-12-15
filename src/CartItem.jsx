import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    return cart
      .reduce((total, item) => {
        const price = parseFloat(item.cost.replace("$", ""));
        return total + price * item.quantity;
      }, 0)
      .toFixed(2);
  };

  // Calculate total number of plants
  const calculateTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Navigate back to product listing page
  const handleContinueShopping = () => {
    onContinueShopping();
  };

  // Increase product quantity
  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1,
      }),
    );
  };

  // Decrease product quantity
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1,
        }),
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  // Remove product from cart
  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Calculate total cost for an individual plant
  const calculateTotalCost = (item) => {
    const price = parseFloat(item.cost.replace("$", ""));

    return (price * item.quantity).toFixed(2);
  };

  // Checkout functionality
  const handleCheckout = () => {
    alert("Coming Soon");
  };

  return (
    <div className="cart-container">
      {/* Shopping Cart Heading */}

      <h1 style={{ color: "black", textAlign: "center" }}>Shopping Cart</h1>

      {/* Total Number of Plants */}

      <h3 style={{ color: "black" }}>Total Items: {calculateTotalItems()}</h3>

      {/* Total Cart Amount */}

      <h2 style={{ color: "black" }}>
        Total Cart Amount: ${calculateTotalAmount()}
      </h2>

      {/* Empty Cart Message */}

      {cart.length === 0 && (
        <h3 style={{ color: "black", textAlign: "center" }}>
          Your shopping cart is empty!
        </h3>
      )}

      {/* Display Cart Products */}

      <div>
        {cart.map((item) => (
          <div className="cart-item" key={item.name}>
            {/* Plant Thumbnail */}

            <img
              className="cart-item-image"
              src={item.image}
              alt={item.name}
              loading="lazy"
            />

            <div className="cart-item-details">
              {/* Plant Name */}

              <div className="cart-item-name">{item.name}</div>

              {/* Unit Price */}

              <div className="cart-item-cost">Unit Price: {item.cost}</div>

              {/* Quantity Controls */}

              <div className="cart-item-quantity">
                {/* Decrease Quantity */}

                <button
                  type="button"
                  className="cart-item-button cart-item-button-dec"
                  onClick={() => handleDecrement(item)}
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  -
                </button>

                {/* Current Quantity */}

                <span className="cart-item-quantity-value">
                  {item.quantity}
                </span>

                {/* Increase Quantity */}

                <button
                  type="button"
                  className="cart-item-button cart-item-button-inc"
                  onClick={() => handleIncrement(item)}
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
              </div>

              {/* Individual Plant Total Cost */}

              <div className="cart-item-total">
                Total: ${calculateTotalCost(item)}
              </div>

              {/* Delete Product */}

              <button
                type="button"
                className="cart-item-delete"
                onClick={() => handleRemove(item)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}

      <div
        className="total_cart_amount"
        style={{
          marginTop: "20px",
          color: "black",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        Grand Total: ${calculateTotalAmount()}
      </div>

      {/* Continue Shopping and Checkout */}

      <div className="continue_shopping_btn">
        <button
          type="button"
          className="get-started-button"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </button>

        <br />

        <button
          type="button"
          className="get-started-button1"
          onClick={handleCheckout}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
