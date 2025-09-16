import React, { useContext } from "react";
import { AppContext } from "../utils/AppContext";
import "./Cart.css";

const Cart = () => {
  const { cart } = useContext(AppContext);

  if (cart.length === 0) {
    return <p className="empty-cart">🛒 Your Cart is empty</p>;
  }

  
  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div className="cart-container">
      <div className="cart-items">
        {cart.map((item, i) => (
          <div className="cart-card" key={i}>
            <img src={item.image} alt={item.title} className="cart-img" />
            <div className="cart-info">
              <h3 className="cart-title">{item.title}</h3>
              <p className="cart-price">${item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Order Summary</h2>
        <p>Total Items: {cart.length}</p>
        <p className="summary-total">Total: ${total}</p>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
